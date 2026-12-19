"""Generate original, flat illustrated restaurant artwork with Pillow."""
from PIL import Image, ImageDraw
import math, random
from pathlib import Path
out = Path(__file__).resolve().parents[1] / 'assets'
out.mkdir(exist_ok=True)
def artwork(name, kind, hero=False):
    w,h = (1000,540) if hero else (640,400)
    im=Image.new('RGB',(w,h),'#174b46')
    d=ImageDraw.Draw(im)
    for x in range(-40,w+40,48):
        for y in range(-40,h+40,48):
            d.line([(x,y-14),(x+14,y),(x,y+14),(x-14,y),(x,y-14)],fill='#29645b',width=2)
            d.ellipse((x-3,y-3,x+3,y+3),fill='#c18b46')
    cx,cy=w//2,h//2
    r=int(h*.40)
    d.ellipse((cx-r-10,cy-r+8,cx+r+10,cy+r+24),fill='#103731')
    d.ellipse((cx-r,cy-r,cx+r,cy+r),fill='#f4dfb4',outline='#d59a45',width=7)
    d.ellipse((cx-r+18,cy-r+18,cx+r-18,cy+r-18),outline='#31746a',width=5)
    for a in range(0,360,12):
        x=cx+(r-9)*math.cos(math.radians(a)); y=cy+(r-9)*math.sin(math.radians(a))
        d.ellipse((x-3,y-3,x+3,y+3),fill='#23665c')
    d.ellipse((cx-r+29,cy-r+29,cx+r-29,cy+r-29),fill='#e7c896')
    rng=random.Random(kind)
    if kind=='plov':
        for _ in range(1700):
            a=rng.random()*6.28; rr=(rng.random()**.5)*(r-39)
            x=cx+rr*math.cos(a); y=cy+rr*math.sin(a)
            d.line((x-4,y-2,x+5,y+2),fill=rng.choice(['#f5d17b','#d99a39','#fff0af','#dfaa4c']),width=3)
        for _ in range(35):
            x=cx+rng.randint(-r//2,r//2); y=cy+rng.randint(-r//2,r//2)
            d.line((x-12,y-4,x+12,y+5),fill='#bc5429',width=5)
        for x,y in [(cx-35,cy-24),(cx+30,cy+15),(cx-10,cy+45)]:
            d.rounded_rectangle((x-18,y-13,x+18,y+13),6,fill='#794329',outline='#a55d35',width=3)
    elif kind=='salad':
        for _ in range(85):
            a=rng.random()*6.28; rr=(rng.random()**.5)*(r-45)
            x=cx+rr*math.cos(a); y=cy+rr*math.sin(a)
            c=rng.choice(['#c84b37','#578b48','#89ab5b','#e6c1a1'])
            d.ellipse((x-10,y-7,x+10,y+7),fill=c,outline='#54713e',width=1)
    elif kind=='manti':
        for dx,dy in [(-45,-35),(20,-45),(55,10),(-42,35),(12,38)]:
            x=cx+dx; y=cy+dy
            d.ellipse((x-28,y-21,x+28,y+21),fill='#e0a95f',outline='#a87334',width=3)
            d.line([(x-17,y),(x,y-12),(x+16,y),(x,y+8),(x-17,y)],fill='#af773a',width=3)
    else:
        d.ellipse((cx-65,cy-65,cx+65,cy+65),fill='#fff0d3',outline='#31746a',width=5)
        d.ellipse((cx-51,cy-51,cx+51,cy+51),fill='#9c5529')
    if hero:
        for x in [w//7,6*w//7]:
            d.rounded_rectangle((x-5,cy-95,x+5,cy+100),5,fill='#cf9b55')
            for off in [-12,0,12]:
                d.line((x+off,cy-120,x+off,cy-80),fill='#cf9b55',width=4)
    im.save(out / (name+'.png'))
artwork('restaurant','plov',True)
for dish in ['plov','salad','manti','tea']:
    artwork(dish,dish)

