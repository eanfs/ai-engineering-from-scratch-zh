import sys
from PIL import Image, ImageDraw, ImageFont
font = ImageFont.truetype(sys.argv[1], 1000)
chars = sys.argv[3:]
for ch in chars:
    im = Image.new('RGB', (1000, 1000), 'white')
    d = ImageDraw.Draw(im)
    for i in range(0, 1001, 100):
        d.line([(i, 0), (i, 1000)], fill=(210, 210, 210), width=1)
        d.line([(0, i), (1000, i)], fill=(210, 210, 210), width=1)
    d.text((0, 880), ch, font=font, fill=(20, 20, 20), anchor='ls')
    im.save(f'{sys.argv[2]}/ref_{ord(ch)}.png')
print('ok')