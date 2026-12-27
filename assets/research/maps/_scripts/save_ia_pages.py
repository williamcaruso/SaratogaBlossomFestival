import json,gzip,urllib.request,re,os,sys,subprocess,time,hashlib,collections
ROOT='/Users/williamcaruso/Projects/saratogablossom/'
C='/private/tmp/claude-501/s/231696532773/scratchpad/reg/cache/'
OUT=ROOT+'public/archive/sources/reg/'; os.makedirs(OUT,exist_ok=True)
UA={'User-Agent':'Mozilla/5.0 (Macintosh) Chrome/126.0'}
def get(u,h={}):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={**UA,**h}),timeout=120).read()
        except Exception as e:
            err=e; time.sleep(3+4*k)
    raise err
def cached(name,fn):
    p=C+name
    if not os.path.exists(p) or os.path.getsize(p)==0:
        d=fn(); open(p,'wb').write(d); time.sleep(0.3)
    return open(p,'rb').read()
def index(i): return json.loads(gzip.decompress(cached(i+'_idx.gz',lambda:get(f'https://archive.org/download/{i}/{i}_hocr_pageindex.json.gz'))))
def hocr(i,n):
    r=index(i)[n]
    return cached(f'{i}_n{n}.hocr',lambda:get(f'https://archive.org/download/{i}/{i}_hocr.html',{'Range':f'bytes={r[2]}-{r[3]-1}'})).decode('utf8','replace')
def image(i,n):
    cached(f'{i}_n{n}.jpg',lambda:get(f'https://archive.org/download/{i}/page/leaf{n}_w2400.jpg')); return C+f'{i}_n{n}.jpg'
_sd={}
def shown(i,leaf):
    """The book reader's page number for a leaf: it skips leaves left out of the reading copy."""
    if i not in _sd:
        t=cached(i+'_sd.xml',lambda:get(f'https://archive.org/download/{i}/{i}_scandata.xml')).decode('utf8','replace')
        acc=[int(n) for n,b in re.findall(r'<page leafNum="(\d+)">(.*?)</page>',t,re.S) if 'addToAccessFormats>false' not in b]
        _sd[i]={l:k for k,l in enumerate(acc)}
    return _sd[i].get(leaf,leaf)
norm=lambda t:re.sub(r'[^a-z0-9]','',re.sub(r'&[a-z#0-9]+;','',t.lower()))
def lines(h):
    pg=re.search(r'ocr_page[^>]*bbox 0 0 (\d+) (\d+)',h); W,H=int(pg.group(1)),int(pg.group(2))
    L=[]
    for m in re.finditer(r"<span class=['\"]ocr_line['\"][^>]*title=['\"]bbox (\d+) (\d+) (\d+) (\d+)[^>]*>(.*?)(?=<span class=['\"]ocr_line|</p>)",h,re.S):
        ws=[norm(re.sub(r'<[^>]+>','',w)) for w in re.findall(r"<span class=['\"]ocrx_word['\"][^>]*>(.*?)</span>",m.group(5),re.S)]
        L.append(([int(m.group(k)) for k in (1,2,3,4)],''.join(ws)))
    return W,H,L
def locate(h,quote):
    """Return (bbox, share of the quote found) for the lines of this page that hold the quote."""
    W,H,L=lines(h)
    s=''; owner=[]
    for k,(b,t) in enumerate(L): s+=t; owner+= [k]*len(t)
    hit=set(); tot=0; got=0
    for seg in re.split(r'\.\s?\.\s?\.+|…|\[[^\]]*\]',quote):
        q=norm(seg)
        if len(q)<6: continue
        tot+=len(q)
        j=s.find(q)
        if j>=0: hit.update(owner[j:j+len(q)]); got+=len(q); continue
        # hyphenation and OCR drift: anchor on pieces
        step=18; pieces=[(o,q[o:o+step]) for o in range(0,max(1,len(q)-step+1),step)]
        pos=[(o,s.find(p)) for o,p in pieces]; pos=[(o,j) for o,j in pos if j>=0]
        if not pos: continue
        # keep pieces consistent with the commonest offset
        off=collections.Counter(round((j-o)/40) for o,j in pos).most_common(1)[0][0]
        good=[(o,j) for o,j in pos if abs(round((j-o)/40)-off)<=1]
        a=min(j for o,j in good); b=max(j for o,j in good)+step
        hit.update(owner[a:b]); got+=min(len(q),len(good)*step)
    if not hit: return None,0,(W,H)
    bs=[L[k][0] for k in hit]
    return [min(b[0] for b in bs),min(b[1] for b in bs),max(b[2] for b in bs),max(b[3] for b in bs)],got/max(1,tot),(W,H)
