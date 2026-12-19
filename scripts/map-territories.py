"""Builds src/data/lindwurm-territories.json from the colours of the named map of Lindwurm.

Colours (Toni): white = Northern Tribes, orange = Mounthaven, ochre = Hegemony of Embersig,
light blue = Feudom, green = Sÿenann, purple coasts in the south-east = Merchants' Alliance,
pale sand = unknown, pink hatching = the Fog over Assail.

Usage: python3 scripts/map-territories.py <map.jpg>   (needs opencv-python-headless, scipy)
"""
import sys
import cv2, numpy as np
from scipy import ndimage as ndi
im=cv2.imread(sys.argv[1]); hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int)
H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]
h,w=H.shape
yy,xx=np.mgrid[0:h,0:w]
lab=np.zeros((h,w),np.uint8)
lab[(H>=85)&(H<=115)&(V<150)]=1
lab[(S<35)&(V>215)&((H>=60)&(H<=130)|(S<15))]=2
lab[(H<=22)&(S>=120)&(V>170)]=3
lab[(H>=12)&(H<=30)&(S>=70)&(S<120)&(V>200)]=4
lab[(H>=12)&(H<=30)&(S>=35)&(S<70)&(V>200)]=5
lab[(H>=55)&(H<=105)&(S>=20)&(V>=150)]=6
lab[(H>=25)&(H<=60)&(V<150)&(S>60)]=7
lab[((H<=12)|(H>=165))&(S>=10)&(S<60)&(V>200)]=9
purple=(H>=115)&(H<=175)&(S>=8)&(V>140)
boxes=[(365,95,720,150),(405,535,705,595),(1065,755,1250,810),(310,1145,820,1205),(1705,460,1885,510),
(650,400,750,432),(715,508,830,542),(655,688,850,722),(420,898,565,932),(1770,545,1870,578),(1690,598,1830,624)]
for x0,y0,x1,y1 in boxes: lab[y0:y1,x0:x1]=0
lab[:40,:]=0; lab[-40:,:]=0; lab[:,:40]=0; lab[:,-40:]=0
lab[:,:28]=1; lab[:,-28:]=1; lab[:28,:]=1; lab[-28:,:]=1
cv2.circle(lab,(228,228),110,1,-1)
lab[840:975,1415:1515]=1; lab[160:265,1165:1245]=1
def fill(lab):
  known=lab>0
  _,(iy,ix)=ndi.distance_transform_edt(~known,return_indices=True)
  return lab[iy,ix]
lab=fill(lab)
water=(cv2.blur((lab==1).astype(np.float32),(9,9))>0.5)
land_classes=[2,3,4,5,6,7,9]
acc=np.stack([cv2.blur((lab==c).astype(np.float32),(17,17)) for c in land_classes])
landlab=np.array(land_classes,np.uint8)[np.argmax(acc,0)]
lab=np.where(water,1,landlab).astype(np.uint8)
# thin coastal rims of orange / teal
for c,k in [(3,9),(6,11)]:
  m=(lab==c).astype(np.uint8); o=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)))
  lab[(m==1)&(o==0)]=0
lab=fill(lab)
# the Fog is drawn as pink hatching over white: on Assail, and on the northern island
lab[(lab==2)&(xx>1230)&(yy>300)&(yy<860)]=9
north=np.zeros((h,w),np.uint8)
cv2.fillPoly(north,[np.array([[1300,330],[1330,240],[1450,160],[1560,100],[1590,130],[1520,230],[1440,300],[1380,340]])],1)
# fog: close holes
fog=(lab==9).astype(np.uint8); fogc=cv2.morphologyEx(fog,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(41,41)))
lab[(fogc==1)&(lab!=1)]=9
lab[(north==1)&(lab!=1)]=10
# remove small components
for c in [2,3,4,5,6,7,9,10]:
  n,cc,st,_=cv2.connectedComponentsWithStats((lab==c).astype(np.uint8))
  small=np.isin(cc,[i for i in range(1,n) if st[i,4]<500])
  lab[small]=0
lab=fill(lab)
# merchants: pale lands of the south-east, where the purple coasts are
lab[(lab==5)&(xx>1690)&(yy>760)&(yy<1150)]=8
# the ochre lands north of the Sÿenann forest belong to no one (Toni)
lab[(lab==4)&(xx>1550)&(yy<520)]=5
# Mounthaven holds nothing east of the southern Sÿenann forest (Toni)
lab[(lab==3)&(xx>1200)&(yy>850)]=4
# thin orange strips along the coasts are shading, not mountains
n,cc,st,_=cv2.connectedComponentsWithStats((lab==3).astype(np.uint8))
for i in range(1,n):
  comp=(cc==i).astype(np.uint8)
  cs,_=cv2.findContours(comp,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
  per=sum(cv2.arcLength(c,True) for c in cs)
  if st[i,4]/per<9: lab[comp==1]=0
lab=fill(lab)

import json
ids={2:"northern-tribes",3:"mounthaven",4:"hegemony-of-embersig",6:"feudom",7:"syenann",8:"merchants-alliance",9:"assail",10:"northern-fog"}
out={}
for c,rid in ids.items():
  m=(lab==c).astype(np.uint8)
  cs,hier=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_SIMPLE)
  parts=[]
  for cnt in cs:
    if abs(cv2.contourArea(cnt))<250: continue
    a=cv2.approxPolyDP(cnt,2.2,True).reshape(-1,2)
    if len(a)<3: continue
    parts.append("M"+"L".join(f"{x},{y}" for x,y in a)+"Z")
  out[rid]="".join(parts)
  print(rid,len(parts),len(out[rid]))
json.dump(out,open('src/data/lindwurm-territories.json','w'))
