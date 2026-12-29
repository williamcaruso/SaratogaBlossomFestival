/**
 * Cuts the program scans (public/archive/programs/pN.jpg) out along the edge of
 * the paper, tears included, and saves one transparent image per page for the
 * 3D reader (src/components/ProgramReader.tsx). The scans are not changed.
 *
 *   node scripts/cut-programs.cjs
 */
const path = require("path");
const sharp = require("sharp");
const DIR = path.join(__dirname, "../public/archive/programs");

// [scan, left, right, side the spine is on, output name]. No left/right = to the paper's edge.
// The spines were read off the staples and folds in the scans.
const SETS = [
  { w: 799, h: 1059, pages: [[1, 629, null, "l", "1902-1"], [2, null, 780, "r", "1902-2"], [2, 780, null, "l", "1902-3"], [1, null, 629, "r", "1902-4"]] },
  { w: 1100, h: 1563, pages: [[3, null, null, "l", "1912-1"], [4, null, null, "r", "1912-2"], [5, 72, 1162, "l", "1912-3"], [6, null, 1126, "r", "1912-4"], [7, 85, null, "l", "1912-5"], [8, null, 1145, "r", "1912-6"], [9, null, null, "l", "1912-7"], [10, null, null, "r", "1912-8"]] },
  { w: 1562, h: 1016, pages: [[11, null, null, "l", "1912-sheet-1"], [12, null, null, "r", "1912-sheet-2"]] },
  { w: 1100, h: 1563, pages: [[13, null, null, "l", "1913-1"], [14, null, null, "r", "1913-2"], [15, null, null, "l", "1913-3"], [16, null, null, "r", "1913-4"]] },
];

async function cut(n) {
  const { data, info } = await sharp(`${DIR}/p${n}.jpg`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height, N = w * h;
  const bed = new Uint8Array(N);
  const white=i=>Math.min(data[i*3],data[i*3+1],data[i*3+2])>=247;
const st=[];const push=i=>{if(!bed[i]&&white(i)){bed[i]=1;st.push(i)}};
for(let x=0;x<w;x++){push(x);push((h-1)*w+x)}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
while(st.length){const i=st.pop(),x=i%w;if(x)push(i-1);if(x<w-1)push(i+1);if(i>=w)push(i-w);if(i<N-w)push(i+w)}
// erode 2px, then keep the largest piece
let keep=new Uint8Array(N);for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){const i=y*w+x;keep[i]=!(bed[i]||bed[i-2]||bed[i+2]||bed[i-2*w]||bed[i+2*w])?1:0}
const lab=new Int32Array(N);let best=0,bs=0,c=0;for(let s=0;s<N;s++)if(keep[s]&&!lab[s]){c++;let k=0;const q=[s];lab[s]=c;while(q.length){const i=q.pop();k++;for(const j of[i-1,i+1,i-w,i+w])if(keep[j]&&!lab[j]){lab[j]=c;q.push(j)}}if(k>bs){bs=k;best=c}}
const a=Buffer.alloc(N);let X0=w,X1=0,Y0=h,Y1=0;for(let i=0;i<N;i++)if(lab[i]===best){a[i]=255;const x=i%w,y=(i/w)|0;X0=Math.min(X0,x);X1=Math.max(X1,x);Y0=Math.min(Y0,y);Y1=Math.max(Y1,y)}
const al=await sharp(a,{raw:{width:w,height:h,channels:1}}).blur(.8).toColourspace('b-w').raw().toBuffer();
const png = await sharp(data, { raw: { width: w, height: h, channels: 3 } }).joinChannel(al, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
  return { png, X0, X1, Y0, Y1 };
}

(async () => {
  for (const set of SETS)
    for (const [n, l, r, spine, name] of set.pages) {
      const c = await cut(n);
      const left = l ?? c.X0, right = r ?? c.X1 + 1, top = c.Y0, height = c.Y1 + 1 - c.Y0;
      const page = await sharp(c.png).extract({ left, top, width: right - left, height }).toBuffer();
      const sized = await sharp(page).resize({ height: set.h, width: Math.min(set.w, Math.round(((right - left) * set.h) / height)), fit: "fill" }).toBuffer({ resolveWithObject: true });
      await sharp({ create: { width: set.w, height: set.h, channels: 4, background: { r: 246, g: 232, b: 208, alpha: 0 } } })
        .composite([{ input: sized.data, top: 0, left: spine === "l" ? 0 : set.w - sized.info.width }])
        .webp({ quality: 82, alphaQuality: 90 })
        .toFile(`${DIR}/leaves/${name}.webp`);
    }
  // 1901 is scanned to the very edge, so there is nothing to cut away.
  for (const [n, name] of [[17, "1901-1"], [18, "1901-2"]])
    await sharp(`${DIR}/p${n}.jpg`).resize(1300, 2214, { fit: "fill" }).webp({ quality: 80 }).toFile(`${DIR}/leaves/${name}.webp`);
})();
