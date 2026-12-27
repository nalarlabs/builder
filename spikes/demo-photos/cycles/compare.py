# python cycles/compare.py <sheet.jpg> <size> <old folder> <new folder> [name ...]
# Old | new next to each other. Judge at 300 pixels or more: at 150 a wrong material, a torn edge or a black patch does not show.
# Without names: every picture in the new folder. More than 60 pairs: <sheet>-1.jpg, <sheet>-2.jpg ...
import sys,os,cv2,numpy as np
OUT,C,OLD,NEW,*N=sys.argv[1:];C=int(C);X=('.png','.webp','.jpg')
def find(d,n):return next((os.path.join(d,n+x) for x in X if os.path.exists(os.path.join(d,n+x))),None)
N=N or sorted({os.path.splitext(f)[0] for f in os.listdir(NEW) if f.endswith(X) and not f.startswith('old-new')});T=[]
for n in N:
    t=np.full((C+22,2*C+8,3),40,np.uint8);F=(find(OLD,n),find(NEW,n))
    for i,f in enumerate(F):
        if not f:continue
        a=cv2.imdecode(np.fromfile(f,np.uint8),cv2.IMREAD_UNCHANGED);a=cv2.cvtColor(a,cv2.COLOR_GRAY2BGR) if a.ndim==2 else a;z=C/max(a.shape[:2]);a=cv2.resize(a,(max(1,round(a.shape[1]*z)),max(1,round(a.shape[0]*z))),interpolation=cv2.INTER_AREA)
        if a.shape[2]==4:k=a[...,3:]/255.;a=(a[...,:3]*k+130*(1-k)).astype(np.uint8)   # see-through: on grey, so a light or green edge shows
        t[:a.shape[0],i*(C+2):i*(C+2)+a.shape[1]]=a
    cv2.putText(t,n+('' if all(F) else '  (no old one)' if F[1] else '  (no new one: old stays)'),(3,C+16),0,.45,(255,255,255),1,cv2.LINE_AA);T.append(t)
m=max(1,1840//(2*C+8));P=[T[i:i+60] for i in range(0,len(T),60)]
for j,Q in enumerate(P):
    Q+=[np.zeros_like(T[0])]*(-len(Q)%m);f=OUT if len(P)==1 else f'-{j+1}'.join(os.path.splitext(OUT));cv2.imencode('.jpg',np.vstack([np.hstack(Q[i:i+m]) for i in range(0,len(Q),m)]))[1].tofile(f);print(f)
