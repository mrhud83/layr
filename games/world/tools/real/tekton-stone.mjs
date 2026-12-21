// Bake periodic limestone courses with no directional light in the base colour.
// Run from games/world. No external source images.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const root = "art/real/tex";
await mkdir(root, { recursive: true });
const N = 1024;
const clamp = x => Math.max(0, Math.min(1, x));
const mix = (x, y, f) => x + (y-x)*f;
const smooth = v => v*v*(3-2*v);
const mod = (x,n) => (x % n + n) % n;
function hash(x,y) {
  let s = Math.imul(x+3921,1274126177) ^ Math.imul(y+347,391243);
  s = Math.imul(s ^ (s>>>16), 0x45d9f3b);
  return ((s ^ (s>>>15))>>>0) / 4294967296;
}
function noise(x,y,a,b=a) {
  const u=x*a,v=y*b,i=Math.floor(u),j=Math.floor(v);
  const at=(p,q)=>hash(mod(p,a),mod(q,b));
  const f=smooth(u-i);
  return mix(mix(at(i,j),at(i+1,j),f),mix(at(i,j+1),at(i+1,j+1),f),smooth(v-j))-.5;
}
const height = new Float32Array(N*N);
const c = Buffer.alloc(N*N*3), n = Buffer.alloc(c.length), a = Buffer.alloc(c.length);
const pixel = (buf,i,x,y,z) => {
  buf[3*i]=Math.round(255*clamp(x)); buf[3*i+1]=Math.round(255*clamp(y)); buf[3*i+2]=Math.round(255*clamp(z));
};
for(let j=0; j<N; j++) for(let i=0; i<N; i++){
  const k=j*N+i,x=i/N,y=j/N;
  const fine = hash(i,j)-.5, grit=noise(x,y,417), chip=noise(x,y,112);
  const veins=noise(x,y,14,79)*.46+noise(x,y,47,144)*.28+noise(x,y,5,21)*.26;
  const bloom=noise(x,y,8)+noise(x,y,28)*.55+noise(x,y,56)*.28;
  const yy=10*(y+veins*.004+chip*.002+grit*.001);
  const row=mod(Math.floor(yy),10);
  const count=4+Math.floor(hash(row,1)*3);
  const xx=count*(x+chip*.003+veins*.004+grit*.002)+hash(row,7);
  const block=hash(Math.floor(mod(xx,count)),row);
  const dx=Math.abs(mod(xx,1)-.5),dy=Math.abs(mod(yy,1)-.5);
  const edge=Math.min((.5-dx)/count,(.5-dy)/10)*N;
  const wear=Math.max(0,chip+grit*.35+.6*bloom);
  const joint=smooth(clamp(1-(edge-1.1-2*wear)/3));
  const bevel=smooth(clamp(1-(edge-1.2-7*wear)/6));
  const pore=clamp((grit+.45*chip+.3*fine-.415)*5);
  const value=.74+.137*(block-.5)+.094*bloom+.114*veins+.057*chip+.062*grit+.044*fine-.089*pore-.052*bevel-.147*joint;
  pixel(c,k,value+.048,value-.025+.016*bloom,value-.115+.027*bloom);
  height[k]=.57+.095*block+.07*veins+.034*chip+.019*grit+.012*fine-.053*pore-.13*bevel-.285*joint;
  pixel(a,k,.99-.33*joint-.19*pore,.72+.12*bloom+.13*bevel+.09*grit,height[k]);
}
const z=(x,y)=>height[mod(y,N)*N+mod(x,N)];
for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const x=(z(i-1,j)-z(i+1,j))*2.6,y=(z(i,j+1)-z(i,j-1))*2.6,d=2*Math.hypot(x,y,1);
  pixel(n,j*N+i,.5+x/d,.5+y/d,.5+1/d);
}
for(const [name,buf] of Object.entries({c,n,a})){
  for(const size of [1024,512]){
    const stem=size===512?"tekton-small":"tekton";
    await sharp(buf,{raw:{width:N,height:N,channels:3}}).resize(size).webp({quality:name==="n"?94:89}).toFile(root+"/"+stem+"-"+name+".webp");
  }
}

// Optional offline Basis Universal WebAssembly encoder (BinomialLLC).
// Pass the path to basis_encoder.cjs with basis_encoder.wasm next to it.
if (process.argv[2]) {
  const { createRequire } = await import("node:module");
  const { resolve } = await import("node:path");
  const { writeFile } = await import("node:fs/promises");
  const basis = await createRequire(import.meta.url)(resolve(process.argv[2]))();
  basis.initializeBasis();
  for (const [name,buf] of Object.entries({c,n,a})) {
    for (const size of [1024,512]) {
      const stem=size===512?"tekton-small":"tekton";
      const src=await sharp(buf,{raw:{width:N,height:N,channels:3}})
        .resize(size).flip().ensureAlpha().raw().toBuffer();
      const enc=new basis.BasisEncoder();
      try {
        enc.setCreateKTX2File(true);
        enc.setUASTC(false);
        enc.setQualityLevel(231);
        enc.setPerceptual(name==="c");
        enc.setKTX2AndBasisSRGBTransferFunc(name==="c");
        enc.setMipGen(true);
        enc.setMipSRGB(name==="c");
        enc.setMipWrapping(true);
        enc.setMipRenormalize(name==="n");
        enc.setSliceSourceImage(0,src,size,size,false);
        const dst=new Uint8Array(8*N*N);
        const length=enc.encode(dst);
        if(!length) throw Error("Basis compression failed");
        await writeFile(root+"/"+stem+"-"+name+".ktx2",dst.subarray(0,length));
      } finally { enc.delete(); }
    }
  }
}
