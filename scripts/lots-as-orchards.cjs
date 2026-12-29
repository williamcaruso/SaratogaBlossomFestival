/**
 * Was each of today's lots an orchard? Reads the orchard symbol (rows of green
 * dots) off the USGS sheets in public/archive/maps/topo and writes one letter
 * per lot outline, in the order of lots-today.json, to lots-land.json.
 * Also writes the owners' parcels read by hand off the 1914 county map.
 * Run: node scripts/lots-as-orchards.cjs
 */
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
const R=path.join(__dirname,'..')+'/';
const SV=JSON.parse(fs.readFileSync(R+'src/content/overlays-survey.json'));
// green-ness: how far blue falls below green, only where red is not dominant (contours are brown/red)
async function sheet(p){const {data,info}=await sharp(R+'public'+p.src).removeAlpha().raw().toBuffer({resolveWithObject:true});const W=info.width,H=info.height,g=new Float32Array(W*H);
 for(let i=0;i<W*H;i++){const r=data[3*i],G=data[3*i+1],b=data[3*i+2];g[i]=Math.max(0,G-b)*(r-G>28?0:1);}
 return {W,H,g,data,c:p.corners};}
const toPx=(s,lon,lat)=>{const [a,b,,d]=s.c;const ux=b[0]-a[0],uy=b[1]-a[1],vx=d[0]-a[0],vy=d[1]-a[1],px=lon-a[0],py=lat-a[1],k=ux*vy-uy*vx;return[(px*vy-py*vx)/k*s.W,(ux*py-uy*px)/k*s.H];};
const integ=(W,H,f)=>{const I=new Float64Array((W+1)*(H+1));for(let y=0;y<H;y++){let r=0;for(let x=0;x<W;x++){r+=f(x,y);I[(y+1)*(W+1)+x+1]=I[y*(W+1)+x+1]+r;}}return I;};
const box=(I,W,H,x,y,h)=>{const a=Math.max(0,x-h),b=Math.max(0,y-h),c=Math.min(W,x+h+1),d=Math.min(H,y+h+1),K=W+1;return(I[d*K+c]-I[b*K+c]-I[d*K+a]+I[b*K+a])/((c-a)*(d-b));};
async function classify(p,y){const s=await sheet(p);const {W,H,g,data}=s;const min=y<1965?9:3,wood=y<1965?95:60;
 const d=(lx,ly)=>integ(W,H,(x,y)=>Math.abs(g[y*W+x]-g[Math.min(H-1,y+ly)*W+Math.min(W-1,x+lx)]));
 const sets=[[3,[6,7],11],[6,[12,13],16]].map(([a,b,h])=>({h,hx:d(a,0),hy:d(0,a),px:b.map(l=>d(l,0)),py:b.map(l=>d(0,l))}));
 const M=integ(W,H,(x,y)=>g[y*W+x]);
 const T=integ(W,H,(x,y)=>{const i=3*(y*W+x),r=data[i],G=data[i+1],b=data[i+2];return (Math.min(r,b)-G>18)||(r-G>35&&r>190&&Math.abs(G-b)<50&&r-b>25)?1:0;});
 const D1=d(4,4),D2=integ(W,H,(x,y)=>Math.abs(g[y*W+x]-g[Math.max(0,y-4)*W+Math.min(W-1,x+4)]));
 const st=4,gw=W>>2,gh=H>>2,out=new Uint8Array(gw*gh);
 for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const x=i*st+2,yy=j*st+2;let c=0;
  for(const q of /los-gatos|san-jose-west/.test(p.src)?sets:sets.slice(0,1)){const b=I=>box(I,W,H,x,yy,q.h);const ax=b(q.hx),ay=b(q.hy);const rx=Math.min(...q.px.map(b))/ax,ry=Math.min(...q.py.map(b))/ay;if(ax>min&&ay>min&&Math.max(rx,ry)<.93&&rx+ry<1.6)c=1;}
  // tilted dots on the larger-dotted sheets: strong contrast at half a dot spacing, in every direction, for the ink there is
  if(!c&&/los-gatos|san-jose-west/.test(p.src)){const q=sets[1],m=box(M,W,H,x,yy,16),b=I=>box(I,W,H,x,yy,16);if(m>(y<1965?22:8)&&Math.min(b(q.hx),b(q.hy),b(D1),b(D2))/m>.68)c=1;}
  if(!c){const m=box(M,W,H,x,yy,11);c=box(T,W,H,x,yy,11)>.45?4:m>wood*.62?2:0;}
  out[j*gw+i]=c;}
 return {gw,gh,out,s};}
