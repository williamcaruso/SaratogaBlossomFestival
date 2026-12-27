"""Merge traced parcel outlines (result.json from a tracing pass) into src/content/orchard-outlines.json.
usage: python3 -I merge_outlines.py <map year> <result.json>"""
import json,sys
year,src=sys.argv[1],sys.argv[2]
out='src/content/orchard-outlines.json'; o=json.load(open(out))
names={x['name'] for x in json.load(open('src/content/orchards.json'))}
n=0
for r in json.load(open(src)):
    if r['status']!='traced' or r.get('confidence')=='low' or len(r.get('ring',[]))<4: continue
    assert r['name'] in names, r['name']
    o[r['name']]={'map':year,'label':(r.get('label_on_map') or '').strip(),'ring':[[round(a,6),round(b,6)] for a,b in r['ring']]}; n+=1
json.dump(o,open(out,'w'),ensure_ascii=False,separators=(',',':')); print(n,'added;',len(o),'total')
