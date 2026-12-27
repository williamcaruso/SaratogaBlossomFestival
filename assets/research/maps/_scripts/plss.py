import json,math
F=json.load(open('/private/tmp/claude-501/s/231696532773/scratchpad/gis/plss.json'))['features']
def sec(t,r,n):
    pid=f'CA21{t:03d}0S{r:03d}0W0'
    for f in F:
        p=f['properties']
        if p['PLSSID']==pid and p['FRSTDIVNO']==f'{n:02d}':
            g=f['geometry']; c=g['coordinates'][0] if g['type']=='Polygon' else g['coordinates'][0][0]
            return c
    return None
def corner(*secs):
    """point shared by the given (t,r,n) sections: vertex of the first closest to all others"""
    polys=[sec(*s) for s in secs]; polys=[p for p in polys if p]
    best=None
    for v in polys[0]:
        d=sum(min(math.hypot((v[0]-w[0])*88,(v[1]-w[1])*111) for w in p) for p in polys[1:])
        if best is None or d<best[0]: best=(d,v)
    return best[1],best[0],len(polys)
if __name__=='__main__':
    import collections
    print(collections.Counter(f['properties']['PLSSID'] for f in F))
    for name,s in [('A',[(8,2,12),(8,1,7),(8,2,13),(8,1,18)]),('B',[(8,2,11),(8,2,12),(8,2,14),(8,2,13)]),('C',[(8,2,10),(8,2,11),(8,2,15),(8,2,14)]),('D',[(8,2,12),(8,1,7),(8,2,13)]),('E',[(8,2,2),(8,2,11),(8,2,12)]),('F',[(8,2,3),(8,2,2),(8,2,10),(8,2,11)])]:
        print(name,corner(*s))
    c=sec(8,2,12); print('sec12 bbox',min(x[0] for x in c),max(x[0] for x in c),min(x[1] for x in c),max(x[1] for x in c))
