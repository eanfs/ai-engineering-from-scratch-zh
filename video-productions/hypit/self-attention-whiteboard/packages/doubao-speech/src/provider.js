import { randomUUID } from 'node:crypto';
import { canonicalize, defineEndpointPackage } from '@hypit/hypit/endpoint-kit';
import { generationTypes, sealGeneratedAudioSet } from '@hypit/hypit/generation';

export const API='https://openspeech.bytedance.com/api/v3/tts/unidirectional';
export const capability={module:{name:'@production/doubao-speech',version:'1'},name:'seed-tts-2.0'};
export function support(request){
  const p=request.constraints.ports;
  if(Object.keys(p).some(k=>!['text','speaker'].includes(k))||request.pendingInputs?.some(p=>p.input!=='text'))return {status:'unsupported',reason:'Unsupported speech inputs'};
  if(typeof p.speaker?.[0]!=='string'||!/^zh_(female|male)_[a-z0-9]+_uranus_bigtts$/.test(p.speaker[0]))return {status:'unsupported',reason:'This production uses documented Chinese 2.0 uranus preset voices'};
  if(p.text&& (typeof p.text[0]!=='string'||!p.text[0].trim()||p.text[0].length>1000))return {status:'unsupported',reason:'This production limits each request to 1–1000 characters'};
  return {status:'supported'};
}
export function parseResponse(body){
  const chunks=[];let completed=false;let total=0;
  for(const line of body.split(/\r?\n/)){
    if(!line.trim())continue;
    let data;try{data=JSON.parse(line);}catch{throw new Error('Doubao returned malformed streaming JSON');}
    if(data.code!==0&&data.code!==20000000)throw new Error(`Doubao synthesis rejected: code=${Number(data.code)||'unknown'}`);
    if(data.data){
      if(typeof data.data!=='string'||!/^[A-Za-z0-9+/]*={0,2}$/.test(data.data))throw new Error('Doubao returned invalid audio encoding');
      const bytes=Buffer.from(data.data,'base64');total+=bytes.length;
      if(total>20*1024*1024)throw new Error('Doubao audio exceeds production size limit');
      chunks.push(bytes);
    }
    if(data.code===20000000)completed=true;
  }
  if(!completed||total===0)throw new Error('Doubao response is incomplete or contains no audio');
  return Buffer.concat(chunks);
}
export async function synthesize(context,fetcher=globalThis.fetch){
  const result=support(context.need);if(result.status!=='supported')throw new Error(result.reason);
  const secret=context.credentials.apiKey?.secret;
  if(!secret)throw new Error('Doubao API credential missing');
  const ports=context.need.constraints.ports;
  await context.reportProgress?.({phase:'Generating Doubao online narration'});
  let response;
  try{response=await fetcher(API,{method:'POST',redirect:'error',signal:AbortSignal.timeout(120000),headers:{
    'Content-Type':'application/json','X-Api-Key':secret,'X-Api-Resource-Id':'seed-tts-2.0','X-Api-Request-Id':randomUUID(),
    'X-Control-Require-Usage-Tokens-Return':'*'
  },body:JSON.stringify({req_params:{text:ports.text[0],speaker:ports.speaker[0],audio_params:{format:'mp3',sample_rate:24000,speech_rate:0}}})});}
  catch{throw new Error('Doubao request transport failed; remote outcome unknown; no automatic retry');}
  if(!response.ok)throw new Error(`Doubao HTTP ${response.status}; request was not retried`);
  const bytes=parseResponse(await response.text());
  const artifact=await context.resources.put(new Uint8Array(bytes),'audio/mpeg');
  return {value:{kind:'inline',value:canonicalize(sealGeneratedAudioSet({audios:[artifact]}))}};
}
export function createProvider(options){
  return defineEndpointPackage({module:{name:'@production/doubao-speech',version:'1'},facet:'speech',instance:options.instance,pool:options.pool,
    credentials:{apiKey:options.apiKey},credentialInputs:{apiKey:{label:'Volcengine Doubao Voice API key'}},defaultConcurrency:1,
    pricing:{kind:'page',url:'https://docs.volcengine.com/docs/DoubaoVoice/BillingOverview-15?lang=zh'},
    capabilities:[{capability,returns:generationTypes.audioSet,lifecycle:'immediate',supports:support,handler:synthesize}]
  });
}
