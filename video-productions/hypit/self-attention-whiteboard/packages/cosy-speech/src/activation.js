import { createMarkupSurfaceHostFacet, canonicalize } from '@hypit/hypit/author-kit';
import { artifactTypes } from '@hypit/hypit/artifact';
import { textTypes } from '@hypit/hypit/text';
import { defineExactModelModule, createExactModelPrimaryGenerationFragment, exactModelTextInputName } from '@hypit/hypit/model-kit';
import { sealGenerationPortTable, sealGenerationRequestDraft } from '@hypit/hypit/generation';
import { createRuntimeEndpointAdapterFacet, runtimeConfigObject, runtimeConfigExact, runtimeConfigCredentialRef } from '@hypit/hypit/runtime-kit';
import { createProvider } from './provider.js';

const module = {name:'@production/cosy-speech',version:'1'};
const ports = sealGenerationPortTable({model:'cosyvoice3-0.5b',result:'audio',ports:[
  {name:'text',value:{kind:'text'},minItems:1,maxItems:1},
  {name:'speaker',value:{kind:'text'},minItems:1,maxItems:1},
],requires:[]});
const model = defineExactModelModule({module,endpoints:[{key:'speech',requestTypeName:'SpeechRequest',producerName:'synthesize',ports}]});
const endpoint=model.endpoints.speech;
const declaration={name:'speak',tag:'Speak',mode:'structured',outputs:[endpoint.draftType],vocabulary:{
  summary:'CosyVoice 3, remote GPU, 24 kHz WAV.',
  attributes:[{name:'id',kind:'identifier',required:true},{name:'speech',kind:'reference',required:true,accepts:[textTypes.text]},{name:'speaker',kind:'text',required:true}],
  ports:[{name:'audio',type:artifactTypes.blob,summary:'Generated online speech.'}]
}};
const surface=createMarkupSurfaceHostFacet({module,declaration,handler:({element,resolveReference})=>{
  const {id,speech,speaker}=element.attributes;
  if(Object.keys(element.attributes).some(k=>!['id','speech','speaker'].includes(k))||typeof id!=='string'||typeof speaker!=='string'||!speaker||speech?.kind!=='reference')throw new Error('Speak requires id, speech reference, speaker');
  if(element.children.some(c=>c.kind==='element'||c.value?.trim()))throw new Error('Speak accepts no body');
  const source=resolveReference(speech.path);
  if(!source||source.type.name!==textTypes.text.name||source.type.module.name!==textTypes.text.module.name)throw new Error('speech must resolve to Text');
  const fragment=createExactModelPrimaryGenerationFragment(endpoint,[],[{name:'speech',port:'text'}]);
  return {records:[{id:`${id}.draft`,type:endpoint.draftType,value:{kind:'inline',value:canonicalize(sealGenerationRequestDraft(ports,{speaker:[speaker]}))},range:element.range}],components:[{id,fragment:fragment.id,inputs:{draft:{kind:'record',id:`${id}.draft`},[exactModelTextInputName('speech')]:source.ref},outputs:{audio:`${id}.audio`},range:element.range}],fragments:[fragment]};
}});
export default {format:'hypit.node-package@1',modules:[{manifest:model.manifest}],components:[model.component],hostFacets:[model.hostFacet,surface,
  createRuntimeEndpointAdapterFacet({use:'@production/cosy-speech',activate(context){
    const config=runtimeConfigObject(context.config,'CosyVoice');
    runtimeConfigExact(config,['apiKey'],'CosyVoice');
    const apiKey=runtimeConfigCredentialRef(config.apiKey,'CosyVoice apiKey');
    if(!apiKey||!context.pool)throw new Error('CosyVoice requires credential reference and pool');
    return {endpoint:createProvider({instance:context.instance,pool:context.pool,apiKey})};
  }})]};
