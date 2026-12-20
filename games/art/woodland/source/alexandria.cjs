process.chdir(__dirname)
const {min,max,hypot,cos,sin,PI,floor}=Math,clamp=(x,l,h)=>max(l,min(h,x))
function dice(n){return ()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}
const box=[[43,41,353,355],[445,40,366,360],[859,42,368,355],[47,520,354,230],[444,520,365,230],[856,520,363,230],[53,855,342,345],[450,890,320,304],[903,894,300,292]]
function stamp(g,i,x,y,w,h=w){
 g.drawImage(sheet,...box[i],x-w/2,y-h/2,w,h)
}
function line(g,p,w,c,close=false,fill=null){
 g.beginPath();for(let [x,y] of p)g.lineTo(x,y);if(close)g.closePath()
 if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=c;g.lineWidth=w;g.stroke()
}
function paper(c){
 let g=c.getContext('2d'),r=dice(2378),a=g.createImageData(c.width,c.height)
 for(let i=0;i<a.data.length;i+=4){
 let f=r()*22-10;a.data.set([239+f,224+f,196+f,255],i)}
 g.putImageData(a,0,0)
 for(let j=0;j<1150;j++){
 let x=r()*c.width,y=r()*c.height,s=r()*33;g.fillStyle=j%2?'#fff4c912':'#9c693004';g.beginPath();g.arc(x,y,s,0,PI*2);g.fill()
 }
 return c
}
function land(g,map,grain){
 const r=dice(98),ink='#4c3928',path='#e6c79a'
 g.lineCap='round';g.lineJoin='round'
 g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(-450,-450,2700,2700)
 g.fillStyle='#ae925f18';g.fillRect(-450,-450,2700,2700)
 for(let j=0;j<1150;j++){
 let x=r()*2610-400,y=r()*2600-400,L=r()*45
 g.fillStyle=r()<.6?'#77702b0d':'#fffbca14';g.beginPath();g.ellipse(x,y,L*1.7,L,r()*PI,0,PI*2);g.fill()
 }
 for(let j=0;j<3900;j++){
 let x=r()*2480-320,y=r()*2340-280
 g.fillStyle='#69482483'
 for(let i=0;i<6;i++)g.fillRect(x+r()*25,y+r()*16,r()*2.6,1.6)
 if(r()>.52)line(g,[[x-3,y-3],[x,y],[x+1,y-5],[x+2,y],[x+5,y-3]],.7,'#5147257a')
 }
 let streets=map.roads.filter(o=>o.t=='Road')
 for(let o of map.roads.filter(o=>o.t=='Court'))line(g,o.p,o.w,'#f8e3bd9f')
 for(let [add,c] of [[25,"#74665099"],[22,'#ceb38b'],[18,'#f1dbb5']])for(let o of streets)line(g,o.p,o.w+add,c)
 function walk(o,step,fn){
 for(let j=1;j<o.p.length;j++){
 let [x,y]=o.p[j-1],[X,Y]=o.p[j],a=Math.atan2(Y-y,X-x),l=min(4800,hypot(y-Y,x-X))
 for(let i=0;i<l;i+=step*(.73+r()*.55))fn(x+i*cos(a),y+i*sin(a),a)
 }}
 for(let o of streets)walk(o,10,(x,y,a)=>{
 for(let s of [-1,1]){
 g.save();g.translate(x,y);g.rotate(a);g.translate(0,s*o.w/2)
 line(g,[[0,0],[r()*3,11*s]],.87,ink)
 if(r()<.66){g.strokeStyle='#6e512d9c';g.lineWidth=.9;g.strokeRect(r()*4,s*(13+r()*7),r()*6+2,s*4)}
 g.restore()
 }})
 for(let [w,c] of [[2,"#6d625388"],[0,g.createPattern(grain,'repeat')]])for(let o of streets)line(g,o.p,o.w+w,c)
 for(let o of streets){
 for(let s of [-1,1]){g.setLineDash([34,6,17,19,39,3]);line(g,o.p.map(([x,y])=>[x+s*o.w*.22,y-s*o.w*.15]),1.2,'#91613642');g.setLineDash([])}
 walk(o,5,(x,y,a)=>{g.fillStyle='#92744988';let d=(r()-.5)*o.w;g.fillRect(x-d*sin(a),y+d*cos(a),r()*2,1.5)})
 }
 for(let o of map.roads.filter(o=>o.t=='Path')){
 line(g,o.p,o.w+2,'#99774e');line(g,o.p,o.w,path)
 walk(o,4,(x,y,a)=>{g.fillStyle='#72543190';let d=(r()-.5)*o.w;g.fillRect(x-d*sin(a),y+d*cos(a),2,2)})
 }
 for(let o of map.roads.filter(o=>o.t=='Grass'))line(g,o.p,o.w,'#cfce85')
 weather(g,map)
}
const fs=require('fs'),{createCanvas:make,loadImage}=require('@napi-rs/canvas'),all=require('../manifest.json').assets
;(async()=>{
let imgs={},r=dice(3947),c=make(3840,3200),g=c.getContext('2d')
for(let a of all.filter(a=>/^(05|06|07|02|09|08)/.test(a.path)))imgs[a.id]=await loadImage('../'+a.path)
let get=(n,i=0)=>Object.entries(imgs).filter(([id])=>id.split('_').slice(0,-2).join('_')==n)[i][1]
function put(n,x,y,w,h,i=0,a=0,s=1){
let im=get(n,i);g.save();g.translate(x,y);g.rotate(a);if(s){g.shadowColor='#24374d73';g.shadowOffsetX=13*s;g.shadowOffsetY=21*s;g.shadowBlur=1.5}
g.drawImage(im,-w/2,-h/2,w,h);g.restore()}
g.scale(1.6,1.6);g.translate(1200,1000);g.rotate(-.112);g.translate(-1200,-1000)
function pat(n){return g.createPattern(get(n),'repeat')}
function tree(x,y,w=44+r()*65){put('leafy_tree',x,y,w,w,floor(r()*6),0,w/104)}
function road(p,w,main=false){
for(let [d,col] of [[7,'#59482eaa'],[5,'#e4cea3'],[1,'#544635a6'],[0,pat('dirt')]])line(g,p,w+d,col)
g.setLineDash([1,6]);for(let s of [-1,1])line(g,p.map(([x,y])=>p[0][0]==p[1][0]?[x+s*(w/2+2),y]:[x,y+s*(w/2+2)]),4,'#5c422fab');g.setLineDash([])
}
const coast=[[1635,-310],[1635,93],[1605,223],[1605,351],[1795,351],[1795,505],[1560,505],[1560,884],[1594,884],[1594,1013],[1645,1013],[1645,1420],[1596,1480],[1596,1580],[1735,1580],[1735,1820],[1680,1820],[1680,1960],[1560,1990],[1560,2360]]
g.fillStyle=pat('water');g.fillRect(-400,-400,3300,3100)
g.lineJoin='round'
for(let [w,col] of [[185,'#e0d9b214'],[100,'#ccc99a29'],[50,'#dbca9350'],[23,'#ffefce66'],[10,'#372c23']])line(g,coast,w,col)
line(g,[[-500,-310],...coast,[-500,2360]],2,'#58412b',true,pat('grass'))
for(let j=0;j<1700;j++){let x=1780+r()*960,y=r()*2440-220;line(g,[[x,y],[x+r()*21,y+r()*1.4]],.8,'#fbf1b96b')}
function pier(x,y,w,h=24,a=0){put('pier',x+w/2*cos(a),y+w/2*sin(a),w,h,0,a,.34)}
function boat(x,y,w,a,i=1){put('boat',x,y,w,w*.42,i,a,.41)}
for(let [x,y,w] of [[1550,535,370],[1550,714,279],[1550,855,364],[1580,952,266],[1620,60,180],[1600,247,205],[1630,1188,211],[1725,1645,224],[1710,1790,180]]){
 pier(x,y,w,32);pier(x+w,y-41,82,23,PI/2)
 if(y==855||y==247)continue;let step=61+r()*22
 for(let j=42;j<w-25;j+=step){pier(x+j-23,y+10,65,12,PI/2);if(r()<.84)boat(x+j+7,y+66,63+r()*39,PI*.47+r()*.08,r()>.46?1:0)}
}
for(let [x,y,a] of [[2083,315,.28],[2257,678,1.2],[2056,1148,-.49],[1904,1458,.26],[2208,1600,2.4],[2010,1922,-.1]]){
 boat(x,y,107+r()*74,a);for(let j=0;j<9;j++){let d=35+r()*69;line(g,[[x-d*cos(a),y-d*sin(a)],[x-d*cos(a)-17,y-d*sin(a)+3]],1,'#f4e6bc88')}}
for(let x of [-400,100,600,1100])road([[x,-350],[x,2300]],x===1100?72:58)
road([[1433,950],[1433,1980]],40)
for(let y of [-70,440,950,1460,1970])road([[-450,y],[y==440?1270:y==950?1588:1590,y]],y==950?86:58)
function block(x,y,w=500,h=510){
 let l=x+52,t=y+58,W=w-104,H=h-116
 for(let k=0;k<14;k++){let X=l+85+r()*(W-170),Y=t+94+r()*(H-188)
 if(k%2)tree(X,Y,45+r()*45);else put('vegetable_bed',X,Y,57,36,k%2,.04,.12)}
 for(let s of [0,1]){
 let N=4+floor(r()*3),u=W/N
 for(let j=0;j<N;j++){
 let X=l+(j+.5)*u,Y=t+s*H,d=s?-1:1,L=79+r()*44
 if(r()<.11){tree(X,Y+d*40);continue}
 put('house',X,Y+d*L/2,L,u-1,floor(r()*11),PI/2+r()*.04-.02)
 put('flower_patch',X,Y-d*7,31,15,j%4,0,0)
 if(r()<.6)put('barrels_crates',X,Y+d*(L+11),31,19,j%3,0,.32)
 }
 for(let k=0;k<3;k++){let X=l+s*W,Y=t+151+k*50
 if(r()<.16)tree(X,Y,65);else put('house',X+(s?-48:48),Y,94,49,floor(r()*11),r()*.04-.02)}
 for(let j=0;j<4;j++)if(r()<.64)tree(l+j*W/4+r()*50,t+s*H+(s?13:-13),39+r()*30)
 }
}
for(let x of [-400,100,600])for(let y of [-580,-70,440,950,1460,1970]){
 if(x==-400&&y==440){put('keep',-90,606,269,238);continue}
 block(x,y)
}
block(1100,-70,460)
block(1100,1460,330)
block(1100,1970)
for(let j=0;j<4;j++)put('house',1215,534+j*96,114,90,j+3)
put('market_hall',1416,703,359,163,0,PI/2)
put('inn',1681,423,174,121)
for(let j=0;j<7;j++){put('barrels_crates',1529,562+j*48,37,27,j%3,.3,.3);if(j%2)put('cart',1300,550+j*49,55,32,0,1.56,.6)}
for(let j=0;j<4;j++)put('house',1229,1061+j*91,142,84,j+2)
put('stable',1364,1183,309,80,0,PI/2)
put('barn',1564,1693,215,131,0,PI/2)
for(let j=0;j<4;j++)tree(1595,1045+j*108,79)
for(let j=0;j<4;j++)tree(1479,1070+j*96,53)
for(let pp of [[[1448,1035],[1532,1215],[1629,1402]],[[1459,1403],[1532,1215],[1620,1050]]]){line(g,pp,16,"#997347aa");line(g,pp,14,"#eed9ac")}
put('fountain',1532,1215,66,66)
for(let j=0;j<5;j++)put('market_stall',1202+j*78,993,68,49,j%3,.02,.5)
for(let j=0;j<5;j++)tree(1176+j*75,909,56)
for(let j=0;j<3;j++)tree(1470+j*90,1934)
for(let j=0;j<4;j++)put('cart',215+j*299,979,56,26,0,.1,.42)
function label(txt,x,y,ang=0,sz=22,river=false){
 g.save();g.translate(x,y);g.rotate(ang);g.textAlign='center';g.font='italic '+sz+'px "Playfair Display"'
 g.strokeStyle=river?'#225c5b':'#eedfbf';g.lineWidth=4;g.strokeText(txt,0,0);g.fillStyle=river?'#f8eacf':'#4c3728';g.fillText(txt,0,0);g.restore()}
label('K I N G    S T R E E T',830,959,0,26)
label('C A M E R O N    S T R E E T',352,446)
label('P R I N C E    S T R E E T',831,1466)
label('U N I O N    S T R E E T',1107,700,-PI/2)
label('L E E    S T R E E T',607,1227,-PI/2)
label('P o t o m a c     R i v e r',2210,1120,PI/2,37,true)
g.globalCompositeOperation='soft-light';g.globalAlpha=.34;g.drawImage(get('watercolour'),-350,-250,3100,2550)
fs.writeFileSync('../previews/Old-Town-Alexandria.png',c.toBuffer('image/png'))
})()
