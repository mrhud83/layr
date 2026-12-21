import test from 'node:test'
import assert from 'node:assert/strict'
import {generate,bake,start,walk,camera} from '../src/quarter/scene.js'
test('seeded 3D street is repeatable and customizable',()=>{
  const a=generate(),b=generate({seed:71}),c=generate({seed:276,width:7,crowd:0})
  assert.deepEqual(a.batches,b.batches)
  assert.notEqual(a.axis(20),c.axis(20))
  assert.ok(c.batches[6].length<a.batches[6].length)
  for(const batch of c.batches)assert.ok(batch.length%24===0&&batch.every(Number.isFinite))
})
test('walk market to end and back with two camera aspects',()=>{
  const w=generate(),p=start()
  for(let i=0;i<2100;i++)walk(w,p,i<70?-.21:0,1,1/60)
  assert.equal(p.z,73)
  assert.ok(camera(p,9/16).every(Number.isFinite))
  p.yaw=Math.PI
  for(let i=0;i<2400;i++)walk(w,p,p.z<15&&p.z>12?-.48:0,1,1/60)
  assert.ok(camera(p,16/9).every(Number.isFinite))
  assert.equal(p.z,-7)
})
test('three independent lighting masks in one RGBA texture',()=>{
  const pixels=bake(generate())
  assert.equal(pixels.length,512*2048*4)
  assert.ok(pixels.some((v,i)=>i%4===0&&v!==pixels[i+1]))
  assert.ok(pixels.some((v,i)=>i%4===0&&v!==pixels[i+2]))
})
