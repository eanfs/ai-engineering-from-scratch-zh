import { openDemo } from '/Users/lirichen/lemo-opuscar/core/render/page.mjs';
import fs from 'fs';
const dir = process.argv[2], outp = process.argv[3];
const { browser, page } = await openDemo(dir, { gl: false });
const subs = await page.evaluate(() => window.SUBS);
const ts = x => { const ms = Math.round(x * 1000); const h = String(Math.floor(ms / 3600000)).padStart(2, '0'), m = String(Math.floor(ms / 60000) % 60).padStart(2, '0'), s = String(Math.floor(ms / 1000) % 60).padStart(2, '0'); return `${h}:${m}:${s},${String(ms % 1000).padStart(3, '0')}`; };
fs.writeFileSync(outp, subs.map((q, i) => `${i + 1}\n${ts(q.t0)} --> ${ts(q.t1)}\n${q.zh}\n${q.en}\n`).join('\n'));
console.log('srt', subs.length, outp);
await browser.close(); process.exit(0);