import { canonicalize, defineEndpointPackage } from '@hypit/hypit/endpoint-kit';
import { generationTypes, sealGeneratedAudioSet } from '@hypit/hypit/generation';

const API='http://172.16.12.182:8097/v1/audio/speech';
export const capability={module:{name:'@production/cosy-speech',version:'1'},name:'cosyvoice3-0.5b'};
export function support(request){
  const p=request.constraints.ports;
  if(Object.keys(p).some(k=>!['text','speaker'].includes(k))||request.pendingInputs?.some(p=>p.input!=='text'))return {status:'unsupported',reason:'Unsupported speech inputs'};
  if(p.speaker?.[0]!=='default')return {status:'unsupported',reason:'This production selected default'};
  if(p.text&&(typeof p.text[0]!=='string'||!p.text[0].trim()||p.text[0].length>600))return {status:'unsupported',reason:'Text must contain 1–600 characters'};
  return {status:'supported'};
}
export async function synthesize(context,fetcher=globalThis.fetch){
  const supported=support(context.need);if(supported.status!=='supported')throw new Error(supported.reason);
  const token=context.credentials.apiKey?.secret;if(!token)throw new Error('CosyVoice credential missing');
  await context.reportProgress?.({phase:'Generating default narration on GPU at 172.16.12.182'});
  let response;
  try {response=await fetcher(API,{method:'POST',redirect:'error',signal:AbortSignal.timeout(600000),headers:{'Content-Type':'application/json','Authorization':`Bearer ${token}`},body:JSON.stringify({
    model:'FunAudioLLM/Fun-CosyVoice3-0.5B-2512',input:context.need.constraints.ports.text[0],voice:'default',speed:1.0,response_format:'wav'
  })});}catch {throw new Error('CosyVoice request transport failed; remote outcome unknown; no automatic retry');}
  if(!response.ok)throw new Error(`CosyVoice HTTP ${response.status}; no automatic retry`);
  const bytes=new Uint8Array(await response.arrayBuffer());
  if(bytes.length<44||bytes.length>32*1024*1024||Buffer.from(bytes.slice(0,4)).toString()!=='RIFF'||Buffer.from(bytes.slice(8,12)).toString()!=='WAVE')throw new Error('CosyVoice returned invalid WAV');
  const artifact=await context.resources.put(bytes,'audio/wav');
  return {value:{kind:'inline',value:canonicalize(sealGeneratedAudioSet({audios:[artifact]}))}};
}
export function createProvider(options){
  return defineEndpointPackage({module:{name:'@production/cosy-speech',version:'1'},facet:'speech',instance:options.instance,pool:options.pool,
    credentials:{apiKey:options.apiKey},credentialInputs:{apiKey:{label:'Self-hosted CosyVoice TTS access token'}},defaultConcurrency:1,
    capabilities:[{capability,returns:generationTypes.audioSet,lifecycle:'immediate',supports:support,handler:synthesize}]
  });
}
