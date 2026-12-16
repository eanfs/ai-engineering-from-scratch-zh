const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync('packages/whiteboard/src/render.ts','utf8');
const timing=JSON.parse(fs.readFileSync(process.argv[2]||'timing-cosy.json'));
const positions=JSON.parse(src.match(/const positions=(\[.*?\]);/)[1].replace(/([xy]):/g,'"$1":'));
const data={positions,end:Math.round(timing.duration*24),events:timing.events.map(e=>({scene:e.scene,beat:e.beat,frame:Math.round(e.start*24)}))};
const part=src.slice(src.indexOf('const clamp='),src.indexOf('const routes='));
const result=vm.runInNewContext(part+';({moves,camera})',{data,panels:Array(12).fill(null)});
for(let i=0;i<result.moves.length;i++){const m=result.moves[i];assert(m.end>m.start);if(i)assert(m.start>=result.moves[i-1].end);for(const edge of [m.start,m.end]){const a=result.camera(edge-1e-5),b=result.camera(edge+1e-5);assert(Math.hypot(a.cx-b.cx,a.cy-b.cy)<.01);assert(Math.abs(a.z-b.z)<1e-5)}}
for(let f=0;f<data.end;f++){const p=result.camera(f);assert(Number.isFinite(p.cx)&&Number.isFinite(p.cy)&&p.z>0)}
fs.writeFileSync(process.argv[3]||'evidence/cosy-camera-check.json',JSON.stringify({frames:data.end,moves:result.moves,continuous:true},null,2));console.log(result.moves.length+' camera moves: finite, continuous, no overlaps');