const YEARS=[1953,1961,1968,1973];
// [lettering on the 1914 map, acres printed (0 if none), corners in pixels of 1914-mcmillan.jpg]
const OWNERS=[
["Frank Lawlor 160",160,[428,52,808,45,806,385,428,408]],
["J. P. Corpstein 40",40,[808,42,1148,35,1150,120,808,125]],
["L. Corpstein 40",40,[808,125,1150,120,1150,205,808,211]],
["J. Corpstein 40",40,[808,211,1150,205,1150,290,806,297]],
["A. Cor. 40",40,[806,297,1150,290,1150,373,806,385]],
["S. A. McNear 50.0",50,[965,382,1150,373,1155,565,820,572,865,520,950,430]],
["W. Alexander 203",203,[57,775,805,758,805,932,52,945]],
["P. M. C. Co 80",80,[52,945,425,938,425,1118,45,1125]],
["P. M. C. Co 80",80,[425,938,808,935,802,1110,425,1115]],
["Paul Masson Champ. Co 160",160,[52,1122,425,1118,425,1470,50,1470]],
["J. W. Spitzer 64",64,[68,595,260,590,428,585,470,680,320,742,318,765,68,772]],
["L. J. 54.2",54.2,[72,418,410,410,385,490,380,540,240,590,68,592]],
["L. J. B.",0,[420,406,515,404,442,570,423,572,403,547,385,523,384,492,390,454,407,420]],
["M. E. & H. E. Sage",0,[808,935,1148,925,1148,1110,802,1110]],
["H. Hagen 20",20,[1028,800,1148,798,1148,922,1028,924]],
["Mrs. F. Shay 38",38,[812,835,1027,745,1028,924,808,930]],
["Mrs. S. Stevens 49.1",49.1,[1155,645,1325,645,1328,690,1520,695,1520,712,1270,805,1240,760,1155,710]],
["E. C. W. 16",16,[1155,562,1285,562,1285,642,1155,642]],
["E. C. W. 16",16,[1285,562,1520,562,1520,608,1285,606]],
["G. W. S. 19",19,[1155,270,1302,212,1302,333,1155,333]],
["E. S. Gloyd 30.5",30.5,[1155,335,1345,333,1342,458,1290,460,1270,478,1155,482]],
["F. McGuire 26",26,[1302,215,1520,130,1520,250,1350,250,1345,330,1302,333]],
["W. Herrold 26.5",26.5,[1527,207,1870,207,1870,270,1527,272]],
["Mrs. M. Spangler 78.5",78.5,[1870,118,2190,282,2170,350,2150,385,1870,387]],
["H. Hansen 45",45,[2350,60,2480,140,2240,330,2200,295,2215,235,2230,190]],
["N. C. Cunningham 40",40,[2475,175,2667,335,2667,428,2595,445,2412,240]],
["R. C. Hagg. 22.3",22.3,[1745,472,1870,472,1870,610,1745,610]],
["J. W. 20",20,[1530,470,1635,470,1635,610,1530,610]],
["Mrs. K. 19",19,[1635,470,1745,472,1745,610,1635,610]],
["A. J. Hogg 26.06",26.06,[1985,745,2220,745,2220,838,1985,835]],
["J. Butler 15",15,[1985,835,2220,838,2220,892,1985,890]],
["F. Church 11",11,[1985,890,2220,892,2220,930,1985,927]],
["F. D. S. 15",15,[2385,855,2510,855,2505,950,2350,948]],
["M. D. 11",11,[2510,748,2550,748,2553,935,2510,952]],
["F. G. 10",10,[2550,748,2592,748,2592,918,2553,935]],
["H. G. L. 13",13,[2458,952,2512,952,2510,1118,2455,1118]],
["W. H. 28",28,[2670,285,3000,310,3000,370,2670,345]],
["R. Lovick 30",30,[2237,1300,2418,1302,2418,1442,2237,1435]],
["J. Lake 17",17,[2015,1235,2125,1235,2128,1370,2015,1370]],
["H. C. 15.2",15.2,[2125,1235,2218,1235,2218,1372,2128,1370]],
["G. B. W. 17.5",17.5,[1965,1370,2090,1370,2090,1468,1935,1468]],
["E. S. W.",0,[2100,1372,2218,1372,2218,1468,2100,1468]],
["Kulin & Fay 80",80,[2240,1488,2418,1488,2422,1820,2350,1800,2240,1730]],
["Robt. Tibbits 80",80,[2420,1488,2605,1488,2607,1835,2422,1830]],
["P. G. 12",12,[2675,1278,2770,1282,2770,1345,2715,1405,2672,1400]],
["A. C. Fowler 20",20,[2828,1320,2970,1320,2950,1445,2828,1448]],
["W. C. A. 20",20,[2710,1400,2770,1340,2828,1340,2828,1475,2707,1475]],
["J. L. 35",35,[1970,1488,2218,1488,2218,1710]],
["James Phelan 80",80,[1505,1850,1685,1850,1690,2222,1505,2225]],
["G. W. Hume 80",80,[1685,1850,1872,1850,1870,2220,1690,2222]],
["G. W. Hume Co",0,[1505,2225,1870,2222,1870,2395,1505,2390]],
["A. B. 25",25,[802,1112,855,1112,865,1400,795,1400]],
["A. B. 23.1",23.1,[855,1112,922,1112,925,1395,865,1400]],
["Saratoga Farming Co. 60",60,[922,1112,1148,1112,1148,1260,1030,1330,925,1390]],
["K. F. Doyle 18.5",18.5,[1155,1335,1255,1335,1222,1475,1152,1475]],
["Saratoga Gravel Co. 57.45",57.45,[792,1475,1148,1477,1148,1560,1040,1585,975,1660,792,1660]],
["Pen. R. R. Co. 160",160,[425,1472,792,1473,792,1842,425,1845]],
["A. St. John 40",40,[250,1658,430,1655,428,1842,250,1840]],
["Est. Margt. Enright 120",120,[50,1472,425,1472,425,1655,250,1658,250,1840,55,1842]],
["F. Taudt 160",160,[65,1842,425,1845,425,2208,60,2205]],
["Peninsular R. R. Co. 175.4",175.4,[425,1845,792,1845,795,2210,425,2208]],
["R. E. Knapp",0,[975,1660,1148,1660,1148,1842,970,1842]],
["Loretta B. Hart 80",80,[795,1845,975,1845,975,2210,795,2210]],
["W. F. Lewis 80",80,[975,1845,1148,1845,1148,2210,975,2210]],
["Sisters Notre Dame",0,[1148,1848,1335,1848,1370,1885,1315,2035,1148,2035]],
["Boys Outing Farm 80",80,[1148,2035,1500,2038,1500,2220,1148,2215]],
["Mary C. Kitteridge 65",65,[1148,1600,1480,1600,1460,1720,1370,1730,1330,1845,1148,1845]],
["S. of Notre Dame 50",50,[1148,1480,1500,1482,1500,1595,1148,1598]],
["P. Albino 40",40,[1328,2218,1500,2220,1500,2392,1328,2392]],
];
(async()=>{
 const m=await sharp(R+'public/archive/maps/1914-mcmillan.jpg').metadata();
 const c=[[-122.070197,37.279141],[-121.995019,37.279269],[-121.994198,37.230892],[-122.069375,37.230764]];
 const at=(x,y)=>{const u=x/m.width,v=y/m.height;return[0,1].map(k=>+(c[0][k]*(1-u)*(1-v)+c[1][k]*u*(1-v)+c[2][k]*u*v+c[3][k]*(1-u)*v).toFixed(5));};
 const acres=(r)=>{let A=0;for(let i=0;i<r.length;i++){const [a,b]=r[i],[d,e]=r[(i+1)%r.length];A+=(a*e-d*b);}return Math.abs(A)/2*88640*110990/4046.86;};
 const owners=[];for(const [label,ac,p] of OWNERS){const ring=[];for(let i=0;i<p.length;i+=2)ring.push(at(p[i],p[i+1]));const got=acres(ring),off=ac?got/ac-1:0;
  if(Math.abs(off)>.25){console.log('dropped',label,got.toFixed(1));continue;}owners.push({label,ring:[...ring,ring[0]]});}
 console.log(owners.length,'parcels of 1914');
 const rings=JSON.parse(fs.readFileSync(R+'public/archive/maps/lots-today.json')).features.flatMap(f=>f.geometry.coordinates);
 const by={};
 await Promise.all(YEARS.map(async y=>{const sh=await Promise.all(SV.find(o=>o.year===String(y)).parts.map(p=>classify(p,y)));
  by[y]=rings.map(r=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const [a,b] of r){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b);}
   const inside=(X,Y)=>{let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>Y)!==(d>Y)&&X<(c-a)*(Y-b)/(d-b)+a)k=!k;}return k;};
   const n=[0,0,0,0,0];let t=0;const step=Math.max(.0001,Math.max(x1-x0,y1-y0)/24);
   const test=(X,Y)=>{for(const s of sh){const [px,py]=toPx(s.s,X,Y);if(px>=0&&py>=0&&px<s.s.W&&py<s.s.H){n[s.out[Math.min(s.gh-1,py>>2)*s.gw+Math.min(s.gw-1,px>>2)]]++;t++;return;}}};
   for(let X=x0+step/2;X<x1;X+=step)for(let Y=y0+step/2;Y<y1;Y+=step)if(inside(X,Y))test(X,Y);
   if(!t)test((x0+x1)/2,(y0+y1)/2);if(!t)return'-';const f=n.map(v=>v/t);return f[1]>=.5?'o':f[4]>=.5?'b':f[1]>=.12?'e':f[2]>=.5?'w':'n';}).join('');}));
 // How far through the surveys the orchard lasts: 0 none in 1953, else the index (1-4) of the last sheet that shows it without a gap.
 let last='';for(let i=0;i<rings.length;i++){let k=0;if('oe'.includes(by[1953][i])){k=1;while(k<YEARS.length&&'oe'.includes(by[YEARS[k]][i]))k++;}last+=k;}
 const seen=new Set(),n=YEARS.map(()=>0),g={};let total=0;rings.forEach((r,i)=>{const id=r.map(String).sort().join();if(seen.has(id))return;seen.add(id);total++;g[by[1953][i]]=(g[by[1953][i]]||0)+1;if(by[1953][i]==='o')for(let k=0;k<+last[i];k++)n[k]++;});
 console.log('distinct lots',total,'1953',g,'wholly orchard in 1953 and still',n);
 fs.writeFileSync(R+'public/archive/maps/lots-land.json',JSON.stringify({years:YEARS,ground:by[1953],last,owners}));
 fs.writeFileSync(R+'src/content/lots-counts.json',JSON.stringify({years:YEARS,total,orchard:n,part:g.e,woods:g.w,other:(g.n||0)+(g.b||0)})+'\n');
})();
