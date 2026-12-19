function roof(n,x=0,y=0,w=150,h=100,a=0){at(x,y,a-PI/2,1,()=>g.drawImage(shingles(n),-h/2,-w/2,h,w))}
function florets(n,s=1){let img=crown(n);g.drawImage(img,-50*s,-50*s,100*s,100*s)}
for(let [i,n] of ['chimney','chimney','dormer','smoke_hole','patched_section','moss_patch'].entries()){
 let L=[48,48,96,64,128,128][i]
 obj(4,n,L,L,i==1?1:0,({loop,block,pen,board,ink})=>{
 if(i==0){block(-41,-41,82,82);for(let s=0;s<4;s++){g.rotate(PI/2);for(let x=-42;x<20;x+=21)block(x,-42,21,21,oak,3)}block(-19,-19,38,38,tint,4)}
 if(i==1||i==3){for(let j=0;j<14;j++){g.rotate(tau/14);block(-9,-45,18,19,cob[j%5],2.6);pen(-7,-41,5,-42,2)}loop(0,0,25,3,ash,tint);if(i==3)for(let x=-16;x<=16;x+=8)block(x-2,-20,4,40,oak,2)}
 if(i==2){for(let d of [-1,1]){ink([[0,-44],[44*d,36],[0,36]],3,soot,d>0?slate:bone);for(let k=0;k<9;k++){let x=d*k*4.8;pen(x,-43+k*9,x,36,1.6);for(let j=0;j<k;j++)pen(x,32-j*9,x+4*d,32-j*9,1.1)}}board(-44,36,88,10)}
 if(i==4){for(let j=0;j<8;j++)board(-42+r()*5,j*10-40,82,10);for(let d of [-1,1])block(d*28-3,-43,6,86,oak,2)}
 if(i==5)for(let j=0;j<90;j++){let a=tau*r(),b=r()*40;loop(b*cos(a),b*sin(a),r()*9+1,.75,'#574d3199',['#a7a265bb','#7d834fcf','#929358e0'][j%3])}
 },{fixed:true})
}
let hn=0
for(let [h,w,k] of [[6,8,2],[7,10,2],[8,12,3],[8,16,2],[10,20,2],[12,12,3]])for(let i=0;i<k;i++){
 obj(5,w==h?'house_l':'house',w*32,h*32,i,()=>{
 let n=[0,1,6,4,9,10,8,5,2,6,4,1,2,0][hn++]
 if(w==h){roof(n,0,-22,102,52);roof(n+4,i==1?24:-24,17,66,54,PI/2)}
 else roof(n,0,0,100*w/h,100)
 },{dim:[h,w]})
}
for(let [i,[n,h,w]] of [['round_tower',8,8],['chapel',10,20],['barn',10,16],['windmill',10,10],['inn',14,18],['stable',6,14],['market_hall',12,24],['keep',24,24]].entries()){
 obj(5,n,w*32,h*32,0,({block,pen,board,loop})=>{
 if(!i){fort(g,48,0);pavilion(g,44,0,tau,10,187)}
 if(i==1){roof(5,0,0,196,60);roof(1,35,0,103,48,PI/2);at(-69,0,0,1,()=>{block(-30,-30,60,60);pavilion(g,30,0,tau,8,74);pen(-9,0,9,0,3);pen(0,-8,0,8,3)})}
 if(i==2){roof(0,0,-6,158,78);for(let d of [-1,1]){neatDoor(d*42,41)}function neatDoor(x,y){for(let j=-2;j<=2;j++)board(x-16,y+4*j,32,4);pen(x-16,y-8,x+16,y+8,2)}}
 if(i==3||i==7)landmark(g,i==3?'Mill':'Keep',0,71)
 if(i==4){roof(2,0,-21,132,60);for(let d of [-1,1])roof(10,d*44,14,73,43,PI/2)}
 if(i==5){roof(8,0,-10,232,76);for(let x=-110;x<100;x+=28){block(x,28,27,20,oak);for(let j=0;j<5;j++)pen(x,30+j*4,x+27,30+j*4);block(x,42,5,6)}}
 if(i==6){roof(9,0,0,207,70);for(let d of [-1,1])for(let j=-2;j<=2;j++)at(j*38,40*d,0,1,()=>awning(g,34,22,71+j+d));pavilion(g,19,0,tau,8,21)}
 },{scale:i==7?3.45:i==3?1.9:undefined,dim:[h,w]})
}
function branch(q,pine){
 let {pen,ink,loop}=q
 if(pine)for(let j=0;j<6;j++){
 let D=46-j*6
 for(let i=0;i<18;i++){
 g.rotate(tau/18+r()*.1)
 let L=D*(.81+.25*r())
 let p=[[0,0]]
 for(let d of [-1,1])for(let k=0;k<10;k++){let f=(d<0?k:10-k)/10;p.push([L*f,d*L*(1-f)*(.17+r()*.26)])}
 ink(p,.68,soot,['#425747','#63755b','#788564','#92a079','#aaba88','#bcc397'][j]);pen(0,0,L,0,.86)
 for(let k=0;k<14;k++){let x=L*r();pen(x,0,x+3,(k%2?1:-1)*(L-x)*.21,.44,k%3?ash:pale)}
 }}
 else{
 function twig(l,w,n){ink([[0,-w],[l*.5,-w*.5-1],[l,0],[l*.5,w*.6],[0,w]],.81,soot,oak);pen(0,0,l*.76,-1,.48)
 if(n>0)for(let d of [-1,1])at(l*(.71+r()*.29),0,d*(.25+r()*.72),1,()=>twig(l*(.53+.31*r()),w*.59,n-1))}
 for(let j=0;j<8;j++)at(0,0,j*.785+r()*.32,1,()=>twig(12+r()*6,2.5,4))
 loop(0,0,3,1,ash,oak)
 }}
