import sys,re
sys.path.insert(0,'/Users/williamcaruso/Projects/saratogablossom/assets/research/maps/_scripts')
from ia_search import load,leaf
id=sys.argv[1]; t,starts=load(id)
for spec in sys.argv[2:]:
    pat,b,a=spec.split('|'); 
    m=re.search("\\s+".join(re.escape(w) for w in pat.split()).encode(),t)
    if not m: print('NOTFOUND',pat); continue
    s=t[max(0,m.start()-int(b)):m.end()+int(a)].decode('utf8','replace')
    hd=re.findall(rb'([A-Z][A-Z\.\s,\']{6,60}\.\s?(?:\xe2\x80\x94|-))',t[max(0,m.start()-9000):m.start()]); print('HEADER:',hd[-1].decode('utf8','replace').replace('\n',' ') if hd else None)
    print('### [leaf %d..%d] %s'%(leaf(starts,m.start()-int(b)),leaf(starts,m.end()+int(a)),pat)); print(re.sub(r'\s+',' ',s)); print()
