process.chdir(__dirname)
const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),sharp=require('sharp'),assert=require('assert')
const assets=JSON.parse(fs.readFileSync('index.json')),imgs={},root='../'
async function build(){
for(let a of assets)imgs[a.id]=await loadImage(root+a.path)
let c=createCanvas(2048,2048),g=c.getContext('2d'),state=245,r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
function find(n,j=0){let a=assets.filter(b=>b.id.startsWith(n+'_'))[j];if(!a)throw Error(n);return imgs[a.id]}
function put(n,x,y,i=0,a=0,cast=true){
 let im=find(n,i),w=im.width,h=im.height
 g.save();g.translate(x,y);g.rotate(a)
 if(cast){g.shadowColor='#223a5566';g.shadowOffsetX=17;g.shadowOffsetY=25;g.shadowBlur=2}
 g.drawImage(im,-w/2,-h/2);g.restore()
}
function fill(n,x,y,w,h,i=0,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.fillStyle=g.createPattern(find(n,i),'repeat');g.fillRect(0,0,w,h);g.restore()}
fill('grass',0,0,2048,2048)
fill('dirt_road',780,-50,2200,256,0,Math.PI/2)
fill('dirt_road',0,1250,2048,256)
fill('footpath',1560,0,2050,64,0,Math.PI/2)
fill('footpath',0,330,650,64)
fill('ploughed_field',1590,1485,600,640)
fill('water',0,590,2048,331)
fill('river_bank',0,535,2048,96)
fill('river_bank',2048,980,2048,96,0,Math.PI)
g.globalAlpha=.21;for(let j=0;j<4;j++)put('ripple',255+j*512,748,0,0,false)
g.globalAlpha=1;put('wood_bridge_middle',650,756,0,Math.PI/2)
put('wood_bridge_end',650,564,0,Math.PI/2)
put('wood_bridge_end',650,948,0,-Math.PI/2)
put('boat',1205,737,1,-.15);put('boat',1700,827,0,.16)
for(let j=0;j<2;j++)put('wooden_fence',240+256*j,1506,0,0,false)
fill('hedge',1551,1457,566,64)
fill('wooden_fence',1576,1491,600,32,0,Math.PI/2)
put('house_7x10',235,174,0,-.07);put('house_8x12',1040,201,1,.036)
put('house_6x8',1404,229,0,.03);put('windmill',1830,229,0,-.15)
put('house_6x8',253,1123,1,-.053)
put('house_8x12',1802,1116,0,.015)
put('house_l',1148,1789,0,-.045)
put('barn',201,1810,0,.055)
put('cart_4x2',389,1282,0,-.4);put('well',876,1191)
for(let i=0;i<3;i++){put('market_stall',1052+i*178,1149+i*7,i,-.07+r()*.14);put('barrels',1020+i*185,1047,i,.06)}
put('vegetable_bed',140,423);put('vegetable_bed',333,435,1)
put('haystack',1755,1700);put('haystack',1874,1734,1)
put('woodpile',1270,440);put('woodpile',1257,1548)
put('cart_4x2',923,462,0,.32);put('signpost',750,1513)
for(let [x,y] of [[280,1491],[454,281],[819,1583],[1720,1450],[1530,388],[1490,1799],[230,950],[2024,431],[67,510],[1967,1931],[892,1000],[101,287],[1643,463],[379,1582]]){
 put('flower_patch',x-56,y+41,Math.floor(r()*4),0,false);put('bush',x,y,Math.floor(r()*4))}
for(let [x,y] of [[57,7],[427,6],[890,-58],[1216,29],[1617,-52],[2007,55],[1930,405],[71,491],[-28,1106],[421,987],[1484,942],[2072,1040],[41,1451],[295,1535],[848,1857],[845,2057],[1467,1959],[2024,1540],[510,2022],[1384,490]]){
 put('leafy_tree',x,y,Math.floor(r()*6))}
for(let j=0;j<10;j++)put('rock',Math.floor(r()*1000)+1000,532+r()*51,j%3)
let path='01_style/style_key_64x64_a.png';fs.mkdirSync('../01_style',{recursive:true})
await sharp(c.toBuffer('image/png')).withIccProfile('srgb').png().toFile(root+path)
imgs.style_key_64x64_a=await loadImage(root+path)
assets.unshift({id:'style_key_64x64_a',path,canvasPx:[2048,2048],kind:'reference',referenceOnly:true,metersXY:[64,64],paddingPx:0,repeat:'none',rotate:false,lighting:'composite',contentRectPx:[0,0,2048,2048],anchor:'center'})
assets.sort((a,b)=>a.path.localeCompare(b.path))
const counts=[1,14,6,12,22,20,50,8,3]
assert.equal(new Set(assets.map(a=>a.id)).size,136)
for(let i=0;i<9;i++)assert.equal(assets.filter(a=>a.path.startsWith('0'+(i+1))).length,counts[i])
for(let a of assets){
 let [w,h]=a.canvasPx,img=sharp(root+a.path),m=await img.metadata()
 assert(m.width==w&&m.height==h&&(a.greyscale?m.channels==1:m.hasProfile),a.id)
 let b=await img.ensureAlpha().raw().toBuffer(),p=a.paddingPx
 let sum=0
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let j=(y*w+x)*4,alpha=b[j+3];sum+=alpha
 if(p&&Math.min(x,y,w-1-x,h-1-y)<p&&alpha)throw Error(a.id+' outside bounds')
 if(a.tint&&(b[j]!=b[j+1]||b[j]!=b[j+2]))throw Error(a.id+' tint')
 if(a.repeat.includes('x')&&!x&&b.readUInt32LE(j)!=b.readUInt32LE(j+4*(w-1)))throw Error(a.id+' X')
 if(a.repeat==='xy'&&!y&&b.readUInt32LE(j)!=b.readUInt32LE(j+4*w*(h-1)))throw Error(a.id+' Y')
 }
 assert(sum,a.id)
}
fs.writeFileSync('../manifest.json',JSON.stringify({pixelsPerMeter:32,units:'metres',assets},null,2))
console.log('136 verified',assets.filter(a=>a.repeat!='none').length,'repeaters')
let t=createCanvas(1960,280+Math.ceil(136/8)*239),b=t.getContext('2d')
b.fillStyle='#f3ecd8';b.fillRect(0,0,t.width,t.height);b.fillStyle='#332e24';b.font='58px serif';b.fillText('LAYR   /   Woodland',58,99);b.font='24px sans-serif';b.fillText('PEN EDITION     •     136 PLATES                                       32 PX / METRE                                      INDEX     01 — 09',61,159)
for(let [i,a] of assets.entries()){
 let x=56+i%8*232,y=214+Math.floor(i/8)*239,im=imgs[a.id],S=Math.min(204/im.width,164/im.height)
 b.fillStyle=a.tint?'#555a54':'#e6dcc1';b.fillRect(x,y,218,176);b.drawImage(im,x+109-im.width*S/2,y+88-im.height*S/2,im.width*S,im.height*S)
 b.fillStyle='#3f382a';b.font='16px sans-serif';let label=a.id.split('_').slice(0,-2).join(' ');b.fillText(a.path.slice(0,2)+'   '+label,x,y+196,214)
 b.font='14px sans-serif';b.fillText(a.id.split('_').slice(-2).join('  ·  ')+'     /     '+a.canvasPx.join(' × '),x,y+216)}
fs.writeFileSync('../Catalogue.jpg',t.toBuffer('image/jpeg',94))
}
build()
