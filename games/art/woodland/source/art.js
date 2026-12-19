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