_bk={}
def book(i):
    if i not in _bk:
        t=gzip.decompress(cached(i+'_st.gz',lambda:get(f'https://archive.org/download/{i}/{i}_hocr_searchtext.txt.gz'))).decode('utf8','replace')
        s=[];own=[]
        for k,r in enumerate(index(i)):
            x=norm(t[r[0]:r[1]]); s.append(x); own.append((k,len(x)))
        starts=[];p=0
        for k,l in own: starts.append(p); p+=l
        _bk[i]=(''.join(s),starts)
    return _bk[i]
def findleaf(i,q,n):
    """Leaf that holds most of the quote, by the book's own text; nearest to the cited leaf wins ties."""
    import bisect
    s,starts=book(i); votes=collections.Counter()
    for seg in re.split(r'\.\s?\.\s?\.+|…|\[[^\]]*\]',q):
        x=norm(seg)
        for o in range(0,max(1,len(x)-23),24):
            p=x[o:o+24]
            if len(p)<12: continue
            js=[m.start() for m in re.finditer(re.escape(p),s)]
            if not js: continue
            j=min(js,key=lambda j:abs(bisect.bisect_right(starts,j)-1-n))
            votes[bisect.bisect_right(starts,j)-1]+=1
    return votes.most_common(1)[0][0] if votes else None
def dims(p):
    o=subprocess.run(['sips','-g','pixelWidth','-g','pixelHeight',p],capture_output=True,text=True).stdout
    return int(re.search(r'pixelWidth: (\d+)',o).group(1)),int(re.search(r'pixelHeight: (\d+)',o).group(1))
def main():
    reg=json.load(open(ROOT+'src/content/orchards.json'))
    jobs=collections.OrderedDict()
    for e in reg:
        for s in e['sources']:
            m=re.match(r'https://archive\.org/details/([^/?#]+)/page/n(\d+)',s['url'] or '')
            if m: jobs.setdefault((m.group(1),int(m.group(2))),collections.OrderedDict()).setdefault(s['quote'] or '',[]).append(e['name'])
    res=json.load(open(C+'../res.json')) if os.path.exists(C+'../res.json') else {}; log=[]
    for (i,n),quotes in jobs.items():
        try:
            for q in quotes:
                best=None
                key0=f'{i}|{n}|{q}'
                if key0 in res and res[key0]['share']>=0.6: continue
                fl=findleaf(i,q,n) if q else None
                for lf in ([fl] if fl is not None else [])+[n]:
                    bb,share,(W,H)=locate(hocr(i,lf),q) if q else (None,0,(1,1))
                    if best is None or share>best[1]: best=(bb,share,(W,H),lf)
                    if share>=0.6: break
                bb,share,(W,H),leaf=best
                src=image(i,leaf); iw,ih=dims(src)
                page=f'{i}-n{leaf}.jpg'
                if not os.path.exists(OUT+page):
                    subprocess.run(['sips','-Z','1900','-s','format','jpeg','-s','formatOptions','52',src,'--out',OUT+page],capture_output=True)
                pw,ph=dims(OUT+page)
                key=f'{i}-n{leaf}-'+hashlib.md5(q.encode()).hexdigest()[:6]
                clip=None
                if bb and share>=0.3:
                    sx,sy=iw/W,ih/H; pad=0.012*W
                    x0=max(0,int((bb[0]-pad)*sx)); x1=min(iw,int((bb[2]+pad)*sx)); y0=max(0,int((bb[1]-pad)*sy)); y1=min(ih,int((bb[3]+pad)*sy))
                    f=OUT+key+'.jpg'
                    subprocess.run(['sips','-c',str(y1-y0),str(x1-x0),'--cropOffset',str(y0),str(x0),'-s','format','jpeg','-s','formatOptions','62',src,'--out',f],capture_output=True)
                    cw,ch=dims(f)
                    if max(cw,ch)>2000: subprocess.run(['sips','-Z','2000',f],capture_output=True); cw,ch=dims(f)
                    clip=[key+'.jpg',cw,ch,round((x1-x0)*(y1-y0)/(iw*ih),2)]
                res[f'{i}|{n}|{q}']={'key':key,'leaf':leaf,'n':shown(i,leaf),'page':[page,pw,ph],'clip':clip,'share':round(share,2)}
                log.append((i,n,leaf,round(share,2),clip[3] if clip else None))
                print(i,n,leaf,round(share,2),clip[1:] if clip else 'NOCLIP',flush=True)
        except Exception as e:
            print('ERR',i,n,repr(e)[:200],flush=True)
        json.dump(res,open(C+'../res.json','w'),ensure_ascii=False,indent=0)
main()
