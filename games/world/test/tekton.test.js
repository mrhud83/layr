import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import fs from "node:fs";
import {citadel,landscape,strand} from "../src/corner/aegean.js";
import {gatesOf} from "../src/corner/wall.js";
import {buildHouses} from "../src/corner/houses.js";
import {planInterior} from "../src/corner/interior-gen.js";

const area=citadel({half:400,seed:13});
const gates=gatesOf([{p:[[0,400],[0,0],[0,-400]],w:6,k:"main"}],area);
function validate(group){
  let triangles=0;
  group.traverse(m=>{
    if(!m.isMesh)return;
    const g=m.geometry;
    for(const a of Object.values(g.attributes)){
      assert.ok(a.array.every(Number.isFinite),m.name);
      assert.equal(a.count,g.attributes.position.count);
    }
    triangles+=(g.index||g.attributes.position).count/3;
  });
  assert.ok(triangles>0);
  return triangles;
}

test("irregular, repeatable 30 hectare perimeter with road openings",()=>{
  assert.deepEqual(area,citadel({half:400,seed:13}));
  assert.notDeepEqual(area,citadel({half:400,seed:14}));
  assert.ok(Math.abs(THREE.ShapeUtils.area(area.map(p=>new THREE.Vector2(...p)))-300000)<200);
  assert.ok(area.every(([x,y])=>Math.abs(x)<400 && y>strand(x)));
  assert.equal(gates.length,2);
});

test("southern water, inland ridges, lighter mobile relief",()=>{
  const tris=[true,false].map(phone=>{
    const {group}=landscape({area,hAt:()=>0,phone,U:{},grass:{c:new THREE.Texture()}});
    const sea=group.getObjectByName("Aegean");
    const v=group.children[0].geometry.attributes.position;
    let bay=false, ridge=false;
    for(let i=0;i<v.count;i++){
      if(v.getZ(i)>400 && v.getY(i)<sea.position.y)bay=true;
      if(v.getZ(i)<-600 && v.getY(i)>200)ridge=true;
    }
    assert.ok(bay && ridge);
    return validate(group);
  });
  assert.ok(tris[0]<tris[1]);
});

test("build both housing tiers with civic sites, towers, and an enterable home",()=>{
  const walls=[undefined,undefined,"worship","infirmary","market","school"].map((use,i)=>{
    const x=i*24;
    return {p:[[x-4,-7],[x+4,-7],[x+4,7],[x-4,7],[x-4,-7]],g:i*64,h:7,use};
  });
  const art=Object.fromEntries(["clay","slate","plaster","stone","oak","thatch","shutter"].map(n=>[n,{c:new THREE.Texture(),n:new THREE.Texture(),a:new THREE.Texture()}]));
  const tris=[true,false].map(phone=>{
    const h=buildHouses({walls,roofs:[],hAt:()=>0,art,phone,U:{},onRoad:(x,y)=>y < -8,edge:{area,gates,lines:[]},homeAt:[0,0],tekton:true});
    assert.ok(h.home && planInterior(h.home).floors.length);
    for(const style of ["sanctuary","asclepeion","agora","stoa"])assert.ok(h.rects.some(r=>r.style===style));
    return validate(h.group);
  });
  assert.ok(tris[0]<tris[1]);
});

test("Basis ETC1S maps have full mip chains, correct transfer functions and bounded size",()=>{
  for(const width of [512,1024])for(const channel of ["c","n","a"]){
    const path="../art/real/tex/tekton"+(width===512?"-small":"")+"-"+channel+".ktx2";
    const b=fs.readFileSync(new URL(path,import.meta.url));
    assert.equal(b.subarray(1,7).toString(),"KTX 20");
    assert.equal(b.readUInt32LE(20),width);
    assert.equal(b.readUInt32LE(24),width);
    assert.equal(b.readUInt32LE(40),Math.log2(width)+1);
    assert.equal(b.readUInt32LE(44),1);
    assert.equal(b[b.readUInt32LE(48)+14],channel==="c"?2:1);
    assert.ok(b.length<(width===512?90000:250000));
  }
});

test("bent footprint keeps its missing corner and a courtyard void",async()=>{
  const {planSite}=await import("../src/corner/tekton.js");
  const outline=[[0,0],[16,0],[16,6],[10,6],[10,10],[0,10],[0,0]];
  const hole=[[2,2],[5,2],[5,5],[2,5],[2,2]];
  const site=planSite({p:outline,holes:[hole]},{a:8,b:5});
  assert.equal(site.polygon.length,6);
  const ring=points=>points.map(p=>new THREE.Vector2(...p));
  assert.equal(THREE.ShapeUtils.area(ring(site.polygon)),136);
  assert.equal(THREE.ShapeUtils.area(ring(site.holes[0])),-9);
});

test("phone keeps a distant home visible and collidable without two building meshes",()=>{
  const w={p:[[156,-6],[164,-6],[164,6],[156,6],[156,-6]],h:7,g:64};
  const tex={c:new THREE.Texture(),n:new THREE.Texture(),a:new THREE.Texture()};
  const art=Object.fromEntries(["clay","slate","plaster","stone","oak","thatch","shutter"].map(n=>[n,tex]));
  const h=buildHouses({walls:[w],roofs:[],hAt:()=>0,onRoad:()=>false,art,phone:true,core:40,U:{},tekton:true});
  assert.ok(h.occBoxes.length && h.doors.length);
  assert.equal(h.stats().cellTris,0);
  assert.ok(h.stats().liteTris>0);
  h.group.traverse(m=>{
    if(m.userData.lite) assert.ok(m.geometry.attributes.aCell.array.every(v=>v<0));
  });
});
