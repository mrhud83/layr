// Local coordinates keep the same marks when the map moves.
function quill(c,seed){
 const r=dice(seed),hair='#443323aa',lit='#fff4d4bb'
 function ink(p,w=1,col=soot,fill=null,closed=!!fill){
 let q=[],n=p.length
 for(let i=0;i<n;i++){
 let [x,y]=p[i],[X,Y]=p[(i+1)%n],d=hypot(X-x,Y-y),N=min(80,1+floor(d/4))
 q.push([x+r()*.5-.25,y+r()*.5-.25])
 if(!closed&&i==n-1)break
 let bow=(r()-.5)*min(1.5,d*.04)
 for(let j=1;j<N;j++){
 let t=j/N,b=bow*sin(PI*t)
 q.push([x+t*(X-x)+b+r()*.57-.285,y+t*(Y-y)+b+r()*.57-.285])
 }}
 line(c,q,w*(.79+.36*r()),col,closed,fill)
 }
 function pen(x,y,X,Y,w=.58,col=hair){ink([[x,y],[X,Y]],w,col)}
 function block(x,y,w,h,f=bone,l=1){ink([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],l,soot,f)}
 function loop(x,y,R,w,col,f){
 let q=[],N=max(10,floor(R*2))
 for(let i=0;i<N;i++){let a=i*tau/N,d=R+(r()-.5)*min(1.2,R*.2);q.push([x+d*cos(a),y+d*sin(a)])}ink(q,w,col,f,true)
 }
 function board(x,y,w,h){
 block(x,y,w,h,['#c9b694','#d9c9a9','#b9a589','#cdbfa6','#e5d4b0'][floor(r()*5)],.93)
 pen(x+1,y+1,x+w-1,y+1,.9,lit)
 for(let j=0;j<w*.19;j++){
 let u=x+1+r()*(w-6),v=y+1.6+r()*(h-3)
 pen(u,v,min(x+w-1,u+3+r()*21),v+r()-.5,.48,j%4?hair:lit)}
 for(let d of [x+4,x+w-4]){
 loop(d,y+h*.5,.62,.5,soot,ash)
 for(let i=0;i<4;i++)pen(d-2+r()*4,y+h-1,d+r()*5,y+h-3-r()*2,.45)
 }
 if(r()<.46){c.save();c.translate(x+w*(.2+.6*r()),y+h*.54);c.scale(2.3,.84);loop(0,0,1.2,.43,hair);pen(-4,0,4,0,.36);c.restore()}
 }
 return {r,ink,pen,block,loop,board}
}
function timber(c,seed,width,length){
 let {r,ink,pen,block,loop,board}=quill(c,seed),W=width/2,H=length/2
 block(-W,-H,width,length,'#79624a')
 for(let y=-H;y<H-2;){
 let h=6+r()*4;if(y+h>H-4)h=H-y
 let x=-W-r()*2
 if(r()<.27&&W>25){let k=(r()-.5)*28;board(x,y,k-x,h);board(k,y,W-k+r(),h)}
 else board(x,y,W-x+r()*2,h)
 y+=h}
 for(let s of [-1,1]){
 let x=s*(W-2)
 if(W>25){
 for(let y=-H;y<H;y+=46){
 block(x-3,y,6,46,'#b59c79',1.16)
 pen(x-2,y,x-2,y+44,.85,'#fff0cf')
 for(let i=0;i<9;i++){let u=x+r()*4-2,v=y+r()*36;pen(u,v,u+.4,v+9*r())}
 for(let i=0;i<3;i++)pen(x-3,y+4+i*1.3,x+3,y+5+i*1.3,.92,soot)
 }}
 let count=Math.round(length/32)
 for(let j=0;j<=count;j++){
 let y=4-H+(length-8)*j/count
 loop(x,y,W>25?5:3.6,1.35,soot,'#b49c7c');loop(x,y,2.55,.67,ash,bone);pen(x-2,y-1,x+2,y+1)
 }}
}
function awning(c,W,H,seed){
 c.save();c.translate(6,9);quill(c,seed).block(-W*.5,-H*.5,W,H,shadow,.1);c.restore()
 let {ink,pen,loop,r}=quill(c,seed),u=W*.5,v=H*.5
 let p=[[-u,-v],[u,-v],[u,v],[-u,v]],a=[r()*4-2,r()*3-1.5]
 for(let i=0;i<4;i++){
 let b=p[i],d=p[(i+1)%4],m=[(b[0]+d[0])*.46,(b[1]+d[1])*.46]
 ink([a,b,m,d],1.25,soot,['#efe4c9','#bcb19c','#d3c5ab','#e3d8bc'][i])
 for(let j=0;j<13;j++){
 let t=r()**2*.4,k=r()*.76+.09,x=b[0]*(1-t)+d[0]*t,y=b[1]*(1-t)+d[1]*t
 pen(x*.96,y*.96,x*k,y*k,.53,j%3?'#4a342883':'#fff5d2')}
 pen(b[0]*.92,b[1]*.92,m[0]*.92,m[1]*.92)
 pen(m[0]*.92,m[1]*.92,d[0]*.92,d[1]*.92)
 pen(...b,b[0]*1.16,b[1]*1.22,.9,soot);loop(b[0]*1.16,b[1]*1.22,1,.7,soot,bone)
 }
 loop(...a,2,1,soot,bone)
}
function pavilion(c,R,a,b,panels,seed){
 let {r,ink,pen,loop}=quill(c,seed)
 const P=(u,d)=>[cos(u)*d,sin(u)*d]
 for(let i=0;i<panels;i++){
 let u=a+(b-a)*i/panels,v=u+(b-a)/panels,m=(u+v)/2
 let f=.5+.5*cos(m+.98),L=floor(221-f*69)
 ink([[0,0],P(u,R),P(v,R)],1,ash,'rgb('+L+','+(L-6)+','+(L-20+floor(f*26))+')')
 c.save();c.rotate(m)
 let T=Math.tan((v-u)/2),h=R*cos((v-u)/2)
 for(let x=h;x>3;x-=3.6){
 let w=x*T
 for(let j=-w;j<w-.1;){
 let k=min(w,j+2.2+r()*2.4),d=x+r()*.7
 ink([[x-3.6,j],[d-.4,j],[d,j+.6],[x,k]],.45,'#30281fd9')
 if(r()<.5)pen(x-.9,j,x-.9,k,.55,'#ffefcea0')
 if(r()<.2)pen(x-3,j+.6,x,j+1,.6,'#44373870')
 j=k
 }}
 c.restore()
 pen(...P(u,4),...P(u,R),1.15,soot);pen(...P(u+.012,6),...P(u+.012,R),.7,'#fff5ce')
 }
 loop(0,0,4.6,1,soot,bone);pen(-4,-1,4,-1);pen(-4,1,4,1)
}
function fair(c,seed){
 let {r,pen,loop,block,board}=quill(c,seed)
 for(let j=0;j<4;j++){
 let R=37+j*14,n=5+j*2
 for(let i=0;i<n;i++){
 c.save();c.rotate(-1.64+(i+.5)*3.28/n);let w=3.28*R/n-1.5
 block(-w/2+2,-R,w,6,shadow,.1);board(-w/2,-R-3,w,6);c.restore()
 }}
 for(let j=0;j<27;j++){
 c.save();c.rotate(j*.129-1.68)
 block(-3,-100,6,6);pen(-3,-100,3,-94);pen(3,-100,-3,-94)
 c.restore()}
 for(let j=-5;j<=5;j++){
 c.save();c.rotate(j*.29+r()*.027);c.translate(0,-114-r()*4);c.rotate((r()-.5)*.19)
 if(j%3){awning(c,23+r()*9,17+r()*7,seed+j);for(let i=0;i<3;i++)loop(i*5-6,-15,2,.66,soot,bone)}
 else {board(-10,-5,20,9);for(let i=0;i<3;i++)loop(i*7-7,8,2,.7,ash,bone)}
 c.restore()}
 c.save();c.translate(12,16);c.fillStyle=shadow;c.beginPath();c.arc(0,0,86,-.09,PI+.09);c.fill();c.restore();pavilion(c,85,-.09,PI+.09,9,seed)
 for(let j=-4;j<=4;j++){
 c.save();c.rotate(j*.328);c.translate(0,111)
 if(Math.abs(j)==4)c.drawImage(shingles(2),-17,-21,34,42)
 else if(j%2)awning(c,26,23,seed+j)
 else for(let s of [-1,1]){board(-9,s*9-3,18,6);for(let i=-1;i<2;i++)loop(i*6,s*9+6,1.8,.7,ash,bone)}
 c.restore()}
}
function supplies(c,seed){
 let {r,block,loop,pen,board}=quill(c,seed)
 c.save();c.rotate(r()*.65-.3);c.scale(.75,.75)
 if(r()<.48){
 block(-10,-6,23,13,'#44536960',.1)
 for(let s of [-1,1]){block(-12,s*5,35,1.3,bone,.75);block(-9,s*9-1,16,2.5,ash,.7)}
 board(-12,-7,23,7);board(-12,0,23,7)
 for(let d of [-1,1]){block(d*9-1,-8,2,16,bone,.7);loop(0,d*9,1,.7,ash,bone)}
 }
 for(let i=0;i<4;i++){
 c.save();c.translate((i%2)*10-6,floor(i/2)*10-6);c.rotate(r()*.36)
 if(r()<.55){loop(0,0,4.6,.89,soot,'#c8b695');loop(0,0,3.4,.6,ash);for(let k=-2;k<=2;k+=2)pen(k,-2.5,k,2.5,.55)}
 else{block(-4,-4,8,8,'#c4b498',.82);pen(-3,-3,3,3);pen(3,-3,-3,3);pen(-3,2,3,2)}
 c.restore()}
 c.restore()
}
function wake(c,o){
 let {r,pen}=quill(c,o.seed)
 for(let s of [-1,1])for(let i=0;i<130;i++){
 let x=(44+r()**2*33)*s,y=r()*140-70
 pen(x,y,x+s*(1+r()*5),y+r(),.43+r()*.53,r()<.77?'#ffefcda2':'#24404168')}
}
