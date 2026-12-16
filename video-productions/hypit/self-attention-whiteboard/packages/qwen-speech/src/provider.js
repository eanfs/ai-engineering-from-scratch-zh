import { canonicalize, defineEndpointPackage } from '@hypit/hypit/endpoint-kit';
import { generationTypes, sealGeneratedAudioSet } from '@hypit/hypit/generation';

const API='http://172.16.12.71:8096/v1/audio/speech';
export const capability={module:{name:'@production/qwen-speech',version:'1'},name:'qwen3-tts-1.7b-customvoice'};
export function support(request){
  const p=request.constraints.ports;
  if(Object.keys(p).some(k=>!['text','speaker'].includes(k))||request.pendingInputs?.some(p=>p.input!=='text'))return {status:'unsupported',reason:'Unsupported speech inputs'};
  if(p.speaker?.[0]!=='Serena')return {status:'unsupported',reason:'This production selected Serena'};
  if(p.text&&(typeof p.text[0]!=='string'||!p.text[0].trim()||p.text[0].length>800))return {status:'unsupported',reason:'Text must contain 1–800 characters'};
  return {status:'supported'};
}
export async function synthesize(context,fetcher=globalThis.fetch){
  const supported=support(context.need);if(supported.status!=='supported')throw new Error(supported.reason);
  const token=context.credentials.apiKey?.secret;if(!token)throw new Error('Qwen credential missing');
  await context.reportProgress?.({phase:'Generating Serena narration on GPU at 172.16.12.71'});
  let response;
  try {response=await fetcher(API,{method:'POST',redirect:'error',signal:AbortSignal.timeout(600000),headers:{'Content-Type':'application/json','Authorization':`Bearer ${token}`},body:JSON.stringify({
    model:'Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice',input:context.need.constraints.ports.text[0],voice:'Serena',language:'Chinese',
    instructions:'像一位有耐心的工程师在白板旁讲解，清晰自然，语速适中。英文术语发音准确，句间适当停顿。',response_format:'wav'
  })});}catch {throw new Error('Qwen request transport failed; remote outcome unknown; no automatic retry');}
  if(!response.ok)throw new Error(`Qwen HTTP ${response.status}; no automatic retry`);
  const bytes=new Uint8Array(await response.arrayBuffer());
  if(bytes.length<44||bytes.length>32*1024*1024||Buffer.from(bytes.slice(0,4)).toString()!=='RIFF'||Buffer.from(bytes.slice(8,12)).toString()!=='WAVE')throw new Error('Qwen returned invalid WAV');
  const artifact=await context.resources.put(bytes,'audio/wav');
  return {value:{kind:'inline',value:canonicalize(sealGeneratedAudioSet({audios:[artifact]}))}};
}
export function createProvider(options){
  return defineEndpointPackage({module:{name:'@production/qwen-speech',version:'1'},facet:'speech',instance:options.instance,pool:options.pool,
    credentials:{apiKey:options.apiKey},credentialInputs:{apiKey:{label:'Self-hosted Qwen TTS access token'}},defaultConcurrency:1,
    capabilities:[{capability,returns:generationTypes.audioSet,lifecycle:'immediate',supports:support,handler:synthesize}]
  });
}
