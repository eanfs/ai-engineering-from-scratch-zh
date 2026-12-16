import { assertAttributes, assertEmptyElement, canonicalize, createMarkupSurfaceHostFacet, sameType, sealGraphFragment, textAttribute } from "@hypit/hypit/author-kit";
import type { ComponentPackage, FragmentOperation, ModuleManifest, StructuredSurfaceHandler, SurfaceResolvedReference, TypeRef } from "@hypit/hypit/author-kit";
import { compositionTypes } from "@hypit/hypit/composition";
import { mediaTypes } from "@hypit/hypit/media";
import type { FontStackRef } from "@hypit/hypit/media";
import type { Timeline } from "@hypit/hypit/timeline";
import { timelineTypes } from "@hypit/hypit/timeline";
import { spatialTypes } from "@hypit/hypit/spatial";
import type { CanvasSpace } from "@hypit/hypit/spatial";
import { assertTemporalInstantFor, temporalTypes } from "@hypit/hypit/temporal";
import type { TemporalInstant, TemporalWindow } from "@hypit/hypit/temporal";
import { createTemporalInstantProjection, createTemporalWindowProjection, resolveTemporalContext,
  temporalContextAttributeVocabulary, temporalInstantAttributeNames, temporalInstantAttributeVocabulary,
  temporalWindowAttributeNames, temporalWindowAttributeVocabulary } from "@hypit/hypit/temporal-markup";
import { renderBoard } from "./render.ts";
import type { BoardOptions, Event } from "./render.ts";

import {assertDeck, describeDeck, type Deck} from "./deck.ts";

