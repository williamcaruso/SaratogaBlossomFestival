import json,math,os,re,subprocess,sys,urllib.request,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from gt import geo,utm_inv
ROOT='/Users/williamcaruso/Projects/saratogablossom/'; OUT=ROOT+'public/archive/maps/topo/'; os.makedirs(OUT,exist_ok=True)
REG=(-122.17,37.20,-121.93,37.345)            # west, south, east, north (WGS84)
SHIFT=(-0.00106,-0.00007)                     # NAD27 -> WGS84 here (lon, lat)
A=6378206.4; F=1/294.9786982; E2=2*F-F*F
def M(phi):
    e2=E2; return A*((1-e2/4-3*e2**2/64-5*e2**3/256)*phi-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*phi)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*phi)-(35*e2**3/3072)*math.sin(6*phi))
def poly_fwd(lon,lat,lon0,lat0=0):
    phi=math.radians(lat); lam=math.radians(lon-lon0); N=A/math.sqrt(1-E2*math.sin(phi)**2); Ee=lam*math.sin(phi); cot=1/math.tan(phi)
    return N*cot*math.sin(Ee), M(phi)-M(math.radians(lat0))+N*cot*(1-math.cos(Ee))
def utm_fwd(lon,lat,zone): return tm_fwd(lon,lat,zone*6-183,0,0.9996,500000,0)
def tm_fwd(lon,lat,lon0,lat0,k0,fe,fn):
    x,y=_tm(lon,lat,lon0,k0); return x-500000+fe, y-k0*M(math.radians(lat0))+fn
def _tm(lon,lat,lon0,k0):
    phi=math.radians(lat); lam=math.radians(lon-lon0); e2=E2; ep2=e2/(1-e2)
    N=A/math.sqrt(1-e2*math.sin(phi)**2); T=math.tan(phi)**2; C=ep2*math.cos(phi)**2; a_=lam*math.cos(phi)
    x=k0*N*(a_+(1-T+C)*a_**3/6+(5-18*T+T*T+72*C-58*ep2)*a_**5/120)+500000
    y=k0*(M(phi)+N*math.tan(phi)*(a_*a_/2+(5-T+9*C+4*C*C)*a_**4/24+(61-58*T+T*T+600*C-330*ep2)*a_**6/720))
    return x,y
class Sheet:
    def __init__(s,tif):
        s.W,s.H,sc,tp,kd,dbl,asc=geo(tif); s.sx,s.sy=sc[0],sc[1]; s.i0,s.j0,s.x0,s.y0=tp[0],tp[1],tp[3],tp[4]
        ct=kd.get(3075,(0,0,0))[2]; pcs=kd.get(3072,(0,0,0))[2]
        assert kd.get(2048,(0,0,0))[2] in (4267,) or 'NAD27' in (asc or ''),('datum',kd.get(2048),asc)
        if ct==22:
            lon0=dbl[kd[3080][2]] if 3080 in kd else dbl[kd[3088][2]]; lat0=dbl[kd[3081][2]] if 3081 in kd else 0
            fe=dbl[kd[3082][2]] if 3082 in kd else 0; fn=dbl[kd[3083][2]] if 3083 in kd else 0
            s.fwd=lambda lo,la:tuple(map(sum,zip(poly_fwd(lo,la,lon0,lat0),(fe,fn)))); s.kind='polyconic'
        elif ct==1:
            g=lambda k,d=0:dbl[kd[k][2]] if k in kd else d
            lon0=g(3080,g(3088)); lat0=g(3081,0); k0=g(3092,1); fe=g(3082,0); fn=g(3083,0)
            s.fwd=lambda lo,la:tm_fwd(lo,la,lon0,lat0,k0,fe,fn); s.kind='tm'
        elif 26703<=pcs<=26722: s.fwd=lambda lo,la:utm_fwd(lo,la,pcs-26700); s.kind='utm'
        else: raise SystemExit(f'projection {ct} {pcs} {asc} not handled: {tif}')
    def px(s,lon,lat):                           # WGS84 -> pixel
        x,y=s.fwd(lon-SHIFT[0],lat-SHIFT[1]); return s.i0+(x-s.x0)/s.sx, s.j0+(s.y0-y)/s.sy
    def ll(s,i,j):                               # pixel -> WGS84, by Newton on px()
        lo,la=-122.05,37.27
        for _ in range(30):
            a=s.px(lo,la); b=s.px(lo+1e-4,la); c=s.px(lo,la+1e-4)
            J=[[(b[0]-a[0])/1e-4,(c[0]-a[0])/1e-4],[(b[1]-a[1])/1e-4,(c[1]-a[1])/1e-4]]; d=J[0][0]*J[1][1]-J[0][1]*J[1][0]
            ex,ey=i-a[0],j-a[1]; lo+=(ex*J[1][1]-ey*J[0][1])/d; la+=(ey*J[0][0]-ex*J[1][0])/d
        return round(lo,6),round(la,6)
