export const names=['sky','road','kit','facade','market','tree','cast']
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export function options(input={}){
  const num=(k,d,a,b)=>clamp(Number(input[k])||d,a,b)
  return {seed:Math.floor(num('seed',71,1,99999)),width:num('width',6,5,9),crowd:Number(input.crowd)===0?0:Math.floor(num('crowd',9,1,16)),light:['morning','dusk'].includes(input.light)?input.light:'stormbreak',cloth:input.cloth==='blue'?'blue':'red'}
}
export function generate(input){
  const cfg=options(input)
  let seed=cfg.seed
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const curve=rand()*2+3
  const axis=z=>-curve*(1-Math.cos(clamp(z-8,0,62)*.10))
  const half=cfg.width/2, batches=names.map(()=>[]),blocks=[]
  const full=[0,0,1,1],stone=[.002,.002,.498,.498],oak=[.002,.502,.498,.998],red=[.502,.002,.998,.498],blue=[.502,.502,.998,.998]
  const sail=cfg.cloth==='red'?red:blue
  function q(id,a,b,c,d,uv=full,t=1,span=0,wind=0){
    for(const i of [0,1,2,0,2,3]){
      const right=i===1||i===2, bottom=i<2
      batches[id].push(...[a,b,c,d][i],uv[right?2:0],uv[bottom?3:1],t,right?span:-span,bottom?wind:0)
    }
  }
  q(0,[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0])
  // Local facade coordinates run along a lot, then upward, then out to the street.
  let pt=(x,y,z)=>[x,y,z]
  function box(x,y,z,w,h,d,uv=stone,t=1){
    const [a,b,c,e]=[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]].map(([i,j])=>pt(i,y,j))
    const [A,B,C,E]=[a,b,c,e].map(([i,j,k])=>[i,j+h,k])
    q(2,a,b,B,A,uv,t*.79);q(2,b,c,C,B,uv,t*.68);q(2,e,c,C,E,uv,t*.91);q(2,a,e,E,A,uv,t*.83)
    q(2,A,B,C,E,uv,t);q(2,a,b,c,e,uv,t*.43)
  }
  function panel(id,x,y,z,w,h,uv,t=1,wind=0){
    q(id,pt(x-w/2,y,z),pt(x+w/2,y,z),pt(x+w/2,y+h,z),pt(x-w/2,y+h,z),uv,t,0,wind)
  }
  function figure(i,x,y,z,h,w){
    if(i!==5&&!cfg.crowd)return
    const u=(i%3)/3,v=i<3?0:.5
    q(6,[x,y,z],[x,y,z],[x,y+h,z],[x,y+h,z],[u+.002,v+.001,u+.331,v+.499],1,w/2)
    if(y<.25)blocks.push([x,z,i===3?.71:.38])
  }
  function olive(x,z,h){
    blocks.push([x,z,.5])
    for(let i=0;i<3;i++){
      const dx=Math.cos(i*1.047)*h*.74,dz=Math.sin(i*1.047)*h*.74
      q(5,[x-dx,-.08,z-dz],[x+dx,-.08,z+dz],[x+dx,h,z+dz],[x-dx,h,z-dz],full,1-i*.065)
    }
  }
  function jar(x,y,z,s){
    let prev
    for(const [r,v] of [[.16,0],[.29,.44],[.27,.56],[.12,.65],[.11,.75],[.15,.77],[.14,.81],[0,.81]]){
      const ring=Array.from({length:13},(_,k)=>pt(x+s*r*Math.cos(k*.524),y+s*v,z+s*r*Math.sin(k*.524)))
      if(prev)for(let k=0;k<12;k++)q(2,prev[k],prev[k+1],ring[k+1],ring[k],[.12,.57,.16,.71],r===0?.15:1.04+.36*Math.cos(k*.524))
      prev=ring
    }
  }
  // Continuous quayside, joints follow the curvature without stretching across bends.
  for(let z=-14;z<84;z++){
    const a=axis(z),b=axis(z+1),edge=half+.82
    q(1,[a-20,0,z],[a+edge,0,z],[b+edge,0,z+1],[b-20,0,z+1],[0,-(z+1)/4.6,(20+edge)/4.6,-z/4.6])
    q(2,[a+edge,-5,z],[b+edge,-5,z+1],[b+edge,0,z+1],[a+edge,0,z],stone,.64)
    if(z>=10&&z<=40 || z>68)box(a+half+.17,0,z,.68,.45+rand()*.13,1.08,[0,0,.24,.21])
  }
  // A fabric roof with a sagging free edge, stitched valance and timber supports.
  function awning(w,d,h,uv){
    const edge=(u,f)=>pt((u-.5)*w,h+.82*(1-f)-Math.sin(u*Math.PI)*.34*f+Math.sin(u*26)*.045*f,d*f)
    for(let k=0;k<24;k++){
      const u=k/24,v=(k+1)/24,l=uv[0]+u*.496,r=uv[0]+v*.496
      q(2,edge(u,1),edge(v,1),edge(v,0),edge(u,0),[l,uv[1],r,uv[3]-.08],.99)
      let a=edge(u,1),b=edge(v,1)
      q(2,[a[0],a[1]-.24,a[2]],[b[0],b[1]-.24,b[2]],b,a,[l,uv[3]-.09,r,uv[3]],1,0,1)
    }
    for(const i of [-1,1]){
      box(i*(w*.5-.12),0,d-.14,.12,h,.12,oak)
      box(i*(w*.5-.12),h-.11,d/2,.14,.12,d,oak)
    }
  }
  function house(side,z,w,h,kind,angle=0){
    const before=pt, slope=(axis(z+w/2)-axis(z-w/2))/w+angle
    const wall=axis(z)+side*(half+.57+Math.abs(angle)*w*.5)
    pt=(x,y,d)=>[wall+side*(x*slope-d),y,z+side*x+d*slope]
    box(0,-5,-2.51,w+.08,5.015,5.4,stone,.65)
    box(0,0,-2.51,w,h,5,stone,.82)
    for(const end of [-1,1]){
      const x=end*(w*.5+.006)
      q(3,pt(x,0,-5),pt(x,0,0),pt(x,h,0),pt(x,h,-5),full,.8)
    }
    panel(kind===1?4:3,0,0,0,w,h,full,side<0?.87:1.07)
    box(0,h-.16,-2.38,w+.4,.25,5.45,oak,.83)
    box(0,h+.09,-2.38,w+.48,.14,5.53,red,.86)
    for(let x=-w*.46;x<w*.48;x+=.51) box(x,h-.31,.18,.135,.19,.53,oak)
    if(kind===1){
      awning(w*.94,2.04,4.65,sail)
      box(0,0,.51,w*.88,.72,.83,oak)
      for(let i=0;i<8;i++)jar((i-4)*w*.1,.72,.57,.65+rand()*.57)
    }else{
      for(let k=0;k<3;k++)box(0,k*.083,.25,2.5-k*.25,.084,1.15-.27*k)
      box(0,h*.505,.06,w,.13,.23,[0,.1,.49,.17])
      for(let k of [-1,1])box(k*w*.115,.22,.07,.16,h*.46-.22,.21)
      if(kind===2){
        const y=h*.58
        box(0,y, .68,w*.66,.2,1.52,oak)
        for(let k=-2;k<=2;k++){
          box(k*w*.153,y-.23,.67,.18,.25,1.65,oak)
          box(k*w*.153,y,1.31,.11,h-y,.13,oak)
        }
        for(let k=0;k<3;k++)box(0,y+.24+k*.43,1.31,w*.66,.075,.09,oak)
        box(0,h,.73,w*.72,.16,1.77,oak)
        panel(2,-.31,y-.54,1.41,1.31,1.68,sail===red?blue:red,1,1)
      }else if(kind===3) awning(w*.66,1.72,2.86,rand()>.5?blue:red)
      for(let j=0;j<3;j++)jar(-w*.37+j*.48,.01,.4,.6+rand()*.63)
    }
    pt=before
  }
  // Fishing boats off the quay. Narrow curved hulls and full square sails.
  for(const [x,z,s] of [[6,23,.56],[14,33,.74],[25,16,.94]]){
    const Y=-1.85
    for(let k=0;k<14;k++){
      const at=(u,v)=>[x+s*4.4*(u-.5),Y+s*(v+.45*(2*u-1)**4),z+s*.31*Math.sin(u*3.14)]
      const a=k/14,b=(k+1)/14
      q(2,at(a,-.25),at(b,-.25),at(b,.22),at(a,.22),oak,.51)
      const sheet=(u,v)=>[x+s*2.65*(u-.5),Y+s*(.52+2.21*v+.34*(u-.5)**2),z-s*.48*Math.sin(u*3.14)]
      q(2,sheet(a,0),sheet(b,0),sheet(b,1),sheet(a,1),[.02+a*.12,.03,.02+b*.12,.10],1.12)
    }
    box(x,Y,z,.075,3.14*s,.08,oak,.42)
    box(x,Y+2.78*s,z,2.96*s,.05,.06,oak,.48)
  }
  house(-1,4.6,8.5,5.9,1,.08)
  house(1,5.7,8.4,5.36,2,-.16)
  for(const side of [-1,1]){
    for(let z=-12;z<-1;z+=6)house(side,z+3,5.98,5+rand()*2,2)
    for(let z=side===1?41:9;z<69;){
      const w=5.5+rand()*3
      house(side,z+w/2,w-.07,4+rand()*2.9,1+Math.floor(rand()*3))
      z+=w
    }
  }
  olive(half+.72,4.35,3.97)
  // Terminate both ends with a stone gatehouse beyond the player bounds.
  for(const end of [-1,1]){
    const z=end<0?-10:76,x=axis(z),span=2*half+5
    box(x,-5,z+end*2.6,span,12,5,stone,.8)
    panel(3,x,0,z,span,7,full,.85)
    box(x,6.85,z,span+.46,.33,1.1,oak,.85)
    for(const side of [-1,1]){
      const pillar=x+side*(half+.8)
      box(pillar,-5,z,1.4,13.1,1.5,stone,.91)
      box(pillar,8.1,z,1.66,.4,1.75,stone)
      panel(2,pillar,3.9,z-end*.8,.94,3.93,sail,.93,1)
    }
    for(let j=-3;j<=3;j++)box(x+j*1.05,7,z,.66,.82,.79,stone)
  }
  for(const z of [27,39,71])olive(axis(z)+half-.28,z,2.45+rand()*1.1)
  figure(0,1-half,.02,3.45,1.7,1.7)
  figure(5,1.45-half,.02,2.62,1,1)
  figure(5,half-.4,.02,6.13,1.02,1.02)
  figure(1,.08,0,6.65,1.78,1.78);figure(2,.84,0,6.92,1.74,1.74)
  figure(3,1.44-half,0,9.66,1.77,1.77);figure(4,.65-half,0,10.26,1.86,1.86)
  for(let i=0;i<cfg.crowd;i++){
    const z=14+(i+rand()*.6)*53/cfg.crowd
    figure([1,2,4][i%3],axis(z)+(rand()-.5)*2.85,0,z,1.78,1.78)
  }
  return {curve,batches:batches.map(b=>new Float32Array(b)),axis,half,blocks,cfg}
}

