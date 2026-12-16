"""Package already validated episode exports without replacing earlier batches."""
import hashlib
import html
import json
from pathlib import Path
import sys

root=Path(__file__).resolve().parents[1]
batch=sys.argv[1]
assert batch.isdigit() and len(batch)==2
slugs=sys.argv[2:]
assert slugs
items=[]
for slug in slugs:
    episode=root/'episodes'/slug
    meta=json.loads((episode/'episode.json').read_text())
    report=json.loads((episode/'evidence/media-validation.json').read_text())
    video=root/report['video']
    status=json.loads((episode/'evidence/final-status.json').read_text())
    assert status['build']['result']['state']=='complete'
    assert report['decode']=='passed'
    items.append({**report,'slug':slug,'title':meta['title'],'buildId':status['build']['id'],
                  'sha256':hashlib.sha256(video.read_bytes()).hexdigest()})
folder=root/'batches'/batch
folder.mkdir(parents=True,exist_ok=True)
(folder/'manifest.json').write_text(json.dumps({'batch':batch,'audioGenerationCostCny':0,'episodes':items},ensure_ascii=False,indent=2)+'\n')
cards=[]
for item in items:
    slug=item['slug'];seconds=round(item['durationSeconds']);duration=f'{seconds//60}:{seconds%60:02d}'
    cards.append(f'''<article><small>{slug} · {duration} · 1280 × 720 / 24 fps</small><h2>{html.escape(item['title'])}</h2>
<video controls preload="metadata" poster="../../episodes/{slug}/evidence/final-frames/00.png" src="../../{item['video']}"></video>
<nav><a href="../../{item['video']}" download>下载 MP4</a><a href="../../episodes/{slug}/assets/subtitles-silent.srt" download>字幕 SRT</a><a href="../../episodes/{slug}/SCRIPT.md">讲稿与依据</a><a href="../../episodes/{slug}/evidence/final-contact-sheet.jpg">成片分镜</a></nav></article>''')
(folder/'index.html').write_text('''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hypit · 第二批课程视频</title>
<style>*{box-sizing:border-box}body{margin:0;background:#f5f4ec;color:#243b30;font-family:system-ui;line-height:1.65}main{max-width:1100px;margin:auto;padding:48px 24px}h1{font-size:44px;margin:10px 0}h2{font-size:28px;margin:8px 0 20px}small,a{color:#547c41}p{color:#667060}article{background:#fffefa;border:1px solid #d9dfcf;padding:24px;border-radius:16px;margin:28px 0}video{width:100%;aspect-ratio:16/9;border-radius:8px}nav{display:flex;gap:20px;flex-wrap:wrap;margin-top:16px}a{text-underline-offset:4px}</style>
<main><small>AI ENGINEERING / HYPIT / BATCH '''+batch+'''</small><h1>第二批 · 让机制继续展开</h1><p>三条流水线，各向前一课。沿用手绘大画布、章节标题片头与完整阅读字幕。本批继续无配音。</p><nav><a href="PLAN.md">制作方案</a><a href="REVIEW.md">验收记录</a><a href="../../delivery.html">第一批视频</a></nav>'''+''.join(cards)+'''<p>字幕时间轴用于阅读审阅；本地配音接入后重新对齐。本轮没有音频生成费用。</p></main></html>''')
print(folder/'index.html')
