process.chdir(__dirname)
const {createCanvas,loadImage}=require('@napi-rs/canvas'),sharp=require('sharp')
async function run(){
const sheet=await loadImage('shingles.png')
let i=-1
for (let asset of require('./index.json').filter(a=>/^(house_|barn_)/.test(a.id))){
 i++
 const [W,H]=asset.canvasPx,w=W-16,h=H-16,barn=i===14,L=i>=11&&!barn
 let seed=i+923,rand=()=> (seed= Math.imul(seed,1664525)+1013904223>>>0)/4294967296
 const c=createCanvas(w*3,h*3),g=c.getContext('2d')
 g.scale(3,3);g.lineJoin=g.lineCap='round'
 const ink='#43332b', cream='#f5e2b9',tile=[0,2,1,3,2,1,0,3,2,1,2,2,0,1,0][i]
 function stroke(x,y,X,Y,b=1,col=ink){
 let n=Math.ceil(Math.hypot(X-x,Y-y)/6)
 g.beginPath();g.moveTo(x,y)
 for(let a=1;a<n;a++)g.lineTo(x+(X-x)*a/n+rand()*.85-.425,y+(Y-y)*a/n+rand()*.85-.425)
 g.lineTo(X,Y);g.strokeStyle=col;g.lineWidth=b;g.stroke()}
 function rect(x,y,u,v,col,l=0){
 g.fillStyle=col;g.fillRect(x,y,u,v)
 if(l){stroke(x,y,x+u,y,l);stroke(x+u,y,x+u,y+v,l);stroke(x+u,y+v,x,y+v,l);stroke(x,y+v,x,y,l)}}
 function masonry(x,y,double){
 g.save();g.translate(Math.round(x),Math.round(y))
 let m=double?17:12
 rect(-m-2,-12,2*m+4,24,'#816951',1.4)
 for(let k=-m;k<m;k+=7){rect(k,-10,6,20,'#b59876',.75)}
 rect(-m,-10,2*m,20,'#ebd5af',1.8)
 rect(-m+4,-6,2*m-8,12,'#392e29',1)
 stroke(2-m,-8,m-2,-8,1.3,'#fff3d3')
 if(double)rect(-2,-6,4,12,cream,1)
 for(let k=-m+6;k<m;k+=9){stroke(k,6,k+1,10,.9);stroke(k,-10,k-1,-6,.7)}
 g.restore()}
 function texture(u,v){
 let sw=sheet.width/2,sh=sheet.height/2,scale=Math.min(1.64,466/Math.max(u,v))
 let dx=u*scale/500,dy=Math.min(.92,v*scale/440)
 g.drawImage(sheet,sw*(tile%2+.025+(.95-dx)*rand()),sh*((tile>>1)+.02+(.95-dy)*rand()),sw*dx,sh*dy,0,0,u,v)
 }
 function roof(u,v,mode,chimney){
 let mid=v/2
 texture(u,v)
 rect(0,0,u,mid,'#fff3c42b');rect(0,mid,u,mid,'#35345232')
 for(let j of [0,1]){
 let x=j?u-7:1
 rect(x,1,6,v-2,'#ac8f6e',1.25);stroke(x+2,2,x+2,v-2,1,cream)
 for(let y=9;y<v;y+=14+rand()*35)stroke(x+4,y,x+4,y-rand()*10,.65)
 let y=j?v-5:1
 rect(1,y,u-2,4,'#ad9274',1.25);stroke(2,y+1,u-2,y+1,.85,cream)
 }
 rect(0,mid-4,u,8,'#dfbf89',1.35)
 for(let x=5;x<u-3;x+=12+rand()*7){stroke(x,mid-4,x-2,mid+4,1.1);stroke(x+2,mid-3,x,mid+3,.85,cream)}
 stroke(1,mid-2,u-1,mid-2,1.2,cream)
 if(mode){
 g.save();g.translate(u*mode,v-3);let b=Math.min(47,v*.195)
 g.beginPath();g.moveTo(-b,0);g.lineTo(0,-b);g.lineTo(b,0);g.closePath();g.save();g.clip()
 g.save();g.rotate(-Math.PI/2);g.translate(0,-b);texture(b,b*2);g.restore()
 rect(0,-b,b,b,'#40304456');g.restore()
 for(let s of [-1,1]){stroke(0,-b,s*b,0,2);stroke(0,-b+3,s*(b-3),0,1,cream)}
 stroke(0,-b,0,0,4);stroke(0,-b,0,0,2,cream);stroke(-b,0,b,0,2);g.restore()}
 if(chimney)masonry(u*chimney,v*.285,u>410)
 }
 if(L){
 let off=i===12?w-176:0
 g.save();g.translate(off+176,h*.49);g.rotate(Math.PI/2);roof(h*.51,176,0,0);g.restore()
 roof(w,h*.51,i===13?.73:0,i===12?.25:.75)
 }else if(barn){
 for(let x of [w*.235,w*.765]){
 for(let j=0;j<6;j++)rect(x-49,h-49+j*8,98,8,'#c1aa84',1.3)
 for(let s of [-1,1])stroke(x-46,h-24+21*s,x+46,h-24-21*s,2.2)}
 roof(w,h-46,0,0)
 }else roof(w,h,[0,.38,.35,0,.65,0,0,.32,0,.52,0][i],i%2?.77:.23)
 await sharp(c.toBuffer('image/png')).resize(w,h).extend({top:8,bottom:8,left:8,right:8,background:'#00000000'}).withIccProfile('srgb').png().toFile('../'+asset.path)
}}
run()