export function createBoardPackage(moduleName:string, deck:Deck) {
assertDeck(deck);
const module = { name: moduleName, version: "1" } as const;
const types = Object.fromEntries(["Options", "Event", "Events"].map(name => [name, { module, name }])) as Record<"Options" | "Event" | "Events", TypeRef>;
const producers = Object.fromEntries(["empty", "append", "render"].map(name => [name, { module, name }])) as Record<"empty" | "append" | "render", { module: typeof module; name: string }>;
const manifest: ModuleManifest = { format: "hypit.module@1", ...module,
  dependencies: [compositionTypes.visualTrack, mediaTypes.fontStack, timelineTypes.track, spatialTypes.canvas, temporalTypes.instant].map(type => ({ module: type.module })),
  types: Object.values(types).map(type => ({ name: type.name })), capabilities: [], producers: [
    { name: "empty", inputs: [], outputs: [{ name: "events", type: types.Events }], needs: [] },
    { name: "append", inputs: [{ name: "events", type: types.Events }, { name: "event", type: types.Event },
      { name: "at", type: temporalTypes.instant }, { name: "timeline", type: timelineTypes.track }], outputs: [{ name: "events", type: types.Events }], needs: [] },
    { name: "render", inputs: [{ name: "events", type: types.Events }, { name: "options", type: types.Options },
      { name: "timeline", type: timelineTypes.track }, { name: "canvas", type: spatialTypes.canvas },
      { name: "window", type: temporalTypes.window }, { name: "font", type: mediaTypes.fontStack }], outputs: [{ name: "track", type: compositionTypes.visualTrack }], needs: [] },
  ],
};
const inline = <T>(record: { value: { kind: string; value?: unknown } } | undefined): T => {
  if (record?.value.kind !== "inline") throw new Error("Whiteboard inputs must be inline values.");
  return record.value.value as T;
};
const value = (data: unknown) => ({ kind: "inline" as const, value: canonicalize(data) });
const component: ComponentPackage = { producers: [
  { producer: producers.empty, handler: () => ({ outputs: { events: value([]) }, needs: {} }) },
  { producer: producers.append, handler: ({ inputs }) => {
    const event = inline<Omit<Event, "at">>(inputs.event), at = inline<TemporalInstant>(inputs.at);
    const events = inline<Event[]>(inputs.events);
    assertTemporalInstantFor(at, { subjectId: event.id, space: inline<Timeline>(inputs.timeline) });
    if (events.some(item => item.id === event.id) || (events.at(-1)?.at.frame ?? -1) > at.frame) throw new Error("Whiteboard events need unique ids and chronological arrival times.");
    return { outputs: { events: value([...events, { ...event, at }]) }, needs: {} };
  } },
  { producer: producers.render, handler: ({ inputs }) => ({ outputs: { track: value(renderBoard(inline<Timeline>(inputs.timeline),
    inline<CanvasSpace>(inputs.canvas), inline<TemporalWindow>(inputs.window), inline<FontStackRef>(inputs.font),
    inline<Event[]>(inputs.events), inline<BoardOptions>(inputs.options), deck)) }, needs: {} }) },
] };

const decodeSurface: StructuredSurfaceHandler = ({ element, resolveReference }) => {
  assertAttributes(element, ["id", "timeline", "canvas", "font", "title", "entrance-frames", ...temporalWindowAttributeNames]);
  const id = textAttribute(element, "id"), context = resolveTemporalContext({ element, resolveReference });
  const window = createTemporalWindowProjection({ id: `${id}.window`, subjectId: id, element, ...context, resolveReference });
  const reference = (name: string, type: TypeRef): SurfaceResolvedReference => {
    const raw = element.attributes[name];
    if (typeof raw !== "object" || raw.kind !== "reference") throw new Error(`${name} must be a reference.`);
    const found = resolveReference(raw.path);
    if (found === undefined || !sameType(found.type, type)) throw new Error(`${name} has the wrong Type.`);
    return found;
  };
  const options: BoardOptions = { id, title: textAttribute(element, "title"), entranceFrames: Number(element.attributes["entrance-frames"] ?? "10") };
  const records = [...window.records, { id: `${id}.options`, type: types.Options, value: value(options), range: element.range }];
  const components = [...window.components], fragments = [...window.fragments];
  const inputs = [{ name: "timeline", type: timelineTypes.track }, { name: "canvas", type: spatialTypes.canvas },
    { name: "font", type: mediaTypes.fontStack }, { name: "window", type: temporalTypes.window }, { name: "options", type: types.Options }];
  const bindings: Record<string, SurfaceResolvedReference["ref"]> = { timeline: context.timeline.ref, canvas: reference("canvas", spatialTypes.canvas).ref,
    font: reference("font", mediaTypes.fontStack).ref, window: window.ref, options: { kind: "record", id: `${id}.options` } };
  const input = (name: string) => ({ kind: "fragment-input" as const, name });
  const operation = (name: string) => ({ kind: "fragment-operation" as const, operation: name });
  const operations: FragmentOperation[] = [{ id: "empty", producer: producers.empty, inputs: {}, result: { kind: "output", name: "events" } }];
  let previous = "empty", index = 0;
  for (const child of element.children) {
    if (child.kind === "text") { if (child.value.trim()) throw new Error("Whiteboard Scene accepts Event children."); continue; }
    if (child.name.split(":").at(-1) !== "Event") throw new Error("Whiteboard Scene accepts Event children.");
    assertAttributes(child, ["id", "scene", "text", "beat", ...temporalInstantAttributeNames]); assertEmptyElement(child);
    const eventId = textAttribute(child, "id"), beat = textAttribute(child, "beat");
    const limit=describeDeck(deck).beatLimits[textAttribute(child,"scene")];
    if (!Number.isInteger(Number(beat)) || Number(beat)<0 || limit===undefined || Number(beat)>=limit) throw new Error("Invalid scene or beat");
    const at = createTemporalInstantProjection({ id: `${id}.${eventId}`, subjectId: eventId, element: child, ...context, resolveReference });
    records.push(...at.records); components.push(...at.components); fragments.push(...at.fragments);
    const key = `event-${++index}`;
    records.push({ id: `${id}.${key}`, type: types.Event, value: value({ id: eventId, scene: textAttribute(child, "scene"), text: textAttribute(child, "text"), beat }), range: child.range });
    inputs.push({ name: key, type: types.Event }, { name: `${key}-at`, type: temporalTypes.instant });
    bindings[key] = { kind: "record", id: `${id}.${key}` }; bindings[`${key}-at`] = at.ref;
    operations.push({ id: key, producer: producers.append, inputs: { events: operation(previous), event: input(key), at: input(`${key}-at`), timeline: input("timeline") }, result: { kind: "output", name: "events" } });
    previous = key;
  }
  if (!index) throw new Error("Whiteboard Scene requires a Event.");
  operations.push({ id: "render", producer: producers.render, inputs: { events: operation(previous), options: input("options"),
    timeline: input("timeline"), canvas: input("canvas"), font: input("font"), window: input("window") }, result: { kind: "output", name: "track" } });
  const fragment = sealGraphFragment({ inputs, operations, exports: [{ name: "track", type: compositionTypes.visualTrack, root: operation("render") }] });
  return { records, fragments: [...fragments, fragment], components: [...components,
    { id, fragment: fragment.id, inputs: bindings, outputs: { track: `${id}.track` }, range: element.range }], exports: [`${id}.track`] };
};
const declaration = { name: "scene", tag: "Scene", mode: "structured" as const,
  outputs: [compositionTypes.visualTrack, timelineTypes.track, temporalTypes.window, temporalTypes.instant, temporalTypes.windowSpec, temporalTypes.instantSpec, ...Object.values(types)],
  vocabulary: { summary: "A persistent hand-drawn teaching board with timed narration beats and camera moves.", attributes: [
    ...temporalContextAttributeVocabulary, ...temporalWindowAttributeVocabulary,
    ...["id", "title", "canvas", "font"].map(name => ({ name, kind: "expression" as const, required: true, summary: name })),
    { name: "entrance-frames", kind: "literal" as const, required: false, summary: "Arrival and scrolling duration; defaults to 10 frames." },
  ], children: [{ tag: "Event", cardinality: "many" as const, summary: "One authored event and the event that reveals it.", attributes: [
    ...["id", "scene", "text", "beat"].map(name => ({ name, kind: "literal" as const, required: true, summary: name })), ...temporalInstantAttributeVocabulary,
  ] }], ports: [{ name: "track", type: compositionTypes.visualTrack, summary: "The complete self-attention whiteboard." }],
    example: '<board:Scene id="board" timeline={speech.timeline} canvas={canvas} font={font} during="program" title="Self-Attention"><board:Event id="answer" scene="question" beat="0" text="Here it is." at={story.moment.answer}/></board:Scene>',
  },
};
const hypitPackage = { format: "hypit.node-package@1" as const, modules: [{ manifest }], components: [component],
  hostFacets: [createMarkupSurfaceHostFacet({ module, declaration, handler: decodeSurface })] };
return hypitPackage;

}
