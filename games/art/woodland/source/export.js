const fs=require('fs'),sharp=require('sharp'),{createCanvas:make}=require('@napi-rs/canvas')
const dirs=['','style','ground','roads','roofs','buildings','trees','props','game','finish']
const assets=[],pending=[]
let c,g,W,H,seed=19233,r=dice(seed)
function canvas(w,h,ss=1){
 W=w;H=h;c=make(w*ss,h*ss);g=c.getContext('2d');g.scale(ss,ss);g.lineJoin=g.lineCap='round'
}
function emit(group,name,variant=0,repeat='none',kind='sprite',opts={}){
 let [w,h]=[W,H],sprite=kind=='sprite',pad=sprite?8:0,fixed=opts.fixed||false
 let cw=w+(fixed?0:pad*2),ch=h+(fixed?0:pad*2),dw=cw-pad*2,dh=ch-pad*2
 let dim=opts.dim||[dw/32,dh/32],id=name+'_'+dim.join('x')+'_'+String.fromCharCode(97+variant),dir='0'+group+'_'+dirs[group]
 let path=dir+'/'+id+'.png'
 fs.mkdirSync('../'+dir,{recursive:true})
 let rotate=[3,4,5].includes(group)||opts.turn||false
 let grey=group===9||name==='edge_mask'
 assets.push({id,path,kind,canvasPx:[cw,ch],contentRectPx:[pad,pad,dw,dh],metersXY:[dw/32,dh/32],repeat,rotate,lighting:rotate?'overhead':group==6||group==7?'top_left':'neutral',tint:group===8,greyscale:grey,paddingPx:pad,anchor:'center'})
 let {width,height}=c,raw=g.getImageData(0,0,width,height),d=raw.data
 let X=width,Y=height,A=-1,B=-1
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
 let i=(y*width+x)*4
 if(d[i+3]>8){X=min(x,X);Y=min(y,Y);A=max(A,x);B=max(B,y)}
 if(sprite&&group!=8&&d[i+3]){let m=(Math.imul(i+931,197377)^(Math.imul(i+37,3911617)>>>8))&255;let f=(m-128)*.06;if(group==7&&!rotate)f+=10*(1-x/width-y/height);for(let k=0;k<3;k++)d[i+k]+=f}
 if(group===8){let v=164+.35*(d[i]*.3+d[i+1]*.6+d[i+2]*.1);d[i]=d[i+1]=d[i+2]=v}
 }
 if(A<0)throw Error(id)
 if(repeat.includes('x'))for(let j=0;j<height;j++)d.copyWithin((j*width+width-1)*4,j*width*4,j*width*4+4)
 if(repeat==='xy')d.copyWithin((height-1)*width*4,0,width*4)
 let b=sharp(Buffer.from(d),{raw:{width,height,channels:4}})
 if(sprite)b=b.extract({left:X,top:Y,width:A-X+1,height:B-Y+1}).resize(dw,dh,{fit:'fill'}).extend({top:8,left:8,right:8,bottom:8,background:'#00000000'})
 if(grey)b=b.removeAlpha().toColourspace('b-w')
 else b=b.withIccProfile('srgb')
 pending.push(b.png().toFile('../'+path))
}
function obj(group,name,w,h,v,fn,opt={}){
 canvas(w,h,2);g.translate(w/2,h/2)
 let scale=opt.scale||min(w,h)/110;g.scale(scale,scale)
 let q=quill(g,3435+assets.length*2147)
 g.save();fn(q,w/scale,h/scale);g.restore()
 emit(group,name,v,'none','sprite',opt)
}
const tint='#3b3026',pale='#f3e6c8',slate='#9e9b8d',oak='#baa27d'
function at(x,y,a,s,fn){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);fn();g.restore()}
