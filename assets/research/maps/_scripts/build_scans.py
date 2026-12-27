"""Attach our saved copies to the registry's citations.
Reads the results of the page-saving runs (scratch res.json / res_br.json) and writes
src/content/orchard-scans.json plus a `scan` key on each source in orchards.json.
Run with: python3 -I build_scans.py <dir holding res.json and res_br.json>"""
import json,re,sys,os
ROOT='/Users/williamcaruso/Projects/saratogablossom/'
S=sys.argv[1].rstrip('/')+'/'
ia=json.load(open(S+'res.json')); br=json.load(open(S+'res_br.json'))
MAPS={  # cited sheet -> our web copy in public/archive/maps
 'sjplmaps/id/78':('maps/1885-brainard-vicinity.jpg','brainard-78'),'sjplmaps/id/74':('maps/1885-brainard-los-gatos.jpg','brainard-74'),
 'sjplmaps/id/89':('maps/1886-brainard-quito.jpg','brainard-89'),'sjplmaps/id/115':('maps/1888-brainard-saratoga-park.jpg','brainard-115'),
 'loc.gov/item/2012592102':('maps/1890-herrmann.jpg','herrmann-1890'),'purl.stanford.edu/xy392gj7445':('maps/1914-mcmillan.jpg','mcmillan-1914')}
import subprocess
def dims(p):
    o=subprocess.run(['sips','-g','pixelWidth','-g','pixelHeight',p],capture_output=True,text=True).stdout
    return int(re.search(r'pixelWidth: (\d+)',o).group(1)),int(re.search(r'pixelHeight: (\d+)',o).group(1))
for k,(f,_) in list(MAPS.items()):
    p=ROOT+'public/archive/'+f
    assert os.path.exists(p),p
    MAPS[k]=(f,_)+dims(p)
byq={(k.split('|',2)[0],k.split('|',2)[2]):v for k,v in ia.items()}
reg=json.load(open(ROOT+'src/content/orchards.json')); scans={}; n=0; fixed=0
for e in reg:
    for s in e['sources']:
        s.pop('scan',None); u=s['url'] or ''; q=s['quote'] or ''
        m=re.match(r'https://archive\.org/details/([^/?#]+)/page/n(\d+)',u)
        if m:
            r=byq.get((m.group(1),q))   # by book and quote: the page number in the link may already be corrected
            if not r: continue
            if r['share']>=0.6 and r['n']!=int(m.group(2)):
                s['url']=f"https://archive.org/details/{m.group(1)}/page/n{r['n']}"; fixed+=1
            x={'page':['sources/reg/'+r['page'][0],r['page'][1],r['page'][2]]}
            if r['clip'] and r['share']>=0.6 and r['clip'][3]<=0.45: x['clip']=['sources/reg/'+r['clip'][0],r['clip'][1],r['clip'][2]]
            elif r['share']<0.6: continue   # the page we hold may not be the page quoted
            scans[r['key']]=x; s['scan']=r['key']; n+=1; continue
        m=re.search(r'sjplmaps/id/(\d+)$',u)
        if m and f'{m.group(1)}|{q}' in br:
            r=br[f'{m.group(1)}|{q}']; x={'page':['sources/reg/'+r['page'][0],r['page'][1],r['page'][2]]}
            if r['clip']: x['clip']=['sources/reg/'+r['clip'][0],r['clip'][1],r['clip'][2]]
            scans[r['key']]=x; s['scan']=r['key']; n+=1; continue
        for k,(f,key,w,h) in MAPS.items():
            if k in u: scans[key]={'page':[f,w,h]}; s['scan']=key; n+=1; break
json.dump(reg,open(ROOT+'src/content/orchards.json','w'),ensure_ascii=False,indent=1)
json.dump(scans,open(ROOT+'src/content/orchard-scans.json','w'),ensure_ascii=False,separators=(',',':'))
tot=sum(len(e['sources']) for e in reg)
print(n,'of',tot,'citations have a saved copy;',len(scans),'copies;',fixed,'page links corrected')
used={v[k][0].split('/')[-1] for v in scans.values() for k in v}
junk=[f for f in os.listdir(ROOT+'public/archive/sources/reg') if f not in used]
print(len(junk),'unused files in sources/reg')
if '--prune' in sys.argv:
    for f in junk: os.remove(ROOT+'public/archive/sources/reg/'+f)
