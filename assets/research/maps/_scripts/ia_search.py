import gzip,json,sys,re,bisect
W='/Users/williamcaruso/Projects/saratogablossom/assets/research/maps/_work/'
def load(id):
    t=gzip.open(W+id+'_hocr_searchtext.txt.gz','rb').read()
    idx=json.loads(gzip.open(W+id+'_hocr_pageindex.json.gz').read())
    starts=[p[0] for p in idx]
    return t,starts
def leaf(starts,off): return bisect.bisect_right(starts,off)-1
if __name__=='__main__':
    id=sys.argv[1]; pat=sys.argv[2]; ctx=int(sys.argv[3]) if len(sys.argv)>3 else 200
    req=sys.argv[4] if len(sys.argv)>4 else None
    t,starts=load(id)
    last=-10**9
    for m in re.finditer(re.sub(' +',lambda m:'\\s+',pat).encode(),t,flags=re.I):
        if m.start()-last<ctx: continue
        s=t[max(0,m.start()-ctx):m.end()+ctx].decode('utf8','replace')
        if req and not re.search(req,s,re.I): continue
        last=m.start()
        print('[leaf %d]'%leaf(starts,m.start()), re.sub(r'\s+',' ',s)); print()
