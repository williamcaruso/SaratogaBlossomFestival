import json,re,os,subprocess,hashlib,collections,glob
ROOT='/Users/williamcaruso/Projects/saratogablossom/'
OUT=ROOT+'public/archive/sources/reg/'; A=ROOT+'assets/research/maps/'
norm=lambda t:re.sub(r'[^a-z0-9]','',t.lower())
def dims(p):
    o=subprocess.run(['sips','-g','pixelWidth','-g','pixelHeight',p],capture_output=True,text=True).stdout
    return int(re.search(r'pixelWidth: (\d+)',o).group(1)),int(re.search(r'pixelHeight: (\d+)',o).group(1))
reg=json.load(open(ROOT+'src/content/orchards.json'))
res={}
for n in (75,87,88,113,114):
    src=glob.glob(A+f'*_sjplmaps-{n}.jpg')[0]; iw,ih=dims(src)
    page=f'brainard-sjplmaps-{n}.jpg'
    if not os.path.exists(OUT+page): subprocess.run(['sips','-Z','3000','-s','format','jpeg','-s','formatOptions','55',src,'--out',OUT+page],capture_output=True)
    pw,ph=dims(OUT+page)
    F=[f for f in json.load(open(f'ocr{n}.json'))]
    for f in F: f['n']=norm(f['t'])
    quotes=collections.OrderedDict()
    for e in reg:
        for s in e['sources']:
            if (s['url'] or '').endswith(f'sjplmaps/id/{n}') and s['quote']: quotes.setdefault(s['quote'],0)
    for q in quotes:
        qn=norm(q); grams={qn[k:k+6] for k in range(len(qn)-5)}
        hits=[]
        for f in F:
            t=f['n']
            if len(t)<7: continue
            g=[t[k:k+6] for k in range(len(t)-5)]; sc=sum(x in grams for x in g)/len(g)
            if sc>=0.6: hits.append((f,sc*len(t)))
        key=f'brainard-{n}-'+hashlib.md5(q.encode()).hexdigest()[:6]; clip=None; share=0
        if hits:
            hits.sort(key=lambda h:h[0]['y0'])
            groups=[]
            for h in hits:
                for g in groups:
                    if any(abs(h[0]['y0']-o[0]['y1'])<0.035 and abs(h[0]['x0']-o[0]['x0'])<0.2 for o in g): g.append(h); break
                else: groups.append([h])
            g=max(groups,key=lambda g:sum(s for _,s in g)); share=min(1,sum(s for _,s in g)/max(1,len(qn)))
            if share>=0.35:
                x0=min(h[0]['x0'] for h in g); x1=max(h[0]['x1'] for h in g); y0=min(h[0]['y0'] for h in g); y1=max(h[0]['y1'] for h in g)
                # widen to the column: fragments on the same rows that sit between the hits
                pad=0.008
                X0=max(0,int((x0-pad)*iw)); X1=min(iw,int((x1+pad)*iw)); Y0=max(0,int((y0-pad)*ih)); Y1=min(ih,int((y1+pad)*ih))
                f=OUT+key+'.jpg'
                subprocess.run(['sips','-c',str(Y1-Y0),str(X1-X0),'--cropOffset',str(Y0),str(X0),'-s','format','jpeg','-s','formatOptions','62',src,'--out',f],capture_output=True)
                cw,ch=dims(f)
                if max(cw,ch)>2000: subprocess.run(['sips','-Z','2000',f],capture_output=True); cw,ch=dims(f)
                clip=[key+'.jpg',cw,ch,round((X1-X0)*(Y1-Y0)/(iw*ih),3)]
        res[f'{n}|{q}']={'key':key,'page':[page,pw,ph],'clip':clip,'share':round(share,2)}
        print(n,round(share,2),clip[1:] if clip else 'NOCLIP',q[:60])
json.dump(res,open('res_br.json','w'),ensure_ascii=False,indent=0)
print(len(res),sum(1 for v in res.values() if v['clip']))
