"""One timeline for the full film: where each narration line starts, and the Mandarin subtitle cues.
Reads voice/lines.json + voice/out/dur.json (edge-tts), writes timeline.json (page + mix) and subtitles_zh.srt.
The picture in index.html is timed to these line starts; if the voice changes, check each line still fits before the next start."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
C = json.load(open(os.path.join(HERE, 'voice/lines.json'), encoding='utf-8'))
D = json.load(open(os.path.join(HERE, 'voice/out/dur.json'), encoding='utf-8'))
GAPS = [0.90, 0.85, 0.85, 0.85, 0.85, 0.85, 0.85, 0.85, 0.85, 0.85, 0.85, 0.82, 0.82, 0.85, 0.82, 0.82, 0.86]
SUB = {
 'v01': '模型写完答案，能自己挑毛病、自己改吗？',
 'v02': 'Self-Refine：一个模型，三个角色：生成、反馈、精修。',
 'v03': '精修要看到全部历史；7 个任务平均提升约 20 分。',
 'v04': '软肋是自评：同一套判断给自己打分，幻觉看着也有说服力。',
 'v05': '自评说「没问题」，不等于真的没问题。',
 'v06': 'CRITIC 把反馈换成外部验证器：搜索、代码、计算器、测试。',
 'v07': '批判锚定在工具结果上，精修才有可靠依据。',
 'v08': '实跑同一个任务：3 条事实，每条不超过 60 字符。',
 'v09': 'Self-Refine 4 轮卡在「巴黎是德国首都」，没有收敛。',
 'v10': 'CRITIC 第 1 轮抓德国首都，第 2 轮抓珠峰在欧洲。',
 'v11': '第 3 轮验证通过：巴黎、亚洲、100 度沸腾。',
 'v12': '怎么停？验证器通过，或模型说没问题，再加迭代上限。',
 'v13': '小心橡皮图章：同样的提示词，只会说「我看挺好」。',
 'v14': '换成结构不同的提示词，或者换个小模型来批判。',
 'v15': '2026 年，它成了评估器-优化器，也是输出护栏。',
 'v16': '预算 1 到 3 轮，再多就交给人工审查。',
 'v17': '下一课：Tree of Thoughts 与 LATS。',
 'v18': '记住：自评会自欺，锚定的验证才靠得住。',
}
FILM = 94.0
START = {}
t = 0.50
for i, L in enumerate(C):
    START[L['id']] = round(t, 3)
    t += D[L['id']] + (GAPS[i] if i < len(GAPS) else 0)
lines = []
for L in C:
    lid = L['id']; t0 = START[lid]; d = D[lid]
    parts = [{'id': lid, 't': t0, 'dur': d}]
    lines.append({'id': lid, 't0': t0, 't1': round(t0 + d, 3), 'parts': parts, 'zh': SUB[lid]})
# subtitle cues: from the line start, at least max(1.8, line + 0.6) s, up to just before the next line
for i, L in enumerate(lines):
    need = max(1.8, L['t1'] - L['t0'] + 0.6)
    nxt = lines[i + 1]['t0'] - 0.12 if i + 1 < len(lines) else FILM - 0.3
    L['c0'] = L['t0']; L['c1'] = round(min(nxt, L['t0'] + need + 0.5), 3)
    assert L['c1'] - L['c0'] >= need - 1e-6, (L['id'], L['c1'] - L['c0'], need)
json.dump({'dur': FILM, 'lines': lines}, open(os.path.join(HERE, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
def ts(x):
    h, r = divmod(x, 3600); m, s = divmod(r, 60); return f'{int(h):02d}:{int(m):02d}:{int(s):02d},{int(round((s - int(s)) * 1000)):03d}'
with open(os.path.join(HERE, 'subtitles_zh.srt'), 'w', encoding='utf-8') as f:
    for i, L in enumerate(lines, 1):
        f.write(f"{i}\n{ts(L['c0'])} --> {ts(L['c1'])}\n{L['zh']}\n\n")
for L in lines:
    print(L['id'], L['t0'], L['t1'], f"cue {L['c0']}-{L['c1']} ({L['c1']-L['c0']:.2f}s)")
print('FILM', FILM)
