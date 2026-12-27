import struct,math
def tags(path):
    f=open(path,'rb'); h=f.read(8); bo='<' if h[:2]==b'II' else '>'
    off=struct.unpack(bo+'I',h[4:8])[0]; f.seek(off); n=struct.unpack(bo+'H',f.read(2))[0]; out={}
    T={1:'B',2:'c',3:'H',4:'I',5:'II',12:'d',11:'f',16:'Q'}
    for k in range(n):
        f.seek(off+2+12*k); tag,typ,cnt,val=struct.unpack(bo+'HHI4s',f.read(12))
        if typ not in T: continue
        sz=struct.calcsize(T[typ])*cnt
        if sz>4: f.seek(struct.unpack(bo+'I',val)[0]); data=f.read(sz)
        else: data=val[:sz]
        if typ==2: out[tag]=data.decode('latin1'); continue
        out[tag]=struct.unpack(bo+T[typ]*cnt,data)
    return out
def geo(path):
    t=tags(path); W,H=t[256][0],t[257][0]
    keys=t.get(34735,()); kd={keys[i]:(keys[i+1],keys[i+2],keys[i+3]) for i in range(4,len(keys),4)}
    return W,H,t.get(33550),t.get(33922),kd,t.get(34736),t.get(34737)
# UTM inverse on Clarke 1866 (NAD27) or GRS80
def utm_inv(E,N,zone,a=6378206.4,f=1/294.9786982):
    k0=0.9996; e2=2*f-f*f; e1=(1-math.sqrt(1-e2))/(1+math.sqrt(1-e2)); x=E-500000; M=N/k0
    mu=M/(a*(1-e2/4-3*e2**2/64-5*e2**3/256))
    p1=mu+(3*e1/2-27*e1**3/32)*math.sin(2*mu)+(21*e1**2/16-55*e1**4/32)*math.sin(4*mu)+(151*e1**3/96)*math.sin(6*mu)+(1097*e1**4/512)*math.sin(8*mu)
    ep2=e2/(1-e2); C1=ep2*math.cos(p1)**2; T1=math.tan(p1)**2; N1=a/math.sqrt(1-e2*math.sin(p1)**2); R1=a*(1-e2)/(1-e2*math.sin(p1)**2)**1.5; D=x/(N1*k0)
    lat=p1-(N1*math.tan(p1)/R1)*(D*D/2-(5+3*T1+10*C1-4*C1*C1-9*ep2)*D**4/24+(61+90*T1+298*C1+45*T1*T1-252*ep2-3*C1*C1)*D**6/720)
    lon=(D-(1+2*T1+C1)*D**3/6+(5-2*C1+28*T1-3*C1*C1+8*ep2+24*T1*T1)*D**5/120)/math.cos(p1)
    return math.degrees(lon)+(zone*6-183), math.degrees(lat)
if __name__=='__main__':
    import sys
    for p in sys.argv[1:]: print(p, geo(p))
