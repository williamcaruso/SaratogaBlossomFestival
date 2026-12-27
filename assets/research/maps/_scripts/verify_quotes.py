import json,re,sys
sys.path.insert(0,'/Users/williamcaruso/Projects/saratogablossom/assets/research/maps/_scripts')
from ia_search import load,leaf
P='/Users/williamcaruso/Projects/saratogablossom/assets/research/maps/registry.json'
R=json.load(open(P)); T={}
def rx(words):
    return r'\s+'.join(r'(?:-?\s+)?'.join(re.escape(c) for c in w) for w in words)
bad=0;fixed=0
for e in R:
    for s in e['sources']:
        if not s['ia_id']: continue
        if s['ia_id'] not in T: T[s['ia_id']]=load(s['ia_id'])
        t,starts=T[s['ia_id']]
        words=s['quote'].replace('\u201c','"').split()
        m=re.search(rx(words).encode(),t)
        if m:
            lf=leaf(starts,m.start())
            if lf!=s['leaf']: print('LEAF FIX',e['name'][:30],s['leaf'],'->',lf); s['leaf']=lf; s['url']=re.sub(r'/n\d+$','/n%d'%lf,s['url']); fixed+=1
        else:
            m2=re.search(rx(words[:4]).encode(),t)
            print('NOT VERBATIM:',e['name'][:30],'| leaf',s['leaf'],'|',s['quote'][:70],'| head found at leaf',leaf(starts,m2.start()) if m2 else None)
            if m2: print('    OCR:',re.sub(r'\s+',' ',t[m2.start():m2.start()+len(s['quote'])+60].decode('utf8','replace')))
            bad+=1
json.dump(R,open(P,'w'),indent=1,ensure_ascii=False)
print('bad',bad,'fixed',fixed)
