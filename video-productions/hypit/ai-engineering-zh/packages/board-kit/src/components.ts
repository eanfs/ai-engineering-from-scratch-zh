import type { Beat, DrawContext } from "./deck.ts";

export function titleCard(d: DrawContext, o: { id: string; title: string; subtitle: string; x: number; y: number; beat?: Beat }): void {
  const beat = o.beat ?? 0;
  d.text(`${o.id}-title`, o.title, o.x, o.y, 54, "#252b28", beat, 1100);
  d.text(`${o.id}-subtitle`, o.subtitle, o.x + 10, o.y + 86, 32, "#74ab45", beat, 1100);
}

export function mechanismPanel(d: DrawContext, o: { id: string; x: number; y: number; width: number; height: number; label: string; beat: Beat; color?: string; fill?: string }): void {
  d.box(o.x, o.y, o.width, o.height, o.beat, o.color ?? "#252b28", o.fill ?? "none");
  d.text(`${o.id}-label`, o.label, o.x + 16, o.y + Math.round(o.height / 2) - 20, 30, o.color ?? "#252b28", o.beat, o.width - 32);
}

export function codeBlock(d: DrawContext, o: { id: string; lines: string[]; x: number; y: number; beat: Beat; lineHeight?: number; size?: number }): void {
  const lineHeight = o.lineHeight ?? 53, size = o.size ?? 27;
  const width = 1110, height = o.lines.length * lineHeight + 30;
  d.box(o.x, o.y, width, height, o.beat, "#252b28", "#fafcf7");
  o.lines.forEach((line, i) => d.text(`${o.id}-l${i}`, line, o.x + 35, o.y + 27 + i * lineHeight, size, "#3788ae", o.beat, width - 70));
}

export function resultCallout(d: DrawContext, o: { id: string; items: string[]; x: number; y: number; beat: Beat; color?: string }): void {
  const color = o.color ?? "#74ab45";
  o.items.forEach((item, i) => {
    d.text(`${o.id}-mark-${i}`, "✓", o.x, o.y + i * 68, 36, color, o.beat, 60);
    d.text(`${o.id}-text-${i}`, item, o.x + 50, o.y + i * 68, 36, color, o.beat, 900);
  });
}

export function summaryStrip(d: DrawContext, o: { id: string; steps: string[]; x: number; y: number; width: number; beat: Beat }): void {
  const gap = 50, boxWidth = Math.floor((o.width - gap * (o.steps.length - 1)) / o.steps.length);
  o.steps.forEach((step, i) => {
    const x = o.x + i * (boxWidth + gap);
    d.box(x, o.y, boxWidth, 76, o.beat, i === o.steps.length - 1 ? "#74ab45" : "#252b28");
    d.text(`${o.id}-s${i}`, step, x + 36, o.y + 19, 29, "#252b28", o.beat, boxWidth - 72);
    if (i < o.steps.length - 1) d.arrow(x + boxWidth + 5, o.y + 38, x + boxWidth + gap - 5, o.y + 38, o.beat, "#74ab45");
  });
}