// Project static surfaces onto the paving once at generation. Store three
// different sun positions in the color channels of a single texture.
export function bake(world){
  const W=512,H=2048,pixels=new Uint8Array(W*H*4).fill(255)
  const data=world.batches[2]
  for(let ch=0;ch<3;ch++){
    const dx=[.75,-.49,-1.75][ch],dz=[-1.22,-.93,.61][ch]
    const dim=(x,y,v)=>{if(x>=0&&x<W&&y>=0&&y<H){
      let i=(x+y*W)*4+ch;pixels[i]=Math.min(pixels[i],v)
    }}
    function oval(x,z,rx,rz,v){
      for(let j=-rz;j<rz;j+=.048){
        const d=rx*Math.sqrt(Math.max(0,1-j*j/(rz*rz)))
        for(let i=-d;i<d;i+=.045)dim(Math.floor((x+i+18)*20),Math.floor((z+j+16)*20),v)
      }
    }
    const X=i=>(data[i]+dx*data[i+1]+18)*20,Z=i=>(data[i+2]+dz*data[i+1]+16)*20
    for(let i=0;i<data.length;i+=24){
      if(data[i+1]<0||data[i+9]<0||data[i+17]<0)continue
      if(data[i+4]>.50&&data[i+3]<.5&&data[i+1]<2)continue
      const a=X(i),b=X(i+8),c=X(i+16),u=Z(i),v=Z(i+8),w=Z(i+16)
      for(let y=Math.ceil(Math.min(u,v,w));y<Math.max(u,v,w);y++){
        const l=(u<=y)!=(v<=y)?a+(y-u)*(b-a)/(v-u):c+(y-w)*(a-c)/(u-w)
        const r=(v<=y)!=(w<=y)?b+(y-v)*(c-b)/(w-v):c+(y-w)*(a-c)/(u-w)
        for(let x=Math.max(0,Math.ceil(Math.min(l,r)));x<Math.min(W,Math.max(l,r));x++)dim(x,y,80)
      }
    }
    for(const [x,z,r] of world.blocks){
      oval(x,z,r,r*.6,32)
      for(let j=0;j<22;j++)oval(x+dx*j*.074,z+dz*j*.074,r*.65,r*.5,58)
      if(r===.5)for(let i=0;i<380;i++){
        const d=2.65*Math.sin(i*61.2)
        oval(x+dx*3.5+d*Math.cos(i),z+dz*3.5+d*Math.sin(i),.14,.10,90)
      }
    }
  }
  return pixels
}
export const start=()=>({x:0,z:0,yaw:0,pitch:.135,aerial:false,zoom:1})
export function walk(world,p,right,forward,dt){
  const m=Math.min(.065,dt)*2.56/Math.max(1,Math.hypot(right,forward))
  const a=Math.cos(p.yaw),b=Math.sin(p.yaw)
  let x=p.x+m*(a*right+b*forward),z=clamp(p.z+m*(a*forward-b*right),-7,73)
  for(const [i,j,r] of world.blocks){
    const d=Math.hypot(x-i,z-j)
    if(d<r+.14&&d>0){x=i+(x-i)*(r+.14)/d;z=j+(z-j)*(r+.14)/d}
  }
  const low=world.axis(z)-world.half+(z>=0&&z<9?1.88:1.15)
  p.x=clamp(x,low,world.axis(z)+world.half-(z>10&&z<40?.96:1.15))
  p.z=z
}
export function camera(p,aspect){
  const d=p.aerial?13/p.zoom:0
  return [p.x-d*Math.sin(p.yaw),1.56+d*1.16,p.z-d*Math.cos(p.yaw),p.yaw,p.aerial?-.76:p.pitch,aspect,(p.aerial?1.8:Math.min(1.94,1.12+.51*aspect)*p.zoom)]
}
export const vertex=`#version 300 es
layout(location=0) in vec3 pos;
layout(location=1) in vec2 tex;
layout(location=2) in vec3 attr;
uniform vec3 eye;
uniform vec4 view;
uniform int id;
uniform float time;
out vec2 uv;
out vec3 world;
out float tint;
void main(){
  uv=tex;tint=attr.x;
  if(id==0){gl_Position=vec4(pos.xy,.99998,1.);world=pos;return;}
  float a=cos(view.x),b=sin(view.x),c=cos(view.y),s=sin(view.y);
  world=pos+vec3(a,0.,-b)*attr.y;
  world.z+=attr.z*.065*sin(time*2.2+pos.x*3.+pos.z*2.);
  vec3 p=world-eye;
  vec3 d=vec3(dot(p.xz,vec2(a,-b)),p.y,dot(p.xz,vec2(b,a)));
  vec3 v=vec3(d.x,c*d.y-s*d.z,s*d.y+c*d.z);
  gl_Position=vec4(v.x*view.w/view.z,v.y*view.w,v.z*1.00038-.10,v.z);
}`
export const fragment=`#version 300 es
precision highp float;
precision highp int;
in vec2 uv;
in vec3 world;
in float tint;
uniform vec3 eye;
uniform vec4 view;
uniform int id,light;
uniform float time;
uniform sampler2D art,shade;
out vec4 color;
void main(){
  vec3 col;
  if(id==0){
    vec2 p=world.xy*vec2(view.z,1.)/view.w;
    float up=cos(view.y)*p.y+sin(view.y);
    float f=cos(view.y)-sin(view.y)*p.y;
    float angle=atan(p.x,f)+view.x;
    float turn=atan(sin(angle),cos(angle));
    float u=clamp(.484+turn/3.14159,.002,.998);
    if(abs(turn)>1.45)u=mix(u,turn<0.?.05+.04*cos(turn*8.):.95+.04*cos(turn*8.),smoothstep(1.45,2.,abs(turn))); 
    float v=.765-.94*up/length(vec2(p.x,f));
    if(v<.28)v=.28*exp((v-.28)*3.57);
    float waves=sin(v*480.+sin(u*310.)+time*1.7);
    float vy=v>.89?.89+.095*sin((v-.89)*10.):v;
    col=texture(art,vec2(clamp(u,.002,.998),clamp(vy+smoothstep(.78,.91,v)*waves*.001,.003,.997))).rgb;
    col=mix(col,vec3(.42,.50,.56),smoothstep(2.65,3.14,abs(turn))*.99);
    col=mix(col,vec3(.07,.24,.31)+waves*.016,smoothstep(1.01,1.54,v));
    col=mix(col,vec3(.12,.21,.30),smoothstep(.0,.35,-v));
  }else{
    vec4 t=texture(art,uv); if(t.a<.48)discard;
    col=t.rgb*tint;
    // Ink follows the printed surface and recedes into the distance.
    float luma=dot(t.rgb,vec3(.28,.61,.11));
    float edge=smoothstep(.08,.38,fwidth(luma))*(1.-smoothstep(4.,16.,length(world-eye)));
    col=mix(col,vec3(.075,.056,.084),edge*.41);
    if(id==2&&world.y<-.1)col*=vec3(.65,.79,.91); 
    if(id==1){
      vec3 m=texture(shade,(world.xz+vec2(18.,16.))*20./vec2(512.,2048.)).rgb;
      float lit=light==0?m.r:light==1?m.g:m.b;
      float ink=smoothstep(.61,.8,lit);
      float line=step(.68,fract((world.x+world.z*.46)*38.))*(1.-smoothstep(3.,9.,distance(world,eye)));
      col*=mix(vec3(.42,.49,.63)+lit*.39-line*.123,vec3(1.09,1.06,1.04),ink);
      col*=.74+.26*smoothstep(.1,.34,lit);
    }else{
      col*=.76+.24*smoothstep(0.,1.2,world.y);
      if(id==3||id==4){
        float leaves=sin(world.z*9.+world.y*14.)+sin(world.y*19.-world.z*16.)+sin(world.z*23.);
        if(world.x>1.7&&leaves>1.25)col*=vec3(.64,.69,.8);
      }
    }
    col=mix(col,vec3(1.,.85,.65),.68*smoothstep(8.,62.,length(world-eye)));
  }
  col=mix(vec3(.045,.055,.092),col,smoothstep(-.21,.26,dot(col,vec3(.3,.6,.1))));
  if(light==0)col=mix(col*vec3(.97,1.02,1.08),vec3(.95,.83,.69),.12);
  if(light==2)col=mix(col*vec3(.57,.54,.75),col*vec3(1.17,.76,.48),smoothstep(.33,.93,col.r));
  color=vec4(col,1.);
}`
