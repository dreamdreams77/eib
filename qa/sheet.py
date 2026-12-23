import sys
from PIL import Image
o,c,*f=sys.argv[1:];c=int(c);i=[Image.open(x).convert('RGB') for x in f];w,h=i[0].size;s=min(1,1500/(w*c));w,h=int(w*s),int(h*s)
O=Image.new('RGB',(w*c,h*-(-len(i)//c)))
for k,x in enumerate(i):O.paste(x.resize((w,h)),((k%c)*w,(k//c)*h))
O.save(o,quality=88)
