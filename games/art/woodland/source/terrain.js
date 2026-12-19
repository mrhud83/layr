const ink=tint,warm=pale
function randfield(n,m=n){
 let q=Array.from({length:n*m},()=>r()*2-1)
 return (x,y)=>{
 x=x*n/W;y=y*m/H
 let i=floor(x),j=floor(y),u=x-i,v=y-j
 u=u*u*(3-2*u);v=v*v*(3-2*v)
 let f=b=>q[b*n+i]*(1-u)+q[b*n+(i+1)%n]*u
 return f(j)*(1-v)+f((j+1)%m)*v
 }}
function noise(base,water=false){
 let a=g.createImageData(W,H),d=a.data,f=[3,7,16,32,68,171,349].map(n=>randfield(n,water?n*5:n))
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 let i=(y*W+x)*4,n=(r()+r()-1)*28
 for(let j=0;j<f.length;j++)n+=f[j](x,y)*[10,10,8,9,7,8,8][j]
 for(let k=0;k<3;k++)d[i+k]=base[k]+n*(water?.55:1)
 d[i+3]=255
 }
 g.putImageData(a,0,0)
}
function wrap(x,y,fn,d=58){
 wrap.s=floor(r()*4294967295)
 for(let u of [x,x<W/2?x+W:x-W])for(let v of [y,y<H/2?y+H:y-H]){
 if(u< -d||u>W+d||v< -d||v>H+d)continue
 g.save();g.translate(u,v);let old=r;r=dice(wrap.s);fn();r=old;g.restore()
 }
}
function stroke(x,y,u,v,th=1,col=ink){g.strokeStyle=col;g.lineWidth=th;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
function oval(x,y,u,v,angle,col,th=0){g.beginPath();g.ellipse(x,y,u,v,angle,0,tau);g.fillStyle=col;g.fill();if(th){g.strokeStyle=ink;g.lineWidth=th;g.stroke()}}
function pebbles(n){
 for(let j=0;j<n;j++)wrap(r()*W,r()*H,()=>{
 let z=r()**3*3+.42
 oval(0,0,z*1.3,z,r()*PI,r()>.5?'#c29c69':'#efcf96',.49+z*.14)
 if(z>2.1)stroke(-z*.5,-1,0,-z*.5,.9,warm)
 for(let k=0;k<4;k++)oval(r()*17-9,r()*14-7,r()*1+.25,r()*.9+.25,0,ink+'a0')
 })
}
function tuft(){
 let L=4+r()*12
 g.globalAlpha=.78
 for(let i=0;i<7;i++){
 let u=(r()-.5)*L*2.1,v=-r()*L-1
 g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(u*.4,v,u,v);g.quadraticCurveTo(u*.8,v*.82,2,0)
 g.fillStyle=['#aaa35d','#e7ce7d','#8f944b'][i%3];g.fill();g.strokeStyle=ink;g.lineWidth=.85;g.stroke()
 }}
function flower(x,y,n){
 for(let i=0;i<5;i++)oval(x+3*cos(i*tau/5),y+3*sin(i*tau/5),2.4,1.8,i*tau/5,[pale,'#d4a858','#ae9191','#bcc0c7'][n%4],.69)
 oval(x,y,1.65,1.6,0,'#996d35',.55)
}
function paving(w,h,fill,mode){
 for(let j=0;j<H/h;j++)for(let i=0;i<W/w;i++)wrap((i+.25+.5*(j%2))*w,(j+.5)*h,()=>{
 let a=quill(g,wrap.s),x=w*.49,y=h*.49
 let p=[[-x,-y],[x,-y],[x,y-2],[x-2,y],[-x+2,y],[-x,y-2]]
 a.ink(p,mode?1.5:1.07,'#48392cb5',fill[floor(r()*fill.length)])
 a.pen(-x+1,-y+1,x-1,-y+1,1.4,'#fff3d39c')
 for(let k=0;k<(mode?5:3);k++){
 let u=r()*(w-6)-x+2,v=r()*(h-5)-y+2
 a.pen(u,v,mode?u+.4:u+3,min(y-1,v+(mode?r()*10:1)),.87,'#42312088')
 }
 })
}
function fade(round=false){
 let a=g.getImageData(0,0,W,H),f=randfield(9,4)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 let v=round?.5-hypot(x/W-.5,y/H-.5):min(y,H-1-y)/H
 a.data[4*(y*W+x)+3]*=clamp((v-.035+.03*f(x,y)+.025*(r()-.5))/.115,0,1)
 }g.putImageData(a,0,0)
}
const cob=['#c2b59c','#d0c2a9','#d9ccb1','#ccbea6','#b5ad9e']
for(let [i,n] of ['grass','grass','grass','meadow','dirt','forest_floor','ploughed_field','gravel','cobbled_square','water'].entries()){
 canvas(1024,1024)
 noise([[224,217,182],[219,213,176],[227,218,188],[212,206,164],[225,206,171],[171,166,123],[197,177,141],[219,205,180],[176,169,146],[45,112,106]][i],i==9)
 if(i==8)paving(32,16,cob,false)
 else if(i==9){for(let j=0;j<2400;j++)wrap(r()*W,r()*H,()=>stroke(0,0,r()*27,1,.5+r(),j%5?'#efebc949':'#103d4188'))}
 else if(i==6){
 for(let j=0;j<32;j++)for(let k=0;k<15;k++){
 let y=j*32+r()*17
 let p=[];for(let x=0;x<=1024;x+=6)p.push([x,y+3*sin(x*tau/512)+r()*2])
 line(g,p,1.1,k%4?'#65482966':'#fff1d399')
 }}
 else {pebbles(i==7?3800:240)
 if(i<4||i==5)for(let j=0;j<(i==5?1900:i==3?470:150+i*40);j++)wrap(r()*W,r()*H,()=>{
 if(i==5){oval(0,0,7,3,r()*PI,['#978651','#b7aa71','#777849'][j%3],1);stroke(-8,1,4,-2)}
 else{tuft();if(i==3)for(let k=0;k<3;k++)flower(r()*26-13,r()*28-16,j)}
 })}
 emit(2,n,i<3?i:0,'xy','tile')
}
for(let k=0;k<2;k++){
 canvas(1024,128);let f=randfield(7,2),b=randfield(49,1)
 for(let x=0;x<W;x++){g.fillStyle='white';g.fillRect(x,0,1,64+f(x,0)*(k?32:13)+b(x,0)*9+r()*7-3)}
 emit(2,'edge_mask',k,'x','mask')
}
canvas(512,96);noise([220,204,171]);pebbles(138)
let bank=x=>52+7*sin(tau*x/256)+5*cos(tau*x/64)
for(let x=0;x<W;x++)g.clearRect(x,bank(x),1,H)
for(let i=0;i<320;i++){let x=r()*W;wrap(x,bank(x)+r()*13-8,()=>{if(i%3)oval(0,0,2+r()*4,1+r()*3,r(),cob[i%5],.95);else stroke(-8,6,7,7,1.6,pale) },17)}
emit(2,'river_bank',0,'x','strip',{turn:true})
canvas(512,512)
for(let i=0;i<110;i++){let x=r()*410+51,y=r()*470+21;for(let k=0;k<6;k++)gline(x+r()*19-10,y+r()*11)}
function gline(x,y){line(g,[[x-17,y],[x,y+1],[x+r()*29,y-2]],1+r()*1.8,'#fff7d2a8')}
emit(2,'ripple_foam',0,'none','sheet')
for(let [n,h] of [['dirt_road',256],['cobbled_road',256],['cart_track',128],['footpath',64],['junction_dirt',320],['junction_cobble',320]]){
 let round=h==320;canvas(round?320:512,h);noise([231,213,182])
 if(n.includes('cobbl'))paving(32,16,cob,false)
 else {pebbles(h*1.4)
 if(!round)for(let s of [-1,1])for(let j=0;j<15;j++){
 let p=[],b=h*(.5+s*.265)+(r()-.5)*h*.064
 for(let x=0;x<=512;x+=4)p.push([x,b+2*sin(x*tau/512)+r()*2])
 line(g,p,.9,n=='cart_track'?'#67493075':'#7651362b')}
 }
 fade(round);emit(3,n,0,round?'none':'x',round?'patch':'strip')
}
for(let [i,n] of ['thatch','clay_tile','slate','wood_shingle'].entries()){
 canvas(512,512);noise([195,169,119])
 if(!i){for(let k=0;k<10700;k++)wrap(r()*W,r()*H,()=>stroke(0,0,2*r()-1,r()*39+4,.7+r(),k%3?'#47301783':'#ffeec6af'))
 for(let j=0;j<8;j++)for(let x=0;x<W;x+=2)wrap(x,j*64+r()*8,()=>stroke(0,0,r()*3,12*r(),1.4,'#4533249c'))}
 else paving(i==3?16:W/24,i==3?32:16,[null,['#c89f80','#bc967d','#b88c6f','#d0ad91'],['#97978c','#acaa99','#9c9e98','#b9b7a8'],cob][i],true)
 emit(4,n,0,'xy','tile')
}
for(let n of ['thatch_ridge','tile_ridge']){
 canvas(512,32)
 for(let x=0;x<512;x+=32)wrap(x+16,16,()=>{let a=quill(g,wrap.s);a.board(-16,-14,32,28);if(n[0]=='t'&&n[1]=='h')for(let i=-15;i<16;i+=5){a.pen(i,-13,i+4,12,1.6);a.pen(i,13,i+4,-13,1.4)} })
 emit(4,n,0,'x','strip')
}
