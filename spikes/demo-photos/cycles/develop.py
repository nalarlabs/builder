# Tone curve and light meter for pictures cut in Python (crops.py, cutouts.py). Same curve as render.py. Pictures are blue, green, red.
import cv2,numpy as np
LUM=np.array((.0722,.7152,.2126),np.float32)   # OpenCV pictures are blue, green, red
IN=np.array(((.59719,.35458,.04823),(.07600,.90834,.01566),(.02840,.13383,.83777)),np.float32);OM=np.array(((1.60475,-.53108,-.07367),(-.10208,1.10813,-.00605),(-.00327,-.07276,1.07602)),np.float32)
def aces(c,k):   # the same tone curve as render.py
    v=(c[...,::-1]*(k/.6))@IN.T;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return np.clip(v@OM.T,0,1)[...,::-1]
enc=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055);dec=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4)
read=lambda f,m:cv2.imdecode(np.fromfile(f,np.uint8),m)
def meter(c,o,m):
    """the exposure at which c is as bright as the old photo o, looking only where m is true"""
    want=np.log(o[m]@LUM+.02).mean();lo,hi=.15,4.;c=c[m][::7]
    for _ in range(16):
        g=(lo*hi)**.5
        if np.log(aces(c,g)@LUM+.02).mean()<want:lo=g
        else:hi=g
    return g
to8=lambda c,g:(lambda q:np.clip(q*255+np.random.default_rng(1).uniform(-.5,.5,q.shape)+.5,0,255).astype(np.uint8))(enc(aces(np.maximum(c,0),g)))
