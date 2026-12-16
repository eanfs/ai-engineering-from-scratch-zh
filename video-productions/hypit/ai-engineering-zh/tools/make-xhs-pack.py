#!/usr/bin/env python3
"""为已导出的成片生成小红书物料：3:4 竖版封面 + 3:4 画幅视频。

用法：python3 tools/make-xhs-pack.py 03-03 [03-03 ...]
文案来源：batches/03/PUBLISH-KIT.md（标题/封面文案的单一出处）。
"""
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
FONT_BOLD = '/System/Library/Fonts/Hiragino Sans GB.ttc'
W, H = 1080, 1440
BG = (245, 244, 236)
INK = (36, 59, 48)
GREEN = (84, 124, 65)
RED = (200, 60, 50)
MUTED = (120, 130, 120)

COPY = {
    '03-03': {
        'lead': '236 万次前向',
        'main': '× 1 次反向',
        'sub': '手写反向传播：链式法则 → XOR 实跑',
        'tags': '#AI  #深度学习  #反向传播',
        'no': '03',
    },
    '07-03': {
        'lead': '1 个头',
        'main': '→ 8 个头',
        'sub': '多头注意力与 KV 缓存省 8 倍',
        'tags': '#AI  #大模型  #注意力机制',
        'no': '07',
    },
    '14-03': {
        'lead': '不改权重',
        'main': '第 3 次就学会',
        'sub': 'Reflexion：失败后多存一句反思',
        'tags': '#AI  #AIAgent  #工作流自动化',
        'no': '14',
    },
}


def font(size, index=1):
    return ImageFont.truetype(FONT_BOLD, size, index=index)


def frame(video, seconds, out):
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(seconds), '-i', str(video),
                    '-frames:v', '1', str(out)], check=True)


def cover(slug, video, out):
    c = COPY[slug]
    img = Image.new('RGB', (W, H), BG)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 14], fill=GREEN)
    d.text((72, 64), '从零手写 AI', font=font(40), fill=GREEN)
    d.text((W - 200, 64), 'EP ' + c['no'], font=font(40), fill=MUTED)
    d.text((72, 190), c['lead'], font=font(116), fill=INK)
    d.text((72, 330), c['main'], font=font(116), fill=RED)
    d.text((72, 480), c['sub'], font=font(44), fill=GREEN)
    shot = Path('/tmp') / f'{slug}-cover-frame.png'
    frame(video, 8.0, shot)
    pic = Image.open(shot).convert('RGB').resize((936, 527), Image.LANCZOS)
    img.paste(pic, (72, 580))
    d.rectangle([72, 580, 72 + 936, 580 + 527], outline=GREEN, width=4)
    d.text((72, 1180), c['tags'], font=font(40), fill=INK)
    d.text((72, 1260), 'AI 生成配音与画面', font=font(32), fill=MUTED)
    d.text((72, 1320), '完整实现与实跑数字见视频正文', font=font(32), fill=MUTED)
    img.save(out)
    print('cover', out)


def vertical(slug, video, out):
    subprocess.run([
        'ffmpeg', '-y', '-v', 'error', '-i', str(video),
        '-vf', 'scale=1080:608,pad=1080:1440:0:416:color=0xf5f4ec',
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
        '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k',
        '-movflags', '+faststart', str(out)], check=True)
    print('vertical', out)


def main(slugs):
    covers = ROOT / 'batches' / '03' / 'covers'
    covers.mkdir(parents=True, exist_ok=True)
    for slug in slugs:
        out_dir = ROOT / 'episodes' / slug / 'output'
        video = out_dir / f'{slug}-dubbed-v2.mp4'
        if not video.exists():
            raise SystemExit(f'missing {video}')
        cover(slug, video, covers / f'{slug}-cover-3x4.png')
        vertical(slug, video, out_dir / f'{slug}-xhs-3x4.mp4')


if __name__ == '__main__':
    main(sys.argv[1:])
