# Scene ke jod par peeche ke sound ka gadha bharta hai. bharo.py <andar.wav float32 stereo 48k> <bahar.wav> <jod second> [jod2 ...]
# Jod se theek pehle ka peeche wala sound aage badhakar, naye scene ke sound mein dheere se ghulta hai. Jod ke 0.9s pehle se 0.4s baad tak koi awaaz nahi honi chahiye.
import sys,numpy as np
SR=48000
def padho(f):
    b=open(f,'rb').read();i=b.index(b'data');return np.frombuffer(b[i+8:],np.float32).reshape(-1,2).astype(np.float64).copy()
def likho(f,y):
    import struct;d=y.astype(np.float32).tobytes();open(f,'wb').write(b'RIFF'+struct.pack('<I',50+len(d))+b'WAVEfmt '+struct.pack('<IHHIIHHH',18,3,2,SR,SR*8,8,32,0)+b'fact'+struct.pack('<II',4,len(y))+b'data'+struct.pack('<I',len(d))+d)
x=padho(sys.argv[1]);y=x.copy()
for J in sys.argv[3:]: # "10" ya "10:285:310:250" = kitna pehle ka sound (ms se ms) aur jod ke kitne ms baad tak; dhadkan ke beech se lene ke liye
    J=[float(v) for v in J.split(":")];d0,d1,ant=J[1:] if len(J)>1 else (400,900,330);J=J[0]
    j=round(J*SR);ms=lambda m:int(m*SR/1000);a=j-ms(50);b=j-ms(20)      # yahan se bharai shuru, asli ke girne se pehle
    c=j+ms(20);d=j+ms(ant)                                              # yahan tak naye scene mein ghulna
    # sabse milti julti jagah: lehar mile to jod par dhakka nahi lagta
    ref=x[a-ms(40):b].mean(1);best=(-9,0)
    for D in range(ms(d0),ms(d1),12 if d1-d0>99 else 1):
        s=x[a-ms(40)-D:b-D].mean(1);k=(s@ref)/(np.linalg.norm(s)*np.linalg.norm(ref)+1e-9)
        if k>best[0]:best=(k,D)
    k,D=best;t=np.arange(a,d);B=x[t-D]
    gb=np.interp(t,[a,b,c,d],[0,1,1,0]);gb=np.sin(gb*np.pi/2)[:,None]
    gx=np.interp(t,[a,b,c,d],[1,0,0,1]);gx=np.sin(gx*np.pi/2)[:,None]
    if k>.5: # lehar milti hai to pehla ghulna seedha
        m=(t<b)[:,None];l=np.interp(t,[a,b],[0,1])[:,None];gb=np.where(m,l,gb);gx=np.where(m,1-l,gx)
    y[a:d]=B*gb+x[a:d]*gx;print(f"jod {J:.3f}: {D/SR*1000:.0f}ms pehle ka sound liya, mel {k:.2f}")
likho(sys.argv[2],y)
