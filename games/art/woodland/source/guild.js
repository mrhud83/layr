// All architectural marks are drawn in local map units, then projected.
const soot='#302b26',ash='#53493c',bone='#e9d9b4',shadow='#28395067',tau=PI*2
function rect(c,x,y,w,h,fill=bone,l=1.35){c.fillStyle=fill;c.fillRect(x,y,w,h);c.lineWidth=l;c.strokeStyle=soot;c.strokeRect(x,y,w,h)}
function ring(c,x,y,r,w,col,fill){c.beginPath();c.arc(x,y,r,0,tau);if(fill){c.fillStyle=fill;c.fill()}c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function cart(c,x,y,a){
 c.save();c.translate(x,y);c.rotate(a)
 for(let d of [-1,1]){rect(c,-19,d*6,45,1.5);rect(c,-10,d*10-1,20,3,ash)}
 rect(c,-14,-9,26,18,'#ac9272')
 for(let i=-7;i<9;i+=4)line(c,[[-14,i],[12,i]],.8,soot)
 for(let x of [-7,4])ring(c,x,0,5,1,soot,'#d5b182')
 c.restore()
}
const textureCache=new Map()
function plate(key,w,h,fn,density=2){
 if(textureCache.has(key))return textureCache.get(key)
 let el=make(w*density,h*density),c=el.getContext('2d');c.scale(density,density);c.lineJoin='round';c.lineCap='round';fn(c)
 textureCache.set(key,el);return el
}
function shingles(n){
 return plate('roof'+n,200,106,c=>{
 let r=dice(81927+n*8157),thatch=n%4===0
 let tone=['#caac77','#acaa99','#c89f80','#d0c0a0'][n%4]
 const ink='#372e26',hair='#463427bd',sun='#fff1cebf'
 function stroke(x,y,X,Y,w=1,col=ink){
 line(c,[[x,y],[(x+X)*.5+r()-.5,(y+Y)*.5+r()-.5],[X,Y]],w,col)
 }
 rect(c,1,1,198,104,tone)
 for(let side of [-1,1]){
 c.save();c.translate(100,0);c.scale(side,1)
 if(thatch){
 for(let i=0;i<610;i++){
 let x=r()*90,y=r()*106
 stroke(x,y,Math.min(x+6+r()*31,99),y+2*r()-1,.3+.8*r(),i%3?'#5134148a':sun)
 }
 for(let x of [15,79]){stroke(x,1,x+1,104,2,hair);for(let y=3;y<105;y+=5)stroke(x-3,y,x+3,y+2,.9)}
 }else{
 for(let j=0;j<13;j++){
 let x=j*7.6
 for(let y=-r()*9;y<106;){
 let h=4+r()*6.5,d=.7+r()
 line(c,[[x,y],[x+7.5,y+.4],[x+7.8,y+h-d],[x+6.8,y+h],[x+.3,y+h-.25]],.67,hair,true,r()<.39?'#30251422':'#fff5d42e')
 if(r()<.74)stroke(x+1,y+1,x+5,y+1.1,.79,sun)
 y+=h
 }}
 }
 for(let j=0;j<125;j++){let x=r()*95,y=r()*106;stroke(x,y,x+1+r()*5,y+.3,.65,hair)}
 stroke(96,2,96,104,3,ink);stroke(95,2,95,104,1.2,sun)
 c.restore()
 }
 // Projecting cross gables with a heavy bargeboard, valley flashing and pen hatching.
 function gable(x,y,L,H,dir){
 c.save();c.translate(x,y);c.scale(dir,1)
 line(c,[[1,0],[L+5,-H+4],[L+7,H+7],[L-8,H+6]],1,hair,true,'#302d2850')
 for(let d of [-1,1]){
 line(c,[[0,0],[L,H*d],[L,0]],1.85,ink,true,d>0?'#867768':'#e1c7a0')
 for(let j=1;j<9;j++){
 let h=H*j/9;stroke(L*j/9,h*d,L,h*d,.85,hair)
 for(let u=L*j/9+r()*8;u<L;u+=7)stroke(u,h*d,u+1,(h-H/9)*d,.57,hair)
 }
 stroke(0,0,L,H*d,1.7,ink);stroke(5,0,L,H*d*.88,.9,sun)
 }
 stroke(0,0,L,0,3);stroke(2,-.6,L,-.6,1.1,sun);stroke(L, -H,L,H,3)
 if(L<60){
 line(c,[[L,-H],[L+11,-H-1],[L+13,H+4],[L,H]],.9,hair,true,'#29262066')
 rect(c,L,-H,10,H*2,'#e2caa4')
 for(let j of [-1,1]){rect(c,L+1,j*H*.46-4,7,8,'#4b3527');stroke(L+2,j*H*.46,L+7,j*H*.46,.91,sun)}
 stroke(L,0,L+10,0,2);stroke(L,-H,L+9,-H+6);stroke(L,H,L+9,H-6)
 }
 c.restore()
 }
 if(n%3==1){gable(131,27,51,18,1);gable(131,78,51,18,1)}
 else if(n%3==0)gable(119,51,77,29,1)
 else gable(139,31,41,16,1)
 if(n%4==1)gable(68,34+r()*40,45,18,-1)
 rect(c,96,1,8,104,'#d5ba8c',1.6)
 for(let y=2;y<106;y+=6+r()*3){stroke(96,y,104,y+.6,.95);stroke(97,y+1,103,y+2,.8,sun)}
 for(let d of [2,103]){stroke(1,d,199,d,3.6);stroke(1,d-1,199,d-1,1.2,sun)}
 let x=65+r()*18,y=n%2?14:72
 line(c,[[x,y],[x+27,y+12],[x+26,y+36],[x,y+20]],.7,hair,true,'#27272970')
 rect(c,x,y,15,21,'#c9b499',1.6)
 for(let j=0;j<3;j++)stroke(x,y+5*j+5,x+15,y+5*j+5)
 rect(c,x-2,y-2,19,15,'#eddbb7',1.7);rect(c,x+2,y+1,11,8,'#342a21')
 },2)
}
function wallTexture(n){
 return plate('wall'+n,132,78,c=>{
 let r=dice(619+n*991)
 rect(c,0,0,132,78,'#d8c8a7')
 for(let y=0;y<78;y+=6)for(let x=-r()*10;x<132;x+=12)rect(c,x,y,12,6,r()>.5?'#83634621':'#f4e5cb42',.36)
 for(let i=0;i<4;i++){
 let x=i*33
 rect(c,x,0,3,78,ash);rect(c,x,34,33,3,ash)
 for(let d of [-1,1])line(c,[[x+16,34],[x+16+14*d,3]],2,soot)
 for(let y of [8,47]){if(y===47&&i===n%4){rect(c,x+8,45,18,33,ash);for(let j=0;j<5;j++)line(c,[[x+10+j*3,46],[x+10+j*3,78]],1,'#af9973');continue}
 rect(c,x+10,y,13,18,'#3b3530');rect(c,x+12,y+2,9,14,r()>.6?'#f7c981':'#988776')
 line(c,[[x+16,y],[x+16,y+18]],1.3,soot);line(c,[[x+11,y+8],[x+22,y+8]],1.4,soot)
 }}
 })
}
// z projects along the inverse camera's vertical axis before the ground transform.
function lodge(c,o,tilt,yaw){
 let [w,h]=size(o),r=dice(o.seed),n=o.style??floor(r()*12),a=o.a+yaw
 w*=.85+r()*.15;h*=.91+r()*.09
 const e=tilt*o.k*(62+14*r()),peak=tilt*min(w*.37,54*o.k)
 function v(x,y,z){return [x-sin(a)*z,y-cos(a)*z]}
 function plane(img,u,vv,S,T,A,B,C,shade){
 let dx=B[0]-A[0],dy=B[1]-A[1],ex=C[0]-A[0],ey=C[1]-A[1]
 if(dx*ey-dy*ex<.01)return
 c.save();c.transform(dx,dy,ex,ey,...A);c.drawImage(img,u,vv,S,T,0,0,1,1)
 if(shade){c.fillStyle=shade;c.fillRect(0,0,1,1)}c.restore()
 }
 if(tilt){
 const q=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]
 for(let i=0;i<4;i++){
 let p=q[i],b=q[(i+1)%4],A=v(...b,e),B=v(...p,e),C=v(...b,0),f=wallTexture(n%4)
 plane(f,0,0,f.width,f.height,A,B,C,i%2?'#2029414a':'#35251315')
 if(i%2==0&&(B[0]-A[0])*cos(a)>(B[1]-A[1])*sin(a)){
 let top=v(0,p[1],e+peak)
 line(c,[A,B,top],3,soot,true,bone)
 for(let j of [-.64,-.32,0,.32,.64]){
 line(c,[v(w*j/2,p[1],e),v(w*j/2,p[1],e+(1-Math.abs(j))*peak)],3,soot)
 }
 }
 }}
 let img=shingles(n)
 for(let d of [-1,1]){
 let l=d<0?-w/2:0,b=d<0?0:w/2
 plane(img,d<0?0:199,0,201,212,v(l,-h/2,e+(l==0?peak:0)),v(b,-h/2,e+(b==0?peak:0)),v(l,h/2,e+(l==0?peak:0)),cos(o.a)*d>0?'#22334650':'#fffadc19')
 }
}
function garden(c,o){
 let [w,h]=size(o),r=dice(o.seed)
 w*=.85+dice(o.seed)()*.15
 c.save();c.translate(o.x,o.y);c.rotate(o.a);c.scale(w/213,h/112)
 rect(c,-171,-50,70,100,'#7369440d',1.3)
 for(let y=-47;y<49;y+=8)rect(c,-173,y,4,7,'#dbc8a5',.75)
 for(let j=0;j<3;j++)for(let i=0;i<4;i++)line(c,[[-164+j*17+i*3,-40],[-164+j*17+i*3,-6+r()*14]],.9,'#4a4234ac')
 if(r()<.55)cart(c,-137,28,r()*.6)
 else for(let i=0;i<6;i++)ring(c,-158+r()*40,10+r()*29,4+r()*5,1,ash,'#94865e5a')
 // Small medieval shopfronts break up long runs of row houses.
 if(r()>.32){
 let awn=20+r()*19,y=12+r()*15
 c.save();c.translate(95,y)
 line(c,[[2,-awn/2],[30,-awn/2],[32,awn/2+8],[0,awn/2+5]],.8,ash,true,shadow)
 for(let k=0;k<6;k++){
 let v=-awn/2+k*awn/6
 line(c,[[0,v],[21,v-1],[23,v+awn/12],[21,v+awn/6],[0,v+awn/6]],.9,ash,true,k%2?'#c4aa78':'#f0dfbd')
 }
 for(let k of [-1,1])ring(c,21,k*awn/2,2.4,1,soot,bone)
 c.restore()
 }
 for(let j=0;j<4;j++){
 let x=-165+r()*55,y=-40+r()*68
 for(let l=0;l<16;l++){
 let a=l*2.4,L=2*Math.sqrt(l)
 ring(c,x+L*cos(a),y+L*sin(a),1.3+r()*2,.55,ash,r()>.48?'#828452':'#b2ad77')
 }}
 for(let i=0;i<6;i++){let x=110+r()*13,y=-40+r()*80;rect(c,x,y,4+r()*4,5,'#cebc99',.85)}
 if(r()<.4)cart(c,132,8,PI/2+.2)
 c.restore()
}
function crown(n){
 return plate('canopy'+n,256,256,c=>{
 const r=dice(71845+n*73611),tone=[
 ['#445545','#778763','#a4ac75','#c4c38c','#ded69e'],
 ['#394c41','#596b52','#899876','#adb68b','#d2ce9e'],
 ['#4d5638','#777e4d','#999f5b','#babe7a','#ddd591']][n%3]
 c.translate(128,128)
 let groups=[]
 // Ink the branching structure and accumulate partially overlapping boughs.
 for(let i=0;i<10;i++){
 let a=tau*(i+r()*.6)/10,L=57+r()*30,x=L*cos(a),y=L*sin(a)
 line(c,[[0,0],[x*.55+5,y*.55-4],[x,y]],4,'#362d22')
 for(let j=0;j<3;j++){
 let q=a+(j-1)*.49,b=L*(.79+.33*r())
 line(c,[[x*.52,y*.52],[cos(q)*b,sin(q)*b]],1.6,'#392f22')
 groups.push([cos(q)*b,sin(q)*b,14+r()*16])}
 groups.push([x*.54,y*.54,27+r()*10])
 }
 groups.push([-8,5,34],[20,-14,25])
 groups.sort((a,b)=>b[0]+b[1]-a[0]-a[1])
 for(let [x,y,R] of groups){
 c.save();c.translate(x,y)
 const val=clamp(floor(2-(x+y)/104+r()*.82),1,3)
 let count=11+floor(R*.23)
 c.beginPath()
 for(let j=0;j<count;j++){
 let a=tau*j/count,L=R*(.73+.26*r())
 if(!j)c.moveTo(L,0)
 c.quadraticCurveTo(cos(a+.5*tau/count)*R*1.23,sin(a+.5*tau/count)*R*1.23,cos(a+tau/count)*L,sin(a+tau/count)*L)
 }
 c.closePath();c.fillStyle=tone[val];c.fill();c.strokeStyle='#292d20';c.lineWidth=1.32;c.stroke()
 c.save();c.clip()
 for(let j=0;j<24;j++){
 let q=(j-8)*R/10
 line(c,[[q,R],[R,q-R*.49]],.83,'#252919a3')
 }
 c.restore()
 for(let j=0;j<55;j++){
 let a=r()*tau,d=Math.sqrt(r())*R*.96,u=cos(a)*d,v=sin(a)*d,l=1.3+r()*3.5
 let shade=clamp(Math.round(val-(u+v)/R+r()-.54),0,4)
 c.beginPath();c.moveTo(u-l,v+1);c.quadraticCurveTo(u-1,v-l*1.5,u+l,v-1)
 c.quadraticCurveTo(u+1,v+l*.69,u-l,v+1)
 c.fillStyle=tone[shade];c.fill()
 c.lineWidth=.72;c.strokeStyle=shade<2?'#1d261bc9':'#26321e92';c.stroke()
 }
 c.restore()
 }
 },1.5)
}
function fort(c,r,tilt){
 let {loop,board,block,pen}=quill(c,r*914)
 loop(0,0,r,1.5,soot,'#a69a83')
 if(tilt){
 for(let i=0;i<6;i++){
 let z=-i*8*tilt
 for(let j=0;j<12;j++){
 let a=PI*(j+(i%2)*.25)/12,b=a+PI/12
 line(c,[[r*cos(a),z+r*sin(a)],[r*cos(b),z+r*sin(b)],[r*cos(b),z+r*sin(b)-8*tilt],[r*cos(a),z+r*sin(a)-8*tilt]],.58,soot,true,j<5?'#9a8d78':'#c2b69a')
 }}}
 loop(0,-tilt*48,r,1.6,soot,'#b6a68b')
 c.translate(0,-48*tilt)
 for(let j=0;j<18;j++){c.rotate(tau/18);block(-5,r-9,10,9,bone,1);pen(-5,r-9,5,r);pen(-5,r,5,r-9)}
 loop(0,0,r*.65,1.6,ash,'#a79a85')
 for(let y=-20;y<22;y+=5){let x=Math.sqrt(max(0,r*r*.39-y*y));if(x>5)board(-x,y-2,x*2,5)}
}
function landmark(c,name,z,seed=61){
 let {r,loop,pen,block,board}=quill(c,seed)
 if(name=='Bridge')return timber(c,seed,80,230)
 if(name=='Arena')return fair(c,seed)
 if(name=='Keep'){
 block(-81,-65,162,130,'#d8ccb1')
 for(let i=0;i<760;i++){let x=r()*154-77,y=r()*120-60;pen(x,y,x+r()*3,y+.7,.53,'#58452c6f')}
 for(let j=0;j<4;j++){
 c.save();c.rotate(j*PI/2);let w=j%2?66:80,h=j%2?80:66
 block(-w,-h-6,w*2,12,'#bcb197')
 for(let x=-w;x<w-7;x+=10){block(x,-h-7,7,8);pen(x,-h-7,x+7,-h);pen(x+7,-h-7,x,-h)}
 c.restore()}
 c.drawImage(shingles(1),-51,-32-z*25,102,64)
 for(let i of [-1,1])for(let j of [-1,1]){c.save();c.translate(i*80,j*66);fort(c,24,z);c.translate(0,0);pavilion(c,29,0,tau,9,seed+i+j);c.restore()}return
 }
 if(name=='Tower'){fort(c,39,z);return}
 if(name=='Market'){
 for(let j=0;j<6;j++){
 c.save();c.rotate(j*tau/6);c.translate(0,-78);c.rotate((r()-.5)*.19);awning(c,46+r()*15,30+r()*10,seed+j)
 board(-21,22,42,7);for(let i=0;i<6;i++)loop(-18+i*7,25,2+r(),.75,soot,bone)
 c.restore()}
 for(let r of [24,19,12])ring(c,0,0,r,1.5,soot,r==12?'#6b8883':bone)
 for(let j=0;j<11;j++){c.rotate(tau/11);line(c,[[0,13],[0,23]],1,ash)}
 return
 }
 if(name=='Mill'){
 pavilion(c,48,0,tau,10,seed)
 for(let i=0;i<4;i++){c.rotate(PI/2);block(-2,-2,4,83);block(2,23,14,56);for(let j=25;j<80;j+=5)pen(2,j,16,j+1);for(let j=4;j<16;j+=3)pen(j,23,j,79,.42)}
 loop(0,0,6,2,soot,bone)}
}
