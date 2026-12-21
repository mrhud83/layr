// Architectural vocabulary for the Aegean territory. Each front has a
// right-handed plan edge e, an outward normal n, and heights in metres.
// All parts write to houses.js material batches (also used by the editor).
import { ShapeUtils, Vector2 } from "three";

const ivory=[1.14,1.10,1.04,.42], buff=[.92,.82,.69,.69], umber=[.49,.37,.27,.77];
const red=[.46,.044,.019,.65], cedar=[.94,.59,.36,.6], shade=[.19,.15,.125,.7];
const tint=(c,k)=>[c[0]*k,c[1]*k,c[2]*k,c[3]];
const up=[0,0,1], tau=Math.PI*2;
const uv=(w,h)=>[[0,0],[w,0],[w,h],[0,h]];

export function typeOfSite(w, length, width) {
  if(w.use==="worship") return "sanctuary";
  if(w.use==="infirmary" || w.use==="hospital") return "asclepeion";
  if(w.use==="market") return "agora";
  if(w.use==="school" || width>=17 || length>42 || (length>24 && width>11)) return "stoa";
  return "house";
}

// Revolved profiles with separate normals for every moulding. Caps are
// buried inside the next member. Taper and neck persist on the phone tier.
function profile(mesh,p,sections,count,col) {
  for(let i=0;i<count;i++){
    const a=i*tau/count,b=(i+1)*tau/count;
    const point=([z,r],t)=>[p[0]+r*Math.cos(t),p[1]+r*Math.sin(t),p[2]+z];
    for(let j=1;j<sections.length;j++){
      const lo=sections[j-1],hi=sections[j], dz=hi[0]-lo[0],dr=hi[1]-lo[1], d=Math.hypot(dz,dr);
      const n=[Math.cos((a+b)/2)*dz/d,Math.sin((a+b)/2)*dz/d,-dr/d];
      mesh.quad(point(lo,a),point(lo,b),point(hi,b),point(hi,a),n,
        [[a*.18,lo[0]/2],[b*.18,lo[0]/2],[b*.18,hi[0]/2],[a*.18,hi[0]/2]],col);
    }
  }
}

// A cloth has a free edge, a load-bearing edge and folds across the weave.
// Keep the silhouette inexpensive, with actual relief under changing light.
function textile(m,P,x,y,z,width,drop,reach,col,phone) {
  const nx=phone?6:16, ny=phone?3:6;
  const point=(u,v)=>{
    const sag=Math.sin(u*Math.PI), wind=Math.sin(13*u+v)*.035;
    return P(x+width*(u-.5),y+v*reach+wind*v,
      z-v*drop-.12*sag*v-.075*Math.sin(Math.PI*v)+.026*v*Math.sin(u*19));
  };
  for(let i=0;i<nx;i++) for(let j=0;j<ny;j++){
    const u=i/nx,v=j/ny,a=point(u,v),b=point(u+1/nx,v),c=point(u+1/nx,v+1/ny),d=point(u,v+1/ny);
    const A=b.map((s,k)=>s-a[k]),B=d.map((s,k)=>s-a[k]);
    const N=[B[1]*A[2]-B[2]*A[1],B[2]*A[0]-B[0]*A[2],B[0]*A[1]-B[1]*A[0]];
    const L=Math.hypot(...N)||1;
    m.quad(a,d,c,b,N.map(s=>s/L),[[u,v],[u,v+1/ny],[u+1/nx,v+1/ny],[u+1/nx,v]],
      tint(col,(j===ny-1?.79:1)*(.88+.12*Math.sin(u*19))));
  }
}