def dims(p):
    o=subprocess.run(['sips','-g','pixelWidth','-g','pixelHeight',p],capture_output=True,text=True).stdout
    return int(re.search(r'pixelWidth: (\d+)',o).group(1)),int(re.search(r'pixelHeight: (\d+)',o).group(1))
def part(row,tag,maxpx=2400):
    name=row['name']; tif=f'tif/{name}.tif'; os.makedirs('tif',exist_ok=True)
    if not os.path.exists(tif) or os.path.getsize(tif)<1e6:
        u='https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/GeoTIFF/CA/'+name.replace('_Palo_Alto','_Palo%20Alto').replace('_San_Jose_West','_San%20Jose%20West').replace('_San_Jose_','_San%20Jose_').replace('_Los_Gatos','_Los%20Gatos').replace('_Castle_Rock_Ridge','_Castle%20Rock%20Ridge').replace('_Mindego_Hill','_Mindego%20Hill').replace('_Big_Basin','_Big%20Basin').replace('_Santa_Cruz','_Santa%20Cruz').replace('_New_Almaden','_New%20Almaden')+'_geo.tif'
        subprocess.run(['curl','-sL','--max-time','600','-A','map-research/1.0','-o',tif,u])
    s=Sheet(tif); w,so,e,n=row['bb']                      # neatline, NAD27
    w,e=w+SHIFT[0],e+SHIFT[0]; so,n=so+SHIFT[1],n+SHIFT[1]
    w,so,e,n=max(w,REG[0]),max(so,REG[1]),min(e,REG[2]),min(n,REG[3])
    if e-w<0.004 or n-so<0.004: return None
    tl,tr,br,bl=s.px(w,n),s.px(e,n),s.px(e,so),s.px(w,so)
    x0=math.ceil(max(tl[0],bl[0])); x1=math.floor(min(tr[0],br[0])); y0=math.ceil(max(tl[1],tr[1])); y1=math.floor(min(bl[1],br[1]))
    x0,y0=max(0,x0),max(0,y0); x1,y1=min(s.W,x1),min(s.H,y1)
    out=f"{tag}-{row['quad'].lower().replace(' ','-')}.jpg"
    subprocess.run(['sips','-c',str(y1-y0),str(x1-x0),'--cropOffset',str(y0),str(x0),'-s','format','jpeg','-s','formatOptions','58',tif,'--out',OUT+out],capture_output=True)
    if max(x1-x0,y1-y0)>maxpx: subprocess.run(['sips','-Z',str(maxpx),OUT+out],capture_output=True)
    pw,ph=dims(OUT+out)
    return {'src':'/archive/maps/topo/'+out,'w':pw,'h':ph,'corners':[list(s.ll(x0,y0)),list(s.ll(x1,y0)),list(s.ll(x1,y1)),list(s.ll(x0,y1))],'sheet':f"{row['quad']} 1:{row['scale']:,}, {'/'.join(row['dates'])}",'proj':s.kind,'id':row['id']}
if __name__=='__main__':
    rows=json.load(open('sheets.json'))
    def pick(q,sc,dates):
        c=[r for r in rows if r['quad']==q and r['scale']==sc and '/'.join(r['dates'])==dates]
        c.sort(key=lambda r:(r['wt']!='Y',r['id'])); assert c,(q,sc,dates); return c[0]
    ERAS=json.load(open('eras.json')); res={}
    for era in ERAS:
        if len(sys.argv)>1 and era['id'] not in sys.argv[1:]: continue
        parts=[]
        for q,sc,d in era['sheets']:
            p=part(pick(q,sc,d),era['id']); 
            if p: parts.append(p); print(era['id'],p['sheet'],p['w'],p['h'],p['proj'],p['corners'][0],p['corners'][2],flush=True)
        res[era['id']]={**{k:v for k,v in era.items() if k!='sheets'},'parts':parts}
        old=json.load(open('topo_result.json')) if os.path.exists('topo_result.json') else {}
        old[era['id']]=res[era['id']]; json.dump(old,open('topo_result.json','w'),indent=1)
    old=json.load(open('topo_result.json')) if os.path.exists('topo_result.json') else {}
    old.update(res); json.dump(old,open('topo_result.json','w'),indent=1)
