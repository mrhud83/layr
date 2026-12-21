// Plan coordinates are metres east and north. South opens to the Aegean.
// Outside the mapped neighbourhood the relief and shoreline are invented.
import * as THREE from "three";

const tau = Math.PI * 2;
const fract = a => a - Math.floor(a);
const rand = (x,y) => fract(Math.sin(x*127.1+y*311.7)*43758.5453);
const ease = t => t*t*(3-2*t);
const ramp = (a,b,t) => ease(Math.max(0, Math.min(1,(t-a)/(b-a))));
const mix = (a,b,t) => a + (b-a)*t;
function noise(x,y) {
  const i=Math.floor(x), j=Math.floor(y), u=ease(x-i), v=ease(y-j);
  return mix(mix(rand(i,j),rand(i+1,j),u),mix(rand(i,j+1),rand(i+1,j+1),u),v);
}

// Deliberately faceted spurs and short connecting runs, CCW. Keep the
// coastward side tighter than the orchard side. Target about 30 hectares.
export function citadel(scene) {
  const size = Math.min(1, (scene.half-14)/385);
  const phase = tau*rand(scene.seed ?? scene.walls?.[0]?.p?.[0]?.[0] ?? 0, 19);
  const pts=[];
  for(let i=0;i<27;i++){
    const t=tau*(i+.21*rand(i,phase))/27;
    const r=308+25*Math.sin(3*t+phase)+18*Math.cos(5*t-.42*phase)+11*(rand(i,phase+1)-.5);
    pts.push([r*Math.cos(t)*1.065, r*Math.sin(t)*.96+17]);
  }
  const twice=pts.reduce((a,[x,y],i)=>{const [u,v]=pts[(i+1)%pts.length]; return a+x*v-y*u},0);
  const k = size*Math.sqrt(600000/twice);
  return pts.map(p=>p.map(c=>Math.round(c*k*10)/10));
}

export function strand(x) {
  return -445 + 54*Math.cos(x/121) - 43*Math.sin(x/214) +
    10*Math.sin(x/32)+3*Math.sin(x/10) - Math.min(560,Math.abs(x)*.28);
}

