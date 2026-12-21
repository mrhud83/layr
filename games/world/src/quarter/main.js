import {names,generate,bake,clamp,start,camera,walk,vertex,fragment} from './scene.js'
const $=s=>document.querySelector(s), canvas=$('canvas'),status=$('#status')
const gl=canvas.getContext('webgl2',{alpha:false,antialias:false})
let world,p=start(),keys={},stick=[0,0],active,points=new Map(),worker,version=0
const fail=e=>{console.error(e);status.hidden=false;status.textContent='Unable to open this street. Please reload in Safari or Chrome with WebGL 2 enabled.'}
function program(){
  const prog=gl.createProgram()
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const sh=gl.createShader(type)
    gl.shaderSource(sh,src);gl.compileShader(sh)
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
    gl.attachShader(prog,sh)
  }
  gl.linkProgram(prog)
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
  gl.useProgram(prog)
  return name=>gl.getUniformLocation(prog,name)
}
async function run(){
  if(!gl)throw Error('WebGL 2')
  const loc=program(),T=gl.TEXTURE_2D,B=gl.ARRAY_BUFFER
  const uniforms=['eye','view','id','light','time'].map(loc)
  gl.enable(gl.DEPTH_TEST);gl.uniform1i(loc('shade'),1)
  const mask=gl.createTexture(),buffers=names.map(()=>gl.createBuffer())
  function lighting(pixels){
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(T,mask)
    gl.texImage2D(T,0,gl.RGBA,512,2048,0,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
    gl.generateMipmap(T);gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
    gl.activeTexture(gl.TEXTURE0)
  }
  function rebuild(cfg){
    world=generate(cfg)
    world.batches.forEach((b,i)=>{gl.bindBuffer(B,buffers[i]);gl.bufferData(B,b,gl.STATIC_DRAW)})
    worker?.terminate()
    const rev=++version
    const fallback=()=>{if(version===rev)lighting(bake(world))}
    try{
      worker=new Worker(new URL('./worker.js',import.meta.url),{type:'module'})
      worker.onmessage=e=>{if(version===rev)lighting(e.data);e.target.terminate()}
      worker.onerror=fallback;worker.postMessage(world.cfg)
    }catch{fallback()}
    p=start()
  }
  lighting(new Uint8Array(512*2048*4).fill(255))
  rebuild(Object.fromEntries(new URLSearchParams(location.search)))
  const maps=await Promise.all(names.map(async name=>{
    const im=new Image()
    im.src='./'+name+'.webp';await im.decode()
    const t=gl.createTexture();gl.bindTexture(T,t)
    gl.texImage2D(T,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)
    gl.generateMipmap(T);gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
    return t
  }))
  for(const i of [0,1,2])gl.enableVertexAttribArray(i)
  function sync(){
    for(const [k,v] of Object.entries(world.cfg))$('#'+k).value=v
  }
  sync()
  function update(k){
    const cfg=Object.fromEntries(Object.keys(world.cfg).map(s=>[s,$('#'+s).value]))
    if(k==='light')world.cfg.light=cfg.light
    else rebuild(cfg)
    sync()
    history.replaceState(null,'','?'+new URLSearchParams(world.cfg))
  }
  for(const k in world.cfg)$('#'+k).onchange=()=>update(k)
  $('#settings').onclick=()=>$('aside').hidden=!$('aside').hidden
  $('#shuffle').onclick=()=>{$('#seed').value=1+Math.floor(Math.random()*99999);update()}
  $('#share').onclick=async()=>{
    try{await navigator.clipboard.writeText(location.href);$('#share').textContent='Link copied';setTimeout(()=>$('#share').textContent='Copy street link',1550)}
    catch{prompt('Copy street link',location.href)}
  }
  $('#home').onclick=()=>p=start()
  $('#view').onclick=()=>{p.aerial=!p.aerial;p.zoom=1}
  let prev=performance.now()
  function frame(now){
    const dt=Math.min(.065,(now-prev)/1000);prev=now
    const scale=Math.min(devicePixelRatio,Math.sqrt((matchMedia('(pointer:coarse)').matches?1500000:3500000)/(innerWidth*innerHeight)))
    const w=Math.round(innerWidth*scale),h=Math.round(innerHeight*scale)
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
    p.yaw+=dt*1.6*((keys.ArrowRight||0)-(keys.ArrowLeft||0))
    walk(world,p,stick[0]+(keys.KeyD||0)-(keys.KeyA||0),stick[1]+(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0),dt)
    const cam=camera(p,w/h)
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    gl.uniform3fv(uniforms[0],cam.slice(0,3));gl.uniform4fv(uniforms[1],cam.slice(3))
    gl.uniform1i(uniforms[3],['morning','stormbreak','dusk'].indexOf(world.cfg.light))
    gl.uniform1f(uniforms[4],now/1000)
    maps.forEach((map,i)=>{
      gl.uniform1i(uniforms[2],i);gl.bindTexture(T,map);gl.bindBuffer(B,buffers[i])
      gl.vertexAttribPointer(0,3,gl.FLOAT,false,32,0)
      gl.vertexAttribPointer(1,2,gl.FLOAT,false,32,12)
      gl.vertexAttribPointer(2,3,gl.FLOAT,false,32,20)
      gl.drawArrays(gl.TRIANGLES,0,world.batches[i].length/8)
    })
    requestAnimationFrame(frame)
  }
  frame(performance.now());status.hidden=true;$('#hint').hidden=false
}
const pad=$('#pad')
function move(x,y){
  const r=Math.max(35,Math.hypot(x,y))
  stick=[x/r,-y/r];$('#stick').style.transform='translate('+35*x/r+'px,'+35*y/r+'px)'
}
pad.onpointerdown=e=>{active=e.pointerId;pad.setPointerCapture(active);pad.onpointermove(e)}
pad.onpointermove=e=>{
  if(e.pointerId!==active)return
  const b=pad.getBoundingClientRect()
  move(e.clientX-b.x-54,e.clientY-b.y-54)
}
pad.onlostpointercapture=e=>{if(e.pointerId===active){active=null;move(0,0)}}
canvas.onpointerdown=e=>{$('aside').hidden=true;canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,e)}
canvas.onlostpointercapture=e=>points.delete(e.pointerId)
const zoom=f=>p.zoom=clamp(p.zoom*f,.74,1.9)
canvas.onwheel=e=>zoom(Math.exp(-e.deltaY*.001))
canvas.onpointermove=e=>{
  const old=points.get(e.pointerId)
  if(!old)return
  points.set(e.pointerId,e)
  if(points.size===2){
    const other=[...points.values()].find(a=>a!==e)
    const len=v=>Math.max(2,Math.hypot(v.clientX-other.clientX,v.clientY-other.clientY))
    zoom(len(e)/len(old))
  }else{
    const speed=2.45/Math.max(innerHeight,innerWidth)/p.zoom
    p.yaw-=(e.clientX-old.clientX)*speed
    p.pitch=clamp(p.pitch+(e.clientY-old.clientY)*speed,-1.23,1.23)
  }
}
window.onkeydown=e=>{if(e.target===document.body)keys[e.code]=1}
window.onkeyup=e=>keys[e.code]=0
window.onblur=()=>{keys={};points.clear();move(0,0)}
canvas.onwebglcontextlost=e=>{e.preventDefault();fail(e)}
canvas.onwebglcontextrestored=()=>location.reload()
run().catch(fail)