for(let [n,N,D] of [['leafy_tree',6,[8,9,10]],['pine',3,[6,7,8]],['autumn_tree',2,[8]],['dead_tree',2,[8]],['bush',4,[2,2.5,3]],['forest_clump',3,[24]]])
for(let i=0;i<N;i++){
 let s=D[i%D.length]*32
 obj(6,n,s,s,floor(i/D.length),q=>{
 if(n=='pine'||n=='dead_tree')branch(q,n=='pine')
 else if(n=='forest_clump'){
 for(let j=0;j<4+i;j++){let a=tau*j/(4+i)+.65;at(23*cos(a),23*sin(a),0,1,()=>florets(2+j+i,.53+r()*.09))}
 }else{
 if(n=='autumn_tree')g.filter='sepia(82%) saturate(155%)'
 florets(i+(n=='bush'?7:n=='autumn_tree'?5:0))
 }
 })
}
function stone(q){
 let {r,ink,pen}=q,p=[]
 for(let i=0;i<9;i++){let a=i*tau/9,L=31+r()*14;p.push([L*cos(a),L*sin(a)])}
 ink(p,2.6,tint,bone)
 for(let i=0;i<9;i++){
 let a=p[i],b=p[(i+1)%9],u=a.map(t=>t*.54-6),v=b.map(t=>t*.54-6)
 ink([a,b,v,u],1.4,soot,i<4||i==8?slate:'#d8cbae')
 for(let j=0;j<8;j++){let t=r();pen(a[0]*t+b[0]*(1-t),a[1]*t+b[1]*(1-t),u[0]*t+v[0]*(1-t),u[1]*t+v[1]*(1-t),.7)}
 }
 for(let j=0;j<15;j++){let x=r()*23-17,y=r()*22-15;pen(x,y,x+4,y-3,.94)}
}
for(let i=0;i<8;i++){
 let s=i<6?32+32*(i%3):192
 obj(7,i<6?'rock':'boulder_group',s,s,i<6?floor(i/3):i-6,q=>{
 if(i<6)stone(q);else for(let j=0;j<6;j++)at(25*cos(j),25*sin(j),j,.26+r()*.29,()=>stone(q))
 })
}
function masonry(q,R,N){
 let {loop,block,pen}=q
 loop(0,0,R,2,soot,slate)
 for(let j=0;j<N;j++)at(0,0,j*tau/N,1,()=>{let w=R*tau/N;block(-w*.46,-R,w*.92,R*.23,cob[j%5],1.35);pen(-w*.4,-R+2,w*.32,-R+2,1,pale);pen(w*.2,-R*.78,w*.43,-R*.9)})
 loop(0,0,R*.71,2,tint,'#547574')
 for(let i=0;i<22;i++){let x=(r()-.5)*R*.8,y=(r()-.5)*R*.8;pen(x,y,x+R*.16,y,.9,pale)}
}
function chest(q){
 for(let j=0;j<6;j++)q.board(-46,-30+j*10,92,10)
 for(let d of [-1,1]){q.block(d*32-4,-31,8,62,slate,2);for(let i=-2;i<=2;i++)q.loop(d*32,i*12,1.6,1,ash,bone)}
 q.block(-7,-4,14,14,bone,2);q.loop(0,2,2,1,ash,tint)
}
for(let [n,N,w,h] of [['well',1,3,3],['cart',1,4,2],['haystack',2,3,3],['barrels_crates',3,3,2],['market_stall',3,5,4],['woodpile',1,4,2],['signpost',1,2,1],['lantern_post',1,1.5,1.5],['fountain',1,5,5],['statue',1,3,3],['campfire',1,2,2],['tent',2,5,4],['chest',1,1.5,1],['flower_patch',4,3,2],['vegetable_bed',2,5,3],['scarecrow',1,2,2],['headstones',3,5,4],['boat',2,6,2.5]])for(let i=0;i<N;i++){
 obj(7,n,w*32,h*32,i,q=>{
 let {pen,board,ink,block,loop}=q
 switch(n){
 case 'well':masonry(q,45,14);board(-48,-5,96,10);for(let x=-8;x<9;x+=3)pen(x,-6,x+1,6,2);loop(15,17,10,2,ash,oak);loop(15,17,7,1,ash,tint);break
 case 'cart':at(0,0,0,3,()=>{cart(g,0,0,0);for(let k=-1;k<=1;k++)board(-13,k*5-2,24,5);for(let s of [-1,1]){loop(0,s*10,2,.8,tint,oak);block(-10*s,-8,2,16)}});break
 case 'haystack':loop(0,0,41,2,tint,'#ceb17c');for(let j=0;j<750;j++){let a=r()*tau,v=34*Math.sqrt(r());pen(v*cos(a),v*sin(a),(v+11)*cos(a+.07),(v+11)*sin(a+.07),.55+r(),j%3?'#473324aa':pale)}for(let k=0;k<3;k++)at(0,0,k*PI/3,1,()=>pen(-41,0,41,0,1.7));loop(0,0,5,2,tint,bone);break
 case 'barrels_crates':for(let j=0;j<3;j++)at((j-1)*43,[9,-11,11][j],r()-.5,1,()=>{if(j==i){block(-21,-21,42,42,oak,2);for(let d of [-1,1])pen(-20,d*20,20,-20*d,3);for(let k=-14;k<17;k+=6)pen(k,-18,k,18)}else{loop(0,0,20,2,tint,oak);loop(0,0,16,2,tint,bone);for(let k=-12;k<13;k+=5)pen(k,-11,k,11,1.4);loop(7,-6,3,1,ash,oak)}});break
 case 'market_stall':awning(g,95,57,794+i);if(i==1){board(-47,-3,94,6);for(let j=-40;j<=40;j+=10)pen(j,-25,j*.74,-4,1)}if(i==2){for(let j=-44;j<45;j+=8)block(j,20,8,10,j%16>0?slate:bone);for(let j=-40;j<45;j+=10)pen(j,-23,j,21,1)}board(-49,34,98,13);for(let j=0;j<7;j++){loop(j*13-40,40,5,1.6,tint,[bone,oak,slate][i]);for(let k=0;k<5;k++)loop(j*13-42+r()*5,38+r()*5,1,.5,tint,oak)}break
 case 'woodpile':for(let j=0;j<12;j++)at(r()*20-10,j*7-38,r()*.09-.045,1,()=>board(-72,0,137+r()*13,9));for(let d of [-1,1])block(50*d,-40,5,90,oak,2);break
 case 'signpost':ink([[-70,-15],[42,-15],[72,0],[42,15],[-70,15]],3,tint,oak);for(let j=0;j<12;j++){let x=r()*84-56,y=r()*24-12;pen(x,y,x+28,y,1.3)}loop(-25,0,10,3,tint,bone);pen(-3,0,48,0,3,ash);pen(32,-8,48,0,3,ash);pen(32,8,48,0,3,ash);break
 case 'lantern_post':pavilion(g,44,PI/4,tau+PI/4,4,213);for(let j=0;j<4;j++){g.rotate(PI/2);block(-16,-37,32,6,'#e4ba64',2)}break
 case 'fountain':masonry(q,49,19);masonry(q,24,10);loop(0,0,8,2,tint,bone);for(let j=0;j<8;j++){g.rotate(PI/4);pen(0,6,0,27,1.6,pale);loop(0,28,3,.8,pale)}break
 case 'statue':for(let d of [43,37,31])block(-d,-d,d*2,d*2,cob[d%5],2);ink([[-23,23],[-27,-9],[-11,-24],[19,-21],[25,19],[7,9]],2,tint,slate);for(let j=-15;j<=16;j+=4)pen(j,0,j*1.3,15,1);loop(0,-5,14,2,tint,bone);pen(-26,-26,-26,27,4);break
 case 'campfire':for(let j=0;j<13;j++){g.rotate(tau/13);loop(0,37,8,1.6,tint,cob[j%5])}for(let j=0;j<4;j++){g.rotate(.8);board(-29,-5,58,10)}for(let j=0;j<9;j++){g.rotate(2.4);ink([[-7,0],[1,r()*17+7],[8,0],[0,-9]],1,ash,j%2?'#d59854':pale)}break
 case 'tent':awning(g,i?88:111,69,i+41);if(i)board(-43,-3,86,6);break
 case 'chest':chest(q);break
 case 'flower_patch':for(let j=0;j<110;j++){let a=r()*tau,v=Math.sqrt(r());let x=63*cos(a)*v,y=39*sin(a)*v;oval(x,y,7,3,a,'#889161',1);if(j%2)flower(x+2,y-3,i)}break
 case 'vegetable_bed':block(-78,-44,156,88,'#aa916d',2);for(let j=0;j<4;j++){board(-76,20*j-37,152,16);for(let k=0;k<8;k++)at(-66+19*k,20*j-29,r()*tau,1,()=>{for(let l=0;l<6;l++){g.rotate(1.05);oval(4,0,5,2.6,0,i?'#84916a':'#a7a665',.86)}loop(0,0,3,1,ash,i?bone:'#a86e48')})}break
 case 'scarecrow':board(-46,-4,92,8);block(-4,-38,8,77);for(let d of [-1,1])for(let j=-5;j<=5;j++){pen(d*34,0,d*(42+r()*9),j*2,1.6,oak);pen(0,19,j*4,34+r()*10,1.5,oak)}ink([[-34,-10],[38,-8],[37,10],[14,9],[21,29],[-19,26],[-14,8],[-35,10]],2,tint,slate);loop(0,-12,17,2,tint,oak);loop(0,-12,10,2,ash,bone);for(let j=-1;j<=1;j++)pen(j*5,6,j*6,21,1.6);for(let j=-2;j<=2;j++)pen(13*j,-8,13*j,7,1.3);break
 case 'headstones':for(let j=0;j<3+i;j++)at(j*28-55,14*(j%2)-7,r()*.32-.16,1,()=>{block(-11,-18,22,42,slate,1.5);for(let k=0;k<8;k++){let z=r()*29-11;pen(-9,z,-4,z-2,.63)}pen(0,-11,0,14,2.1,ash);pen(-6,-4,6,-4,2,ash);block(-12,-23,24,10,bone,1.5);pen(-9,-18,8,-18,1.3)});break
 case 'boat':for(let s of [1,.88])at(0,0,0,s,()=>{let p=[];for(let j=0;j<42;j++){let a=tau*j/42;p.push([101*cos(a),39*sin(a)*(1-.34*cos(a))])}ink(p,2,tint,s==1?oak:bone)});for(let j=-4;j<=4;j++){let h=30*(1-j*j/31);block(j*17-4,-h,8,2*h,oak,1.5);pen(j*17-2,-h,j*17-2,h,1,pale)}for(let d of [-1,1]){pen(-52,d*16,54,d*14,2);pen(54,d*14,87,0,2);loop(-63,d*11,6,1.5,ash,oak)}pen(-61,0,83,0,3);if(i){ink([[-57,-23],[30,-11],[60,22],[-22,14]],2,tint,bone);for(let k=0;k<11;k++)pen(-52+k*6,-21+k,-23+k*6,13+k*.72,1)}loop(0,0,6,2,ash,bone);break
 }
 })
}
for(let [n,w,h] of [['pier',512,96],['wooden_fence',256,32],['hedge',256,64],['stone_wall',512,96],['palisade',512,64],['wood_bridge_middle',256,320],['wood_bridge_end',128,320],['stone_bridge_middle',256,320],['stone_bridge_end',128,320],['boundary',512,64]]){
 canvas(w,h)
 let end=n.endsWith('end'),bridge=n.includes('bridge'),stone=n.startsWith('stone')
 if(n==='hedge'){
 for(let x=0;x<w;x+=18)wrap(x,32,()=>g.drawImage(crown(x%9),-31,-31,62,62))
 }else if(n=='boundary'||n=='wooden_fence'){
 for(let x=0;x<w;x+=64)wrap(x, h/2,()=>{
 let q=quill(g,wrap.s)
 if(h==32)q.board(-32,-6,64,12)
 else {q.ink([[-32,-12],[0,-6],[32,-12]],3,soot);q.ink([[-14,-9],[0,22],[14,-9]],2,soot,bone);q.pen(-9,-6,0,14,1.8)}
 q.block(-31,h==32?-13:-22,13,22,oak,1.6);q.loop(-24,h==32?-2:-10,4,1,ash,bone)
 })
 }else{
 let rail=bridge?32:12
 if(stone)paving(32,16,cob,false)
 else {for(let x=0;x<w;x+=16)wrap(x+8,h/2,()=>{
 let q=quill(g,wrap.s)
 at(0,0,PI/2,1,()=>{q.board(-h/2+3,-8,h-6,16);if(n=='palisade')q.ink([[-26,-8],[-31,0],[-26,8],[-17,0]],1.5,ash,bone)})
 },h/2)}
 for(let d of [-1,1])for(let x=0;x<w;x+=64)wrap(x,h/2+d*(h/2-rail*.53),()=>{
 let q=quill(g,wrap.s)
 if(stone)for(let k=0;k<2;k++){q.block(-32+32*k,-rail*.45,32,.9*rail,cob[(x/64+k)%5],1.9);for(let j=0;j<5;j++)q.pen(k*32-29+j*4,rail*.35,k*32-25+j*4,0,1)}
 else q.board(-32,-rail*.44,64,rail*.88)
 if(bridge||n=='pier'){q.loop(0,0,rail*.45,2,soot,bone);q.loop(0,0,rail*.29,1.6,ash,oak);q.pen(-4,0,4,2,1.6)}
 },rail*.51)
 if(end){let q=quill(g,178);for(let j=0;j<10;j++)q.block(1,j*32,23,32,stone?bone:oak,2)
 for(let d of [26,294]){q.block(4,d-22,44,44,bone,3);q.pen(4,d-22,48,d+22,2);q.pen(4,d+22,48,d-22,2)}}
 }
 emit(n=='boundary'?8:7,n,0,end?'none':'x',end?'cap':'strip',{turn:true})
}
obj(7,'wall_tower',256,256,0,()=>fort(g,48,0),{fixed:true,turn:true})
obj(7,'gate',384,128,0,({board,block,pen})=>{
 for(let j=0;j<16;j++)board(-108+j*13,-18,13,36)
 for(let d of [-1,1]){block(-108,d*12-3,211,6,oak);at(d*112,0,0,1,()=>fort(g,43,0));pen(0,0,d*66,14,3)}
},{fixed:true,turn:true})
for(let [i,[n,w]] of [['team_base',384],['flag_stand',128],['dungeon_cage',256],['supply_cache',128],['compass_rose',512],['border_corner',256]].entries()){
 obj(8,n,w,w,0,({ink,block,pen,loop,board})=>{
 if(i==0){for(let j=0;j<8;j++){g.rotate(PI/4);block(-17,-45,34,14,bone,1);for(let x=-16;x<15;x+=8)block(x,-49,6,7,slate)}
 loop(0,0,31,2,soot,bone);for(let j=0;j<8;j++){g.rotate(PI/4);ink([[0,-29],[6,-6],[0,0],[-7,-7]],1,soot,j%2?oak:slate)}loop(0,0,8,2,ash,bone)}
 if(i==1){loop(-27,26,19,2,ash,bone);loop(-27,26,12,2,ash,oak);block(-30,-44,6,74);ink([[-23,-40],[8,-34],[39,-42],[27,-20],[42,1],[7,8],[-23,1]],2,tint,bone);pen(-21,-34,32,-36);pen(-20,-3,36,-4);loop(-27,-46,5,2,tint,pale)}
 if(i==2){for(let j=0;j<9;j++)board(-43,-43+j*10,86,10);for(let j=-4;j<=4;j++){block(j*10-2,-43,4,87,slate);block(-44,j*10-2,88,4,slate)}for(let d of [-1,1])for(let b of [-1,1])block(d*40-6,b*40-6,12,12);loop(0,0,11,2,tint,bone);loop(0,-3,3,1,ash,soot);pen(0,-1,0,6,3,soot)}
 if(i==3){chest({board,block,loop});for(let j=0;j<4;j++){g.rotate(PI/2);block(-5,-22,10,23,pale,1)}}
 if(i==4){for(let R of [40,38,32,30,23])loop(0,0,R,.66,tint);for(let j=0;j<120;j++){g.rotate(tau/120);pen(0,32,0,j%5?34:38,.5,tint)}
 for(let j of [1,0])for(let k=0;k<8;k++){g.rotate(PI/4);at(0,0,j*PI/8,1,()=>{let d=j?23:k%2?36:50;for(let s of [-1,1])ink([[0,-d],[5*s,-5],[0,0]],.65,tint,s<0?soot:pale)})}loop(0,0,5,1,tint,pale)}
 if(i==5){for(let k=0;k<2;k++){g.save();if(k)g.transform(0,1,1,0,0,0)
 board(-46,-45,94,5);for(let j=0;j<4;j++){let x=-34+19*j;ink([[x,-40],[x+8,-26],[x+19,-40],[x+9,-35]],1,soot,bone);loop(x+9,-28,2,1,tint,pale)}
 for(let j=0;j<26;j++){let t=j*.39;pen(-34+j,-34+sin(t)*j,-30+j,-30+sin(t)*j,1)}
 g.restore()}pavilion(g,13,0,tau,8,49)}
 },{fixed:true})
}
for(let [i,n] of ['fog','paper','watercolour','cloud_shadow'].entries()){
 let w=i==0||i==3?1024:2048;canvas(w,w)
 let a=g.createImageData(w,w),f=[3,6,12,24,48,96,192].map(t=>randfield(t))
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){
 let v=0;for(let j=0;j<7;j++)v+=f[j](x,y)*[74,40,21,14,7,4,3][j]
 let z=i==1?194+v*.24+(r()+r()-1)*70:i==2?154+v*.82+13*sin(v/10)+r()*11:127+v*1.48
 let j=4*(y*w+x);a.data[j]=a.data[j+1]=a.data[j+2]=i?z:255;a.data[j+3]=i?255:z}
 g.putImageData(a,0,0);emit(i?9:8,n,0,'xy','tile')
}
Promise.all(pending).then(()=>{console.log(assets.length);fs.writeFileSync('index.json',JSON.stringify(assets))})