export function landscape({area, hAt, phone, U, grass}) {
  const group=new THREE.Group();
  group.name="Aegean coast";
  // The sea must lie below all gate thresholds even on a steep real site.
  const sea=Math.min(-32,...area.map(p=>hAt(...p)-19));
  const segments=phone?5:10, N=segments*area.length;
  const radii=[5,10,14,17,21,27,34,42,51,61];
  while(radii.at(-1)<5300) radii.push(radii.at(-1)*1.058+(phone?8:3));
  const pos=[], colors=[], uv=[], idx=[], wood=[];
  for(let i=0;i<N;i++){
    const j=Math.floor(i/segments), a=area[j], b=area[(j+1)%area.length], t=i%segments/segments;
    const X=mix(a[0],b[0],t), Y=mix(a[1],b[1],t), r=Math.hypot(X,Y);
    for(let k=0;k<radii.length;k++){
      const d=radii[k], x=X*(1+d/r), y=Y*(1+d/r), shore=y-strand(x);
      const f=noise(x/142,y/142), m=noise(x/46,y/46), small=noise(x/16,y/16);
      const ridge=1-Math.abs(2*noise(x/640+2,y/520)-1);
      const ridge2=1-Math.abs(2*noise(x/213+3,y/179)-1);
      const height=16+41*f+16*m+6*small+ramp(110,2100,d)*
        (54+450*ridge**2+107*ridge2+58*f)+ramp(1400,4200,d)*240;
      const islets= Math.max(0,1-Math.hypot((x+870)/480,(y+1120)/160),
        1-Math.hypot((x-1340)/670,(y+1480)/290));
      const coast=shore<0 ? Math.max(-42,.2*shore,islets*(80+90*ridge2)-19) :
        mix(.144*shore,height,ramp(18,162,shore));
      const inland=sea+coast;
      const z=mix(hAt(X*(1+Math.min(d,15)/r),Y*(1+Math.min(d,15)/r))-.22,
        inland,ramp(10,Math.min(143,Math.max(50,Y-strand(X)-20)),d));
      const sand=1-ramp(2,6,z-sea), rock=ramp(125,420,z-sea);
      const grove=ramp(.42,.78,f*.67+m*.33);
      const field=new THREE.Color().setRGB(.32-.225*grove,.24-.125*grove,.101-.046*grove);
      field.lerp(new THREE.Color(.235,.20,.164),rock).lerp(new THREE.Color(.72,.56,.34),sand);
      field.multiplyScalar(.72+.37*small+.18*m);
      colors.push(field.r,field.g,field.b);
      pos.push(x,z,-y);uv.push(x/12,y/12);
      if(d>24 && d<480 && grove>.26 && z>sea+8 && rand(i,k)<grove*.62) wood.push([x,z,-y]);
      if(k){
        const q=i*radii.length+k, p=((i+1)%N)*radii.length+k;
        idx.push(q-1,q,p,p,p-1,q-1);
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  for(const [key,data,n] of [["position",pos,3],["color",colors,3],["uv",uv,2]])
    geo.setAttribute(key,new THREE.Float32BufferAttribute(data,n));
  geo.setIndex(idx);geo.computeVertexNormals();
  const mat=new THREE.MeshStandardMaterial({vertexColors:true,map:grass.c,roughness:.96,side:THREE.DoubleSide});
  mat.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
      vec3 grit = texture2D(map,vMapUv).rgb;
      vec2 farmUV = mat2(.82,.572,-.572,.82)*vMapUv;
      vec2 cell = floor(farmUV*vec2(.15,.26));
      float crop = fract(sin(dot(cell,vec2(17.1,75.31)))*517.872);
      float furrow = cos(mix(farmUV.x,farmUV.y,step(.53,crop))*24.);
      float farm = (1.-smoothstep(.10,.19,vColor.b))*smoothstep(.11,.22,vColor.r);
      diffuseColor.rgb *= (.79+dot(grit,vec3(.51,1.3,.33))) * (1.+farm*(.29*(crop-.5)+.045*furrow));`);
  };
  const land=new THREE.Mesh(geo,mat); land.name="Cape, sand and upland";land.receiveShadow=true;group.add(land);
  if(wood.length){
    const grove=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),
      new THREE.MeshStandardMaterial({color:0x566034,roughness:1}),wood.length);
    const obj=new THREE.Object3D();
    wood.forEach(([x,z,y],i)=>{
      const h=3+rand(i,12)*5;
      obj.position.set(x,z+1,y); obj.scale.set(h,h*.92,h*.8); obj.rotation.y=h;
      obj.updateMatrix();grove.setMatrixAt(i,obj.matrix);
    });
    group.add(grove);
  }
  // Water intersects the actual beach mesh. Two wind directions, shorter
  // chop near shore, a sky term at grazing angles and a moving sun path.
  const water=new THREE.ShaderMaterial({
    uniforms:{clock:U.uTime, sun:U.uSunW, sunlight:U.uSunCol, night:U.uNight},
    vertexShader:`varying vec3 wp;
      void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
    fragmentShader:`varying vec3 wp; uniform vec3 sun,sunlight; uniform float clock,night;
      float wave(vec2 p) {
        return sin(p.x*1.7+p.y*2.7+clock*.84)+.47*cos(p.y*5.1-p.x*.81+clock*1.21+sin(p.x*.45));
      }
      void main(){
        vec2 p=wp.xz;
        float x=p.x;
        float d=p.y-445.+54.*cos(x/121.)-43.*sin(x/214.)+10.*sin(x/32.)+3.*sin(x/10.)-min(560.,abs(x)*.28);
        vec3 v=normalize(cameraPosition-wp);
        float filt=1./(1.+length(fwidth(p))*.24);
        vec2 ripple=vec2(wave(p),wave(p.yx*.72))*filt+vec2(wave(.16*p),wave(.21*p.yx))*.41;
        vec3 n=normalize(vec3(.042*ripple.x,1.,.057*ripple.y));
        float f=pow(1.-max(dot(v,n),0.),4.);
        vec3 sea=mix(vec3(.078,.39,.34),vec3(.013,.089,.128),smoothstep(0.,106.,d+4.*ripple.y));
        vec3 col=mix(sea,vec3(.45,.55,.62),f*.8);
        float crest=sin(d*1.16+clock*.86+.63*ripple.x);
        col=mix(col,vec3(.84,.85,.75),.64*smoothstep(.52,1.,crest)*(1.-smoothstep(1.,16.,abs(d))));
        float glint=max(dot(reflect(-v,n),sun),0.);
        gl_FragColor=vec4(col*(1.-.91*night)+sunlight*(.17*pow(glint,38.)+1.8*pow(glint,625.)),1.);
      }`
  });
  const surf=new THREE.Mesh(new THREE.PlaneGeometry(11500,6600),water);
  surf.rotation.x=-Math.PI/2;surf.position.set(0,sea,3470);surf.name="Aegean";group.add(surf);
  return {group, tris:idx.length/3+2+20*wood.length,update(){}};
}
