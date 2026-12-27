# Fetch an IIIF region as PNG tiles and stitch into one PNG (pure python). Usage: base x y w h out.png [tile]
import sys,zlib,struct,subprocess,os,tempfile
def fetch(url):
    r=subprocess.run(['curl','-sL','-A','Mozilla/5.0 (research-bot)','--max-time','120',url],capture_output=True)
    return r.stdout
def decode(png):
    assert png[:8]==b'\x89PNG\r\n\x1a\n', png[:60]
    pos=8; idat=b''; plte=None
    while pos<len(png):
        ln,=struct.unpack('>I',png[pos:pos+4]); typ=png[pos+4:pos+8]; data=png[pos+8:pos+8+ln]; pos+=12+ln
        if typ==b'IHDR': w,h,bd,ct,_,_,il=struct.unpack('>IIBBBBB',data)
        elif typ==b'IDAT': idat+=data
        elif typ==b'PLTE': plte=data
    assert bd==8 and il==0, (bd,ct,il)
    ch={0:1,2:3,3:1,4:2,6:4}[ct]
    raw=zlib.decompress(idat); stride=w*ch; out=[]; prev=bytearray(stride); p=0
    for y in range(h):
        f=raw[p]; line=bytearray(raw[p+1:p+1+stride]); p+=1+stride
        if f==1:
            for i in range(ch,stride): line[i]=(line[i]+line[i-ch])&255
        elif f==2:
            for i in range(stride): line[i]=(line[i]+prev[i])&255
        elif f==3:
            for i in range(stride):
                a=line[i-ch] if i>=ch else 0
                line[i]=(line[i]+((a+prev[i])>>1))&255
        elif f==4:
            for i in range(stride):
                a=line[i-ch] if i>=ch else 0; b=prev[i]; c=prev[i-ch] if i>=ch else 0
                pa=abs(b-c); pb=abs(a-c); pc=abs(a+b-2*c)
                pr=a if (pa<=pb and pa<=pc) else (b if pb<=pc else c)
                line[i]=(line[i]+pr)&255
        prev=line
        # to RGB
        if ct==2: rgb=line
        elif ct==6: rgb=bytearray(w*3); rgb[0::3]=line[0::4]; rgb[1::3]=line[1::4]; rgb[2::3]=line[2::4]
        elif ct==0: rgb=bytearray(w*3); rgb[0::3]=line; rgb[1::3]=line; rgb[2::3]=line
        elif ct==4: g=line[0::2]; rgb=bytearray(w*3); rgb[0::3]=g; rgb[1::3]=g; rgb[2::3]=g
        elif ct==3:
            rgb=bytearray(w*3)
            for i,v in enumerate(line): rgb[3*i:3*i+3]=plte[3*v:3*v+3]
        out.append(bytes(rgb))
    return w,h,out
def main():
    base,x0,y0,W,H,outp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),sys.argv[6]
    T=int(sys.argv[7]) if len(sys.argv)>7 else 1024
    rows=[bytearray(W*3) for _ in range(H)]
    for ty in range(0,H,T):
        for tx in range(0,W,T):
            tw=min(T,W-tx); th=min(T,H-ty)
            url='%s/%d,%d,%d,%d/full/0/default.png'%(base,x0+tx,y0+ty,tw,th)
            for attempt in range(3):
                try:
                    w,h,lines=decode(fetch(url)); break
                except Exception as e:
                    err=e
            else: raise SystemExit('fail %s %r'%(url,err))
            assert (w,h)==(tw,th),(w,h,tw,th)
            for j,l in enumerate(lines): rows[ty+j][tx*3:(tx+tw)*3]=l
            sys.stderr.write('.'); sys.stderr.flush()
    def chunk(t,d): return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
    raw=b''.join(b'\x00'+bytes(r) for r in rows)
    open(outp,'wb').write(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',W,H,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(raw,1))+chunk(b'IEND',b''))
main()