export function buildAegeanHouse({M,r,base,gTop,floor1,eave,H,frontSide,nbr,rec,lite,primary,phone,
  doors,occBoxes,blobs,hAt,onRoad,hi}) {
  const civic=r.style!==undefined, shrine=r.style==="sanctuary", healing=r.style==="asclepeion";
  const medium=!rec && !civic && Math.hypot(...r.c)>(phone ? 115 : 215);
  const z=gTop+.15, top=civic?gTop+(shrine?8.4:healing?5.25:6.1):eave;
  const two=!civic && top>floor1+1.9;
  const pale=tint(ivory,.78+.29*H(25)), stucco=H(21)<.24?[.94,.62,.36,.66]:[1,.96,.86,.66];
  const paint=healing?[.09,.27,.26,.5]:H(87)<.77?red:[.81,.60,.30,.4];
  const axis=r.u,V=[-axis[1],axis[0]], half=frontSide<2?r.b:r.a, depth=frontSide<2?r.a:r.b;
  const W=2*half, D=2*depth;
  const pediment=shrine && W>4 && D>5;
  const hip=!r.polygon && !r.home && !civic && r.b>1.65 && H(6)<.42;
  const rise=pediment?Math.min(4,W*.16):hip?r.b*(.29+.11*H(12)):0;
  const gallery=two && W>4.4 && D>4 && !rec && (r.n>1? r.k%3!==1 : H(29)>.32);
  const box=(m,p,w,d,h,e,n,col,tile=3.6)=>{
    if(Math.min(w,d,h)>.001)m.box(...p,w/2,d/2,h/2,e,n,tile,col,false);
  };
  if(rec)Object.assign(rec,{nbr,ridge:top+.035*r.b,pitch:.035,bF:r.b,bB:r.b,roofK:"clay",hip:[0,0],sA:-r.a,sB:r.a,rsA:-r.a,rsB:r.a});
  if(primary)occBoxes.push({c:r.c,u:axis,a:r.a,b:r.b,eave:top+.42,ridge:top+.42+rise,alb:.46});
  const corner=(s,t)=>[r.c[0]+s*axis[0]+t*V[0],r.c[1]+s*axis[1]+t*V[1]];
  const rect=[corner(-r.a,-r.b),corner(r.a,-r.b),corner(r.a,r.b),corner(-r.a,r.b)];
  // Keep a bent footprint's perimeter instead of roofing across the missing corner.
  const polygon=r.polygon;
  const outline=polygon||rect;
  const rings=[outline,...(polygon?r.holes:[])];
  const vec=ring=>ring.map(([x,y])=>new Vector2(x,y));
  const vertices=rings.flat();
  const roofZ=top-.045;
  for(const ids of ShapeUtils.triangulateShape(vec(outline),rings.slice(1).map(vec))){
    const points=ids.map(i=>[...vertices[i],roofZ]);
    M.plaster.tri(...points,up,points.map(([x,y])=>[x/3,y/3]),[.76,.59,.398,.8]);
  }

  // Low terracotta hips. Separate UV frames keep tile rows parallel
  // to each eave, with a stone cornice hiding the underside.
  if (hip) {
    const a=r.a+.11,b=r.b+.11,c=a-b*.81, low=top+.18;
    const Q=(u,v,h=0)=>[...corner(u,v),low+h];
    const col=tint([1.02,.87,.72,.62],.81+.35*H(66));
    const normal=(axis,d,s)=>{
      const len=Math.hypot(d,rise);
      return [s*axis[0]*rise/len,s*axis[1]*rise/len,d/len];
    };
    for (const s of [-1,1]) {
      M.clay.oquad(Q(-a,s*b),Q(a,s*b),Q(c,0,rise),Q(-c,0,rise),
        normal(V,b,s),[[-a/2,0],[a/2,0],[c/2,b/2],[-c/2,b/2]],col);
      M.clay.tri(Q(s*a,-b),Q(s*a,b),Q(s*c,0,rise),normal(axis,a-c,s),
        [[-b/2,0],[b/2,0],[0,(a-c)/2]],col);
    }
    if (!lite) M.clay.box(...Q(0,0,rise),c+.08,.104,.079,axis,V,2,col);
  }

  for(const ring of rings)for(let k=0;k<ring.length;k++){
    const A=ring[k],B=ring[(k+1)%ring.length],L=Math.hypot(B[0]-A[0],B[1]-A[1]);
    if(L<.015)continue;
    const e=[(B[0]-A[0])/L,(B[1]-A[1])/L],n=[e[1],-e[0]],N=[...n,0];
    const P=(x,y,z)=>[A[0]+e[0]*x+n[0]*y,A[1]+e[1]*x+n[1]*y,z];
    const block=(m,x,y,height,w,d,h,col,tile)=>box(m,P(x,y,height),w,d,h,e,n,col,tile);
    const side=[3,0,2,1][k], party=!polygon && nbr[side]>=0;
    const front=polygon?ring===outline && k===r.entry:side===frontSide;
    const S=M.stone, mid=L/2;
    const panel=(mat,x0,x1,b,t,y,col)=>{
      if(x1-x0<.001||t-b<.001)return;
      const s=mat===S?3.8:2.4;
      const tex=(x,h)=>[(x+H(12)*4)/s,(h-z)/s];
      mat.quad(P(x0,y,b),P(x1,y,b),P(x1,y,t),P(x0,y,t),N,
        [tex(x0,b),tex(x1,b),tex(x1,t),tex(x0,t)],col);
    };
    const post=(x,y,foot,h,rad)=>{
      const R=rad;
      const sections=lite||medium?[[0,R],[h,R*.82]]:phone?
        [[0,R*1.2],[R*.6,R*1.2],[R*.85,R],[h-R*.8,R*.8],[h-R*.32,R*1.2],[h,R*1.2]]:
        [[0,R*1.3],[R*.38,R*1.3],[R*.61,R*1.12],[R*.75,R*1.15],[R*.91,R],[h*.35,R*.97],
         [h-R*1.13,R*.79],[h-R*.93,R*.91],[h-R*.72,R*.87],[h-R*.33,R*1.24],[h,R*1.24]];
      profile(S,P(x,y,foot),sections,lite?6:phone?8:shrine?20:12,pale);
      if(!lite){
        block(S,x,y,foot+R*.19,R*2.84,R*2.84,R*.39,pale);
        block(S,x,y,foot+h-R*.17,R*2.86,R*2.86,R*.38,pale);
      }
    };
    function inset(x0,x1,b,t,d){
      const l=P(x0,0,b),r=P(x1,0,b),u=P(x0,0,t),v=P(x1,0,t);
      const h=P(x0,-d,b),j=P(x1,-d,b),s=P(x0,-d,t),q=P(x1,-d,t);
      const tile=uv(d/3,(t-b)/3);
      S.oquad(l,h,s,u,[...e,0],tile,buff);
      S.oquad(r,j,q,v,[-e[0],-e[1],0],tile,buff);
      S.oquad(l,r,j,h,up,uv((x1-x0)/3,d/3),pale);
      S.oquad(u,v,q,s,[0,0,-1],uv((x1-x0)/3,d/3),umber);
    }
    function wall(mat,b,t,col,doorway,upper){
      const count=Math.max(1,Math.min(15,Math.floor(L/(upper?1.98:2.3))));
      if(lite)panel(mat,0,L,b,t,0,col);
      const doorSlot=doorway?Math.floor(count/2):-1;
      for(let j=0;j<count;j++){
        const lo=L*j/count,hiX=L*(j+1)/count,x=(lo+hiX)/2;
        const door=j===doorSlot, w=door?1.1:upper?.77:.59;
        if(hiX-lo<w+.44 || t-b<2.22 || (!front && !upper && H(k*22+j)<.43)){
          if(!lite)panel(mat,lo,hiX,b,t,0,col);continue;
        }
        const x0=x-w/2,x1=x+w/2,bot=door?z:b+(upper?.71:1.13),end=door?z+2.12:Math.min(t-.24,bot+(upper?1.12:.72));
        const shut=door||H(j+19*k+(upper?62:35))>.48;
        if(!lite){panel(mat,lo,x0,b,t,0,col);panel(mat,x1,hiX,b,t,0,col);
        panel(mat,x0,x1,b,bot,0,col);panel(mat,x0,x1,end,t,0,col);}
        const d=lite ? -.035 : .28;
        if(!lite && (!medium||door))inset(x0,x1,bot,end,d);
        panel(door?M.oak:shut?M.shutter:M.glass,x0,x1,bot,end,-d,door?cedar:shade);
        if(rec)rec.ops.push({p0:P(x0,0,0).slice(0,2),p1:P(x1,0,0).slice(0,2),z0:bot,z1:end,door,shut});
        if (door && lite && primary) {
          const [px,py]=P(x,0,0);
          doors.push({x:px,y:py,nx:n[0],ny:n[1],ex:e[0],ey:e[1]});
        }
        if(lite || (medium && !door))continue;
        if(door){
          const [px,py]=P(x,0,0);
          doors.push({x:px,y:py,nx:n[0],ny:n[1],ex:e[0],ey:e[1]});
          for(const s of [-1,1])block(S,x+s*(w/2+.088),.035,(bot+end)/2,.176,.21,end-bot,pale);
          block(S,x,.062,end+.125,w+.58,.32,.25,pale);
          block(S,x,.082,end+.285,w+.73,.41,.075,buff);
          block(M.oak,x,-.257,(bot+end)/2,.045,.055,end-bot,umber);
          if(!phone)for(const h of [.23,1.82])for(const s of [-1,1])block(M.oak,x+s*.265,-.242,bot+h,.49,.05,.076,cedar);
          const dz=bot-hAt(px,py), stairs=Math.min(9,Math.max(1,Math.ceil(dz/.175)));
          for(let i=0;i<stairs;i++){
            const y=.17+i*.30, h=bot-.014-i*dz/stairs, bottom=hAt(...P(x,y,0).slice(0,2))-.16;
            block(S,x,y,(h+bottom)/2,1.64+.10*i,.35,h-bottom,pale);
          }
          if(!medium && L>4 && !onRoad(...P(x+1.4,.5,0).slice(0,2),.45)){
            const p=P(x+1.4,.51,0);p[2]=hAt(p[0],p[1])-.015;
            const size=.72+.46*H(19);
            profile(M.plaster,p,[[0,.14],[.16,.225],[.48,.27],[.61,.18],[.65,.125],[.74,.14],[.74,.10],[.61,.10]].map(pair=>pair.map(a=>a*size)),phone?8:14,[.49,.18,.078,.84]);
            blobs.push([p[0],p[1],.36,.36,0,.8,hi]);
          }
        }else{
          block(S,x,.042,bot-.045,w+.22,.25,.095,buff);
          block(M.oak,x,.002,end+.055,w+.29,.145,.115,cedar);
          if(!phone||front)block(M.oak,x,-.21,(end+bot)*.5,.046,.09,end-bot,cedar);
        }
      }
    }

    const plinth=civic?z+.68:z;
    panel(S,0,L,base,plinth,0,buff);
    if(!party && L>1.5)block(S,mid,.015,plinth-.094,L,.135,.19,buff);
    const portico=civic && front && L>=4.1 && depth>1.8;
    if(party)panel(S,0,L,plinth,top,0,buff);
    else if(portico || (civic && !polygon && !shrine && L>11)){
      const recess=Math.min(2.5,depth*.5), b=plinth,t=top-.61;
      inset(.32,L-.32,b,t,recess);
      panel(S,0,.32,b,top,0,pale);panel(S,L-.32,L,b,top,0,pale);
      panel(S,.32,L-.32,t,top,0,pale);
      const ww=Math.min(1.34,L*.18);
      panel(S,.32,mid-ww,b,t,-recess,tint(buff,.64));panel(S,mid+ww,L-.32,b,t,-recess,tint(buff,.64));
      panel(M.oak,mid-ww,mid+ww,b,t-1,-recess,cedar);panel(S,mid-ww,mid+ww,t-1,t,-recess,buff);
      const count=Math.max(2,Math.min(16,Math.round((L-1.9)/3)+1)),R=Math.min(.43,L*.054);
      for(let i=0;i<count;i++)post(.96+(L-1.92)*i/(count-1),-.33,b,t-b,R);
      if(front && primary){
        const [x,y]=P(mid,0,0);doors.push({x,y,nx:n[0],ny:n[1],ex:e[0],ey:e[1]});
      }
      if(front && !lite){
        for(let i=0;i<5;i++)block(S,mid,.19+.38*i,b-.14-i*.16,L-.75+.15*i,.4,.28,pale);
        if(L>7)for(const side of [-1,1])textile(M.linen,P,mid+side*ww*1.32,-recess+.09,t-.1,.92,t-b-1,.14,paint,phone);
      }
    }else if(civic){
      panel(S,0,L,plinth,top,0,pale);
      if(!lite)for(let x=1;x<L-.8;x+=3.2)block(S,x,.07,(top+plinth)/2,.47,.22,top-plinth,buff);
    }else{
      wall(H(28)<.6?S:M.plaster,z,two?floor1:top,H(28)<.6?buff:stucco,front,false);
      if(two && gallery && front){
        const l=.48,t=top-.29,b=floor1+.52,d=1.09;
        panel(M.plaster,0,L,floor1,b,0,stucco);panel(S,0,L,t,top,0,pale);
        panel(S,0,l,b,t,0,pale);panel(S,L-l,L,b,t,0,pale);
        inset(l,L-l,b,t,d);
        panel(M.plaster,l,L-l,b,t,-d,tint(stucco,.49));
        panel(M.oak,mid-.47,mid+.47,b,t-.15,-d+.025,shade);
        const spans=Math.max(2,Math.round((L-2*l)/1.7));
        for(let i=1;i<spans;i++)post(l+(L-2*l)*i/spans,-.13,b,t-b,.126);
        block(S,mid,0,b-.05,L-.7,.36,.105,pale);
        if(!lite && !medium && H(28)>.27)textile(M.linen,P,mid-.32,.205,b+.03,Math.min(1.32,L/4),1.07,.082,paint,phone);
      }else if(two)wall(M.plaster,floor1,top,stucco,false,true);
      if(two)block(S,mid,.014,floor1,L,.17,.137,pale);
      if(front && !lite && !medium && L>3.6 && !gallery && H(22)<.62){
        const w=Math.min(L-.86,3.62);
        textile(M.linen,P,mid,.07,z+2.68,w,.25,1.32,paint,phone);
        for(const s of [-1,1])block(M.oak,mid+s*w/2,.68,z+2.58,.085,1.49,.085,cedar);
      }
    }
    const cap=hip ? .14 : pediment ? .24 : .37+.33*H(18);
    block(S,mid,0,top+.5*cap-.05,L,.28,cap+.12,pale);
    if(!lite && !hip)block(S,mid,0,top+cap+.049,L+.05,.38,.095,buff);
    block(S,mid,.044,top-.117,L+.13,.36,.193,pale);
    if(!lite && (front||civic)){
      block(S,mid,.064,top-.26,L+.08,.32,.067,buff);
      if(!phone && (civic||gallery))for(let i=.18;i<L-.1;i+=.33)block(S,i,.17,top-.232,.14,.14,.145,pale);
    }
    if(pediment && !polygon && side<2){
      const z0=top+.24;
      S.tri(P(0,0,z0),P(L,0,z0),P(mid,0,z0+rise),N,[[0,0],[L/4,0],[mid/4,rise/4]],pale);
      const run=Math.hypot(mid,rise);
      for(const s of [-1,1]) S.obox(P(mid+s*mid/2,.04,z0+rise/2),[e[0]*mid/2,e[1]*mid/2,-s*rise/2],
        [n[0]*.27,n[1]*.27,0],[s*e[0]*rise*.095/run,s*e[1]*rise*.095/run,.095*mid/run],3,pale);
      if(front)for(const s of [-1,1]){
        const q=(x,y,z)=>P(mid+x,-y,z0+z);
        M.clay.oquad(q(0,-.21,rise),q(s*mid,-.21,0),q(s*mid,D+.21,0),q(0,D+.21,rise),
          [e[0]*s*rise/run,e[1]*s*rise/run,mid/run],uv(run/2,D/2),buff);
      }
    }
    if(front && !civic && !polygon && D>4.6 && W>4 && H(6)>.52){
      const w=Math.min(4,W-.94),y=-2.08,h=top+2.14;
      for(const s of [-1,1])for(const v of [-1,1])block(M.oak,mid+s*w/2,y+v,top+1.04,.142,.142,2.2,cedar);
      for(const s of [-1,1])block(M.oak,mid,y+s,h,w+.5,.155,.19,cedar);
      if(!lite && !medium)for(let x=-w/2;x<=w/2;x+=phone?.46:.31)block(M.oak,mid+x,y,h+.13,.096,2.63,.12,cedar);
      if(H(39)>.35)block(M.linen,mid,y,h+.207,w,2.31,.042,[.93,.73,.47,.48]);
    }
  }
}

function openRing(p,ccw) {
  const points=p.filter(([x,y],i)=>x!==p[(i+1)%p.length][0]||y!==p[(i+1)%p.length][1]);
  return (ShapeUtils.area(points.map(([x,y])=>new Vector2(x,y)))>0)===ccw?points:points.reverse();
}

export function planSite(w,r) {
  const polygon=openRing(w.p,true), holes=(w.holes||[]).map(p=>openRing(p,false)).filter(p=>p.length>2);
  const area=ShapeUtils.area(polygon.map(([x,y])=>new Vector2(x,y)));
  const style=typeOfSite(w,2*r.a,2*r.b);
  if (polygon.length<3 || area<.1 || Math.min(r.a,r.b)<.1) return {skip:true};
  const bent=holes.length || Math.abs(1-area/(4*r.a*r.b))>.035;
  if(!bent && style==="house")return null;
  let entry=0,width=0;
  polygon.forEach(([x,y],i)=>{
    const [u,v]=polygon[(i+1)%polygon.length],d=Math.hypot(x-u,y-v);
    if(d>width){entry=i;width=d;}
  });
  return {style:style==="house"?undefined:style,polygon:bent?polygon:null,holes,entry};
}
