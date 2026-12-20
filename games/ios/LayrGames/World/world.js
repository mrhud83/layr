(()=>{var O0=0,ju=1,k0=2;var dd=1,tu=2,xs=3,ks=0,gi=1,pn=2,ns=0,qr=1,zs=2,Qu=3,tf=4,z0=5,rr=100,H0=101,V0=102,G0=103,W0=104,X0=200,q0=201,Y0=202,$0=203,Ic=204,Dc=205,Z0=206,J0=207,K0=208,j0=209,Q0=210,tp=211,ep=212,np=213,ip=214,Lc=0,Uc=1,Nc=2,Jr=3,Fc=4,Bc=5,Oc=6,kc=7,pd=0,sp=1,rp=2,Di=0,eu=1,nu=2,iu=3,ho=4,op=5,su=6,ru=7;var md=300,Kr=301,jr=302,Yo=303,zc=304,El=306,Hs=1e3,ar=1001,Hc=1002,Ei=1003,ap=1004;var ya=1005;var Ii=1006,jl=1007;var vs=1008;var Ms=1009,gd=1010,xd=1011,$o=1012,ou=1013,lr=1014,es=1015,ni=1016,au=1017,lu=1018,Qr=1020,vd=35902,yd=1021,_d=1022,Yi=1023,Md=1024,bd=1025,Yr=1026,to=1027,cu=1028,hu=1029,wd=1030,uu=1031;var fu=1033,Za=33776,Ja=33777,Ka=33778,ja=33779,Vc=35840,Gc=35841,Wc=35842,Xc=35843,qc=36196,Yc=37492,$c=37496,Zc=37808,Jc=37809,Kc=37810,jc=37811,Qc=37812,th=37813,eh=37814,nh=37815,ih=37816,sh=37817,rh=37818,oh=37819,ah=37820,lh=37821,Qa=36492,ch=36494,hh=36495,Sd=36283,uh=36284,fh=36285,dh=36286;var tl=2300,ph=2301,Ql=2302,ef=2400,nf=2401,sf=2402;var lp=3200,du=3201;var Ed=0,cp=1,Fs="",wn="srgb",uo="srgb-linear",Tl="linear",hn="srgb";var Er=7680;var rf=519,hp=512,up=513,fp=514,Td=515,dp=516,pp=517,mp=518,gp=519,mh=35044;var of="300 es",ys=2e3,el=2001,Vs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=1234567,Vo=Math.PI/180,Zo=180/Math.PI;function is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]+"-"+Qn[t&255]+Qn[t>>8&255]+"-"+Qn[t>>16&15|64]+Qn[t>>24&255]+"-"+Qn[e&63|128]+Qn[e>>8&255]+"-"+Qn[e>>16&255]+Qn[e>>24&255]+Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]).toLowerCase()}function Zn(i,t,e){return Math.max(t,Math.min(e,i))}function pu(i,t){return(i%t+t)%t}function xp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function vp(i,t,e){return i!==t?(e-i)/(t-i):0}function Go(i,t,e){return(1-e)*i+e*t}function yp(i,t,e,n){return Go(i,t,1-Math.exp(-e*n))}function _p(i,t=1){return t-Math.abs(pu(i,t*2)-t)}function Mp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Sp(i,t){return i+Math.random()*(t-i)}function Ep(i){return i*(.5-Math.random())}function Tp(i){i!==void 0&&(af=i);let t=af+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ap(i){return i*Vo}function Rp(i){return i*Zo}function Cp(i){return(i&i-1)===0&&i!==0}function Pp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ip(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ad={DEG2RAD:Vo,RAD2DEG:Zo,generateUUID:is,clamp:Zn,euclideanModulo:pu,mapLinear:xp,inverseLerp:vp,lerp:Go,damp:yp,pingpong:_p,smoothstep:Mp,smootherstep:bp,randInt:wp,randFloat:Sp,randFloatSpread:Ep,seededRandom:Tp,degToRad:Ap,radToDeg:Rp,isPowerOfTwo:Cp,ceilPowerOfTwo:Pp,floorPowerOfTwo:Ip,setQuaternionFromProperEuler:Dp,normalize:dn,denormalize:qi},ie=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=s[0],g=s[3],m=s[6],b=s[1],M=s[4],y=s[7],I=s[2],T=s[5],C=s[8];return r[0]=o*v+a*b+l*I,r[3]=o*g+a*M+l*T,r[6]=o*m+a*y+l*C,r[1]=c*v+h*b+d*I,r[4]=c*g+h*M+d*T,r[7]=c*m+h*y+d*C,r[2]=u*v+f*b+p*I,r[5]=u*g+f*M+p*T,r[8]=u*m+f*y+p*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tc.makeScale(t,e)),this}rotate(t){return this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tc=new $e;function Rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lp(){let i=Jo("canvas");return i.style.display="block",i}var lf={};function zo(i){i in lf||(lf[i]=!0,console.warn(i))}function Up(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Np(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var nn={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===hn&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===hn&&(i.r=$r(i.r),i.g=$r(i.g),i.b=$r(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fs?Tl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cf=[.64,.33,.3,.6,.15,.06],hf=[.2126,.7152,.0722],uf=[.3127,.329],ff=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nn.define({[uo]:{primaries:cf,whitePoint:uf,transfer:Tl,toXYZ:ff,fromXYZ:df,luminanceCoefficients:hf,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:cf,whitePoint:uf,transfer:hn,toXYZ:ff,fromXYZ:df,luminanceCoefficients:hf,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}});var Tr,gh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Tr===void 0&&(Tr=Jo("canvas")),Tr.width=t.width,Tr.height=t.height;let n=Tr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Tr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_s(e[n]/255)*255):e[n]=_s(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bp=0,nl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Op=0,Vn=class i extends Vs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ar,s=ar,r=Ii,o=vs,a=Yi,l=Ms,c=i.DEFAULT_ANISOTROPY,h=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=is(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case ar:t.x=t.x<0?0:1;break;case Hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case ar:t.y=t.y<0?0:1;break;case Hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=md;Vn.DEFAULT_ANISOTROPY=1;var Sn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,I=(m+1)/2,T=(h+u)/4,C=(d+v)/4,D=(p+g)/4;return M>y&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=C/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=D/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=C/r,s=D/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xh=class extends Vs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Sn(0,0,t,e),this.scissorTest=!1,this.viewport=new Sn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new nl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends xh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},il=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vh=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==p){let g=1-a,m=l*u+c*f+h*p+d*v,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let I=Math.sqrt(M),T=Math.atan2(I,m*b);g=Math.sin(g*T)/I,a=Math.sin(a*T)/I}let y=a*b;if(l=l*g+u*y,c=c*g+f*y,h=h*g+p*y,d=d*g+v*y,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ut=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nc.copy(this).projectOnVector(t),this.sub(nc)}reflect(t){return this.sub(nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new ut,pf=new ss,bs=class{constructor(t=new ut(1/0,1/0,1/0),e=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),Ma.subVectors(this.max,Io),Ar.subVectors(t.a,Io),Rr.subVectors(t.b,Io),Cr.subVectors(t.c,Io),Ps.subVectors(Rr,Ar),Is.subVectors(Cr,Rr),js.subVectors(Ar,Cr);let e=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-js.z,js.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,js.z,0,-js.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-js.y,js.x,0];return!ic(e,Ar,Rr,Cr,Ma)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,Ar,Rr,Cr,Ma))?!1:(ba.crossVectors(Ps,Is),e=[ba.x,ba.y,ba.z],ic(e,Ar,Rr,Cr,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fs=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Vi=new ut,_a=new bs,Ar=new ut,Rr=new ut,Cr=new ut,Ps=new ut,Is=new ut,js=new ut,Io=new ut,Ma=new ut,ba=new ut,Qs=new ut;function ic(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qs.fromArray(i,r);let a=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var kp=new bs,Do=new ut,sc=new ut,ws=class{constructor(t=new ut,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);let e=Do.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(sc)),this.expandByPoint(Do.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ds=new ut,rc=new ut,wa=new ut,Ds=new ut,oc=new ut,Sa=new ut,ac=new ut,sl=class{constructor(t=new ut,e=new ut(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rc.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Ds.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wa),a=Ds.dot(this.direction),l=-Ds.dot(wa),c=Ds.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rc).addScaledVector(wa,u),f}intersectSphere(t,e){ds.subVectors(t.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,n,s,r){oc.subVectors(e,t),Sa.subVectors(n,t),ac.crossVectors(oc,Sa);let o=this.direction.dot(ac),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ds.subVectors(this.origin,t);let l=a*this.direction.dot(Sa.crossVectors(Ds,Sa));if(l<0)return null;let c=a*this.direction.dot(oc.cross(Ds));if(c<0||l+c>o)return null;let h=-a*Ds.dot(ac);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Pr.setFromMatrixColumn(t,0).length(),r=1/Pr.setFromMatrixColumn(t,1).length(),o=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,Hp)}lookAt(t,e,n){let s=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Ls.crossVectors(n,wi),Ls.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Ls.crossVectors(n,wi)),Ls.normalize(),Ea.crossVectors(wi,Ls),s[0]=Ls.x,s[4]=Ea.x,s[8]=wi.x,s[1]=Ls.y,s[5]=Ea.y,s[9]=wi.y,s[2]=Ls.z,s[6]=Ea.z,s[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],b=n[3],M=n[7],y=n[11],I=n[15],T=s[0],C=s[4],D=s[8],S=s[12],_=s[1],A=s[5],K=s[9],k=s[13],j=s[2],G=s[6],L=s[10],tt=s[14],E=s[3],J=s[7],ot=s[11],rt=s[15];return r[0]=o*T+a*_+l*j+c*E,r[4]=o*C+a*A+l*G+c*J,r[8]=o*D+a*K+l*L+c*ot,r[12]=o*S+a*k+l*tt+c*rt,r[1]=h*T+d*_+u*j+f*E,r[5]=h*C+d*A+u*G+f*J,r[9]=h*D+d*K+u*L+f*ot,r[13]=h*S+d*k+u*tt+f*rt,r[2]=p*T+v*_+g*j+m*E,r[6]=p*C+v*A+g*G+m*J,r[10]=p*D+v*K+g*L+m*ot,r[14]=p*S+v*k+g*tt+m*rt,r[3]=b*T+M*_+y*j+I*E,r[7]=b*C+M*A+y*G+I*J,r[11]=b*D+M*K+y*L+I*ot,r[15]=b*S+M*k+y*tt+I*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+v*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],b=d*g*c-v*u*c+v*l*f-a*g*f-d*l*m+a*u*m,M=p*u*c-h*g*c-p*l*f+o*g*f+h*l*m-o*u*m,y=h*v*c-p*d*c+p*a*f-o*v*f-h*a*m+o*d*m,I=p*d*l-h*v*l-p*a*u+o*v*u+h*a*g-o*d*g,T=e*b+n*M+s*y+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=b*C,t[1]=(v*u*r-d*g*r-v*s*f+n*g*f+d*s*m-n*u*m)*C,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*C,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*C,t[4]=M*C,t[5]=(h*g*r-p*u*r+p*s*f-e*g*f-h*s*m+e*u*m)*C,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*C,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*C,t[8]=y*C,t[9]=(p*d*r-h*v*r-p*n*f+e*v*f+h*n*m-e*d*m)*C,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*C,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*C,t[12]=I*C,t[13]=(h*v*s-p*d*s+p*n*u-e*v*u-h*n*g+e*d*g)*C,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*C,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,v=o*h,g=o*d,m=a*d,b=l*c,M=l*h,y=l*d,I=n.x,T=n.y,C=n.z;return s[0]=(1-(v+m))*I,s[1]=(f+y)*I,s[2]=(p-M)*I,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+m))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(p+M)*C,s[9]=(g-b)*C,s[10]=(1-(u+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),a=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gi.copy(this);let c=1/r,h=1/o,d=1/a;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=d,Gi.elements[9]*=d,Gi.elements[10]*=d,e.setFromRotationMatrix(Gi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ys){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,p;if(a===ys)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===el)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ys){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,p,v;if(a===ys)p=(o+r)*d,v=-2*d;else if(a===el)p=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pr=new ut,Gi=new tn,zp=new ut(0,0,0),Hp=new ut(1,1,1),Ls=new ut,Ea=new ut,wi=new ut,mf=new tn,gf=new ss,rs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Zn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var Ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vp=0,xf=new ut,Ir=new ss,ps=new tn,Ta=new ut,Lo=new ut,Gp=new ut,Wp=new ss,vf=new ut(1,0,0),yf=new ut(0,1,0),_f=new ut(0,0,1),Mf={type:"added"},Xp={type:"removed"},Dr={type:"childadded",child:null},lc={type:"childremoved",child:null},En=class i extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ut,e=new rs,n=new ss,s=new ut(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tn},normalMatrix:{value:new $e}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(vf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return xf.copy(t).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ta.copy(t):Ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(Lo,Ta,this.up):ps.lookAt(Ta,Lo,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(ps),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),lc.child=t,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};En.DEFAULT_UP=new ut(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wi=new ut,ms=new ut,cc=new ut,gs=new ut,Lr=new ut,Ur=new ut,bf=new ut,hc=new ut,uc=new ut,fc=new ut,dc=new Sn,pc=new Sn,mc=new Sn,Bs=class i{constructor(t=new ut,e=new ut,n=new ut){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wi.subVectors(t,e),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wi.subVectors(s,e),ms.subVectors(n,e),cc.subVectors(t,e);let o=Wi.dot(Wi),a=Wi.dot(ms),l=Wi.dot(cc),c=ms.dot(ms),h=ms.dot(cc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(o,gs.y),l.addScaledVector(a,gs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return dc.setScalar(0),pc.setScalar(0),mc.setScalar(0),dc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,n),mc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dc,r.x),o.addScaledVector(pc,r.y),o.addScaledVector(mc,r.z),o}static isFrontFacing(t,e,n,s){return Wi.subVectors(n,e),ms.subVectors(t,e),Wi.cross(ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Wi.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,n),Ur.subVectors(r,n),hc.subVectors(t,n);let l=Lr.dot(hc),c=Ur.dot(hc);if(l<=0&&c<=0)return e.copy(n);uc.subVectors(t,s);let h=Lr.dot(uc),d=Ur.dot(uc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Lr,o);fc.subVectors(t,r);let f=Lr.dot(fc),p=Ur.dot(fc);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ur,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return bf.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(bf,a);let m=1/(g+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(Lr,o).addScaledVector(Ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function gc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,nn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=nn.workingColorSpace){return this.r=t,this.g=e,this.b=n,nn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=nn.workingColorSpace){if(t=pu(t,1),e=Zn(e,0,1),n=Zn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=gc(o,r,t+1/3),this.g=gc(o,r,t),this.b=gc(o,r,t-1/3)}return nn.toWorkingColorSpace(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=Cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return nn.fromWorkingColorSpace(ti.copy(this),t),Math.round(Zn(ti.r*255,0,255))*65536+Math.round(Zn(ti.g*255,0,255))*256+Math.round(Zn(ti.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=nn.workingColorSpace){nn.fromWorkingColorSpace(ti.copy(this),e);let n=ti.r,s=ti.g,r=ti.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=nn.workingColorSpace){return nn.fromWorkingColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=wn){nn.fromWorkingColorSpace(ti.copy(this),t);let e=ti.r,n=ti.g,s=ti.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Us),this.setHSL(Us.h+t,Us.s+e,Us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Us),t.getHSL(Aa);let n=Go(Us.h,Aa.h,e),s=Go(Us.s,Aa.s,e),r=Go(Us.l,Aa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Ce;Ce.NAMES=Cd;var qp=0,Gs=class extends Vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=is(),this.name="",this.blending=qr,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Dc,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(n.blending=this.blending),this.side!==ks&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ic&&(n.blendSrc=this.blendSrc),this.blendDst!==Dc&&(n.blendDst=this.blendDst),this.blendEquation!==rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bn=class extends Gs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fn=new ut,Ra=new ie,ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mh,this.updateRanges=[],this.gpuType=es,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix3(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mh&&(t.usage=this.usage),t}};var eo=class extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yp=0,Pi=new tn,xc=new En,Nr=new ut,Si=new bs,Uo=new bs,Yn=new ut,je=class i extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rd(t)?no:eo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,n){return Pi.makeTranslation(t,e,n),this.applyMatrix4(Pi),this}scale(t,e,n){return Pi.makeScale(t,e,n),this.applyMatrix4(Pi),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(t){let n=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Yn.addVectors(Si.min,Uo.min),Si.expandByPoint(Yn),Yn.addVectors(Si.max,Uo.max),Si.expandByPoint(Yn)):(Si.expandByPoint(Uo.min),Si.expandByPoint(Uo.max))}Si.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yn.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(t,c),Yn.add(Nr)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new ut,l[D]=new ut;let c=new ut,h=new ut,d=new ut,u=new ie,f=new ie,p=new ie,v=new ut,g=new ut;function m(D,S,_){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,D),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,_),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(A),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),a[D].add(v),a[S].add(v),a[_].add(v),l[D].add(g),l[S].add(g),l[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,S=b.length;D<S;++D){let _=b[D],A=_.start,K=_.count;for(let k=A,j=A+K;k<j;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new ut,y=new ut,I=new ut,T=new ut;function C(D){I.fromBufferAttribute(s,D),T.copy(I);let S=a[D];M.copy(S),M.sub(I.multiplyScalar(I.dot(S))).normalize(),y.crossVectors(T,S);let A=y.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,A)}for(let D=0,S=b.length;D<S;++D){let _=b[D],A=_.start,K=_.count;for(let k=A,j=A+K;k<j;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new ut,r=new ut,o=new ut,a=new ut,l=new ut,c=new ut,h=new ut,d=new ut;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new ln(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wf=new tn,tr=new sl,Ca=new ws,Sf=new ut,Pa=new ut,Ia=new ut,Da=new ut,vc=new ut,La=new ut,Ef=new ut,Ua=new ut,Ye=class extends En{constructor(t=new je,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){La.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(vc.fromBufferAttribute(d,t),o?La.addScaledVector(vc,h):La.addScaledVector(vc.sub(e),h))}e.add(La)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(Ca.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Ca,Sf)===null||tr.origin.distanceToSquared(Sf)>(t.far-t.near)**2))&&(wf.copy(r).invert(),tr.copy(t.ray).applyMatrix4(wf),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,I=M;y<I;y+=3){let T=a.getX(y),C=a.getX(y+1),D=a.getX(y+2);s=Na(this,m,t,n,c,h,d,T,C,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let b=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=Na(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,I=M;y<I;y+=3){let T=y,C=y+1,D=y+2;s=Na(this,m,t,n,c,h,d,T,C,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let b=g,M=g+1,y=g+2;s=Na(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function $p(i,t,e,n,s,r,o,a){let l;if(t.side===gi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ks,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Na(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Pa),i.getVertexPosition(l,Ia),i.getVertexPosition(c,Da);let h=$p(i,t,e,n,Pa,Ia,Da,Ef);if(h){let d=new ut;Bs.getBarycoord(Ef,Pa,Ia,Da,d),s&&(h.uv=Bs.getInterpolatedAttribute(s,a,l,c,d,new ie)),r&&(h.uv1=Bs.getInterpolatedAttribute(r,a,l,c,d,new ie)),o&&(h.normal=Bs.getInterpolatedAttribute(o,a,l,c,d,new ut),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new ut,materialIndex:0};Bs.getNormal(Pa,Ia,Da,u.normal),h.face=u,h.barycoord=d}return h}var Pn=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function p(v,g,m,b,M,y,I,T,C,D,S){let _=y/C,A=I/D,K=y/2,k=I/2,j=T/2,G=C+1,L=D+1,tt=0,E=0,J=new ut;for(let ot=0;ot<L;ot++){let rt=ot*A-k;for(let Tt=0;Tt<G;Tt++){let Ut=Tt*_-K;J[v]=Ut*b,J[g]=rt*M,J[m]=j,c.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[m]=T>0?1:-1,h.push(J.x,J.y,J.z),d.push(Tt/C),d.push(1-ot/D),tt+=1}}for(let ot=0;ot<D;ot++)for(let rt=0;rt<C;rt++){let Tt=u+rt+G*ot,Ut=u+rt+G*(ot+1),ct=u+(rt+1)+G*(ot+1),q=u+(rt+1)+G*ot;l.push(Tt,Ut,q),l.push(Ut,ct,q),E+=6}a.addGroup(f,E,S),f+=E,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function io(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function li(i){let t={};for(let e=0;e<i.length;e++){let n=io(i[e]);for(let s in n)t[s]=n[s]}return t}function Zp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nn.workingColorSpace}var Ys={clone:io,merge:li},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Gs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=io(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},rl=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=ys}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ns=new ut,Tf=new ie,Af=new ie,ci=class extends rl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Af),e.subVectors(Af,Tf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fr=-90,Br=1,yh=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ci(Fr,Br,t,e);s.layers=this.layers,this.add(s);let r=new ci(Fr,Br,t,e);r.layers=this.layers,this.add(r);let o=new ci(Fr,Br,t,e);o.layers=this.layers,this.add(o);let a=new ci(Fr,Br,t,e);a.layers=this.layers,this.add(a);let l=new ci(Fr,Br,t,e);l.layers=this.layers,this.add(l);let c=new ci(Fr,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ys)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===el)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ol=class extends Vn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Kr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_h=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ol(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Pn(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gi,blending:ns});r.uniforms.tEquirect.value=e;let o=new Ye(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=Ii),new yh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},yc=new ut,jp=new ut,Qp=new $e,Xi=class{constructor(t=new ut(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yc.subVectors(n,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qp.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new ws,Fa=new ut,cr=class{constructor(t=new Xi,e=new Xi,n=new Xi,s=new Xi,r=new Xi,o=new Xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ys){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],p=s[9],v=s[10],g=s[11],m=s[12],b=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,g-f,y-m).normalize(),n[1].setComponents(l+r,u+c,g+f,y+m).normalize(),n[2].setComponents(l+o,u+h,g+p,y+b).normalize(),n[3].setComponents(l-o,u-h,g-p,y-b).normalize(),n[4].setComponents(l-a,u-d,g-v,y-M).normalize(),e===ys)n[5].setComponents(l+a,u+d,g+v,y+M).normalize();else if(e===el)n[5].setComponents(a,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Id(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hi=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let b=m*u-o;for(let M=0;M<c;M++){let y=M*d-r;p.push(y,-b,0),v.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let M=b+c*m,y=b+c*(m+1),I=b+1+c*(m+1),T=b+1+c*m;f.push(M,y,T),f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Tm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ym=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ex=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ax=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,px=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,yx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_x=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ex=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ax=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Px=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ix=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Dx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:em,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:om,aomap_fragment:am,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:fm,bsdfs:dm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:vm,clipping_planes_vertex:ym,color_fragment:_m,color_pars_fragment:Mm,color_pars_vertex:bm,color_vertex:wm,common:Sm,cube_uv_reflection_fragment:Em,defaultnormal_vertex:Tm,displacementmap_pars_vertex:Am,displacementmap_vertex:Rm,emissivemap_fragment:Cm,emissivemap_pars_fragment:Pm,colorspace_fragment:Im,colorspace_pars_fragment:Dm,envmap_fragment:Lm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Nm,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:Ym,envmap_vertex:Bm,fog_vertex:Om,fog_pars_vertex:km,fog_fragment:zm,fog_pars_fragment:Hm,gradientmap_pars_fragment:Vm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:$m,lights_toon_pars_fragment:Zm,lights_phong_fragment:Jm,lights_phong_pars_fragment:Km,lights_physical_fragment:jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:tg,lights_fragment_maps:eg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:vg,normal_fragment_maps:yg,normal_pars_fragment:_g,normal_pars_vertex:Mg,normal_vertex:bg,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:Ag,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Dg,dithering_pars_fragment:Lg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Bg,shadowmap_vertex:Og,shadowmask_pars_fragment:kg,skinbase_vertex:zg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Gg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:$g,transmission_pars_fragment:Zg,uv_pars_fragment:Jg,uv_pars_vertex:Kg,uv_vertex:jg,worldpos_vertex:Qg,background_vert:tx,background_frag:ex,backgroundCube_vert:nx,backgroundCube_frag:ix,cube_vert:sx,cube_frag:rx,depth_vert:ox,depth_frag:ax,distanceRGBA_vert:lx,distanceRGBA_frag:cx,equirect_vert:hx,equirect_frag:ux,linedashed_vert:fx,linedashed_frag:dx,meshbasic_vert:px,meshbasic_frag:mx,meshlambert_vert:gx,meshlambert_frag:xx,meshmatcap_vert:vx,meshmatcap_frag:yx,meshnormal_vert:_x,meshnormal_frag:Mx,meshphong_vert:bx,meshphong_frag:wx,meshphysical_vert:Sx,meshphysical_frag:Ex,meshtoon_vert:Tx,meshtoon_frag:Ax,points_vert:Rx,points_frag:Cx,shadow_vert:Px,shadow_frag:Ix,sprite_vert:Dx,sprite_frag:Lx},Ee={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ts={basic:{uniforms:li([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:li([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:li([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:li([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:li([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:li([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:li([Ee.points,Ee.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:li([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:li([Ee.common,Ee.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:li([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:li([Ee.sprite,Ee.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:li([Ee.common,Ee.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:li([Ee.lights,Ee.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ts.physical={uniforms:li([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Ba={r:0,b:0,g:0},nr=new rs,Ux=new tn;function Nx(i,t,e,n,s,r,o){let a=new Ce(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function p(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function v(b){let M=!1,y=p(b);y===null?m(a,l):y&&y.isColor&&(m(y,1),M=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let y=p(M);y&&(y.isCubeTexture||y.mapping===El)?(h===void 0&&(h=new Ye(new Pn(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:io(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),nr.copy(M.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(nr)),h.material.toneMapped=nn.getTransfer(y.colorSpace)!==hn,(d!==y||u!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ye(new hi(2,2),new vn({name:"BackgroundMaterial",uniforms:io(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=nn.getTransfer(y.colorSpace)!==hn,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(Ba,Pd(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:v,addToRenderList:g}}function Fx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,A,K,k,j){let G=!1,L=d(k,K,A);r!==L&&(r=L,c(r.object)),G=f(_,k,K,j),G&&p(_,k,K,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(_,A,K,k),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,A,K){let k=K.wireframe===!0,j=n[_.id];j===void 0&&(j={},n[_.id]=j);let G=j[A.id];G===void 0&&(G={},j[A.id]=G);let L=G[k];return L===void 0&&(L=u(l()),G[k]=L),L}function u(_){let A=[],K=[],k=[];for(let j=0;j<e;j++)A[j]=0,K[j]=0,k[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:K,attributeDivisors:k,object:_,attributes:{},index:null}}function f(_,A,K,k){let j=r.attributes,G=A.attributes,L=0,tt=K.getAttributes();for(let E in tt)if(tt[E].location>=0){let ot=j[E],rt=G[E];if(rt===void 0&&(E==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),E==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor)),ot===void 0||ot.attribute!==rt||rt&&ot.data!==rt.data)return!0;L++}return r.attributesNum!==L||r.index!==k}function p(_,A,K,k){let j={},G=A.attributes,L=0,tt=K.getAttributes();for(let E in tt)if(tt[E].location>=0){let ot=G[E];ot===void 0&&(E==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),E==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor));let rt={};rt.attribute=ot,ot&&ot.data&&(rt.data=ot.data),j[E]=rt,L++}r.attributes=j,r.attributesNum=L,r.index=k}function v(){let _=r.newAttributes;for(let A=0,K=_.length;A<K;A++)_[A]=0}function g(_){m(_,0)}function m(_,A){let K=r.newAttributes,k=r.enabledAttributes,j=r.attributeDivisors;K[_]=1,k[_]===0&&(i.enableVertexAttribArray(_),k[_]=1),j[_]!==A&&(i.vertexAttribDivisor(_,A),j[_]=A)}function b(){let _=r.newAttributes,A=r.enabledAttributes;for(let K=0,k=A.length;K<k;K++)A[K]!==_[K]&&(i.disableVertexAttribArray(K),A[K]=0)}function M(_,A,K,k,j,G,L){L===!0?i.vertexAttribIPointer(_,A,K,j,G):i.vertexAttribPointer(_,A,K,k,j,G)}function y(_,A,K,k){v();let j=k.attributes,G=K.getAttributes(),L=A.defaultAttributeValues;for(let tt in G){let E=G[tt];if(E.location>=0){let J=j[tt];if(J===void 0&&(tt==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),tt==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),J!==void 0){let ot=J.normalized,rt=J.itemSize,Tt=t.get(J);if(Tt===void 0)continue;let Ut=Tt.buffer,ct=Tt.type,q=Tt.bytesPerElement,ft=ct===i.INT||ct===i.UNSIGNED_INT||J.gpuType===ou;if(J.isInterleavedBufferAttribute){let V=J.data,at=V.stride,Pt=J.offset;if(V.isInstancedInterleavedBuffer){for(let lt=0;lt<E.locationSize;lt++)m(E.location+lt,V.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let lt=0;lt<E.locationSize;lt++)g(E.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let lt=0;lt<E.locationSize;lt++)M(E.location+lt,rt/E.locationSize,ct,ot,at*q,(Pt+rt/E.locationSize*lt)*q,ft)}else{if(J.isInstancedBufferAttribute){for(let V=0;V<E.locationSize;V++)m(E.location+V,J.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let V=0;V<E.locationSize;V++)g(E.location+V);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let V=0;V<E.locationSize;V++)M(E.location+V,rt/E.locationSize,ct,ot,rt*q,rt/E.locationSize*V*q,ft)}}else if(L!==void 0){let ot=L[tt];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(E.location,ot);break;case 3:i.vertexAttrib3fv(E.location,ot);break;case 4:i.vertexAttrib4fv(E.location,ot);break;default:i.vertexAttrib1fv(E.location,ot)}}}}b()}function I(){D();for(let _ in n){let A=n[_];for(let K in A){let k=A[K];for(let j in k)h(k[j].object),delete k[j];delete A[K]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let K in A){let k=A[K];for(let j in k)h(k[j].object),delete k[j];delete A[K]}delete n[_.id]}function C(_){for(let A in n){let K=n[A];if(K[_.id]===void 0)continue;let k=K[_.id];for(let j in k)h(k[j].object),delete k[j];delete K[_.id]}}function D(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Bx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v]*u[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ox(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Yi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ms&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==es&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:I,maxSamples:T}}function kx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xi,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,y=m.clippingState||null;l.value=y,y=h(p,u,M,f);for(let I=0;I!==M;++I)y[I]=e[I];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=f;M!==v;++M,y+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function zx(i){let t=new WeakMap;function e(o,a){return a===Yo?o.mapping=Kr:a===zc&&(o.mapping=jr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yo||a===zc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _h(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var os=class extends rl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wr=4,Rf=[.125,.215,.35,.446,.526,.582],or=20,_c=new os,Cf=new Ce,Mc=null,bc=0,wc=0,Sc=!1,sr=(1+Math.sqrt(5))/2,Or=1/sr,Pf=[new ut(-sr,Or,0),new ut(sr,Or,0),new ut(-Or,0,sr),new ut(Or,0,sr),new ut(0,sr,-Or),new ut(0,sr,Or),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)],so=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Mc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mc,bc,wc),this._renderer.xr.enabled=Sc,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Kr||t.mapping===jr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:ni,format:Yi,colorSpace:uo,depthBuffer:!1},s=If(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hx(r)),this._blurMaterial=Vx(r,t,e)}return s}_compileMaterial(t){let e=new Ye(this._lodPlanes[0],t);this._renderer.compile(e,_c)}_sceneToCubeUV(t,e,n,s){let a=new ci(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Cf),h.toneMapping=Di,h.autoClear=!1;let f=new Bn({name:"PMREM.Background",side:gi,depthWrite:!1,depthTest:!1}),p=new Ye(new Pn,f),v=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Cf),v=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;Oa(s,b*M,m>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Kr||t.mapping===jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,_c)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pf[(s-r-1)%Pf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ye(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*or-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):or;g>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${or}`);let m=[],b=0;for(let C=0;C<or;++C){let D=C/v,S=Math.exp(-D*D/2);m.push(S),C===0?b+=S:C<g&&(b+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let y=this._sizeLods[s],I=3*y*(s>M-Wr?s-M+Wr:0),T=4*(this._cubeSize-y);Oa(e,I,T,3*y,2*y),l.setRenderTarget(e),l.render(d,_c)}};function Hx(i){let t=[],e=[],n=[],s=i,r=i-Wr+1+Rf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Wr?l=Rf[o-i+Wr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,v=3,g=2,m=1,b=new Float32Array(v*p*f),M=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,D=T>2?0:-1,S=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];b.set(S,v*p*T),M.set(u,g*p*T);let _=[T,T,T,T,T,T];y.set(_,m*p*T)}let I=new je;I.setAttribute("position",new ln(b,v)),I.setAttribute("uv",new ln(M,g)),I.setAttribute("faceIndex",new ln(y,m)),t.push(I),s>Wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function If(i,t,e){let n=new Rn(i,t,e);return n.texture.mapping=El,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vx(i,t,e){let n=new Float32Array(or),s=new ut(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Df(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Lf(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function mu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Gx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Yo||l===zc,h=l===Kr||l===jr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new so(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new so(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xx(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let v=u.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let v=f[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,p=d.attributes.position,v=0;if(f!==null){let b=f.array;v=f.version;for(let M=0,y=b.length;M<y;M+=3){let I=b[M+0],T=b[M+1],C=b[M+2];u.push(I,T,T,C,C,I)}}else if(p!==void 0){let b=p.array;v=p.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let I=M+0,T=M+1,C=M+2;u.push(I,T,T,C,C,I)}}else return;let g=new(Rd(u)?no:eo)(u,1);g.version=v;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function qx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,p);let m=0;for(let b=0;b<p;b++)m+=f[b]*v[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Yx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $x(i,t,e){let n=new WeakMap,s=new Sn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*I*4*d),C=new il(T,y,I,d);C.type=es,C.needsUpdate=!0;let D=M*4;for(let _=0;_<d;_++){let A=g[_],K=m[_],k=b[_],j=y*I*4*_;for(let G=0;G<A.count;G++){let L=G*D;f===!0&&(s.fromBufferAttribute(A,G),T[j+L+0]=s.x,T[j+L+1]=s.y,T[j+L+2]=s.z,T[j+L+3]=0),p===!0&&(s.fromBufferAttribute(K,G),T[j+L+4]=s.x,T[j+L+5]=s.y,T[j+L+6]=s.z,T[j+L+7]=0),v===!0&&(s.fromBufferAttribute(k,G),T[j+L+8]=s.x,T[j+L+9]=s.y,T[j+L+10]=s.z,T[j+L+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new ie(y,I)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Zx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var al=class extends Vn{constructor(t,e,n,s,r,o,a,l,c,h=Yr){if(h!==Yr&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Yr&&(n=lr),n===void 0&&h===to&&(n=Qr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ei,this.minFilter=l!==void 0?l:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dd=new Vn,Uf=new al(1,1),Ld=new il,Ud=new vh,Nd=new ol,Nf=[],Ff=[],Bf=new Float32Array(16),Of=new Float32Array(9),kf=new Float32Array(4);function fo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=Ff[t];e===void 0&&(e=new Int32Array(t),Ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2fv(this.addr,t),Wn(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Gn(e,t))return;i.uniform3fv(this.addr,t),Wn(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4fv(this.addr,t),Wn(e,t)}}function t1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;kf.set(n),i.uniformMatrix2fv(this.addr,!1,kf),Wn(e,n)}}function e1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),Wn(e,n)}}function n1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),Wn(e,n)}}function i1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2iv(this.addr,t),Wn(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3iv(this.addr,t),Wn(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4iv(this.addr,t),Wn(e,t)}}function a1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2uiv(this.addr,t),Wn(e,t)}}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3uiv(this.addr,t),Wn(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4uiv(this.addr,t),Wn(e,t)}}function u1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uf.compareFunction=Td,r=Uf):r=Dd,e.setTexture2D(t||r,s)}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ud,s)}function d1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nd,s)}function p1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ld,s)}function m1(i){switch(i){case 5126:return Jx;case 35664:return Kx;case 35665:return jx;case 35666:return Qx;case 35674:return t1;case 35675:return e1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return o1;case 5125:return a1;case 36294:return l1;case 36295:return c1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return p1}}function g1(i,t){i.uniform1fv(this.addr,t)}function x1(i,t){let e=fo(t,this.size,2);i.uniform2fv(this.addr,e)}function v1(i,t){let e=fo(t,this.size,3);i.uniform3fv(this.addr,e)}function y1(i,t){let e=fo(t,this.size,4);i.uniform4fv(this.addr,e)}function _1(i,t){let e=fo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M1(i,t){let e=fo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b1(i,t){let e=fo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w1(i,t){i.uniform1iv(this.addr,t)}function S1(i,t){i.uniform2iv(this.addr,t)}function E1(i,t){i.uniform3iv(this.addr,t)}function T1(i,t){i.uniform4iv(this.addr,t)}function A1(i,t){i.uniform1uiv(this.addr,t)}function R1(i,t){i.uniform2uiv(this.addr,t)}function C1(i,t){i.uniform3uiv(this.addr,t)}function P1(i,t){i.uniform4uiv(this.addr,t)}function I1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Dd,r[o])}function D1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ud,r[o])}function L1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nd,r[o])}function U1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ld,r[o])}function N1(i){switch(i){case 5126:return g1;case 35664:return x1;case 35665:return v1;case 35666:return y1;case 35674:return _1;case 35675:return M1;case 35676:return b1;case 5124:case 35670:return w1;case 35667:case 35671:return S1;case 35668:case 35672:return E1;case 35669:case 35673:return T1;case 5125:return A1;case 36294:return R1;case 36295:return C1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return U1}}var Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m1(e.type)}},bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N1(e.type)}},wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function zf(i,t){i.seq.push(t),i.map[t.id]=t}function F1(i,t,e){let n=i.name,s=n.length;for(Ec.lastIndex=0;;){let r=Ec.exec(n),o=Ec.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){zf(e,c===void 0?new Mh(a,i,t):new bh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new wh(a),zf(e,d)),e=d}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);F1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var B1=37297,O1=0;function k1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vf=new $e;function z1(i){nn._getMatrix(Vf,nn.workingColorSpace,i);let t=`mat3( ${Vf.elements.map(e=>e.toFixed(4))} )`;switch(nn.getTransfer(i)){case Tl:return[t,"LinearTransferOETF"];case hn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+k1(i.getShaderSource(t),o)}else return s}function H1(i,t){let e=z1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function V1(i,t){let e;switch(t){case eu:e="Linear";break;case nu:e="Reinhard";break;case iu:e="Cineon";break;case ho:e="ACESFilmic";break;case su:e="AgX";break;case ru:e="Neutral";break;case op:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ka=new ut;function G1(){nn.getLuminanceCoefficients(ka);let i=ka.x.toFixed(4),t=ka.y.toFixed(4),e=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function X1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ho(i){return i!==""}function Wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(Y1,Z1)}var $1=new Map;function Z1(i,t){let e=Je[t];if(e===void 0){let n=$1.get(t);if(n!==void 0)e=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sh(e)}var J1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(J1,K1)}function K1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function j1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===tu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xs&&(t="SHADOWMAP_TYPE_VSM"),t}function Q1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Kr:case jr:t="ENVMAP_TYPE_CUBE";break;case El:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===jr&&(t="ENVMAP_MODE_REFRACTION"),t}function ev(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pd:t="ENVMAP_BLENDING_MULTIPLY";break;case sp:t="ENVMAP_BLENDING_MIX";break;case rp:t="ENVMAP_BLENDING_ADD";break}return t}function nv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=j1(e),c=Q1(e),h=tv(e),d=ev(e),u=nv(e),f=W1(e),p=X1(r),v=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ho).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(g=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Je.tonemapping_pars_fragment:"",e.toneMapping!==Di?V1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,H1("linearToOutputTexel",e.outputColorSpace),G1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ho).join(`
`)),o=Sh(o),o=Wf(o,e),o=Xf(o,e),a=Sh(a),a=Wf(a,e),a=Xf(a,e),o=qf(o),a=qf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===of?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+g+o,y=b+m+a,I=Hf(s,s.VERTEX_SHADER,M),T=Hf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,I),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(A){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(I).trim(),j=s.getShaderInfoLog(T).trim(),G=!0,L=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,T);else{let tt=Gf(s,I,"vertex"),E=Gf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+K+`
`+tt+`
`+E)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(k===""||j==="")&&(L=!1);L&&(A.diagnostics={runnable:G,programLog:K,vertexShader:{log:k,prefix:g},fragmentShader:{log:j,prefix:m}})}s.deleteShader(I),s.deleteShader(T),D=new Zr(s,v),S=q1(s,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,B1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=T,this}var sv=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Th(t),e.set(t,n)),n}},Th=class{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}};function rv(i,t,e,n,s,r,o){let a=new Ko,l=new Eh,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,_,A,K,k){let j=K.fog,G=k.geometry,L=S.isMeshStandardMaterial?K.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||L),E=tt&&tt.mapping===El?tt.image.height:null,J=p[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ot=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=ot!==void 0?ot.length:0,Tt=0;G.morphAttributes.position!==void 0&&(Tt=1),G.morphAttributes.normal!==void 0&&(Tt=2),G.morphAttributes.color!==void 0&&(Tt=3);let Ut,ct,q,ft;if(J){let Qe=ts[J];Ut=Qe.vertexShader,ct=Qe.fragmentShader}else Ut=S.vertexShader,ct=S.fragmentShader,l.update(S),q=l.getVertexShaderID(S),ft=l.getFragmentShaderID(S);let V=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Pt=k.isInstancedMesh===!0,lt=k.isBatchedMesh===!0,Ct=!!S.map,P=!!S.matcap,ht=!!tt,U=!!S.aoMap,kt=!!S.lightMap,_t=!!S.bumpMap,Jt=!!S.normalMap,Zt=!!S.displacementMap,ve=!!S.emissiveMap,ue=!!S.metalnessMap,z=!!S.roughnessMap,w=S.anisotropy>0,dt=S.clearcoat>0,bt=S.dispersion>0,At=S.iridescence>0,Mt=S.sheen>0,ee=S.transmission>0,pt=w&&!!S.anisotropyMap,yt=dt&&!!S.clearcoatMap,Yt=dt&&!!S.clearcoatNormalMap,xt=dt&&!!S.clearcoatRoughnessMap,Xt=At&&!!S.iridescenceMap,oe=At&&!!S.iridescenceThicknessMap,ae=Mt&&!!S.sheenColorMap,le=Mt&&!!S.sheenRoughnessMap,pe=!!S.specularMap,Fe=!!S.specularColorMap,Ge=!!S.specularIntensityMap,mt=ee&&!!S.transmissionMap,fe=ee&&!!S.thicknessMap,Bt=!!S.gradientMap,Qt=!!S.alphaMap,we=S.alphaTest>0,Me=!!S.alphaHash,Xe=!!S.extensions,mn=Di;S.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(mn=i.toneMapping);let Cn={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Ut,fragmentShader:ct,defines:S.defines,customVertexShaderID:q,customFragmentShaderID:ft,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:lt,batchingColor:lt&&k._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&k.instanceColor!==null,instancingMorph:Pt&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:uo,alphaToCoverage:!!S.alphaToCoverage,map:Ct,matcap:P,envMap:ht,envMapMode:ht&&tt.mapping,envMapCubeUVHeight:E,aoMap:U,lightMap:kt,bumpMap:_t,normalMap:Jt,displacementMap:u&&Zt,emissiveMap:ve,normalMapObjectSpace:Jt&&S.normalMapType===cp,normalMapTangentSpace:Jt&&S.normalMapType===Ed,metalnessMap:ue,roughnessMap:z,anisotropy:w,anisotropyMap:pt,clearcoat:dt,clearcoatMap:yt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:xt,dispersion:bt,iridescence:At,iridescenceMap:Xt,iridescenceThicknessMap:oe,sheen:Mt,sheenColorMap:ae,sheenRoughnessMap:le,specularMap:pe,specularColorMap:Fe,specularIntensityMap:Ge,transmission:ee,transmissionMap:mt,thicknessMap:fe,gradientMap:Bt,opaque:S.transparent===!1&&S.blending===qr&&S.alphaToCoverage===!1,alphaMap:Qt,alphaTest:we,alphaHash:Me,combine:S.combine,mapUv:Ct&&v(S.map.channel),aoMapUv:U&&v(S.aoMap.channel),lightMapUv:kt&&v(S.lightMap.channel),bumpMapUv:_t&&v(S.bumpMap.channel),normalMapUv:Jt&&v(S.normalMap.channel),displacementMapUv:Zt&&v(S.displacementMap.channel),emissiveMapUv:ve&&v(S.emissiveMap.channel),metalnessMapUv:ue&&v(S.metalnessMap.channel),roughnessMapUv:z&&v(S.roughnessMap.channel),anisotropyMapUv:pt&&v(S.anisotropyMap.channel),clearcoatMapUv:yt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:le&&v(S.sheenRoughnessMap.channel),specularMapUv:pe&&v(S.specularMap.channel),specularColorMapUv:Fe&&v(S.specularColorMap.channel),specularIntensityMapUv:Ge&&v(S.specularIntensityMap.channel),transmissionMapUv:mt&&v(S.transmissionMap.channel),thicknessMapUv:fe&&v(S.thicknessMap.channel),alphaMapUv:Qt&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Jt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(Ct||Qt),fog:!!j,useFog:S.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:at,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Tt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:mn,decodeVideoTexture:Ct&&S.map.isVideoTexture===!0&&nn.getTransfer(S.map.colorSpace)===hn,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&nn.getTransfer(S.emissiveMap.colorSpace)===hn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pn,flipSided:S.side===gi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Cn.vertexUv1s=c.has(1),Cn.vertexUv2s=c.has(2),Cn.vertexUv3s=c.has(3),c.clear(),Cn}function m(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)_.push(A),_.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(b(_,S),M(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function b(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function M(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let _=p[S.type],A;if(_){let K=ts[_];A=Ys.clone(K.uniforms)}else A=S.uniforms;return A}function I(S,_){let A;for(let K=0,k=h.length;K<k;K++){let j=h[K];if(j.cacheKey===_){A=j,++A.usedTimes;break}}return A===void 0&&(A=new iv(i,_,S,r),h.push(A)),A}function T(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:I,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:D}}function ov(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function av(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,p,v,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:v,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=v,m.group=g),t++,m}function a(d,u,f,p,v,g){let m=o(d,u,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(d,u,f,p,v,g){let m=o(d,u,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||av),n.length>1&&n.sort(u||$f),s.length>1&&s.sort(u||$f)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zf,i.set(n,[o])):s>=r.length?(o=new Zf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ut,color:new Ce};break;case"SpotLight":e={position:new ut,direction:new ut,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ut,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ut,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":e={color:new Ce,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return i[t.id]=e,e}}}function hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var uv=0;function fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dv(i){let t=new cv,e=hv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ut);let s=new ut,r=new tn,o=new tn;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,b=0,M=0,y=0,I=0,T=0,C=0;c.sort(fv);for(let S=0,_=c.length;S<_;S++){let A=c[S],K=A.color,k=A.intensity,j=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=K.r*k,d+=K.g*k,u+=K.b*k;else if(A.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(A.sh.coefficients[L],k);C++}else if(A.isDirectionalLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let tt=A.shadow,E=e.get(A);E.shadowIntensity=tt.intensity,E.shadowBias=tt.bias,E.shadowNormalBias=tt.normalBias,E.shadowRadius=tt.radius,E.shadowMapSize=tt.mapSize,n.directionalShadow[f]=E,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=A.shadow.matrix,b++}n.directional[f]=L,f++}else if(A.isSpotLight){let L=t.get(A);L.position.setFromMatrixPosition(A.matrixWorld),L.color.copy(K).multiplyScalar(k),L.distance=j,L.coneCos=Math.cos(A.angle),L.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),L.decay=A.decay,n.spot[v]=L;let tt=A.shadow;if(A.map&&(n.spotLightMap[I]=A.map,I++,tt.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[v]=tt.matrix,A.castShadow){let E=e.get(A);E.shadowIntensity=tt.intensity,E.shadowBias=tt.bias,E.shadowNormalBias=tt.normalBias,E.shadowRadius=tt.radius,E.shadowMapSize=tt.mapSize,n.spotShadow[v]=E,n.spotShadowMap[v]=G,y++}v++}else if(A.isRectAreaLight){let L=t.get(A);L.color.copy(K).multiplyScalar(k),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=L,g++}else if(A.isPointLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),L.distance=A.distance,L.decay=A.decay,A.castShadow){let tt=A.shadow,E=e.get(A);E.shadowIntensity=tt.intensity,E.shadowBias=tt.bias,E.shadowNormalBias=tt.normalBias,E.shadowRadius=tt.radius,E.shadowMapSize=tt.mapSize,E.shadowCameraNear=tt.camera.near,E.shadowCameraFar=tt.camera.far,n.pointShadow[p]=E,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=A.shadow.matrix,M++}n.point[p]=L,p++}else if(A.isHemisphereLight){let L=t.get(A);L.skyColor.copy(A.color).multiplyScalar(k),L.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[m]=L,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==f||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==m||D.numDirectionalShadows!==b||D.numPointShadows!==M||D.numSpotShadows!==y||D.numSpotMaps!==I||D.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,D.directionalLength=f,D.pointLength=p,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=m,D.numDirectionalShadows=b,D.numPointShadows=M,D.numSpotShadows=y,D.numSpotMaps=I,D.numLightProbes=C,n.version=uv++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Jf(i){let t=new dv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function pv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Jf(i),t.set(s,[a])):r>=o.length?(a=new Jf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var jo=class extends Gs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ah=class extends Gs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function xv(i,t,e){let n=new cr,s=new ie,r=new ie,o=new Sn,a=new jo({depthPacking:du}),l=new Ah,c={},h=e.maxTextureSize,d={[ks]:gi,[gi]:ks,[pn]:pn},u=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ye(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dd;let m=this.type;this.render=function(T,C,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),K=i.state;K.setBlending(ns),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let k=m!==xs&&this.type===xs,j=m===xs&&this.type!==xs;for(let G=0,L=T.length;G<L;G++){let tt=T[G],E=tt.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let J=E.getFrameExtents();if(s.multiply(J),r.copy(E.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,E.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,E.mapSize.y=r.y)),E.map===null||k===!0||j===!0){let rt=this.type!==xs?{minFilter:Ei,magFilter:Ei}:{};E.map!==null&&E.map.dispose(),E.map=new Rn(s.x,s.y,rt),E.map.texture.name=tt.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();let ot=E.getViewportCount();for(let rt=0;rt<ot;rt++){let Tt=E.getViewport(rt);o.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),K.viewport(o),E.updateMatrices(tt,rt),n=E.getFrustum(),y(C,D,E.camera,tt,this.type)}E.isPointLightShadow!==!0&&this.type===xs&&b(E,D),E.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,_,A)};function b(T,C){let D=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,D,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,D,f,v,null)}function M(T,C,D,S){let _=null,A=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)_=A;else if(_=D.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let K=_.uuid,k=C.uuid,j=c[K];j===void 0&&(j={},c[K]=j);let G=j[k];G===void 0&&(G=_.clone(),j[k]=G,C.addEventListener("dispose",I)),_=G}if(_.visible=C.visible,_.wireframe=C.wireframe,S===xs?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:d[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,D.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let K=i.properties.get(_);K.light=D}return _}function y(T,C,D,S,_){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===xs)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let k=t.update(T),j=T.material;if(Array.isArray(j)){let G=k.groups;for(let L=0,tt=G.length;L<tt;L++){let E=G[L],J=j[E.materialIndex];if(J&&J.visible){let ot=M(T,J,S,_);T.onBeforeShadow(i,T,C,D,k,ot,E),i.renderBufferDirect(D,null,k,ot,T,E),T.onAfterShadow(i,T,C,D,k,ot,E)}}}else if(j.visible){let G=M(T,j,S,_);T.onBeforeShadow(i,T,C,D,k,G,null),i.renderBufferDirect(D,null,k,G,T,null),T.onAfterShadow(i,T,C,D,k,G,null)}}let K=T.children;for(let k=0,j=K.length;k<j;k++)y(K[k],C,D,S,_)}function I(T){T.target.removeEventListener("dispose",I);for(let D in c){let S=c[D],_=T.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var vv={[Lc]:Uc,[Nc]:Oc,[Fc]:kc,[Jr]:Bc,[Uc]:Lc,[Oc]:Nc,[kc]:Fc,[Bc]:Jr};function yv(i,t){function e(){let mt=!1,fe=new Sn,Bt=null,Qt=new Sn(0,0,0,0);return{setMask:function(we){Bt!==we&&!mt&&(i.colorMask(we,we,we,we),Bt=we)},setLocked:function(we){mt=we},setClear:function(we,Me,Xe,mn,Cn){Cn===!0&&(we*=mn,Me*=mn,Xe*=mn),fe.set(we,Me,Xe,mn),Qt.equals(fe)===!1&&(i.clearColor(we,Me,Xe,mn),Qt.copy(fe))},reset:function(){mt=!1,Bt=null,Qt.set(-1,0,0,0)}}}function n(){let mt=!1,fe=!1,Bt=null,Qt=null,we=null;return{setReversed:function(Me){if(fe!==Me){let Xe=t.get("EXT_clip_control");fe?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let mn=we;we=null,this.setClear(mn)}fe=Me},getReversed:function(){return fe},setTest:function(Me){Me?V(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(Me){Bt!==Me&&!mt&&(i.depthMask(Me),Bt=Me)},setFunc:function(Me){if(fe&&(Me=vv[Me]),Qt!==Me){switch(Me){case Lc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case Fc:i.depthFunc(i.EQUAL);break;case Bc:i.depthFunc(i.GEQUAL);break;case Oc:i.depthFunc(i.GREATER);break;case kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Qt=Me}},setLocked:function(Me){mt=Me},setClear:function(Me){we!==Me&&(fe&&(Me=1-Me),i.clearDepth(Me),we=Me)},reset:function(){mt=!1,Bt=null,Qt=null,we=null,fe=!1}}}function s(){let mt=!1,fe=null,Bt=null,Qt=null,we=null,Me=null,Xe=null,mn=null,Cn=null;return{setTest:function(Qe){mt||(Qe?V(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Qe){fe!==Qe&&!mt&&(i.stencilMask(Qe),fe=Qe)},setFunc:function(Qe,ui,fi){(Bt!==Qe||Qt!==ui||we!==fi)&&(i.stencilFunc(Qe,ui,fi),Bt=Qe,Qt=ui,we=fi)},setOp:function(Qe,ui,fi){(Me!==Qe||Xe!==ui||mn!==fi)&&(i.stencilOp(Qe,ui,fi),Me=Qe,Xe=ui,mn=fi)},setLocked:function(Qe){mt=Qe},setClear:function(Qe){Cn!==Qe&&(i.clearStencil(Qe),Cn=Qe)},reset:function(){mt=!1,fe=null,Bt=null,Qt=null,we=null,Me=null,Xe=null,mn=null,Cn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,v=!1,g=null,m=null,b=null,M=null,y=null,I=null,T=null,C=new Ce(0,0,0),D=0,S=!1,_=null,A=null,K=null,k=null,j=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,tt=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(E)[1]),L=tt>=1):E.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),L=tt>=2);let J=null,ot={},rt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),Ut=new Sn().fromArray(rt),ct=new Sn().fromArray(Tt);function q(mt,fe,Bt,Qt){let we=new Uint8Array(4),Me=i.createTexture();i.bindTexture(mt,Me),i.texParameteri(mt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(mt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<Bt;Xe++)mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Qt,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(fe+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Me}let ft={};ft[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Jr),_t(!1),Jt(ju),V(i.CULL_FACE),U(ns);function V(mt){h[mt]!==!0&&(i.enable(mt),h[mt]=!0)}function at(mt){h[mt]!==!1&&(i.disable(mt),h[mt]=!1)}function Pt(mt,fe){return d[mt]!==fe?(i.bindFramebuffer(mt,fe),d[mt]=fe,mt===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=fe),mt===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function lt(mt,fe){let Bt=f,Qt=!1;if(mt){Bt=u.get(fe),Bt===void 0&&(Bt=[],u.set(fe,Bt));let we=mt.textures;if(Bt.length!==we.length||Bt[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Xe=we.length;Me<Xe;Me++)Bt[Me]=i.COLOR_ATTACHMENT0+Me;Bt.length=we.length,Qt=!0}}else Bt[0]!==i.BACK&&(Bt[0]=i.BACK,Qt=!0);Qt&&i.drawBuffers(Bt)}function Ct(mt){return p!==mt?(i.useProgram(mt),p=mt,!0):!1}let P={[rr]:i.FUNC_ADD,[H0]:i.FUNC_SUBTRACT,[V0]:i.FUNC_REVERSE_SUBTRACT};P[G0]=i.MIN,P[W0]=i.MAX;let ht={[X0]:i.ZERO,[q0]:i.ONE,[Y0]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[Q0]:i.SRC_ALPHA_SATURATE,[K0]:i.DST_COLOR,[Z0]:i.DST_ALPHA,[$0]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[j0]:i.ONE_MINUS_DST_COLOR,[J0]:i.ONE_MINUS_DST_ALPHA,[tp]:i.CONSTANT_COLOR,[ep]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function U(mt,fe,Bt,Qt,we,Me,Xe,mn,Cn,Qe){if(mt===ns){v===!0&&(at(i.BLEND),v=!1);return}if(v===!1&&(V(i.BLEND),v=!0),mt!==z0){if(mt!==g||Qe!==S){if((m!==rr||y!==rr)&&(i.blendEquation(i.FUNC_ADD),m=rr,y=rr),Qe)switch(mt){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFunc(i.ONE,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",mt);break}else switch(mt){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",mt);break}b=null,M=null,I=null,T=null,C.set(0,0,0),D=0,g=mt,S=Qe}return}we=we||fe,Me=Me||Bt,Xe=Xe||Qt,(fe!==m||we!==y)&&(i.blendEquationSeparate(P[fe],P[we]),m=fe,y=we),(Bt!==b||Qt!==M||Me!==I||Xe!==T)&&(i.blendFuncSeparate(ht[Bt],ht[Qt],ht[Me],ht[Xe]),b=Bt,M=Qt,I=Me,T=Xe),(mn.equals(C)===!1||Cn!==D)&&(i.blendColor(mn.r,mn.g,mn.b,Cn),C.copy(mn),D=Cn),g=mt,S=!1}function kt(mt,fe){mt.side===pn?at(i.CULL_FACE):V(i.CULL_FACE);let Bt=mt.side===gi;fe&&(Bt=!Bt),_t(Bt),mt.blending===qr&&mt.transparent===!1?U(ns):U(mt.blending,mt.blendEquation,mt.blendSrc,mt.blendDst,mt.blendEquationAlpha,mt.blendSrcAlpha,mt.blendDstAlpha,mt.blendColor,mt.blendAlpha,mt.premultipliedAlpha),o.setFunc(mt.depthFunc),o.setTest(mt.depthTest),o.setMask(mt.depthWrite),r.setMask(mt.colorWrite);let Qt=mt.stencilWrite;a.setTest(Qt),Qt&&(a.setMask(mt.stencilWriteMask),a.setFunc(mt.stencilFunc,mt.stencilRef,mt.stencilFuncMask),a.setOp(mt.stencilFail,mt.stencilZFail,mt.stencilZPass)),ve(mt.polygonOffset,mt.polygonOffsetFactor,mt.polygonOffsetUnits),mt.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(mt){_!==mt&&(mt?i.frontFace(i.CW):i.frontFace(i.CCW),_=mt)}function Jt(mt){mt!==O0?(V(i.CULL_FACE),mt!==A&&(mt===ju?i.cullFace(i.BACK):mt===k0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),A=mt}function Zt(mt){mt!==K&&(L&&i.lineWidth(mt),K=mt)}function ve(mt,fe,Bt){mt?(V(i.POLYGON_OFFSET_FILL),(k!==fe||j!==Bt)&&(i.polygonOffset(fe,Bt),k=fe,j=Bt)):at(i.POLYGON_OFFSET_FILL)}function ue(mt){mt?V(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function z(mt){mt===void 0&&(mt=i.TEXTURE0+G-1),J!==mt&&(i.activeTexture(mt),J=mt)}function w(mt,fe,Bt){Bt===void 0&&(J===null?Bt=i.TEXTURE0+G-1:Bt=J);let Qt=ot[Bt];Qt===void 0&&(Qt={type:void 0,texture:void 0},ot[Bt]=Qt),(Qt.type!==mt||Qt.texture!==fe)&&(J!==Bt&&(i.activeTexture(Bt),J=Bt),i.bindTexture(mt,fe||ft[mt]),Qt.type=mt,Qt.texture=fe)}function dt(){let mt=ot[J];mt!==void 0&&mt.type!==void 0&&(i.bindTexture(mt.type,null),mt.type=void 0,mt.texture=void 0)}function bt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function At(){try{i.compressedTexImage3D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function Mt(){try{i.texSubImage2D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function ee(){try{i.texSubImage3D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function Yt(){try{i.texStorage2D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function xt(){try{i.texStorage3D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function Xt(){try{i.texImage2D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function oe(){try{i.texImage3D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function ae(mt){Ut.equals(mt)===!1&&(i.scissor(mt.x,mt.y,mt.z,mt.w),Ut.copy(mt))}function le(mt){ct.equals(mt)===!1&&(i.viewport(mt.x,mt.y,mt.z,mt.w),ct.copy(mt))}function pe(mt,fe){let Bt=c.get(fe);Bt===void 0&&(Bt=new WeakMap,c.set(fe,Bt));let Qt=Bt.get(mt);Qt===void 0&&(Qt=i.getUniformBlockIndex(fe,mt.name),Bt.set(mt,Qt))}function Fe(mt,fe){let Qt=c.get(fe).get(mt);l.get(fe)!==Qt&&(i.uniformBlockBinding(fe,Qt,mt.__bindingPointIndex),l.set(fe,Qt))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,ot={},d={},u=new WeakMap,f=[],p=null,v=!1,g=null,m=null,b=null,M=null,y=null,I=null,T=null,C=new Ce(0,0,0),D=0,S=!1,_=null,A=null,K=null,k=null,j=null,Ut.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:at,bindFramebuffer:Pt,drawBuffers:lt,useProgram:Ct,setBlending:U,setMaterial:kt,setFlipSided:_t,setCullFace:Jt,setLineWidth:Zt,setPolygonOffset:ve,setScissorTest:ue,activeTexture:z,bindTexture:w,unbindTexture:dt,compressedTexImage2D:bt,compressedTexImage3D:At,texImage2D:Xt,texImage3D:oe,updateUBOMapping:pe,uniformBlockBinding:Fe,texStorage2D:Yt,texStorage3D:xt,texSubImage2D:Mt,texSubImage3D:ee,compressedTexSubImage2D:pt,compressedTexSubImage3D:yt,scissor:ae,viewport:le,reset:Ge}}function Kf(i,t,e,n){let s=_v(n);switch(e){case yd:return i*t;case Md:return i*t;case bd:return i*t*2;case cu:return i*t/s.components*s.byteLength;case hu:return i*t/s.components*s.byteLength;case wd:return i*t*2/s.components*s.byteLength;case uu:return i*t*2/s.components*s.byteLength;case _d:return i*t*3/s.components*s.byteLength;case Yi:return i*t*4/s.components*s.byteLength;case fu:return i*t*4/s.components*s.byteLength;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Xc:return Math.max(i,16)*Math.max(t,8)/4;case Vc:case Wc:return Math.max(i,8)*Math.max(t,8)/2;case qc:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qa:case ch:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sd:case uh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fh:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _v(i){switch(i){case Ms:case gd:return{byteLength:1,components:1};case $o:case xd:case ni:return{byteLength:2,components:1};case au:case lu:return{byteLength:2,components:4};case lr:case ou:case es:return{byteLength:4,components:1};case vd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Mv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(z,w){return f?new OffscreenCanvas(z,w):Jo("canvas")}function v(z,w,dt){let bt=1,At=ue(z);if((At.width>dt||At.height>dt)&&(bt=dt/Math.max(At.width,At.height)),bt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Mt=Math.floor(bt*At.width),ee=Math.floor(bt*At.height);d===void 0&&(d=p(Mt,ee));let pt=w?p(Mt,ee):d;return pt.width=Mt,pt.height=ee,pt.getContext("2d").drawImage(z,0,0,Mt,ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+Mt+"x"+ee+")."),pt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),z;return z}function g(z){return z.generateMipmaps}function m(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(z,w,dt,bt,At=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Mt=w;if(w===i.RED&&(dt===i.FLOAT&&(Mt=i.R32F),dt===i.HALF_FLOAT&&(Mt=i.R16F),dt===i.UNSIGNED_BYTE&&(Mt=i.R8)),w===i.RED_INTEGER&&(dt===i.UNSIGNED_BYTE&&(Mt=i.R8UI),dt===i.UNSIGNED_SHORT&&(Mt=i.R16UI),dt===i.UNSIGNED_INT&&(Mt=i.R32UI),dt===i.BYTE&&(Mt=i.R8I),dt===i.SHORT&&(Mt=i.R16I),dt===i.INT&&(Mt=i.R32I)),w===i.RG&&(dt===i.FLOAT&&(Mt=i.RG32F),dt===i.HALF_FLOAT&&(Mt=i.RG16F),dt===i.UNSIGNED_BYTE&&(Mt=i.RG8)),w===i.RG_INTEGER&&(dt===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),dt===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),dt===i.UNSIGNED_INT&&(Mt=i.RG32UI),dt===i.BYTE&&(Mt=i.RG8I),dt===i.SHORT&&(Mt=i.RG16I),dt===i.INT&&(Mt=i.RG32I)),w===i.RGB_INTEGER&&(dt===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),dt===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),dt===i.UNSIGNED_INT&&(Mt=i.RGB32UI),dt===i.BYTE&&(Mt=i.RGB8I),dt===i.SHORT&&(Mt=i.RGB16I),dt===i.INT&&(Mt=i.RGB32I)),w===i.RGBA_INTEGER&&(dt===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),dt===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),dt===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),dt===i.BYTE&&(Mt=i.RGBA8I),dt===i.SHORT&&(Mt=i.RGBA16I),dt===i.INT&&(Mt=i.RGBA32I)),w===i.RGB&&dt===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),w===i.RGBA){let ee=At?Tl:nn.getTransfer(bt);dt===i.FLOAT&&(Mt=i.RGBA32F),dt===i.HALF_FLOAT&&(Mt=i.RGBA16F),dt===i.UNSIGNED_BYTE&&(Mt=ee===hn?i.SRGB8_ALPHA8:i.RGBA8),dt===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),dt===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function y(z,w){let dt;return z?w===null||w===lr||w===Qr?dt=i.DEPTH24_STENCIL8:w===es?dt=i.DEPTH32F_STENCIL8:w===$o&&(dt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===lr||w===Qr?dt=i.DEPTH_COMPONENT24:w===es?dt=i.DEPTH_COMPONENT32F:w===$o&&(dt=i.DEPTH_COMPONENT16),dt}function I(z,w){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ei&&z.minFilter!==Ii?Math.log2(Math.max(w.width,w.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?w.mipmaps.length:1}function T(z){let w=z.target;w.removeEventListener("dispose",T),D(w),w.isVideoTexture&&h.delete(w)}function C(z){let w=z.target;w.removeEventListener("dispose",C),_(w)}function D(z){let w=n.get(z);if(w.__webglInit===void 0)return;let dt=z.source,bt=u.get(dt);if(bt){let At=bt[w.__cacheKey];At.usedTimes--,At.usedTimes===0&&S(z),Object.keys(bt).length===0&&u.delete(dt)}n.remove(z)}function S(z){let w=n.get(z);i.deleteTexture(w.__webglTexture);let dt=z.source,bt=u.get(dt);delete bt[w.__cacheKey],o.memory.textures--}function _(z){let w=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(w.__webglFramebuffer[bt]))for(let At=0;At<w.__webglFramebuffer[bt].length;At++)i.deleteFramebuffer(w.__webglFramebuffer[bt][At]);else i.deleteFramebuffer(w.__webglFramebuffer[bt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[bt])}else{if(Array.isArray(w.__webglFramebuffer))for(let bt=0;bt<w.__webglFramebuffer.length;bt++)i.deleteFramebuffer(w.__webglFramebuffer[bt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let bt=0;bt<w.__webglColorRenderbuffer.length;bt++)w.__webglColorRenderbuffer[bt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[bt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let dt=z.textures;for(let bt=0,At=dt.length;bt<At;bt++){let Mt=n.get(dt[bt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(dt[bt])}n.remove(z)}let A=0;function K(){A=0}function k(){let z=A;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),A+=1,z}function j(z){let w=[];return w.push(z.wrapS),w.push(z.wrapT),w.push(z.wrapR||0),w.push(z.magFilter),w.push(z.minFilter),w.push(z.anisotropy),w.push(z.internalFormat),w.push(z.format),w.push(z.type),w.push(z.generateMipmaps),w.push(z.premultiplyAlpha),w.push(z.flipY),w.push(z.unpackAlignment),w.push(z.colorSpace),w.join()}function G(z,w){let dt=n.get(z);if(z.isVideoTexture&&Zt(z),z.isRenderTargetTexture===!1&&z.version>0&&dt.__version!==z.version){let bt=z.image;if(bt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(dt,z,w);return}}e.bindTexture(i.TEXTURE_2D,dt.__webglTexture,i.TEXTURE0+w)}function L(z,w){let dt=n.get(z);if(z.version>0&&dt.__version!==z.version){ct(dt,z,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,dt.__webglTexture,i.TEXTURE0+w)}function tt(z,w){let dt=n.get(z);if(z.version>0&&dt.__version!==z.version){ct(dt,z,w);return}e.bindTexture(i.TEXTURE_3D,dt.__webglTexture,i.TEXTURE0+w)}function E(z,w){let dt=n.get(z);if(z.version>0&&dt.__version!==z.version){q(dt,z,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture,i.TEXTURE0+w)}let J={[Hs]:i.REPEAT,[ar]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},ot={[Ei]:i.NEAREST,[ap]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[Ii]:i.LINEAR,[jl]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},rt={[hp]:i.NEVER,[gp]:i.ALWAYS,[up]:i.LESS,[Td]:i.LEQUAL,[fp]:i.EQUAL,[mp]:i.GEQUAL,[dp]:i.GREATER,[pp]:i.NOTEQUAL};function Tt(z,w){if(w.type===es&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ii||w.magFilter===jl||w.magFilter===ya||w.magFilter===vs||w.minFilter===Ii||w.minFilter===jl||w.minFilter===ya||w.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,J[w.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,J[w.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,J[w.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,ot[w.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,ot[w.minFilter]),w.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,rt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ei||w.minFilter!==ya&&w.minFilter!==vs||w.type===es&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ut(z,w){let dt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,w.addEventListener("dispose",T));let bt=w.source,At=u.get(bt);At===void 0&&(At={},u.set(bt,At));let Mt=j(w);if(Mt!==z.__cacheKey){At[Mt]===void 0&&(At[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,dt=!0),At[Mt].usedTimes++;let ee=At[z.__cacheKey];ee!==void 0&&(At[z.__cacheKey].usedTimes--,ee.usedTimes===0&&S(w)),z.__cacheKey=Mt,z.__webglTexture=At[Mt].texture}return dt}function ct(z,w,dt){let bt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(bt=i.TEXTURE_3D);let At=Ut(z,w),Mt=w.source;e.bindTexture(bt,z.__webglTexture,i.TEXTURE0+dt);let ee=n.get(Mt);if(Mt.version!==ee.__version||At===!0){e.activeTexture(i.TEXTURE0+dt);let pt=nn.getPrimaries(nn.workingColorSpace),yt=w.colorSpace===Fs?null:nn.getPrimaries(w.colorSpace),Yt=w.colorSpace===Fs||pt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let xt=v(w.image,!1,s.maxTextureSize);xt=ve(w,xt);let Xt=r.convert(w.format,w.colorSpace),oe=r.convert(w.type),ae=M(w.internalFormat,Xt,oe,w.colorSpace,w.isVideoTexture);Tt(bt,w);let le,pe=w.mipmaps,Fe=w.isVideoTexture!==!0,Ge=ee.__version===void 0||At===!0,mt=Mt.dataReady,fe=I(w,xt);if(w.isDepthTexture)ae=y(w.format===to,w.type),Ge&&(Fe?e.texStorage2D(i.TEXTURE_2D,1,ae,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,ae,xt.width,xt.height,0,Xt,oe,null));else if(w.isDataTexture)if(pe.length>0){Fe&&Ge&&e.texStorage2D(i.TEXTURE_2D,fe,ae,pe[0].width,pe[0].height);for(let Bt=0,Qt=pe.length;Bt<Qt;Bt++)le=pe[Bt],Fe?mt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,le.width,le.height,Xt,oe,le.data):e.texImage2D(i.TEXTURE_2D,Bt,ae,le.width,le.height,0,Xt,oe,le.data);w.generateMipmaps=!1}else Fe?(Ge&&e.texStorage2D(i.TEXTURE_2D,fe,ae,xt.width,xt.height),mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Xt,oe,xt.data)):e.texImage2D(i.TEXTURE_2D,0,ae,xt.width,xt.height,0,Xt,oe,xt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Fe&&Ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ae,pe[0].width,pe[0].height,xt.depth);for(let Bt=0,Qt=pe.length;Bt<Qt;Bt++)if(le=pe[Bt],w.format!==Yi)if(Xt!==null)if(Fe){if(mt)if(w.layerUpdates.size>0){let we=Kf(le.width,le.height,w.format,w.type);for(let Me of w.layerUpdates){let Xe=le.data.subarray(Me*we/le.data.BYTES_PER_ELEMENT,(Me+1)*we/le.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,Me,le.width,le.height,1,Xt,Xe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,le.width,le.height,xt.depth,Xt,le.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Bt,ae,le.width,le.height,xt.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,le.width,le.height,xt.depth,Xt,oe,le.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Bt,ae,le.width,le.height,xt.depth,0,Xt,oe,le.data)}else{Fe&&Ge&&e.texStorage2D(i.TEXTURE_2D,fe,ae,pe[0].width,pe[0].height);for(let Bt=0,Qt=pe.length;Bt<Qt;Bt++)le=pe[Bt],w.format!==Yi?Xt!==null?Fe?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Bt,0,0,le.width,le.height,Xt,le.data):e.compressedTexImage2D(i.TEXTURE_2D,Bt,ae,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?mt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,le.width,le.height,Xt,oe,le.data):e.texImage2D(i.TEXTURE_2D,Bt,ae,le.width,le.height,0,Xt,oe,le.data)}else if(w.isDataArrayTexture)if(Fe){if(Ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ae,xt.width,xt.height,xt.depth),mt)if(w.layerUpdates.size>0){let Bt=Kf(xt.width,xt.height,w.format,w.type);for(let Qt of w.layerUpdates){let we=xt.data.subarray(Qt*Bt/xt.data.BYTES_PER_ELEMENT,(Qt+1)*Bt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,xt.width,xt.height,1,Xt,oe,we)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Xt,oe,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,xt.width,xt.height,xt.depth,0,Xt,oe,xt.data);else if(w.isData3DTexture)Fe?(Ge&&e.texStorage3D(i.TEXTURE_3D,fe,ae,xt.width,xt.height,xt.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Xt,oe,xt.data)):e.texImage3D(i.TEXTURE_3D,0,ae,xt.width,xt.height,xt.depth,0,Xt,oe,xt.data);else if(w.isFramebufferTexture){if(Ge)if(Fe)e.texStorage2D(i.TEXTURE_2D,fe,ae,xt.width,xt.height);else{let Bt=xt.width,Qt=xt.height;for(let we=0;we<fe;we++)e.texImage2D(i.TEXTURE_2D,we,ae,Bt,Qt,0,Xt,oe,null),Bt>>=1,Qt>>=1}}else if(pe.length>0){if(Fe&&Ge){let Bt=ue(pe[0]);e.texStorage2D(i.TEXTURE_2D,fe,ae,Bt.width,Bt.height)}for(let Bt=0,Qt=pe.length;Bt<Qt;Bt++)le=pe[Bt],Fe?mt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,Xt,oe,le):e.texImage2D(i.TEXTURE_2D,Bt,ae,Xt,oe,le);w.generateMipmaps=!1}else if(Fe){if(Ge){let Bt=ue(xt);e.texStorage2D(i.TEXTURE_2D,fe,ae,Bt.width,Bt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Xt,oe,xt)}else e.texImage2D(i.TEXTURE_2D,0,ae,Xt,oe,xt);g(w)&&m(bt),ee.__version=Mt.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function q(z,w,dt){if(w.image.length!==6)return;let bt=Ut(z,w),At=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+dt);let Mt=n.get(At);if(At.version!==Mt.__version||bt===!0){e.activeTexture(i.TEXTURE0+dt);let ee=nn.getPrimaries(nn.workingColorSpace),pt=w.colorSpace===Fs?null:nn.getPrimaries(w.colorSpace),yt=w.colorSpace===Fs||ee===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Yt=w.isCompressedTexture||w.image[0].isCompressedTexture,xt=w.image[0]&&w.image[0].isDataTexture,Xt=[];for(let Qt=0;Qt<6;Qt++)!Yt&&!xt?Xt[Qt]=v(w.image[Qt],!0,s.maxCubemapSize):Xt[Qt]=xt?w.image[Qt].image:w.image[Qt],Xt[Qt]=ve(w,Xt[Qt]);let oe=Xt[0],ae=r.convert(w.format,w.colorSpace),le=r.convert(w.type),pe=M(w.internalFormat,ae,le,w.colorSpace),Fe=w.isVideoTexture!==!0,Ge=Mt.__version===void 0||bt===!0,mt=At.dataReady,fe=I(w,oe);Tt(i.TEXTURE_CUBE_MAP,w);let Bt;if(Yt){Fe&&Ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,pe,oe.width,oe.height);for(let Qt=0;Qt<6;Qt++){Bt=Xt[Qt].mipmaps;for(let we=0;we<Bt.length;we++){let Me=Bt[we];w.format!==Yi?ae!==null?Fe?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,we,0,0,Me.width,Me.height,ae,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,we,pe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,we,0,0,Me.width,Me.height,ae,le,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,we,pe,Me.width,Me.height,0,ae,le,Me.data)}}}else{if(Bt=w.mipmaps,Fe&&Ge){Bt.length>0&&fe++;let Qt=ue(Xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,pe,Qt.width,Qt.height)}for(let Qt=0;Qt<6;Qt++)if(xt){Fe?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0,0,0,Xt[Qt].width,Xt[Qt].height,ae,le,Xt[Qt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0,pe,Xt[Qt].width,Xt[Qt].height,0,ae,le,Xt[Qt].data);for(let we=0;we<Bt.length;we++){let Xe=Bt[we].image[Qt].image;Fe?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,we+1,0,0,Xe.width,Xe.height,ae,le,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,we+1,pe,Xe.width,Xe.height,0,ae,le,Xe.data)}}else{Fe?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0,0,0,ae,le,Xt[Qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0,pe,ae,le,Xt[Qt]);for(let we=0;we<Bt.length;we++){let Me=Bt[we];Fe?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,we+1,0,0,ae,le,Me.image[Qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,we+1,pe,ae,le,Me.image[Qt])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),Mt.__version=At.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function ft(z,w,dt,bt,At,Mt){let ee=r.convert(dt.format,dt.colorSpace),pt=r.convert(dt.type),yt=M(dt.internalFormat,ee,pt,dt.colorSpace),Yt=n.get(w),xt=n.get(dt);if(xt.__renderTarget=w,!Yt.__hasExternalTextures){let Xt=Math.max(1,w.width>>Mt),oe=Math.max(1,w.height>>Mt);At===i.TEXTURE_3D||At===i.TEXTURE_2D_ARRAY?e.texImage3D(At,Mt,yt,Xt,oe,w.depth,0,ee,pt,null):e.texImage2D(At,Mt,yt,Xt,oe,0,ee,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),Jt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,At,xt.__webglTexture,0,_t(w)):(At===i.TEXTURE_2D||At>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,At,xt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(z,w,dt){if(i.bindRenderbuffer(i.RENDERBUFFER,z),w.depthBuffer){let bt=w.depthTexture,At=bt&&bt.isDepthTexture?bt.type:null,Mt=y(w.stencilBuffer,At),ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=_t(w);Jt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Mt,w.width,w.height):dt?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,z)}else{let bt=w.textures;for(let At=0;At<bt.length;At++){let Mt=bt[At],ee=r.convert(Mt.format,Mt.colorSpace),pt=r.convert(Mt.type),yt=M(Mt.internalFormat,ee,pt,Mt.colorSpace),Yt=_t(w);dt&&Jt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,yt,w.width,w.height):Jt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,yt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,yt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(z,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let bt=n.get(w.depthTexture);bt.__renderTarget=w,(!bt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let At=bt.__webglTexture,Mt=_t(w);if(w.depthTexture.format===Yr)Jt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,At,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,At,0);else if(w.depthTexture.format===to)Jt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,At,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,At,0);else throw new Error("Unknown depthTexture format")}function Pt(z){let w=n.get(z),dt=z.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==z.depthTexture){let bt=z.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),bt){let At=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,bt.removeEventListener("dispose",At)};bt.addEventListener("dispose",At),w.__depthDisposeCallback=At}w.__boundDepthTexture=bt}if(z.depthTexture&&!w.__autoAllocateDepthBuffer){if(dt)throw new Error("target.depthTexture not supported in Cube render targets");at(w.__webglFramebuffer,z)}else if(dt){w.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[bt]),w.__webglDepthbuffer[bt]===void 0)w.__webglDepthbuffer[bt]=i.createRenderbuffer(),V(w.__webglDepthbuffer[bt],z,!1);else{let At=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=w.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,Mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),V(w.__webglDepthbuffer,z,!1);else{let bt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(z,w,dt){let bt=n.get(z);w!==void 0&&ft(bt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),dt!==void 0&&Pt(z)}function Ct(z){let w=z.texture,dt=n.get(z),bt=n.get(w);z.addEventListener("dispose",C);let At=z.textures,Mt=z.isWebGLCubeRenderTarget===!0,ee=At.length>1;if(ee||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=w.version,o.memory.textures++),Mt){dt.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){dt.__webglFramebuffer[pt]=[];for(let yt=0;yt<w.mipmaps.length;yt++)dt.__webglFramebuffer[pt][yt]=i.createFramebuffer()}else dt.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){dt.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)dt.__webglFramebuffer[pt]=i.createFramebuffer()}else dt.__webglFramebuffer=i.createFramebuffer();if(ee)for(let pt=0,yt=At.length;pt<yt;pt++){let Yt=n.get(At[pt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Jt(z)===!1){dt.__webglMultisampledFramebuffer=i.createFramebuffer(),dt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer);for(let pt=0;pt<At.length;pt++){let yt=At[pt];dt.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,dt.__webglColorRenderbuffer[pt]);let Yt=r.convert(yt.format,yt.colorSpace),xt=r.convert(yt.type),Xt=M(yt.internalFormat,Yt,xt,yt.colorSpace,z.isXRRenderTarget===!0),oe=_t(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Xt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(dt.__webglDepthRenderbuffer=i.createRenderbuffer(),V(dt.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let yt=0;yt<w.mipmaps.length;yt++)ft(dt.__webglFramebuffer[pt][yt],z,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else ft(dt.__webglFramebuffer[pt],z,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ee){for(let pt=0,yt=At.length;pt<yt;pt++){let Yt=At[pt],xt=n.get(Yt);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),Tt(i.TEXTURE_2D,Yt),ft(dt.__webglFramebuffer,z,Yt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),g(Yt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(pt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,bt.__webglTexture),Tt(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let yt=0;yt<w.mipmaps.length;yt++)ft(dt.__webglFramebuffer[yt],z,w,i.COLOR_ATTACHMENT0,pt,yt);else ft(dt.__webglFramebuffer,z,w,i.COLOR_ATTACHMENT0,pt,0);g(w)&&m(pt),e.unbindTexture()}z.depthBuffer&&Pt(z)}function P(z){let w=z.textures;for(let dt=0,bt=w.length;dt<bt;dt++){let At=w[dt];if(g(At)){let Mt=b(z),ee=n.get(At).__webglTexture;e.bindTexture(Mt,ee),m(Mt),e.unbindTexture()}}}let ht=[],U=[];function kt(z){if(z.samples>0){if(Jt(z)===!1){let w=z.textures,dt=z.width,bt=z.height,At=i.COLOR_BUFFER_BIT,Mt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(z),pt=w.length>1;if(pt)for(let yt=0;yt<w.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let yt=0;yt<w.length;yt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(At|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(At|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[yt]);let Yt=n.get(w[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,dt,bt,0,0,dt,bt,At,i.NEAREST),l===!0&&(ht.length=0,U.length=0,ht.push(i.COLOR_ATTACHMENT0+yt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(ht.push(Mt),U.push(Mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let yt=0;yt<w.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,ee.__webglColorRenderbuffer[yt]);let Yt=n.get(w[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let w=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function _t(z){return Math.min(s.maxSamples,z.samples)}function Jt(z){let w=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Zt(z){let w=o.render.frame;h.get(z)!==w&&(h.set(z,w),z.update())}function ve(z,w){let dt=z.colorSpace,bt=z.format,At=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||dt!==uo&&dt!==Fs&&(nn.getTransfer(dt)===hn?(bt!==Yi||At!==Ms)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",dt)),w}function ue(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=K,this.setTexture2D=G,this.setTexture2DArray=L,this.setTexture3D=tt,this.setTextureCube=E,this.rebindTextures=lt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Jt}function bv(i,t){function e(n,s=Fs){let r,o=nn.getTransfer(s);if(n===Ms)return i.UNSIGNED_BYTE;if(n===au)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gd)return i.BYTE;if(n===xd)return i.SHORT;if(n===$o)return i.UNSIGNED_SHORT;if(n===ou)return i.INT;if(n===lr)return i.UNSIGNED_INT;if(n===es)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===yd)return i.ALPHA;if(n===_d)return i.RGB;if(n===Yi)return i.RGBA;if(n===Md)return i.LUMINANCE;if(n===bd)return i.LUMINANCE_ALPHA;if(n===Yr)return i.DEPTH_COMPONENT;if(n===to)return i.DEPTH_STENCIL;if(n===cu)return i.RED;if(n===hu)return i.RED_INTEGER;if(n===wd)return i.RG;if(n===uu)return i.RG_INTEGER;if(n===fu)return i.RGBA_INTEGER;if(n===Za||n===Ja||n===Ka||n===ja)if(o===hn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Yc||n===$c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Yc)return o===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$c)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===Jc||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===th)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ih)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ah)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===ch||n===hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return o===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sd||n===uh||n===fh||n===dh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rh=class extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Mn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},wv={type:"move"},Wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ev=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:Sv,fragmentShader:Ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends Vs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=new Ch,g=e.getContextAttributes(),m=null,b=null,M=[],y=[],I=new ie,T=null,C=new ci;C.viewport=new Sn;let D=new ci;D.viewport=new Sn;let S=[C,D],_=new Rh,A=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let q=M[ct];return q===void 0&&(q=new Wo,M[ct]=q),q.getTargetRaySpace()},this.getControllerGrip=function(ct){let q=M[ct];return q===void 0&&(q=new Wo,M[ct]=q),q.getGripSpace()},this.getHand=function(ct){let q=M[ct];return q===void 0&&(q=new Wo,M[ct]=q),q.getHandSpace()};function k(ct){let q=y.indexOf(ct.inputSource);if(q===-1)return;let ft=M[q];ft!==void 0&&(ft.update(ct.inputSource,ct.frame,c||o),ft.dispatchEvent({type:ct.type,data:ct.inputSource}))}function j(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",G);for(let ct=0;ct<M.length;ct++){let q=y[ct];q!==null&&(y[ct]=null,M[ct].disconnect(q))}A=null,K=null,v.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,b=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",j),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Rn(f.framebufferWidth,f.framebufferHeight,{format:Yi,type:Ms,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let q=null,ft=null,V=null;g.depth&&(V=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=g.stencil?to:Yr,ft=g.stencil?Qr:lr);let at={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(at),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Rn(u.textureWidth,u.textureHeight,{format:Yi,type:Ms,depthTexture:new al(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(ct){for(let q=0;q<ct.removed.length;q++){let ft=ct.removed[q],V=y.indexOf(ft);V>=0&&(y[V]=null,M[V].disconnect(ft))}for(let q=0;q<ct.added.length;q++){let ft=ct.added[q],V=y.indexOf(ft);if(V===-1){for(let Pt=0;Pt<M.length;Pt++)if(Pt>=y.length){y.push(ft),V=Pt;break}else if(y[Pt]===null){y[Pt]=ft,V=Pt;break}if(V===-1)break}let at=M[V];at&&at.connect(ft)}}let L=new ut,tt=new ut;function E(ct,q,ft){L.setFromMatrixPosition(q.matrixWorld),tt.setFromMatrixPosition(ft.matrixWorld);let V=L.distanceTo(tt),at=q.projectionMatrix.elements,Pt=ft.projectionMatrix.elements,lt=at[14]/(at[10]-1),Ct=at[14]/(at[10]+1),P=(at[9]+1)/at[5],ht=(at[9]-1)/at[5],U=(at[8]-1)/at[0],kt=(Pt[8]+1)/Pt[0],_t=lt*U,Jt=lt*kt,Zt=V/(-U+kt),ve=Zt*-U;if(q.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(ve),ct.translateZ(Zt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),at[10]===-1)ct.projectionMatrix.copy(q.projectionMatrix),ct.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let ue=lt+Zt,z=Ct+Zt,w=_t-ve,dt=Jt+(V-ve),bt=P*Ct/z*ue,At=ht*Ct/z*ue;ct.projectionMatrix.makePerspective(w,dt,bt,At,ue,z),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function J(ct,q){q===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(q.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let q=ct.near,ft=ct.far;v.texture!==null&&(v.depthNear>0&&(q=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),_.near=D.near=C.near=q,_.far=D.far=C.far=ft,(A!==_.near||K!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,K=_.far),C.layers.mask=ct.layers.mask|2,D.layers.mask=ct.layers.mask|4,_.layers.mask=C.layers.mask|D.layers.mask;let V=ct.parent,at=_.cameras;J(_,V);for(let Pt=0;Pt<at.length;Pt++)J(at[Pt],V);at.length===2?E(_,C,D):_.projectionMatrix.copy(C.projectionMatrix),ot(ct,_,V)};function ot(ct,q,ft){ft===null?ct.matrix.copy(q.matrixWorld):(ct.matrix.copy(ft.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(q.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(q.projectionMatrix),ct.projectionMatrixInverse.copy(q.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Zo*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ct){l=ct,u!==null&&(u.fixedFoveation=ct),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ct)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let rt=null;function Tt(ct,q){if(h=q.getViewerPose(c||o),p=q,h!==null){let ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let V=!1;ft.length!==_.cameras.length&&(_.cameras.length=0,V=!0);for(let Pt=0;Pt<ft.length;Pt++){let lt=ft[Pt],Ct=null;if(f!==null)Ct=f.getViewport(lt);else{let ht=d.getViewSubImage(u,lt);Ct=ht.viewport,Pt===0&&(t.setRenderTargetTextures(b,ht.colorTexture,u.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(b))}let P=S[Pt];P===void 0&&(P=new ci,P.layers.enable(Pt),P.viewport=new Sn,S[Pt]=P),P.matrix.fromArray(lt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(lt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Pt===0&&(_.matrix.copy(P.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),V===!0&&_.cameras.push(P)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){let Pt=d.getDepthInformation(ft[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,s.renderState)}}for(let ft=0;ft<M.length;ft++){let V=y[ft],at=M[ft];V!==null&&at!==void 0&&at.update(V,q,c||o)}rt&&rt(ct,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),p=null}let Ut=new Id;Ut.setAnimationLoop(Tt),this.setAnimationLoop=function(ct){rt=ct},this.dispose=function(){}}},ir=new rs,Tv=new tn;function Av(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Pd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),M=b.envMap,y=b.envMapRotation;M&&(g.envMap.value=M,ir.copy(y),ir.x*=-1,ir.y*=-1,ir.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),g.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(ir)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let y=M.program;n.uniformBlockBinding(b,y)}function c(b,M){let y=s[b.id];y===void 0&&(p(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));let I=M.program;n.updateUBOMapping(b,I);let T=t.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function h(b){let M=d();b.__bindingPointIndex=M;let y=i.createBuffer(),I=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],y=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,C=y.length;T<C;T++){let D=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,_=D.length;S<_;S++){let A=D[S];if(f(A,T,S,I)===!0){let K=A.__offset,k=Array.isArray(A.value)?A.value:[A.value],j=0;for(let G=0;G<k.length;G++){let L=k[G],tt=v(L);typeof L=="number"||typeof L=="boolean"?(A.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,K+j,A.__data)):L.isMatrix3?(A.__data[0]=L.elements[0],A.__data[1]=L.elements[1],A.__data[2]=L.elements[2],A.__data[3]=0,A.__data[4]=L.elements[3],A.__data[5]=L.elements[4],A.__data[6]=L.elements[5],A.__data[7]=0,A.__data[8]=L.elements[6],A.__data[9]=L.elements[7],A.__data[10]=L.elements[8],A.__data[11]=0):(L.toArray(A.__data,j),j+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,M,y,I){let T=b.value,C=M+"_"+y;if(I[C]===void 0)return typeof T=="number"||typeof T=="boolean"?I[C]=T:I[C]=T.clone(),!0;{let D=I[C];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return I[C]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function p(b){let M=b.uniforms,y=0,I=16;for(let C=0,D=M.length;C<D;C++){let S=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,A=S.length;_<A;_++){let K=S[_],k=Array.isArray(K.value)?K.value:[K.value];for(let j=0,G=k.length;j<G;j++){let L=k[j],tt=v(L),E=y%I,J=E%tt.boundary,ot=E+J;y+=J,ot!==0&&I-ot<tt.storage&&(y+=I-ot),K.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=y,y+=tt.storage}}}let T=y%I;return T>0&&(y+=I-T),b.__size=y,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ll=class{constructor(t={}){let{canvas:e=Lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=Di,this.toneMappingExposure=1;let y=this,I=!1,T=0,C=0,D=null,S=-1,_=null,A=new Sn,K=new Sn,k=null,j=new Ce(0),G=0,L=e.width,tt=e.height,E=1,J=null,ot=null,rt=new Sn(0,0,L,tt),Tt=new Sn(0,0,L,tt),Ut=!1,ct=new cr,q=!1,ft=!1,V=new tn,at=new tn,Pt=new ut,lt=new Sn,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function ht(){return D===null?E:1}let U=n;function kt(N,wt){return e.getContext(N,wt)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",we,!1),e.addEventListener("webglcontextcreationerror",Me,!1),U===null){let wt="webgl2";if(U=kt(wt,N),U===null)throw kt(wt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let _t,Jt,Zt,ve,ue,z,w,dt,bt,At,Mt,ee,pt,yt,Yt,xt,Xt,oe,ae,le,pe,Fe,Ge,mt;function fe(){_t=new Wx(U),_t.init(),Fe=new bv(U,_t),Jt=new Ox(U,_t,t,Fe),Zt=new yv(U,_t),Jt.reverseDepthBuffer&&u&&Zt.buffers.depth.setReversed(!0),ve=new Yx(U),ue=new ov,z=new Mv(U,_t,Zt,ue,Jt,Fe,ve),w=new zx(y),dt=new Gx(y),bt=new tm(U),Ge=new Fx(U,bt),At=new Xx(U,bt,ve,Ge),Mt=new Zx(U,At,bt,ve),ae=new $x(U,Jt,z),xt=new kx(ue),ee=new rv(y,w,dt,_t,Jt,Ge,xt),pt=new Av(y,ue),yt=new lv,Yt=new pv(_t),oe=new Nx(y,w,dt,Zt,Mt,f,l),Xt=new xv(y,Mt,Jt),mt=new Rv(U,ve,Jt,Zt),le=new Bx(U,_t,ve),pe=new qx(U,_t,ve),ve.programs=ee.programs,y.capabilities=Jt,y.extensions=_t,y.properties=ue,y.renderLists=yt,y.shadowMap=Xt,y.state=Zt,y.info=ve}fe();let Bt=new Ph(y,U);this.xr=Bt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let N=_t.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=_t.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(N){N!==void 0&&(E=N,this.setSize(L,tt,!1))},this.getSize=function(N){return N.set(L,tt)},this.setSize=function(N,wt,zt=!0){if(Bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=N,tt=wt,e.width=Math.floor(N*E),e.height=Math.floor(wt*E),zt===!0&&(e.style.width=N+"px",e.style.height=wt+"px"),this.setViewport(0,0,N,wt)},this.getDrawingBufferSize=function(N){return N.set(L*E,tt*E).floor()},this.setDrawingBufferSize=function(N,wt,zt){L=N,tt=wt,E=zt,e.width=Math.floor(N*zt),e.height=Math.floor(wt*zt),this.setViewport(0,0,N,wt)},this.getCurrentViewport=function(N){return N.copy(A)},this.getViewport=function(N){return N.copy(rt)},this.setViewport=function(N,wt,zt,Ht){N.isVector4?rt.set(N.x,N.y,N.z,N.w):rt.set(N,wt,zt,Ht),Zt.viewport(A.copy(rt).multiplyScalar(E).round())},this.getScissor=function(N){return N.copy(Tt)},this.setScissor=function(N,wt,zt,Ht){N.isVector4?Tt.set(N.x,N.y,N.z,N.w):Tt.set(N,wt,zt,Ht),Zt.scissor(K.copy(Tt).multiplyScalar(E).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(N){Zt.setScissorTest(Ut=N)},this.setOpaqueSort=function(N){J=N},this.setTransparentSort=function(N){ot=N},this.getClearColor=function(N){return N.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(N=!0,wt=!0,zt=!0){let Ht=0;if(N){let Et=!1;if(D!==null){let me=D.texture.format;Et=me===fu||me===uu||me===hu}if(Et){let me=D.texture.type,ye=me===Ms||me===lr||me===$o||me===Qr||me===au||me===lu,Be=oe.getClearColor(),Ue=oe.getClearAlpha(),We=Be.r,qe=Be.g,Oe=Be.b;ye?(p[0]=We,p[1]=qe,p[2]=Oe,p[3]=Ue,U.clearBufferuiv(U.COLOR,0,p)):(v[0]=We,v[1]=qe,v[2]=Oe,v[3]=Ue,U.clearBufferiv(U.COLOR,0,v))}else Ht|=U.COLOR_BUFFER_BIT}wt&&(Ht|=U.DEPTH_BUFFER_BIT),zt&&(Ht|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",we,!1),e.removeEventListener("webglcontextcreationerror",Me,!1),yt.dispose(),Yt.dispose(),ue.dispose(),w.dispose(),dt.dispose(),Mt.dispose(),Ge.dispose(),mt.dispose(),ee.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",ma),Bt.removeEventListener("sessionend",Ks),Ri.stop()};function Qt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let N=ve.autoReset,wt=Xt.enabled,zt=Xt.autoUpdate,Ht=Xt.needsUpdate,Et=Xt.type;fe(),ve.autoReset=N,Xt.enabled=wt,Xt.autoUpdate=zt,Xt.needsUpdate=Ht,Xt.type=Et}function Me(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Xe(N){let wt=N.target;wt.removeEventListener("dispose",Xe),mn(wt)}function mn(N){Cn(N),ue.remove(N)}function Cn(N){let wt=ue.get(N).programs;wt!==void 0&&(wt.forEach(function(zt){ee.releaseProgram(zt)}),N.isShaderMaterial&&ee.releaseShaderCache(N))}this.renderBufferDirect=function(N,wt,zt,Ht,Et,me){wt===null&&(wt=Ct);let ye=Et.isMesh&&Et.matrixWorld.determinant()<0,Be=$l(N,wt,zt,Ht,Et);Zt.setMaterial(Ht,ye);let Ue=zt.index,We=1;if(Ht.wireframe===!0){if(Ue=At.getWireframeAttribute(zt),Ue===void 0)return;We=2}let qe=zt.drawRange,Oe=zt.attributes.position,Ke=qe.start*We,un=(qe.start+qe.count)*We;me!==null&&(Ke=Math.max(Ke,me.start*We),un=Math.min(un,(me.start+me.count)*We)),Ue!==null?(Ke=Math.max(Ke,0),un=Math.min(un,Ue.count)):Oe!=null&&(Ke=Math.max(Ke,0),un=Math.min(un,Oe.count));let gn=un-Ke;if(gn<0||gn===1/0)return;Ge.setup(Et,Ht,Be,zt,Ue);let $n,rn=le;if(Ue!==null&&($n=bt.get(Ue),rn=pe,rn.setIndex($n)),Et.isMesh)Ht.wireframe===!0?(Zt.setLineWidth(Ht.wireframeLinewidth*ht()),rn.setMode(U.LINES)):rn.setMode(U.TRIANGLES);else if(Et.isLine){let ke=Ht.linewidth;ke===void 0&&(ke=1),Zt.setLineWidth(ke*ht()),Et.isLineSegments?rn.setMode(U.LINES):Et.isLineLoop?rn.setMode(U.LINE_LOOP):rn.setMode(U.LINE_STRIP)}else Et.isPoints?rn.setMode(U.POINTS):Et.isSprite&&rn.setMode(U.TRIANGLES);if(Et.isBatchedMesh)if(Et._multiDrawInstances!==null)rn.renderMultiDrawInstances(Et._multiDrawStarts,Et._multiDrawCounts,Et._multiDrawCount,Et._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))rn.renderMultiDraw(Et._multiDrawStarts,Et._multiDrawCounts,Et._multiDrawCount);else{let ke=Et._multiDrawStarts,zi=Et._multiDrawCounts,Ze=Et._multiDrawCount,Un=Ue?bt.get(Ue).bytesPerElement:1,Qi=ue.get(Ht).currentProgram.getUniforms();for(let Kn=0;Kn<Ze;Kn++)Qi.setValue(U,"_gl_DrawID",Kn),rn.render(ke[Kn]/Un,zi[Kn])}else if(Et.isInstancedMesh)rn.renderInstances(Ke,gn,Et.count);else if(zt.isInstancedBufferGeometry){let ke=zt._maxInstanceCount!==void 0?zt._maxInstanceCount:1/0,zi=Math.min(zt.instanceCount,ke);rn.renderInstances(Ke,gn,zi)}else rn.render(Ke,gn)};function Qe(N,wt,zt){N.transparent===!0&&N.side===pn&&N.forceSinglePass===!1?(N.side=gi,N.needsUpdate=!0,Ts(N,wt,zt),N.side=ks,N.needsUpdate=!0,Ts(N,wt,zt),N.side=pn):Ts(N,wt,zt)}this.compile=function(N,wt,zt=null){zt===null&&(zt=N),m=Yt.get(zt),m.init(wt),M.push(m),zt.traverseVisible(function(Et){Et.isLight&&Et.layers.test(wt.layers)&&(m.pushLight(Et),Et.castShadow&&m.pushShadow(Et))}),N!==zt&&N.traverseVisible(function(Et){Et.isLight&&Et.layers.test(wt.layers)&&(m.pushLight(Et),Et.castShadow&&m.pushShadow(Et))}),m.setupLights();let Ht=new Set;return N.traverse(function(Et){if(!(Et.isMesh||Et.isPoints||Et.isLine||Et.isSprite))return;let me=Et.material;if(me)if(Array.isArray(me))for(let ye=0;ye<me.length;ye++){let Be=me[ye];Qe(Be,zt,Et),Ht.add(Be)}else Qe(me,zt,Et),Ht.add(me)}),M.pop(),m=null,Ht},this.compileAsync=function(N,wt,zt=null){let Ht=this.compile(N,wt,zt);return new Promise(Et=>{function me(){if(Ht.forEach(function(ye){ue.get(ye).currentProgram.isReady()&&Ht.delete(ye)}),Ht.size===0){Et(N);return}setTimeout(me,10)}_t.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ui=null;function fi(N){ui&&ui(N)}function ma(){Ri.stop()}function Ks(){Ri.start()}let Ri=new Id;Ri.setAnimationLoop(fi),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(N){ui=N,Bt.setAnimationLoop(N),N===null?Ri.stop():Ri.start()},Bt.addEventListener("sessionstart",ma),Bt.addEventListener("sessionend",Ks),this.render=function(N,wt){if(wt!==void 0&&wt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),wt.parent===null&&wt.matrixWorldAutoUpdate===!0&&wt.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(wt),wt=Bt.getCamera()),N.isScene===!0&&N.onBeforeRender(y,N,wt,D),m=Yt.get(N,M.length),m.init(wt),M.push(m),at.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse),ct.setFromProjectionMatrix(at),ft=this.localClippingEnabled,q=xt.init(this.clippingPlanes,ft),g=yt.get(N,b.length),g.init(),b.push(g),Bt.enabled===!0&&Bt.isPresenting===!0){let me=y.xr.getDepthSensingMesh();me!==null&&Mr(me,wt,-1/0,y.sortObjects)}Mr(N,wt,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(J,ot),P=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,P&&oe.addToRenderList(g,N),this.info.render.frame++,q===!0&&xt.beginShadows();let zt=m.state.shadowsArray;Xt.render(zt,N,wt),q===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ht=g.opaque,Et=g.transmissive;if(m.setupLights(),wt.isArrayCamera){let me=wt.cameras;if(Et.length>0)for(let ye=0,Be=me.length;ye<Be;ye++){let Ue=me[ye];Ro(Ht,Et,N,Ue)}P&&oe.render(N);for(let ye=0,Be=me.length;ye<Be;ye++){let Ue=me[ye];ga(g,N,Ue,Ue.viewport)}}else Et.length>0&&Ro(Ht,Et,N,wt),P&&oe.render(N),ga(g,N,wt);D!==null&&(z.updateMultisampleRenderTarget(D),z.updateRenderTargetMipmap(D)),N.isScene===!0&&N.onAfterRender(y,N,wt),Ge.resetDefaultState(),S=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],q===!0&&xt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Mr(N,wt,zt,Ht){if(N.visible===!1)return;if(N.layers.test(wt.layers)){if(N.isGroup)zt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(wt);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||ct.intersectsSprite(N)){Ht&&lt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(at);let ye=Mt.update(N),Be=N.material;Be.visible&&g.push(N,ye,Be,zt,lt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||ct.intersectsObject(N))){let ye=Mt.update(N),Be=N.material;if(Ht&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),lt.copy(N.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),lt.copy(ye.boundingSphere.center)),lt.applyMatrix4(N.matrixWorld).applyMatrix4(at)),Array.isArray(Be)){let Ue=ye.groups;for(let We=0,qe=Ue.length;We<qe;We++){let Oe=Ue[We],Ke=Be[Oe.materialIndex];Ke&&Ke.visible&&g.push(N,ye,Ke,zt,lt.z,Oe)}}else Be.visible&&g.push(N,ye,Be,zt,lt.z,null)}}let me=N.children;for(let ye=0,Be=me.length;ye<Be;ye++)Mr(me[ye],wt,zt,Ht)}function ga(N,wt,zt,Ht){let Et=N.opaque,me=N.transmissive,ye=N.transparent;m.setupLightsView(zt),q===!0&&xt.setGlobalState(y.clippingPlanes,zt),Ht&&Zt.viewport(A.copy(Ht)),Et.length>0&&hs(Et,wt,zt),me.length>0&&hs(me,wt,zt),ye.length>0&&hs(ye,wt,zt),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Ro(N,wt,zt,Ht){if((zt.isScene===!0?zt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Ht.id]===void 0&&(m.state.transmissionRenderTarget[Ht.id]=new Rn(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?ni:Ms,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nn.workingColorSpace}));let me=m.state.transmissionRenderTarget[Ht.id],ye=Ht.viewport||A;me.setSize(ye.z,ye.w);let Be=y.getRenderTarget();y.setRenderTarget(me),y.getClearColor(j),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),P&&oe.render(zt);let Ue=y.toneMapping;y.toneMapping=Di;let We=Ht.viewport;if(Ht.viewport!==void 0&&(Ht.viewport=void 0),m.setupLightsView(Ht),q===!0&&xt.setGlobalState(y.clippingPlanes,Ht),hs(N,zt,Ht),z.updateMultisampleRenderTarget(me),z.updateRenderTargetMipmap(me),_t.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Oe=0,Ke=wt.length;Oe<Ke;Oe++){let un=wt[Oe],gn=un.object,$n=un.geometry,rn=un.material,ke=un.group;if(rn.side===pn&&gn.layers.test(Ht.layers)){let zi=rn.side;rn.side=gi,rn.needsUpdate=!0,xa(gn,zt,Ht,$n,rn,ke),rn.side=zi,rn.needsUpdate=!0,qe=!0}}qe===!0&&(z.updateMultisampleRenderTarget(me),z.updateRenderTargetMipmap(me))}y.setRenderTarget(Be),y.setClearColor(j,G),We!==void 0&&(Ht.viewport=We),y.toneMapping=Ue}function hs(N,wt,zt){let Ht=wt.isScene===!0?wt.overrideMaterial:null;for(let Et=0,me=N.length;Et<me;Et++){let ye=N[Et],Be=ye.object,Ue=ye.geometry,We=Ht===null?ye.material:Ht,qe=ye.group;Be.layers.test(zt.layers)&&xa(Be,wt,zt,Ue,We,qe)}}function xa(N,wt,zt,Ht,Et,me){N.onBeforeRender(y,wt,zt,Ht,Et,me),N.modelViewMatrix.multiplyMatrices(zt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Et.onBeforeRender(y,wt,zt,Ht,N,me),Et.transparent===!0&&Et.side===pn&&Et.forceSinglePass===!1?(Et.side=gi,Et.needsUpdate=!0,y.renderBufferDirect(zt,wt,Ht,Et,N,me),Et.side=ks,Et.needsUpdate=!0,y.renderBufferDirect(zt,wt,Ht,Et,N,me),Et.side=pn):y.renderBufferDirect(zt,wt,Ht,Et,N,me),N.onAfterRender(y,wt,zt,Ht,Et,me)}function Ts(N,wt,zt){wt.isScene!==!0&&(wt=Ct);let Ht=ue.get(N),Et=m.state.lights,me=m.state.shadowsArray,ye=Et.state.version,Be=ee.getParameters(N,Et.state,me,wt,zt),Ue=ee.getProgramCacheKey(Be),We=Ht.programs;Ht.environment=N.isMeshStandardMaterial?wt.environment:null,Ht.fog=wt.fog,Ht.envMap=(N.isMeshStandardMaterial?dt:w).get(N.envMap||Ht.environment),Ht.envMapRotation=Ht.environment!==null&&N.envMap===null?wt.environmentRotation:N.envMapRotation,We===void 0&&(N.addEventListener("dispose",Xe),We=new Map,Ht.programs=We);let qe=We.get(Ue);if(qe!==void 0){if(Ht.currentProgram===qe&&Ht.lightsStateVersion===ye)return Co(N,Be),qe}else Be.uniforms=ee.getUniforms(N),N.onBeforeCompile(Be,y),qe=ee.acquireProgram(Be,Ue),We.set(Ue,qe),Ht.uniforms=Be.uniforms;let Oe=Ht.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Oe.clippingPlanes=xt.uniform),Co(N,Be),Ht.needsLights=va(N),Ht.lightsStateVersion=ye,Ht.needsLights&&(Oe.ambientLightColor.value=Et.state.ambient,Oe.lightProbe.value=Et.state.probe,Oe.directionalLights.value=Et.state.directional,Oe.directionalLightShadows.value=Et.state.directionalShadow,Oe.spotLights.value=Et.state.spot,Oe.spotLightShadows.value=Et.state.spotShadow,Oe.rectAreaLights.value=Et.state.rectArea,Oe.ltc_1.value=Et.state.rectAreaLTC1,Oe.ltc_2.value=Et.state.rectAreaLTC2,Oe.pointLights.value=Et.state.point,Oe.pointLightShadows.value=Et.state.pointShadow,Oe.hemisphereLights.value=Et.state.hemi,Oe.directionalShadowMap.value=Et.state.directionalShadowMap,Oe.directionalShadowMatrix.value=Et.state.directionalShadowMatrix,Oe.spotShadowMap.value=Et.state.spotShadowMap,Oe.spotLightMatrix.value=Et.state.spotLightMatrix,Oe.spotLightMap.value=Et.state.spotLightMap,Oe.pointShadowMap.value=Et.state.pointShadowMap,Oe.pointShadowMatrix.value=Et.state.pointShadowMatrix),Ht.currentProgram=qe,Ht.uniformsList=null,qe}function di(N){if(N.uniformsList===null){let wt=N.currentProgram.getUniforms();N.uniformsList=Zr.seqWithValue(wt.seq,N.uniforms)}return N.uniformsList}function Co(N,wt){let zt=ue.get(N);zt.outputColorSpace=wt.outputColorSpace,zt.batching=wt.batching,zt.batchingColor=wt.batchingColor,zt.instancing=wt.instancing,zt.instancingColor=wt.instancingColor,zt.instancingMorph=wt.instancingMorph,zt.skinning=wt.skinning,zt.morphTargets=wt.morphTargets,zt.morphNormals=wt.morphNormals,zt.morphColors=wt.morphColors,zt.morphTargetsCount=wt.morphTargetsCount,zt.numClippingPlanes=wt.numClippingPlanes,zt.numIntersection=wt.numClipIntersection,zt.vertexAlphas=wt.vertexAlphas,zt.vertexTangents=wt.vertexTangents,zt.toneMapping=wt.toneMapping}function $l(N,wt,zt,Ht,Et){wt.isScene!==!0&&(wt=Ct),z.resetTextureUnits();let me=wt.fog,ye=Ht.isMeshStandardMaterial?wt.environment:null,Be=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:uo,Ue=(Ht.isMeshStandardMaterial?dt:w).get(Ht.envMap||ye),We=Ht.vertexColors===!0&&!!zt.attributes.color&&zt.attributes.color.itemSize===4,qe=!!zt.attributes.tangent&&(!!Ht.normalMap||Ht.anisotropy>0),Oe=!!zt.morphAttributes.position,Ke=!!zt.morphAttributes.normal,un=!!zt.morphAttributes.color,gn=Di;Ht.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(gn=y.toneMapping);let $n=zt.morphAttributes.position||zt.morphAttributes.normal||zt.morphAttributes.color,rn=$n!==void 0?$n.length:0,ke=ue.get(Ht),zi=m.state.lights;if(q===!0&&(ft===!0||N!==_)){let pi=N===_&&Ht.id===S;xt.setState(Ht,N,pi)}let Ze=!1;Ht.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==zi.state.version||ke.outputColorSpace!==Be||Et.isBatchedMesh&&ke.batching===!1||!Et.isBatchedMesh&&ke.batching===!0||Et.isBatchedMesh&&ke.batchingColor===!0&&Et.colorTexture===null||Et.isBatchedMesh&&ke.batchingColor===!1&&Et.colorTexture!==null||Et.isInstancedMesh&&ke.instancing===!1||!Et.isInstancedMesh&&ke.instancing===!0||Et.isSkinnedMesh&&ke.skinning===!1||!Et.isSkinnedMesh&&ke.skinning===!0||Et.isInstancedMesh&&ke.instancingColor===!0&&Et.instanceColor===null||Et.isInstancedMesh&&ke.instancingColor===!1&&Et.instanceColor!==null||Et.isInstancedMesh&&ke.instancingMorph===!0&&Et.morphTexture===null||Et.isInstancedMesh&&ke.instancingMorph===!1&&Et.morphTexture!==null||ke.envMap!==Ue||Ht.fog===!0&&ke.fog!==me||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==xt.numPlanes||ke.numIntersection!==xt.numIntersection)||ke.vertexAlphas!==We||ke.vertexTangents!==qe||ke.morphTargets!==Oe||ke.morphNormals!==Ke||ke.morphColors!==un||ke.toneMapping!==gn||ke.morphTargetsCount!==rn)&&(Ze=!0):(Ze=!0,ke.__version=Ht.version);let Un=ke.currentProgram;Ze===!0&&(Un=Ts(Ht,wt,Et));let Qi=!1,Kn=!1,As=!1,xn=Un.getUniforms(),bi=ke.uniforms;if(Zt.useProgram(Un.program)&&(Qi=!0,Kn=!0,As=!0),Ht.id!==S&&(S=Ht.id,Kn=!0),Qi||_!==N){Zt.buffers.depth.getReversed()?(V.copy(N.projectionMatrix),Np(V),Fp(V),xn.setValue(U,"projectionMatrix",V)):xn.setValue(U,"projectionMatrix",N.projectionMatrix),xn.setValue(U,"viewMatrix",N.matrixWorldInverse);let kn=xn.map.cameraPosition;kn!==void 0&&kn.setValue(U,Pt.setFromMatrixPosition(N.matrixWorld)),Jt.logarithmicDepthBuffer&&xn.setValue(U,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Ht.isMeshPhongMaterial||Ht.isMeshToonMaterial||Ht.isMeshLambertMaterial||Ht.isMeshBasicMaterial||Ht.isMeshStandardMaterial||Ht.isShaderMaterial)&&xn.setValue(U,"isOrthographic",N.isOrthographicCamera===!0),_!==N&&(_=N,Kn=!0,As=!0)}if(Et.isSkinnedMesh){xn.setOptional(U,Et,"bindMatrix"),xn.setOptional(U,Et,"bindMatrixInverse");let pi=Et.skeleton;pi&&(pi.boneTexture===null&&pi.computeBoneTexture(),xn.setValue(U,"boneTexture",pi.boneTexture,z))}Et.isBatchedMesh&&(xn.setOptional(U,Et,"batchingTexture"),xn.setValue(U,"batchingTexture",Et._matricesTexture,z),xn.setOptional(U,Et,"batchingIdTexture"),xn.setValue(U,"batchingIdTexture",Et._indirectTexture,z),xn.setOptional(U,Et,"batchingColorTexture"),Et._colorsTexture!==null&&xn.setValue(U,"batchingColorTexture",Et._colorsTexture,z));let Rs=zt.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&ae.update(Et,zt,Un),(Kn||ke.receiveShadow!==Et.receiveShadow)&&(ke.receiveShadow=Et.receiveShadow,xn.setValue(U,"receiveShadow",Et.receiveShadow)),Ht.isMeshGouraudMaterial&&Ht.envMap!==null&&(bi.envMap.value=Ue,bi.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),Ht.isMeshStandardMaterial&&Ht.envMap===null&&wt.environment!==null&&(bi.envMapIntensity.value=wt.environmentIntensity),Kn&&(xn.setValue(U,"toneMappingExposure",y.toneMappingExposure),ke.needsLights&&Zl(bi,As),me&&Ht.fog===!0&&pt.refreshFogUniforms(bi,me),pt.refreshMaterialUniforms(bi,Ht,E,tt,m.state.transmissionRenderTarget[N.id]),Zr.upload(U,di(ke),bi,z)),Ht.isShaderMaterial&&Ht.uniformsNeedUpdate===!0&&(Zr.upload(U,di(ke),bi,z),Ht.uniformsNeedUpdate=!1),Ht.isSpriteMaterial&&xn.setValue(U,"center",Et.center),xn.setValue(U,"modelViewMatrix",Et.modelViewMatrix),xn.setValue(U,"normalMatrix",Et.normalMatrix),xn.setValue(U,"modelMatrix",Et.matrixWorld),Ht.isShaderMaterial||Ht.isRawShaderMaterial){let pi=Ht.uniformsGroups;for(let kn=0,jn=pi.length;kn<jn;kn++){let br=pi[kn];mt.update(br,Un),mt.bind(br,Un)}}return Un}function Zl(N,wt){N.ambientLightColor.needsUpdate=wt,N.lightProbe.needsUpdate=wt,N.directionalLights.needsUpdate=wt,N.directionalLightShadows.needsUpdate=wt,N.pointLights.needsUpdate=wt,N.pointLightShadows.needsUpdate=wt,N.spotLights.needsUpdate=wt,N.spotLightShadows.needsUpdate=wt,N.rectAreaLights.needsUpdate=wt,N.hemisphereLights.needsUpdate=wt}function va(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(N,wt,zt){ue.get(N.texture).__webglTexture=wt,ue.get(N.depthTexture).__webglTexture=zt;let Ht=ue.get(N);Ht.__hasExternalTextures=!0,Ht.__autoAllocateDepthBuffer=zt===void 0,Ht.__autoAllocateDepthBuffer||_t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ht.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,wt){let zt=ue.get(N);zt.__webglFramebuffer=wt,zt.__useDefaultFramebuffer=wt===void 0},this.setRenderTarget=function(N,wt=0,zt=0){D=N,T=wt,C=zt;let Ht=!0,Et=null,me=!1,ye=!1;if(N){let Ue=ue.get(N);if(Ue.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(U.FRAMEBUFFER,null),Ht=!1;else if(Ue.__webglFramebuffer===void 0)z.setupRenderTarget(N);else if(Ue.__hasExternalTextures)z.rebindTextures(N,ue.get(N.texture).__webglTexture,ue.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Oe=N.depthTexture;if(Ue.__boundDepthTexture!==Oe){if(Oe!==null&&ue.has(Oe)&&(N.width!==Oe.image.width||N.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(N)}}let We=N.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ye=!0);let qe=ue.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(qe[wt])?Et=qe[wt][zt]:Et=qe[wt],me=!0):N.samples>0&&z.useMultisampledRTT(N)===!1?Et=ue.get(N).__webglMultisampledFramebuffer:Array.isArray(qe)?Et=qe[zt]:Et=qe,A.copy(N.viewport),K.copy(N.scissor),k=N.scissorTest}else A.copy(rt).multiplyScalar(E).floor(),K.copy(Tt).multiplyScalar(E).floor(),k=Ut;if(Zt.bindFramebuffer(U.FRAMEBUFFER,Et)&&Ht&&Zt.drawBuffers(N,Et),Zt.viewport(A),Zt.scissor(K),Zt.setScissorTest(k),me){let Ue=ue.get(N.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ue.__webglTexture,zt)}else if(ye){let Ue=ue.get(N.texture),We=wt||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.__webglTexture,zt||0,We)}S=-1},this.readRenderTargetPixels=function(N,wt,zt,Ht,Et,me,ye){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ue.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ye!==void 0&&(Be=Be[ye]),Be){Zt.bindFramebuffer(U.FRAMEBUFFER,Be);try{let Ue=N.texture,We=Ue.format,qe=Ue.type;if(!Jt.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}wt>=0&&wt<=N.width-Ht&&zt>=0&&zt<=N.height-Et&&U.readPixels(wt,zt,Ht,Et,Fe.convert(We),Fe.convert(qe),me)}finally{let Ue=D!==null?ue.get(D).__webglFramebuffer:null;Zt.bindFramebuffer(U.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(N,wt,zt,Ht,Et,me,ye){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ue.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ye!==void 0&&(Be=Be[ye]),Be){let Ue=N.texture,We=Ue.format,qe=Ue.type;if(!Jt.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(wt>=0&&wt<=N.width-Ht&&zt>=0&&zt<=N.height-Et){Zt.bindFramebuffer(U.FRAMEBUFFER,Be);let Oe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Oe),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(wt,zt,Ht,Et,Fe.convert(We),Fe.convert(qe),0);let Ke=D!==null?ue.get(D).__webglFramebuffer:null;Zt.bindFramebuffer(U.FRAMEBUFFER,Ke);let un=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Up(U,un,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Oe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.deleteBuffer(Oe),U.deleteSync(un),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,wt=null,zt=0){N.isTexture!==!0&&(zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),wt=arguments[0]||null,N=arguments[1]);let Ht=Math.pow(2,-zt),Et=Math.floor(N.image.width*Ht),me=Math.floor(N.image.height*Ht),ye=wt!==null?wt.x:0,Be=wt!==null?wt.y:0;z.setTexture2D(N,0),U.copyTexSubImage2D(U.TEXTURE_2D,zt,0,0,ye,Be,Et,me),Zt.unbindTexture()},this.copyTextureToTexture=function(N,wt,zt=null,Ht=null,Et=0){N.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture function signature has changed."),Ht=arguments[0]||null,N=arguments[1],wt=arguments[2],Et=arguments[3]||0,zt=null);let me,ye,Be,Ue,We,qe,Oe,Ke,un,gn=N.isCompressedTexture?N.mipmaps[Et]:N.image;zt!==null?(me=zt.max.x-zt.min.x,ye=zt.max.y-zt.min.y,Be=zt.isBox3?zt.max.z-zt.min.z:1,Ue=zt.min.x,We=zt.min.y,qe=zt.isBox3?zt.min.z:0):(me=gn.width,ye=gn.height,Be=gn.depth||1,Ue=0,We=0,qe=0),Ht!==null?(Oe=Ht.x,Ke=Ht.y,un=Ht.z):(Oe=0,Ke=0,un=0);let $n=Fe.convert(wt.format),rn=Fe.convert(wt.type),ke;wt.isData3DTexture?(z.setTexture3D(wt,0),ke=U.TEXTURE_3D):wt.isDataArrayTexture||wt.isCompressedArrayTexture?(z.setTexture2DArray(wt,0),ke=U.TEXTURE_2D_ARRAY):(z.setTexture2D(wt,0),ke=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,wt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,wt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,wt.unpackAlignment);let zi=U.getParameter(U.UNPACK_ROW_LENGTH),Ze=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Un=U.getParameter(U.UNPACK_SKIP_PIXELS),Qi=U.getParameter(U.UNPACK_SKIP_ROWS),Kn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,gn.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gn.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ue),U.pixelStorei(U.UNPACK_SKIP_ROWS,We),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qe);let As=N.isDataArrayTexture||N.isData3DTexture,xn=wt.isDataArrayTexture||wt.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let bi=ue.get(N),Rs=ue.get(wt),pi=ue.get(bi.__renderTarget),kn=ue.get(Rs.__renderTarget);Zt.bindFramebuffer(U.READ_FRAMEBUFFER,pi.__webglFramebuffer),Zt.bindFramebuffer(U.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let jn=0;jn<Be;jn++)As&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(N).__webglTexture,Et,qe+jn),N.isDepthTexture?(xn&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(wt).__webglTexture,Et,un+jn),U.blitFramebuffer(Ue,We,me,ye,Oe,Ke,me,ye,U.DEPTH_BUFFER_BIT,U.NEAREST)):xn?U.copyTexSubImage3D(ke,Et,Oe,Ke,un+jn,Ue,We,me,ye):U.copyTexSubImage2D(ke,Et,Oe,Ke,un+jn,Ue,We,me,ye);Zt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xn?N.isDataTexture||N.isData3DTexture?U.texSubImage3D(ke,Et,Oe,Ke,un,me,ye,Be,$n,rn,gn.data):wt.isCompressedArrayTexture?U.compressedTexSubImage3D(ke,Et,Oe,Ke,un,me,ye,Be,$n,gn.data):U.texSubImage3D(ke,Et,Oe,Ke,un,me,ye,Be,$n,rn,gn):N.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Et,Oe,Ke,me,ye,$n,rn,gn.data):N.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Et,Oe,Ke,gn.width,gn.height,$n,gn.data):U.texSubImage2D(U.TEXTURE_2D,Et,Oe,Ke,me,ye,$n,rn,gn);U.pixelStorei(U.UNPACK_ROW_LENGTH,zi),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ze),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Un),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Kn),Et===0&&wt.generateMipmaps&&U.generateMipmap(ke),Zt.unbindTexture()},this.copyTextureToTexture3D=function(N,wt,zt=null,Ht=null,Et=0){return N.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),zt=arguments[0]||null,Ht=arguments[1]||null,N=arguments[2],wt=arguments[3],Et=arguments[4]||0),zo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,wt,zt,Ht,Et)},this.initRenderTarget=function(N){ue.get(N).__webglFramebuffer===void 0&&z.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?z.setTextureCube(N,0):N.isData3DTexture?z.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?z.setTexture2DArray(N,0):z.setTexture2D(N,0),Zt.unbindTexture()},this.resetState=function(){T=0,C=0,D=null,Zt.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=nn._getDrawingBufferColorSpace(t),e.unpackColorSpace=nn._getUnpackColorSpace()}},ro=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ws=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},cl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mh,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ai=new ut,Qo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix4(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyNormalMatrix(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.transformDirection(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ta=class extends Gs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kr,No=new ut,zr=new ut,Hr=new ut,Vr=new ie,Fo=new ie,Fd=new tn,za=new ut,Bo=new ut,Ha=new ut,jf=new ie,Tc=new ie,Qf=new ie,hl=class extends En{constructor(t=new ta){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cl(e,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new Qo(n,3,0,!1)),kr.setAttribute("uv",new Qo(n,2,3,!1))}this.geometry=kr,this.material=t,this.center=new ie(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),Fd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-Hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Va(za.set(-.5,-.5,0),Hr,o,zr,s,r),Va(Bo.set(.5,-.5,0),Hr,o,zr,s,r),Va(Ha.set(.5,.5,0),Hr,o,zr,s,r),jf.set(0,0),Tc.set(1,0),Qf.set(1,1);let a=t.ray.intersectTriangle(za,Bo,Ha,!1,No);if(a===null&&(Va(Bo.set(-.5,.5,0),Hr,o,zr,s,r),Tc.set(0,1),a=t.ray.intersectTriangle(za,Ha,Bo,!1,No),a===null))return;let l=t.ray.origin.distanceTo(No);l<t.near||l>t.far||e.push({distance:l,point:No.clone(),uv:Bs.getInterpolation(No,za,Bo,Ha,jf,Tc,Qf,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Va(i,t,e,n,s,r){Vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fo.x=r*Vr.x-s*Vr.y,Fo.y=s*Vr.x+r*Vr.y):Fo.copy(Vr),i.copy(t),i.x+=Fo.x,i.y+=Fo.y,i.applyMatrix4(Fd)}var Ga=new ut,td=new ut,ul=class extends En{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Ga.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Ga);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ga.setFromMatrixPosition(t.matrixWorld),td.setFromMatrixPosition(this.matrixWorld);let n=Ga.distanceTo(td)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var Ih=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ei,h=Ei,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new tn,ed=new tn,Wa=[],nd=new bs,Cv=new tn,Oo=new Ye,ko=new ws,ei=class extends Ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),nd.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),ko.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),t.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),ed.multiplyMatrices(n,Gr),Oo.matrixWorld=ed,Oo.raycast(t,Wa);for(let o=0,a=Wa.length;o<a;o++){let l=Wa[o];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ih(new Float32Array(s*this.count),s,this.count,cu,es));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var xi=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ie:new ut);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new ut,s=[],r=[],o=[],a=new ut,l=new tn;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new ut)}r[0]=new ut,o[0]=new ut;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Zn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Zn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ea=class extends Li{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ie){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dh=class extends ea{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xa=new ut,Ac=new gu,Rc=new gu,Cc=new gu,Lh=class extends Li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ut){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xa.subVectors(s[0],s[1]).add(s[0]),c=Xa);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Ac.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,g),Rc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,g),Cc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Rc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Cc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ac.calc(l),Rc.calc(l),Cc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function id(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Pv(i,t){let e=1-i;return e*e*t}function Iv(i,t){return 2*(1-i)*i*t}function Dv(i,t){return i*i*t}function Xo(i,t,e,n){return Pv(i,t)+Iv(i,e)+Dv(i,n)}function Lv(i,t){let e=1-i;return e*e*e*t}function Uv(i,t){let e=1-i;return 3*e*e*i*t}function Nv(i,t){return 3*(1-i)*i*i*t}function Fv(i,t){return i*i*i*t}function qo(i,t,e,n,s){return Lv(i,t)+Uv(i,e)+Nv(i,n)+Fv(i,s)}var fl=class extends Li{constructor(t=new ie,e=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ie){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(t,s.x,r.x,o.x,a.x),qo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uh=class extends Li{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(t,s.x,r.x,o.x,a.x),qo(t,s.y,r.y,o.y,a.y),qo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Li{constructor(t=new ie,e=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ie){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ie){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nh=class extends Li{constructor(t=new ut,e=new ut){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Li{constructor(t=new ie,e=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ie){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(t,s.x,r.x,o.x),Xo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fh=class extends Li{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(t,s.x,r.x,o.x),Xo(t,s.y,r.y,o.y),Xo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ie){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(id(a,l.x,c.x,h.x,d.x),id(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ie().fromArray(s))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:Dh,CatmullRomCurve3:Lh,CubicBezierCurve:fl,CubicBezierCurve3:Uh,EllipseCurve:ea,LineCurve:dl,LineCurve3:Nh,QuadraticBezierCurve:pl,QuadraticBezierCurve3:Fh,SplineCurve:ml}),Oh=class extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bh[s.type]().fromJSON(s))}return this}},gl=class extends Oh{constructor(t){super(),this.type="Path",this.currentPoint=new ie,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new dl(this.currentPoint.clone(),new ie(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pl(this.currentPoint.clone(),new ie(t,e),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new fl(this.currentPoint.clone(),new ie(t,e),new ie(n,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ml(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ea(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Xs=class i extends je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ut,h=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},In=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],g=n/2,m=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(f,2));function b(){let y=new ut,I=new ut,T=0,C=(e-t)/n;for(let D=0;D<=r;D++){let S=[],_=D/r,A=_*(e-t)+t;for(let K=0;K<=s;K++){let k=K/s,j=k*l+a,G=Math.sin(j),L=Math.cos(j);I.x=A*G,I.y=-_*n+g,I.z=A*L,d.push(I.x,I.y,I.z),y.set(G,C,L).normalize(),u.push(y.x,y.y,y.z),f.push(k,1-_),S.push(p++)}v.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){let _=v[S][D],A=v[S+1][D],K=v[S+1][D+1],k=v[S][D+1];(t>0||S!==0)&&(h.push(_,A,k),T+=3),(e>0||S!==r-1)&&(h.push(A,K,k),T+=3)}c.addGroup(m,T,0),m+=T}function M(y){let I=p,T=new ie,C=new ut,D=0,S=y===!0?t:e,_=y===!0?1:-1;for(let K=1;K<=s;K++)d.push(0,g*_,0),u.push(0,_,0),f.push(.5,.5),p++;let A=p;for(let K=0;K<=s;K++){let j=K/s*l+a,G=Math.cos(j),L=Math.sin(j);C.x=S*L,C.y=g*_,C.z=S*G,d.push(C.x,C.y,C.z),u.push(0,_,0),T.x=G*.5+.5,T.y=L*.5*_+.5,f.push(T.x,T.y),p++}for(let K=0;K<s;K++){let k=I+K,j=A+K;y===!0?h.push(j,j+1,k):h.push(j+1,j,k),D+=3}c.addGroup(m,D,y===!0?1:2),m+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xl=class i extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new ut,y=new ut,I=new ut;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],y),f(e[T+2],I),l(M,y,I,b)}function l(b,M,y,I){let T=I+1,C=[];for(let D=0;D<=T;D++){C[D]=[];let S=b.clone().lerp(y,D/T),_=M.clone().lerp(y,D/T),A=T-D;for(let K=0;K<=A;K++)K===0&&D===T?C[D][K]=S:C[D][K]=S.clone().lerp(_,K/A)}for(let D=0;D<T;D++)for(let S=0;S<2*(T-D)-1;S++){let _=Math.floor(S/2);S%2===0?(u(C[D][_+1]),u(C[D+1][_]),u(C[D][_])):(u(C[D][_+1]),u(C[D+1][_+1]),u(C[D+1][_]))}}function c(b){let M=new ut;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(b),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let b=new ut;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let y=g(b)/2/Math.PI+.5,I=m(b)/Math.PI+.5;o.push(y,1-I)}p(),d()}function d(){for(let b=0;b<o.length;b+=6){let M=o[b+0],y=o[b+2],I=o[b+4],T=Math.max(M,y,I),C=Math.min(M,y,I);T>.9&&C<.1&&(M<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,M){let y=b*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let b=new ut,M=new ut,y=new ut,I=new ut,T=new ie,C=new ie,D=new ie;for(let S=0,_=0;S<r.length;S+=9,_+=6){b.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),T.set(o[_+0],o[_+1]),C.set(o[_+2],o[_+3]),D.set(o[_+4],o[_+5]),I.copy(b).add(M).add(y).divideScalar(3);let A=g(I);v(T,_+0,b,A),v(C,_+2,M,A),v(D,_+4,y,A)}}function v(b,M,y,I){I<0&&b.x===1&&(o[M]=b.x-1),y.x===0&&y.z===0&&(o[M]=I/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},oo=class i extends xl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ui=class extends gl{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gl().fromJSON(s))}return this}},Bv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Bd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=Vv(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)d=i[p],u=i[p+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return na(r,o,e,a,l,f,0),o}};function Bd(i,t,e,n,s){let r,o;if(s===Qv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=sd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=sd(r,i[r],i[r+1],o);return o&&Rl(o,o.next)&&(sa(o),o=o.next),o}function hr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rl(e,e.next)||An(e.prev,e,e.next)===0)){if(sa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function na(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Yv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?kv(i,n,s,r):Ov(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),sa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zv(hr(i),t,e),na(i,t,e,n,s,r,2)):o===2&&Hv(i,t,e,n,s,r):na(hr(i),t,e,n,s,r,1);break}}}function Ov(i){let t=i.prev,e=i,n=i.next;if(An(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Xr(s,a,r,l,o,c,p.x,p.y)&&An(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(An(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<d?h<u?h:u:d<u?d:u,v=a>l?a>c?a:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,m=kh(f,p,t,e,n),b=kh(v,g,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=m&&y&&y.z<=b;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Xr(a,h,l,d,c,u,M.x,M.y)&&An(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Xr(a,h,l,d,c,u,y.x,y.y)&&An(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Xr(a,h,l,d,c,u,M.x,M.y)&&An(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Xr(a,h,l,d,c,u,y.x,y.y)&&An(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Rl(s,r)&&Od(s,n,n.next,r)&&ia(s,r)&&ia(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),sa(n),sa(n.next),n=i=r),n=n.next}while(n!==i);return hr(n)}function Hv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jv(o,a)){let l=kd(o,a);o=hr(o,o.next),l=hr(l,l.next),na(o,t,e,n,s,r,0),na(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vv(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Bd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Zv(c));for(s.sort(Gv),r=0;r<s.length;r++)e=Wv(s[r],e);return e}function Gv(i,t){return i.x-t.x}function Wv(i,t){let e=Xv(i,t);if(!e)return t;let n=kd(e,i);return hr(n,n.next),hr(e,e.next)}function Xv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Xr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),ia(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&qv(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function qv(i,t){return An(i.prev,i,t.prev)<0&&An(t.next,i,i.next)<0}function Yv(i,t,e,n){let s=i;do s.z===0&&(s.z=kh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$v(s)}function $v(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function kh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Jv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kv(i,t)&&(ia(i,t)&&ia(t,i)&&jv(i,t)&&(An(i.prev,i,t.prev)||An(i,t.prev,t))||Rl(i,t)&&An(i.prev,i,i.next)>0&&An(t.prev,t,t.next)>0)}function An(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rl(i,t){return i.x===t.x&&i.y===t.y}function Od(i,t,e,n){let s=Ya(An(i,t,e)),r=Ya(An(i,t,n)),o=Ya(An(e,n,i)),a=Ya(An(e,n,t));return!!(s!==r&&o!==a||s===0&&qa(i,e,t)||r===0&&qa(i,n,t)||o===0&&qa(e,i,n)||a===0&&qa(e,t,n))}function qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function Kv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Od(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ia(i,t){return An(i.prev,i,i.next)<0?An(i,t,i.next)>=0&&An(i,i.prev,t)>=0:An(i,t,i.prev)<0||An(i,i.next,t)<0}function jv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kd(i,t){let e=new zh(i.i,i.x,i.y),n=new zh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function sd(i,t,e,n){let s=new zh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Os=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rd(t),od(n,t);let o=t.length;e.forEach(rd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,od(n,e[l]);let a=Bv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function rd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function od(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vl=class i extends je{constructor(t=new Ui([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:ty,M,y=!1,I,T,C,D;m&&(M=m.getSpacedPoints(h),y=!0,u=!1,I=m.computeFrenetFrames(h,!1),T=new ut,C=new ut,D=new ut),u||(g=0,f=0,p=0,v=0);let S=a.extractPoints(c),_=S.shape,A=S.holes;if(!Os.isClockWise(_)){_=_.reverse();for(let P=0,ht=A.length;P<ht;P++){let U=A[P];Os.isClockWise(U)&&(A[P]=U.reverse())}}let k=Os.triangulateShape(_,A),j=_;for(let P=0,ht=A.length;P<ht;P++){let U=A[P];_=_.concat(U)}function G(P,ht,U){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(ht,U)}let L=_.length,tt=k.length;function E(P,ht,U){let kt,_t,Jt,Zt=P.x-ht.x,ve=P.y-ht.y,ue=U.x-P.x,z=U.y-P.y,w=Zt*Zt+ve*ve,dt=Zt*z-ve*ue;if(Math.abs(dt)>Number.EPSILON){let bt=Math.sqrt(w),At=Math.sqrt(ue*ue+z*z),Mt=ht.x-ve/bt,ee=ht.y+Zt/bt,pt=U.x-z/At,yt=U.y+ue/At,Yt=((pt-Mt)*z-(yt-ee)*ue)/(Zt*z-ve*ue);kt=Mt+Zt*Yt-P.x,_t=ee+ve*Yt-P.y;let xt=kt*kt+_t*_t;if(xt<=2)return new ie(kt,_t);Jt=Math.sqrt(xt/2)}else{let bt=!1;Zt>Number.EPSILON?ue>Number.EPSILON&&(bt=!0):Zt<-Number.EPSILON?ue<-Number.EPSILON&&(bt=!0):Math.sign(ve)===Math.sign(z)&&(bt=!0),bt?(kt=-ve,_t=Zt,Jt=Math.sqrt(w)):(kt=Zt,_t=ve,Jt=Math.sqrt(w/2))}return new ie(kt/Jt,_t/Jt)}let J=[];for(let P=0,ht=j.length,U=ht-1,kt=P+1;P<ht;P++,U++,kt++)U===ht&&(U=0),kt===ht&&(kt=0),J[P]=E(j[P],j[U],j[kt]);let ot=[],rt,Tt=J.concat();for(let P=0,ht=A.length;P<ht;P++){let U=A[P];rt=[];for(let kt=0,_t=U.length,Jt=_t-1,Zt=kt+1;kt<_t;kt++,Jt++,Zt++)Jt===_t&&(Jt=0),Zt===_t&&(Zt=0),rt[kt]=E(U[kt],U[Jt],U[Zt]);ot.push(rt),Tt=Tt.concat(rt)}for(let P=0;P<g;P++){let ht=P/g,U=f*Math.cos(ht*Math.PI/2),kt=p*Math.sin(ht*Math.PI/2)+v;for(let _t=0,Jt=j.length;_t<Jt;_t++){let Zt=G(j[_t],J[_t],kt);V(Zt.x,Zt.y,-U)}for(let _t=0,Jt=A.length;_t<Jt;_t++){let Zt=A[_t];rt=ot[_t];for(let ve=0,ue=Zt.length;ve<ue;ve++){let z=G(Zt[ve],rt[ve],kt);V(z.x,z.y,-U)}}}let Ut=p+v;for(let P=0;P<L;P++){let ht=u?G(_[P],Tt[P],Ut):_[P];y?(C.copy(I.normals[0]).multiplyScalar(ht.x),T.copy(I.binormals[0]).multiplyScalar(ht.y),D.copy(M[0]).add(C).add(T),V(D.x,D.y,D.z)):V(ht.x,ht.y,0)}for(let P=1;P<=h;P++)for(let ht=0;ht<L;ht++){let U=u?G(_[ht],Tt[ht],Ut):_[ht];y?(C.copy(I.normals[P]).multiplyScalar(U.x),T.copy(I.binormals[P]).multiplyScalar(U.y),D.copy(M[P]).add(C).add(T),V(D.x,D.y,D.z)):V(U.x,U.y,d/h*P)}for(let P=g-1;P>=0;P--){let ht=P/g,U=f*Math.cos(ht*Math.PI/2),kt=p*Math.sin(ht*Math.PI/2)+v;for(let _t=0,Jt=j.length;_t<Jt;_t++){let Zt=G(j[_t],J[_t],kt);V(Zt.x,Zt.y,d+U)}for(let _t=0,Jt=A.length;_t<Jt;_t++){let Zt=A[_t];rt=ot[_t];for(let ve=0,ue=Zt.length;ve<ue;ve++){let z=G(Zt[ve],rt[ve],kt);y?V(z.x,z.y+M[h-1].y,M[h-1].x+U):V(z.x,z.y,d+U)}}}ct(),q();function ct(){let P=s.length/3;if(u){let ht=0,U=L*ht;for(let kt=0;kt<tt;kt++){let _t=k[kt];at(_t[2]+U,_t[1]+U,_t[0]+U)}ht=h+g*2,U=L*ht;for(let kt=0;kt<tt;kt++){let _t=k[kt];at(_t[0]+U,_t[1]+U,_t[2]+U)}}else{for(let ht=0;ht<tt;ht++){let U=k[ht];at(U[2],U[1],U[0])}for(let ht=0;ht<tt;ht++){let U=k[ht];at(U[0]+L*h,U[1]+L*h,U[2]+L*h)}}n.addGroup(P,s.length/3-P,0)}function q(){let P=s.length/3,ht=0;ft(j,ht),ht+=j.length;for(let U=0,kt=A.length;U<kt;U++){let _t=A[U];ft(_t,ht),ht+=_t.length}n.addGroup(P,s.length/3-P,1)}function ft(P,ht){let U=P.length;for(;--U>=0;){let kt=U,_t=U-1;_t<0&&(_t=P.length-1);for(let Jt=0,Zt=h+g*2;Jt<Zt;Jt++){let ve=L*Jt,ue=L*(Jt+1),z=ht+kt+ve,w=ht+_t+ve,dt=ht+_t+ue,bt=ht+kt+ue;Pt(z,w,dt,bt)}}}function V(P,ht,U){l.push(P),l.push(ht),l.push(U)}function at(P,ht,U){lt(P),lt(ht),lt(U);let kt=s.length/3,_t=b.generateTopUV(n,s,kt-3,kt-2,kt-1);Ct(_t[0]),Ct(_t[1]),Ct(_t[2])}function Pt(P,ht,U,kt){lt(P),lt(ht),lt(kt),lt(ht),lt(U),lt(kt);let _t=s.length/3,Jt=b.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Ct(Jt[0]),Ct(Jt[1]),Ct(Jt[3]),Ct(Jt[1]),Ct(Jt[2]),Ct(Jt[3])}function lt(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function Ct(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ey(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bh[s.type]().fromJSON(s)),new i(n,t.options)}},ty={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ie(r,o),new ie(a,l),new ie(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-d),new ie(u,1-p),new ie(v,1-m)]:[new ie(a,1-l),new ie(h,1-d),new ie(f,1-p),new ie(g,1-m)]}};function ey(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ur=class i extends xl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var fr=class i extends je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new ut,p=new ie;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let b=m+g,M=b,y=b+n+1,I=b+n+2,T=b+1;a.push(M,y,T),a.push(y,I,T)}}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Es=class i extends je{constructor(t=new Ui([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;Os.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];Os.isClockWise(b)===!0&&(p[g]=b.reverse())}let v=Os.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,m=v.length;g<m;g++){let b=v[g],M=b[0]+d,y=b[1]+d,I=b[2]+d;n.push(M,y,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ny(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function ny(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var qs=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new ut,u=new ut,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let T=I/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(T+y,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let M=h[m][b+1],y=h[m][b],I=h[m+1][b],T=h[m+1][b+1];(m!==0||o>0)&&f.push(M,y,T),(m!==n-1||l<Math.PI)&&f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yl=class extends vn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},cn=class extends Gs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ed,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function $a(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function iy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ao=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hh=class extends ao{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nf:r=t,a=2*e-n;break;case sf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nf:o=t,l=2*n-e;break;case sf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-f)*g+(1.5+f)*v+.5*p,y=f*g-f*v;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+b*o[c+I]+M*o[l+I]+y*o[d+I];return r}},Vh=class extends ao{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Gh=class extends ao{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$a(e,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$a(t.times,Array),values:$a(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case tl:e=this.InterpolantFactoryMethodDiscrete;break;case ph:e=this.InterpolantFactoryMethodLinear;break;case Ql:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tl;case this.InterpolantFactoryMethodLinear:return ph;case this.InterpolantFactoryMethodSmooth:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&iy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ql,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=ph;var dr=class extends $i{constructor(t,e,n){super(t,e,n)}};dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=tl;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wh=class extends $i{};Wh.prototype.ValueTypeName="color";var Xh=class extends $i{};Xh.prototype.ValueTypeName="number";var qh=class extends ao{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ss.slerpFlat(r,0,o,c-a,o,c,l);return r}},_l=class extends $i{InterpolantFactoryMethodLinear(t){return new qh(this.times,this.values,this.getValueSize(),t)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends $i{constructor(t,e,n){super(t,e,n)}};pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=tl;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yh=class extends $i{};Yh.prototype.ValueTypeName="vector";var ad={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$h=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},sy=new $h,ra=class{constructor(t){this.manager=t!==void 0?t:sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zh=class extends ra{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ad.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Jo("img");function l(){h(),ad.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ml=class extends ra{constructor(t){super(t)}load(t,e,n,s){let r=new Vn,o=new Zh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},bl=class extends En{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},lo=class extends bl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pc=new tn,ld=new ut,cd=new ut,Jh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(ld),cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cd),e.updateMatrixWorld(),Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Kh=class extends Jh{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Kh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=hd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=hd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function hd(){return performance.now()}var xu="\\[\\]\\.:\\/",ry=new RegExp("["+xu+"]","g"),vu="[^"+xu+"]",oy="[^"+xu.replace("\\.","")+"]",ay=/((?:WC+[\/:])*)/.source.replace("WC",vu),ly=/(WCOD+)?/.source.replace("WCOD",oy),cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),hy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),uy=new RegExp("^"+ay+ly+cy+hy+"$"),fy=["material","materials","bones","map"],jh=class{constructor(t,e,n){let s=n||bn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},bn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ry,"")}static parseTrackName(t){let e=uy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=jh;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $_=new Float32Array(1);var ud=new tn,Sl=class{constructor(t,e,n=0,s=1/0){this.ray=new sl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ud.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ud),this}intersectObject(t,e=!0,n=[]){return Qh(t,this,n,e),n.sort(fd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Qh(t[s],this,n,e);return n.sort(fd),n}};function fd(i,t){return i.distance-t.distance}function Qh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Qh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Cl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dy=new os(-1,1,1,-1,0,1),yu=class extends je{constructor(){super(),this.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Le([0,2,0,0,2,0],2))}},py=new yu,$s=class{constructor(t){this._mesh=new Ye(py,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,dy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var mo=class extends Ti{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof vn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ys.clone(t.uniforms),this.material=new vn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new $s(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var oa=class extends Ti{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Pl=class extends Ti{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Il=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ie);this._width=n.width,this._height=n.height,e=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ni}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mo(Cl),this.copyPass.material.blending=ns,this.clock=new wl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}oa!==void 0&&(o instanceof oa?n=!0:o instanceof Pl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dl=class extends Ti{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ce}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var zd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var go=class i extends Ti{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ie(t.x,t.y):new ie(256,256),this.clearColor=new Ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,o,{type:ni}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new Rn(r,o,{type:ni});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Rn(r,o,{type:ni});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=zd;this.highPassUniforms=Ys.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ut(1,1,1),new ut(1,1,1),new ut(1,1,1),new ut(1,1,1),new ut(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Cl;this.copyUniforms=Ys.clone(h.uniforms),this.blendMaterial=new vn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:zs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ce,this.oldClearAlpha=1,this.basic=new Bn,this.fsQuad=new $s(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new vn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new vn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};go.BlurDirectionX=new ie(1,0);go.BlurDirectionY=new ie(0,1);var Hd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ll=class extends Ti{constructor(){super();let t=Hd;this.uniforms=Ys.clone(t.uniforms),this.material=new yl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new $s(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},nn.getTransfer(this._outputColorSpace)===hn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===iu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ru&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Xn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new je,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Vd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let p=Vd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Vd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ln(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);a.setComponent(u+d,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function aa(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,M=a.length;b<M;b++){let y=a[b],I=i.attributes[y];l[y]=new I.constructor(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let T=i.morphAttributes[y];T&&(c[y]||(c[y]=[]),T.forEach((C,D)=>{let S=new C.array.constructor(C.count*C.itemSize);c[y][D]=new C.constructor(S,C.itemSize,C.normalized)}))}let f=t*.5,p=Math.log10(1/t),v=Math.pow(10,p),g=f*v;for(let b=0;b<r;b++){let M=n?n.getX(b):b,y="";for(let I=0,T=a.length;I<T;I++){let C=a[I],D=i.getAttribute(C),S=D.itemSize;for(let _=0;_<S;_++)y+=`${~~(D[d[_]](M)*v+g)},`}if(y in e)h.push(e[y]);else{for(let I=0,T=a.length;I<T;I++){let C=a[I],D=i.getAttribute(C),S=i.morphAttributes[C],_=D.itemSize,A=l[C],K=c[C];for(let k=0;k<_;k++){let j=d[k],G=u[k];if(A[G](o,D[j](M)),S)for(let L=0,tt=S.length;L<tt;L++)K[L][G](o,S[L][j](M))}}e[y]=o,h.push(o),o++}}let m=i.clone();for(let b in i.attributes){let M=l[b];if(m.setAttribute(b,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),b in c)for(let y=0;y<c[b].length;y++){let I=c[b][y];m.morphAttributes[b][y]=new I.constructor(I.array.slice(0,o*I.itemSize),I.itemSize,I.normalized)}}return m.setIndex(h),m}function sn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var xo=(i,t=2)=>Math.round(i*10**t)/10**t;function qn(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l?Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)):0;return Math.hypot(i-e-o*c,t-n-a*c)}function as(i,t){let e=[...i].sort((y,I)=>y[0]-I[0]||y[1]-I[1]),n=(y,I,T)=>(I[0]-y[0])*(T[1]-y[1])-(I[1]-y[1])*(T[0]-y[0]),s=[],r=[];for(let y of e){for(;s.length>=2&&n(s[s.length-2],s[s.length-1],y)<=0;)s.pop();s.push(y)}for(let y of e.reverse()){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],y)<=0;)r.pop();r.push(y)}let o=s.slice(0,-1).concat(r.slice(0,-1)),a=null;for(let y=0;y<o.length;y++){let I=o[y],T=o[(y+1)%o.length],C=Math.hypot(T[0]-I[0],T[1]-I[1]);if(C<1e-6)continue;let D=(T[0]-I[0])/C,S=(T[1]-I[1])/C,_=1e9,A=-1e9,K=1e9,k=-1e9;for(let[G,L]of o){let tt=G*D+L*S,E=-G*S+L*D;tt<_&&(_=tt),tt>A&&(A=tt),E<K&&(K=E),E>k&&(k=E)}let j=(A-_)*(k-K);(!a||j<a.A)&&(a={A:j,ux:D,uy:S,s0:_,s1:A,t0:K,t1:k})}if(!a)return null;let{ux:l,uy:c,s0:h,s1:d,t0:u,t1:f}=a,p=d-h,v=f-u,g=(h+d)/2,m=(u+f)/2,b=g*l-m*c,M=g*c+m*l;return p<v&&([l,c]=[-c,l],[p,v]=[v,p]),p<.5||v<.5?null:{c:[xo(b),xo(M)],u:[xo(l,4),xo(c,4)],a:xo(p/2),b:xo(v/2),fill:t/Math.max(1,p*v)}}var ii=class{constructor(t){this.half=t,this.n=Math.ceil(2*t),this.d=new Uint8Array(this.n*this.n)}at(t,e){let n=Math.floor(t+this.half),s=Math.floor(e+this.half);return n>=0&&s>=0&&n<this.n&&s<this.n?this.d[s*this.n+n]:0}fill(t){let{n:e,half:n,d:s}=this,r=1e9,o=-1e9;for(let a of t)for(let l of a)l[1]<r&&(r=l[1]),l[1]>o&&(o=l[1]);for(let a=Math.max(0,Math.floor(r+n));a<=Math.min(e-1,Math.floor(o+n));a++){let l=a-n+.5,c=[];for(let h of t)for(let d=0;d<h.length;d++){let u=h[d],f=h[(d+1)%h.length];u[1]>l!=f[1]>l&&c.push(u[0]+(l-u[1])/(f[1]-u[1])*(f[0]-u[0]))}c.sort((h,d)=>h-d);for(let h=0;h+1<c.length;h+=2)for(let d=Math.max(0,Math.round(c[h]+n));d<Math.min(e,Math.round(c[h+1]+n));d++)s[a*e+d]=1}}stroke(t,e,n=!1){let{n:s,half:r,d:o}=this,a=n?t.length:t.length-1;for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%t.length],d=Math.max(1,Math.ceil(Math.hypot(h[0]-c[0],h[1]-c[1])/8));for(let u=0;u<d;u++){let f=c[0]+(h[0]-c[0])*u/d,p=c[1]+(h[1]-c[1])*u/d,v=c[0]+(h[0]-c[0])*(u+1)/d,g=c[1]+(h[1]-c[1])*(u+1)/d,m=Math.max(0,Math.floor(Math.min(f,v)-e+r)),b=Math.min(s-1,Math.floor(Math.max(f,v)+e+r)),M=Math.max(0,Math.floor(Math.min(p,g)-e+r)),y=Math.min(s-1,Math.floor(Math.max(p,g)+e+r));for(let I=M;I<=y;I++)for(let T=m;T<=b;T++)!o[I*s+T]&&qn(T-r+.5,I-r+.5,f,p,v,g)<=e&&(o[I*s+T]=1)}}}};var vo=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Zi=(i,t,e)=>i+(t-i)*e,Wd=i=>[i>>16&255,i>>8&255,i&255],On=(i,t=1)=>`rgba(${Wd(i).join(",")},${t})`;function Gd(i){let t=sn(i),e=256,n=new Float32Array(e*e);for(let o=0;o<n.length;o++)n[o]=t();let s=(o,a)=>n[(a&255)<<8|o&255],r=(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,d=a-c,u=h*h*(3-2*h),f=d*d*(3-2*d);return Zi(Zi(s(l,c),s(l+1,c),u),Zi(s(l,c+1),s(l+1,c+1),u),f)};return(o,a,l=4)=>{let c=0,h=.5,d=0;for(let u=0;u<l;u++)c+=r(o,a)*h,d+=h,o*=2.03,a*=2.03,h*=.5;return c/d}}var my={apocalypse:{sun:15786672,sunPower:3.6,sunDir:[-.45,.66,.42],skyLight:11186320,groundLight:3814698,ambient:2.1,fog:9277807,fogDensity:.0012,exposure:1.25,ground:[6051655,8024665,9537636,2762274],woodFloor:3815215,pitch:6772794,play:6112822,trail:5524797,trailEdge:2499357,road:3355442,roadEdge:1776152,main:3815992,mainEdge:1907738,water:4155938,waterRim:10935356,waterGlow:5213978,wall:[9407616,8025964,10130564,7104348,8747626],roof:[3815734,5913900,4473404,3026219,5064248],trunk:2827810,leaf:[5065260,5919282,4144424],accent:[6965802],accentShare:.1,glow:16742954,bloom:.45,detail:{grass:["ash",11],wood:["mud",10],trail:["cracked",7],road:["asphalt",13]}}};function gy(i,t,e,n,s={}){let r=n,o=i.half,a=r/(2*o),l=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=E=>(E+o)*a,d=E=>(o-E)*a,u=Gd(11),f=Gd(29),p=sn(5),v=e==="apocalypse";{let J=c.createImageData(1024,1024),ot=t.ground.map(Wd);for(let Tt=0;Tt<1024;Tt++)for(let Ut=0;Ut<1024;Ut++){let ct=u(Ut/90,Tt/90,5),q=f(Ut/28,Tt/28,4),ft=f(Ut/260+9,Tt/260+3,3),V=Math.min(1,Math.max(0,(ct-.3)*2.2)),at=V<.5?ot[0].map((P,ht)=>Zi(P,ot[1][ht],V*2)):ot[1].map((P,ht)=>Zi(P,ot[2][ht],(V-.5)*2)),Pt=Math.min(1,Math.max(0,(ft-(v?.5:.58))*6));at=at.map((P,ht)=>Zi(P,ot[3][ht],Pt*(v?.85:.55)));let lt=.86+q*.28,Ct=(Tt*1024+Ut)*4;J.data[Ct]=at[0]*lt,J.data[Ct+1]=at[1]*lt,J.data[Ct+2]=at[2]*lt,J.data[Ct+3]=255}let rt=document.createElement("canvas");rt.width=rt.height=1024,rt.getContext("2d").putImageData(J,0,0),c.imageSmoothingQuality="high",c.drawImage(rt,0,0,r,r)}let g=E=>{c.beginPath();for(let J of E)for(let ot of J)ot.forEach(([rt,Tt],Ut)=>Ut?c.lineTo(h(rt),d(Tt)):c.moveTo(h(rt),d(Tt))),c.closePath()},m=(E,J)=>{let ot=Math.max(2,E),rt=Math.ceil(r/ot),Tt=document.createElement("canvas");Tt.width=Tt.height=rt;let Ut=Tt.getContext("2d");Ut.scale(1/ot,1/ot);let ct=[c.beginPath,c.moveTo,c.lineTo,c.closePath];J(Ut),c.imageSmoothingEnabled=!0,c.drawImage(Tt,0,0,r,r)},b=(E,J)=>{E.beginPath();for(let ot of J)for(let rt of ot)rt.forEach(([Tt,Ut],ct)=>ct?E.lineTo(h(Tt),d(Ut)):E.moveTo(h(Tt),d(Ut))),E.closePath()};{let E=v?[1841686,8024400,2762272,9077864]:[8824906,3103274,11124060,4091440];for(let ot=0;ot<9e4;ot++){let rt=p()*r,Tt=p()*r,Ut=(.25+p()*.5)*a;c.strokeStyle=On(E[Math.floor(p()*E.length)],.28+p()*.3),c.lineWidth=.09*a,c.beginPath(),c.moveTo(rt,Tt),c.lineTo(rt+(p()-.5)*Ut,Tt-Ut),c.stroke()}let J=v?[]:[15919824,15254090,11832024,14711402];for(let ot=0;ot<(v?0:420);ot++){let rt=p()*r,Tt=p()*r,Ut=J[Math.floor(p()*J.length)];if(!(u(rt/300,Tt/300,2)<.5))for(let ct=0;ct<26;ct++)c.fillStyle=On(Ut,.5+p()*.4),c.beginPath(),c.arc(rt+(p()-.5)*7*a,Tt+(p()-.5)*7*a,(.09+p()*.1)*a,0,7),c.fill()}}m(10,E=>{b(E,i.wood),E.fillStyle=On(t.woodFloor,.78),E.fill("evenodd")});for(let E of i.lawns){let J=E.k==="pitch"?t.pitch:E.k==="play"?t.play:t.ground[2];if(m(4,ot=>{b(ot,[E.p]),ot.fillStyle=On(J,E.k==="lawn"?.45:.95),ot.fill("evenodd")}),E.k==="pitch"){c.save(),g([E.p]),c.clip("evenodd"),c.fillStyle=On(v?0:16777215,.05);for(let ot=-r;ot<r*2;ot+=14*a)c.save(),c.translate(ot,0),c.rotate(.5),c.fillRect(0,-r,7*a,r*3),c.restore();c.restore(),c.strokeStyle=On(v?9077350:15787720,v?.35:.6),c.lineWidth=.5*a,g([E.p]),c.stroke()}}m(8,E=>{E.fillStyle="rgba(0,0,0,0.55)",E.strokeStyle="rgba(0,0,0,0.5)",E.lineWidth=5*a,b(E,i.walls.map(J=>[J.p])),E.fill(),E.stroke()});let M=document.createElement("canvas");M.width=M.height=r;let y=M.getContext("2d");y.lineCap=y.lineJoin=c.lineCap=c.lineJoin="round";let I=(E,J)=>{E.beginPath(),J.p.forEach(([ot,rt],Tt)=>Tt?E.lineTo(h(ot),d(rt)):E.moveTo(h(ot),d(rt)))},T=(E,J,ot=0)=>{for(let rt of J)E.lineWidth=Math.max(.2,rt.w+ot)*a,I(E,rt),E.stroke()},C=(E,J)=>{y.globalCompositeOperation="source-over",y.clearRect(0,0,r,r),y.fillStyle=y.strokeStyle="#fff",E(y),y.globalCompositeOperation="source-atop",J(y),y.globalCompositeOperation="source-over",c.drawImage(M,0,0)},D=(E,J,ot,rt,Tt,Ut)=>{for(let ct=0;ct<J;ct++)E.fillStyle=On(ot[Math.floor(p()*ot.length)],Ut*(.4+p()*.6)),E.beginPath(),E.ellipse(p()*r,p()*r,rt+p()*(Tt-rt),rt+p()*(Tt-rt),p()*3,0,7),E.fill()},S=E=>i.lines.filter(J=>J.k===E),_=S("trail");m(3,E=>{E.lineCap=E.lineJoin="round",E.strokeStyle=On(t.trailEdge,.6),T(E,_,1.6)}),C(E=>T(E,_),E=>{E.fillStyle=On(t.trail,.95),E.fillRect(0,0,r,r),D(E,9e3,[t.trailEdge,t.ground[2]],.15*a,.5*a,.5)});let A=()=>{let E=.85*a,J=Math.max(8,Math.round(60/.85)),ot=Math.round(J*E),rt=document.createElement("canvas");rt.width=rt.height=ot;let Tt=rt.getContext("2d"),Ut=sn(17);for(let ct=0;ct<J;ct++)for(let q=0;q<J;q++){let ft=Ut(),V=(q+ct%2*.5)*(ot/J),at=(ct+.5)*(ot/J);Tt.fillStyle=ft<.5?`rgba(255,244,220,${.05+ft*.16})`:`rgba(30,22,12,${(ft-.5)*.3})`;for(let Pt of[0,-ot])Tt.beginPath(),Tt.ellipse(V+Pt+(Ut()-.5)*2,at+(Ut()-.5)*2,E*.36,E*.3,0,0,7),Tt.fill()}return c.createPattern(rt,"repeat")},K=S("main"),k=[];for(let[E,J,ot]of[[S("road"),t.road,t.roadEdge],[K,t.main,t.mainEdge]])E.length&&(m(6,rt=>{rt.lineCap=rt.lineJoin="round",rt.strokeStyle=On(ot,.75),T(rt,E,4.5)}),c.strokeStyle=On(ot,.9),T(c,E,.45),C(rt=>T(rt,E),rt=>{if(rt.fillStyle=On(J),rt.fillRect(0,0,r,r),v){D(rt,26e3,[1710617,4473664,3814699],.2*a,1.6*a,.55),rt.strokeStyle="rgba(8,8,8,0.75)",rt.lineWidth=.16*a;for(let Tt=0;Tt<5200;Tt++){let Ut=p()*r,ct=p()*r,q=p()*7;rt.beginPath(),rt.moveTo(Ut,ct);for(let ft=0;ft<6;ft++)q+=(p()-.5)*1.6,Ut+=Math.cos(q)*a*1.6,ct+=Math.sin(q)*a*1.6,rt.lineTo(Ut,ct);rt.stroke()}D(rt,5e3,[4868650,5920306],.3*a,1.1*a,.5)}else s.cobbles||(rt.fillStyle=A(),rt.fillRect(0,0,r,r))}));if(v){c.strokeStyle=On(10130034,.42),c.lineWidth=.18*a,c.lineCap="butt";for(let E of i.lines)E.k==="trail"||E.w<6||(c.setLineDash([3*a,4.5*a+p()*8*a]),c.lineDashOffset=p()*40,I(c,E),c.stroke());c.setLineDash([]),c.lineCap="round"}let j=[...i.waterLines||[],...k],G=(E,J=0)=>{i.water.length&&(b(E,i.water),E.fill("evenodd"),J&&(E.globalCompositeOperation="destination-out",E.lineWidth=2*J*a,E.stroke(),E.globalCompositeOperation="source-over")),T(E,j,-2*J)};m(5,E=>{E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle=On(v?1842962:2306076,.8),b(E,i.water),E.lineWidth=4*a,E.stroke(),T(E,j,4)}),C(E=>G(E),E=>{E.fillStyle=On(t.waterRim),E.fillRect(0,0,r,r)}),C(E=>G(E,.55),E=>{E.fillStyle=On(t.water),E.fillRect(0,0,r,r)}),g(i.pools),c.fillStyle=On(v?2832924:4165530),c.fill("evenodd");let L=document.createElement("canvas");L.width=L.height=Math.min(r,2048);{let E=L.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,L.width,L.height),E.scale(L.width/r,L.width/r),E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle="#fff",G(E,.2)}let tt=document.createElement("canvas");tt.width=tt.height=1024;{let E=tt.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,1024,1024),E.scale(1024/r,1024/r),E.lineCap=E.lineJoin="round",E.fillStyle="#00f",b(E,i.wood),E.fill("evenodd"),E.strokeStyle="#0f0",T(E,_),E.strokeStyle="#f00",T(E,S("road")),T(E,K),E.fillStyle=E.strokeStyle="#fff",G(E)}M.width=M.height=1;for(let[E,J,ot,rt]of i.trees){let Tt=ot*(v?.22:.42)*a,Ut=c.createRadialGradient(h(E),d(J),0,h(E),d(J),Tt);Ut.addColorStop(0,`rgba(0,0,0,${rt?.42:.3})`),Ut.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=Ut,c.fillRect(h(E)-Tt,d(J)-Tt,Tt*2,Tt*2)}return{canvas:l,X:h,Y:d,k:a,ctx:c,wetMask:L,kinds:tt,wet:i.water.length+j.length>0}}function xy(i,t={}){let s=document.createElement("canvas"),r=document.createElement("canvas");s.width=r.width=512,s.height=r.height=256;let o=s.getContext("2d"),a=r.getContext("2d"),l=sn(3);a.fillStyle="#000",a.fillRect(0,0,512,256);{o.fillStyle="#e8e6de",o.fillRect(0,0,512,256),t.stained&&(o.drawImage(t.stained,0,0,256,256),o.drawImage(t.stained,256,0,256,256),o.fillStyle="rgba(232,230,222,0.3)",o.fillRect(0,0,512,256));for(let h=0;h<256;h+=16)o.fillStyle=`rgba(0,0,0,${.06+l()*.08})`,o.fillRect(0,h,512,2);for(let h=0;h<90;h++){let d=l()*512,u=3+l()*22,f=o.createLinearGradient(0,0,0,120+l()*136);f.addColorStop(0,`rgba(${30+l()*50},${22+l()*25},10,${.25+l()*.3})`),f.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=f,o.fillRect(d,0,u,256)}for(let h=0;h<1800;h++)o.fillStyle=`rgba(0,0,0,${l()*.16})`,o.fillRect(l()*512,l()*256,1+l()*9,1+l()*9);let c=o.createLinearGradient(0,166,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(18,16,12,0.75)"),o.fillStyle=c,o.fillRect(0,166,512,90);for(let[h,d]of[[90,!1],[346,!0]]){if(o.fillStyle="#1b1a18",o.fillRect(h-5,96,86,96),o.fillStyle="#050505",o.fillRect(h,101,76,86),d){o.fillStyle="#5a4a36";for(let f=0;f<4;f++)o.save(),o.translate(h+38,112+f*22),o.rotate((l()-.5)*.25),o.fillRect(-46,-7,92,13),o.restore()}else o.strokeStyle="rgba(190,200,200,0.35)",o.lineWidth=2,o.beginPath(),o.moveTo(h,187),o.lineTo(h+22,150),o.lineTo(h+40,176),o.lineTo(h+60,140),o.lineTo(h+76,187),o.stroke();let u=o.createLinearGradient(0,30,0,100);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=u,o.fillRect(h-12,30,100,70)}}return[s,r]}function vy(i,t={}){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=sn(8);{s.fillStyle="#b8b4aa",s.fillRect(0,0,256,256),t.rust&&(s.drawImage(t.rust,0,0,256,256),s.fillStyle="rgba(210,200,185,0.45)",s.fillRect(0,0,256,256));for(let o=0;o<256;o+=32)s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(o,0,3,256),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+3,0,3,256);for(let o=0;o<500;o++)s.fillStyle=`rgba(${90+r()*70},${40+r()*30},${15+r()*15},${r()*.4})`,s.beginPath(),s.ellipse(r()*256,r()*256,2+r()*22,2+r()*12,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";for(let o=0;o<7;o++){let a=r()*256,l=r()*256;s.beginPath();for(let c=0;c<7;c+=.5){let h=10+r()*26;s.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h*.8)}s.closePath(),s.fill()}s.globalCompositeOperation="source-over"}return n}function Ul(i,t=!0){let e=new xi(i);return e.colorSpace=wn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Hs),e}var la=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(t,e,n,s,r,o,a,l,c=l,h=l){let d=e[0]-t[0],u=e[1]-t[1],f=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2];(u*g-f*v)*s[0]+(f*p-d*g)*s[1]+(d*v-u*p)*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,d=h,u=h,f=h){this.tri(t,e,n,r,o,a,l,h,d,u),this.tri(t,n,s,r,o,l,c,h,u,f)}mesh(t){let e=new je;e.setAttribute("position",new Le(this.pos,3)),e.setAttribute("normal",new Le(this.nor,3)),e.setAttribute("uv",new Le(this.uv,2)),e.setAttribute("color",new Le(this.col,3));let n=new Ye(e,t);return n.castShadow=n.receiveShadow=!0,n}},yo=(i,t=1)=>{let e=new Ce(i);return[e.r*t,e.g*t,e.b*t]},_o=(i,t,e)=>[i,e,-t];function Xd(i,t,e={}){let n=my.apocalypse,s=!0,r=new Mn,o=sn(21),a=i.half,l=e.art||{},c=gy(i,n,t,e.groundSize||4096,l),h=[],d=3.2,u=3,[f,p]=xy(t,l),v=new cn({map:Ul(f),vertexColors:!0,roughness:.92,side:pn});s||(v.emissiveMap=Ul(p),v.emissive=new Ce(16757338),v.emissiveIntensity=2.6);let g=new cn({map:Ul(vy(t,l)),vertexColors:!0,roughness:s?.8:.72,metalness:s?.25:0,side:pn,alphaTest:s?.5:0}),m=new la,b=new la,M=new la,y=[],I=V=>s&&vo(V*3.7+1)<.32;for(let V of i.walls){let at=V.p,Pt=at.length-1,lt=0;for(let _t=0;_t<Pt;_t++)lt+=at[_t][0]*at[_t+1][1]-at[_t+1][0]*at[_t][1];let Ct=lt>0?1:-1,P=yo(n.wall[Math.floor(V.t*n.wall.length)%n.wall.length],V.s?.75:1),ht=P.map(_t=>_t*(s?.5:.62)),U=I(V.g),kt=Math.floor(vo(V.g+.5)*2)*d;for(let _t=0;_t<Pt;_t++){let[Jt,Zt]=at[_t],[ve,ue]=at[_t+1],z=Math.hypot(ve-Jt,ue-Zt);if(z<.15)continue;let w=(ue-Zt)/z*Ct,dt=-(ve-Jt)/z*Ct,bt=[w,0,-dt];for(let ee=1+o()*3;ee<z-.5;ee+=2.2+o()*5)o()<(U?.9:.42)&&y.push([Jt+(ve-Jt)*ee/z+w*(.9+o()*1.4),Zt+(ue-Zt)*ee/z+dt*(.9+o()*1.4),U]);let At=U?Math.max(1,Math.round(z/1.3)):1,Mt=U?V.h*(.3+.7*vo(Jt*13.1+Zt*7.3)):V.h;for(let ee=0;ee<At;ee++){let pt=ee/At,yt=(ee+1)/At,Yt=Zi(Jt,ve,pt),xt=Zi(Zt,ue,pt),Xt=Zi(Jt,ve,yt),oe=Zi(Zt,ue,yt),ae=U?ee===At-1?V.h*(.3+.7*vo(ve*13.1+ue*7.3)):V.h*(.25+.75*o()):V.h,le=(kt+z*pt)/d,pe=(kt+z*yt)/d,Fe=Ge=>P.map((mt,fe)=>Zi(ht[fe],mt,Math.min(1,Ge/2.2)));m.quad(_o(Yt,xt,0),_o(Xt,oe,0),_o(Xt,oe,ae),_o(Yt,xt,Mt),bt,[le,0],[pe,0],[pe,ae/u],[le,Mt/u],ht,ht,Fe(ae),Fe(Mt)),Mt=ae}kt+=z}}for(let V of i.roofs){if(I(V.g))continue;let[at,Pt]=V.c,[lt,Ct]=V.u,P=-Ct,ht=lt,U=.45,kt=(Mt,ee,pt)=>_o(at+lt*Mt+P*ee,Pt+Ct*Mt+ht*ee,pt),_t=s?.82:1,Jt=V.h+V.r*_t,Zt=V.a+(V.row?.1:U),ve=V.b+U,ue=V.h-.22,z=yo(n.roof[Math.floor(V.t*n.roof.length)%n.roof.length]),w=z.map(Mt=>Mt*.8),dt=Math.hypot(ve,Jt-ue),bt=!s&&l.tiles?4.6:2.4;for(let Mt of[1,-1]){let ee=Math.hypot(Jt-ue,ve),pt=[P*Mt*(Jt-ue)/ee,ve/ee,-ht*Mt*(Jt-ue)/ee];b.quad(kt(-Zt,Mt*ve,ue),kt(Zt,Mt*ve,ue),kt(Zt,0,Jt),kt(-Zt,0,Jt),pt,[0,0],[2*Zt/bt,0],[2*Zt/bt,dt/bt],[0,dt/bt],w,w,z,z)}let At=yo(n.wall[Math.floor(V.t*7.3*n.wall.length)%n.wall.length],.9);for(let Mt of[1,-1]){let ee=[lt*Mt,0,-Ct*Mt];m.tri(kt(Mt*V.a,-V.b,V.h),kt(Mt*V.a,V.b,V.h),kt(Mt*V.a,0,V.h+V.r*_t),ee,[.5-V.b/d+.5,.02],[.5+V.b/d+.5,.02],[1,.02+V.r*_t/u],At)}if(!s&&V.a>3&&vo(V.g*9.1)<.7){let Mt=(vo(V.g*2.3)-.5)*V.a*1.2,ee=V.b*.35,pt=V.h+V.r*.4,yt=Jt+.9,Yt=.42,xt=yo(8222316),Xt=yo(5920078),oe=[[-Yt,-Yt],[Yt,-Yt],[Yt,Yt],[-Yt,Yt]];for(let ae=0;ae<4;ae++){let[le,pe]=oe[ae],[Fe,Ge]=oe[(ae+1)%4],mt=(le+Fe)/2,fe=(pe+Ge)/2,Bt=Math.hypot(mt,fe),Qt=[(lt*mt+P*fe)/Bt,0,-(Ct*mt+ht*fe)/Bt];b.quad(kt(Mt+le,ee+pe,pt),kt(Mt+Fe,ee+Ge,pt),kt(Mt+Fe,ee+Ge,yt),kt(Mt+le,ee+pe,yt),Qt,[.5,.5],[.5,.5],[.5,.5],[.5,.5],xt,xt,Xt,Xt)}}}for(let V of i.flats){let at=new Ui(V.p.map(([ht,U])=>new ie(ht,U))),Pt=new Es(at),lt=Pt.getAttribute("position"),Ct=Pt.getIndex(),P=yo(s?3486510:7038556);for(let ht=0;ht<Ct.count;ht+=3){let U=[0,1,2].map(kt=>{let _t=Ct.getX(ht+kt);return _o(lt.getX(_t),lt.getY(_t),V.h-(s?.4:.15))});M.tri(U[0],U[1],U[2],[0,1,0],[.5,.5],[.5,.5],[.5,.5],P)}}r.add(m.mesh(v),b.mesh(g)),r.add(M.mesh(new cn({vertexColors:!0,roughness:1,side:pn})));let T=(V,at,Pt=e.treeDetail===1?1:2)=>{let lt=sn(V),Ct=[];for(let kt=0;kt<at;kt++){let _t=new ur(1,Pt),Jt=_t.getAttribute("position");for(let z=0;z<Jt.count;z++){let w=Jt.getX(z),dt=Jt.getY(z),bt=Jt.getZ(z),At=1+.16*Math.sin(w*5.1+V+kt)*Math.sin(dt*4.3+kt*2)+.1*Math.sin(bt*7.3+V*3);Jt.setXYZ(z,w*At,dt*At*.85,bt*At)}let Zt=kt===0?.5:.28+lt()*.16,ve=lt()*6.3,ue=kt===0?0:.2+lt()*.22;_t.scale(Zt,Zt,Zt),_t.translate(Math.cos(ve)*ue,.62+(kt===0?0:(lt()-.35)*.3),Math.sin(ve)*ue),Ct.push(_t)}let P=aa(_u(Ct),.001);P.computeVertexNormals();let ht=P.getAttribute("position"),U=new Float32Array(ht.count*3);for(let kt=0;kt<ht.count;kt++){let _t=.5+Math.min(1,Math.max(0,(ht.getY(kt)-.25)/.7))*.62;U[kt*3]=U[kt*3+1]=U[kt*3+2]=_t}return P.setAttribute("color",new ln(U,3)),P},C=new In(.035,.06,.5,6);C.translate(0,.25,0);let D=V=>{let at=sn(V),Pt=[],lt=new In(.018,.06,.8,5);lt.translate(0,.4,0),Pt.push(lt);for(let P=0;P<6;P++){let ht=.2+at()*.26,U=new In(.006,.02,ht,4);U.translate(0,ht/2,0),U.rotateZ(.5+at()*.7),U.rotateY(at()*6.3),U.translate(0,.32+at()*.4,0),Pt.push(U)}let Ct=_u(Pt);return Ct.computeVertexNormals(),Ct},S=new cn({vertexColors:!0,roughness:.95,flatShading:!1}),_=new cn({color:n.trunk,roughness:1}),A=(V,at,Pt,lt={})=>({geo:T(V,at),far:e.treeDetail==="near"?T(V,at,1):null,mat:S,share:Pt,leafy:!0,...lt}),K=s?[{geo:D(1),mat:_,share:.4},{geo:D(2),mat:_,share:.35},A(4,2,.25,{thin:!0})]:[A(1,4,.4),A(2,5,.35),A(3,3,.25)],k=e.chunk||1e6,j=new Map;for(let V of i.trees){if(s&&o()<.42)continue;let at=o(),Pt=0;for(;Pt<K.length-1&&at>K[Pt].share;)at-=K[Pt].share,Pt++;let lt=`${Pt}:${Math.floor(V[0]/k)}:${Math.floor(V[1]/k)}`;j.has(lt)||j.set(lt,{kind:K[Pt],list:[],mid:e.chunk?[(Math.floor(V[0]/k)+.5)*k,(Math.floor(V[1]/k)+.5)*k]:[0,0]}),j.get(lt).list.push(V)}let G=new En,L=new Ce;for(let{kind:V,list:at,mid:Pt}of j.values()){let lt=new ei(V.geo,V.mat,at.length),Ct=V.leafy?new ei(C,_,at.length):null;at.forEach(([ht,U,kt],_t)=>{let Jt=s&&!V.leafy?(o()-.5)*.5:(o()-.5)*.08;G.position.set(ht-Pt[0],0,-(U-Pt[1])),G.rotation.set(Jt,o()*6.3,Jt*.6);let Zt=kt*(V.thin?.6:1);if(G.scale.set(Zt*(.85+o()*.3),Zt,Zt*(.85+o()*.3)),G.updateMatrix(),lt.setMatrixAt(_t,G.matrix),V.leafy){let ve=o()<n.accentShare,ue=ve?n.accent:n.leaf;L.setHex(ue[Math.floor(o()*ue.length)]).multiplyScalar(.8+o()*.4),lt.setColorAt(_t,L),Ct.setMatrixAt(_t,G.matrix)}}),lt.castShadow=lt.receiveShadow=!0;let P=new Mn;if(P.position.set(Pt[0],0,-Pt[1]),V.far){let ht=new ei(V.far,V.mat,at.length);ht.instanceMatrix=lt.instanceMatrix,ht.instanceColor=lt.instanceColor,ht.castShadow=ht.receiveShadow=!0;let U=new ul;U.addLevel(lt,0),U.addLevel(ht,e.nearTrees||300),P.add(U)}else P.add(lt);Ct&&(Ct.castShadow=!0,P.add(Ct)),r.add(P)}{let V=s?new oo(.5,0):aa(new ur(.5,1),.001);V.computeVertexNormals();let at=new ei(V,new cn({roughness:1,flatShading:s}),y.length),Pt=s?[4867904,6051660,3749167,6971474]:[2906666,4027444,2377770,5933628,8014442];y.forEach(([lt,Ct,P],ht)=>{let U=s?P?.8+o()*1.8:.4+o()*.7:1.1+o()*1.5;G.position.set(lt,s?U*.12:U*.3,-Ct),G.rotation.set(o()*6,o()*6,o()*6),G.scale.set(U*(.8+o()*.6),U*(s?.5+o()*.5:.75),U*(.8+o()*.6)),G.updateMatrix(),at.setMatrixAt(ht,G.matrix),at.setColorAt(ht,L.setHex(Pt[Math.floor(o()*Pt.length)]).multiplyScalar(.8+o()*.4))}),at.castShadow=at.receiveShadow=!0,r.add(at)}let tt=[];for(let V of i.lines){if(V.k==="trail")continue;let at=o()*20;for(let Pt=0;Pt<V.p.length-1;Pt++){let[lt,Ct]=V.p[Pt],[P,ht]=V.p[Pt+1],U=Math.hypot(P-lt,ht-Ct),kt=(P-lt)/U,_t=(ht-Ct)/U,Jt=30;for(let Zt=at;Zt<U;Zt+=Jt){let ve=o()<.5?1:-1;o()<.55&&tt.push([lt+kt*Zt-_t*ve*V.w*.22,Ct+_t*Zt+kt*ve*V.w*.22,Math.atan2(_t,kt)+(o()-.5)*.9])}at=(at-U)%Jt,at<0&&(at+=Jt)}}let E=([V,at])=>Math.abs(V)<a-4&&Math.abs(at)<a-4;{let V=tt.filter(E),at=new Pn(4.6,.85,1.95);at.translate(0,.68,0);let Pt=new Pn(2.4,.7,1.75);Pt.translate(-.25,1.42,0);let lt=_u([at,Pt]);lt.computeVertexNormals();let Ct=new ei(lt,new cn({roughness:.75,metalness:.35}),V.length),P=[9062956,5591628,10117688,3815477,6715500,10239786,11569738];V.forEach(([kt,_t,Jt],Zt)=>{G.position.set(kt,-.12,-_t),G.rotation.set((o()-.5)*.12,Jt,(o()-.5)*.16),G.scale.set(1,1,1),G.updateMatrix(),Ct.setMatrixAt(Zt,G.matrix),Ct.setColorAt(Zt,L.setHex(P[Math.floor(o()*P.length)])),o()<.1&&h.push([kt,_t,7,.75,!0])}),Ct.castShadow=Ct.receiveShadow=!0,r.add(Ct);let ht=h.filter(kt=>kt[4]),U=new ei(new qs(.55,8,6),new Bn({color:new Ce(n.glow).multiplyScalar(5),toneMapped:!1}),ht.length);ht.forEach(([kt,_t],Jt)=>{G.rotation.set(0,0,0),G.scale.set(1,1.5,1),G.position.set(kt,1.5,-_t),G.updateMatrix(),U.setMatrixAt(Jt,G.matrix)}),r.add(U)}{let V=c.ctx,{X:at,Y:Pt,k:lt}=c;for(let[Ct,P,ht,U,kt]of h){if(kt){let Jt=V.createRadialGradient(at(Ct),Pt(P),0,at(Ct),Pt(P),6*lt);Jt.addColorStop(0,"rgba(0,0,0,0.8)"),Jt.addColorStop(1,"rgba(0,0,0,0)"),V.fillStyle=Jt,V.fillRect(at(Ct)-6*lt,Pt(P)-6*lt,12*lt,12*lt)}V.globalCompositeOperation="lighter";let _t=V.createRadialGradient(at(Ct),Pt(P),0,at(Ct),Pt(P),ht*lt);_t.addColorStop(0,On(n.glow,U)),_t.addColorStop(.4,On(n.glow,U*.3)),_t.addColorStop(1,On(n.glow,0)),V.fillStyle=_t,V.fillRect(at(Ct)-ht*lt,Pt(P)-ht*lt,2*ht*lt,2*ht*lt),V.globalCompositeOperation="source-over"}}let J=Ul(c.canvas,!1),ot=new cn({map:J,roughness:1});yy(ot,n,l,c.kinds,2*a);let rt=new Ye(new hi(2*a,2*a),ot);rt.rotation.x=-Math.PI/2,rt.receiveShadow=!0,r.add(rt);let Tt=new Ye(new hi(9e3,9e3),new cn({color:n.ground[1],roughness:1}));if(Tt.rotation.x=-Math.PI/2,Tt.position.y=-.05,Tt.receiveShadow=!0,r.add(Tt),c.wet){let V=new xi(c.wetMask),at=new Ye(new hi(2*a,2*a),new cn({color:n.water,roughness:.12,metalness:.1,transparent:!0,opacity:.7,alphaMap:V,depthWrite:!1,emissive:n.waterGlow,emissiveIntensity:s?1.6:0}));at.rotation.x=-Math.PI/2,at.position.y=.06,at.receiveShadow=!0,r.add(at)}let Ut=new co(n.sun,n.sunPower),ct=new ut(...n.sunDir).normalize();Ut.position.copy(ct.multiplyScalar(900)),Ut.castShadow=!0,Ut.shadow.mapSize.set(e.shadowSize||4096,e.shadowSize||4096);let q=Ut.shadow.camera,ft=e.shadowReach||a*1.05;return q.left=-ft,q.right=ft,q.top=ft,q.bottom=-ft,q.near=100,q.far=2e3,Ut.shadow.bias=-4e-4,Ut.shadow.normalBias=.35,Ut.shadow.radius=s?6:2.5,r.add(Ut,Ut.target,new lo(n.skyLight,n.groundLight,n.ambient)),{root:r,theme:n,fog:new ro(n.fog,n.fogDensity)}}function yy(i,t,e,n,s){let r=Object.entries(t.detail||{}).map(([a,[l,c]])=>[a,e[l],c]);if(r.some(([,a])=>!a))return;let o={dKinds:{value:new xi(n)},dSize:{value:s}};for(let[a,l,c]of r){let h=new Vn(l);h.colorSpace=wn,h.wrapS=h.wrapT=Hs,h.anisotropy=4,h.needsUpdate=!0;let d=document.createElement("canvas");d.width=d.height=16;let u=d.getContext("2d");u.drawImage(l,0,0,16,16);let f=u.getImageData(0,0,16,16).data,p=g=>Math.pow(g/255,2.2),v=[0,0,0];for(let g=0;g<f.length;g+=4)for(let m=0;m<3;m++)v[m]+=p(f[g+m])/256;o[`d_${a}`]={value:h},o[`m_${a}`]={value:new ut(...v)},o[`s_${a}`]={value:c}}i.userData.detail=o,i.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D dKinds, d_grass, d_wood, d_trail, d_road; uniform float dSize, s_grass, s_wood, s_trail, s_road; uniform vec3 m_grass, m_wood, m_trail, m_road;`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          vec3 kind = texture2D(dKinds, vMapUv).rgb; vec2 at = vMapUv * dSize;
          // Grass at two sizes multiplied together, so it does not read as tiles from above.
          vec3 det = (texture2D(d_grass, at / s_grass).rgb / m_grass) * mix(vec3(1.0), texture2D(d_grass, at / (s_grass * 4.3) + 0.37).rgb / m_grass, 0.6);
          det = mix(det, texture2D(d_wood, at / s_wood).rgb / m_wood, kind.b);
          det = mix(det, texture2D(d_trail, at / s_trail).rgb / m_trail, kind.g);
          det = mix(det, texture2D(d_road, at / s_road).rgb / m_road, kind.r);
          det = mix(det, vec3(1.0), kind.r * kind.g * kind.b);
          det = mix(vec3(dot(det, vec3(0.3, 0.59, 0.11))), det, 0.45);       // mostly grain, a little of its own colour
          diffuseColor.rgb *= clamp(det, 0.3, 2.0);
        }`)}}function ca(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n of Object.values(e))n&&n.isTexture&&n.dispose();e.dispose()}t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}function _u(i){let t=[],e=[],n=0;for(let r of i){let o=r.getAttribute("position"),a=r.getIndex();for(let l=0;l<o.count;l++)t.push(o.getX(l),o.getY(l),o.getZ(l));if(a)for(let l=0;l<a.count;l++)e.push(n+a.getX(l));else for(let l=0;l<o.count;l++)e.push(n+l);n+=o.count}let s=new je;return s.setAttribute("position",new Le(t,3)),s.setIndex(e),s}var Mo=(i,t,e)=>Math.max(t,Math.min(e,i)),qd=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function _y(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=sn(17),r=(a,l,c,h,d,u)=>{e.save(),e.translate(a,l),e.rotate(d),e.fillStyle=`hsl(${86+s()*30}, ${22+s()*18}%, ${u*.82}%)`,e.beginPath(),e.moveTo(-c/2,0),e.quadraticCurveTo(0,-h,c/2,0),e.quadraticCurveTo(0,h,-c/2,0),e.fill(),e.strokeStyle="rgba(30,40,10,0.35)",e.lineWidth=Math.max(1,h*.12),e.beginPath(),e.moveTo(-c/2,0),e.lineTo(c/2,0),e.stroke(),e.restore()},o=(a,l,c,h,d)=>{let u=a+n/2,f=l+n/2;e.save(),e.beginPath(),e.rect(a+2,l+2,n-4,n-4),e.clip(),e.strokeStyle="#3a2a1c",e.lineWidth=i/300;for(let p=0;p<7;p++){let v=s()*6.28;e.beginPath(),e.moveTo(u,f+n*.25),e.lineTo(u+Math.cos(v)*n*.38,f+Math.sin(v)*n*.38),e.stroke()}for(let p=0;p<c;p++){let v=s()*6.28,g=Math.sqrt(s())*n*.43,m=u+Math.cos(v)*g,b=f+Math.sin(v)*g*.9,M=30+g/(n*.43)*26-(b-f)/n*22+s()*12;r(m,b,h*(.7+s()*.6),d*(.7+s()*.5),v+(s()-.5)*1.4,Mo(M,18,64))}e.restore()};e.clearRect(0,0,i,i),o(0,0,650,i*.034,i*.015),o(n,0,1e3,i*.021,i*.01);{let l=n,c=0+n/2,h=l+n/2;e.save(),e.beginPath(),e.rect(2,l+2,n-4,n-4),e.clip();for(let d=0;d<40;d++){let u=s()*6.28,f=n*(.2+s()*.22),p=c+Math.cos(u)*f,v=h+Math.sin(u)*f*.7;e.strokeStyle="#2a2016",e.lineWidth=i/400,e.beginPath(),e.moveTo(c,h),e.lineTo(p,v),e.stroke();for(let g=0;g<40;g++){let m=s(),b=c+(p-c)*m,M=h+(v-h)*m,y=u+(s()<.5?1:-1)*(.5+s()*.6),I=n*.05*(1-m*.5);e.strokeStyle=`hsl(${120+s()*30}, ${22+s()*15}%, ${16+s()*22}%)`,e.lineWidth=i/500,e.beginPath(),e.moveTo(b,M),e.lineTo(b+Math.cos(y)*I,M+Math.sin(y)*I),e.stroke()}}e.restore()}{let a=n,l=n;e.fillStyle="#6e6458",e.fillRect(a,l,n,n);for(let c=0;c<900;c++){let h=a+s()*n,d=l+s()*n,u=8+s()*60,f=50+s()*80;e.fillStyle=`rgba(${f},${f*.9},${f*.78},${.25+s()*.4})`,e.fillRect(h,d,1+s()*4,u)}for(let c=0;c<160;c++)e.fillStyle=`rgba(20,16,12,${.3+s()*.4})`,e.fillRect(a+s()*n,l+s()*n,1+s()*2,20+s()*90)}return t}var Yd={broad:[0,.5],small:[.5,.5],needle:[0,0],bark:[.5,0]},Mu={oak:{cell:"broad",cards:120,far:16,bark:[.24,.2,.17],tint:[.29,.33,.14],spread:.62,base:.34,top:.98,lumps:6},beech:{cell:"broad",cards:100,far:14,bark:[.4,.39,.37],tint:[.34,.37,.14],spread:.42,base:.3,top:1,lumps:5},birch:{cell:"small",cards:44,far:10,bark:[.85,.83,.78],tint:[.42,.45,.2],spread:.3,base:.42,top:1,lumps:4},pine:{cell:"needle",cards:54,far:12,bark:[.3,.21,.16],tint:[.15,.2,.14],spread:.3,base:.22,top:1,lumps:0},willow:{cell:"small",cards:100,far:14,bark:[.26,.23,.19],tint:[.37,.41,.21],spread:.6,base:.3,top:.85,lumps:6},dead:{cell:"broad",cards:8,far:4,bark:[.36,.33,.29],tint:[.42,.4,.22],spread:.55,base:.3,top:.95,lumps:5},bush:{cell:"broad",cards:26,far:8,bark:[.3,.26,.22],tint:[.25,.29,.12],spread:1,base:0,top:1,lumps:3}},UM=Object.keys(Mu);function $d(i,t,e,n){let s=Mu[i],r=sn(t*7+(e?1:0)*0+3),o=[],a=[],l=[],c=[],h=[],d=[],u=(S,_,A,K,k,j)=>{o.push(...S),a.push(..._),l.push(...A),c.push(...K),h.push(k),d.push(j)},f=(S,_,A,K,k,j,G,L,tt,E,J,ot,rt,Tt,Ut,ct)=>{u(S,K,G,E,rt,ct),u(_,k,L,J,Tt,ct),u(A,j,tt,ot,Ut,ct)},[p,v]=Yd.bark,g=(S,_,A,K,k,j,G)=>{let L=[_[0]-S[0],_[1]-S[1],_[2]-S[2]],tt=Math.hypot(...L)||1,E=L.map(q=>q/tt),J=Math.abs(E[1])<.9?[0,1,0]:[1,0,0],ot=[E[1]*J[2]-E[2]*J[1],E[2]*J[0]-E[0]*J[2],E[0]*J[1]-E[1]*J[0]],rt=Math.hypot(...ot);for(let q=0;q<3;q++)ot[q]/=rt;let Tt=[E[1]*ot[2]-E[2]*ot[1],E[2]*ot[0]-E[0]*ot[2],E[0]*ot[1]-E[1]*ot[0]],Ut=(q,ft,V)=>{let at=V/k*Math.PI*2,Pt=Math.cos(at),lt=Math.sin(at),Ct=[ot[0]*Pt+Tt[0]*lt,ot[1]*Pt+Tt[1]*lt,ot[2]*Pt+Tt[2]*lt];return[[q[0]+Ct[0]*ft,q[1]+Ct[1]*ft,q[2]+Ct[2]*ft],Ct]},ct=s.bark;for(let q=0;q<k;q++){let[ft,V]=Ut(S,A,q),[at,Pt]=Ut(S,A,q+1),[lt,Ct]=Ut(_,K,q+1),[P,ht]=Ut(_,K,q),U=p+.02+q/k*.46,kt=p+.02+(q+1)/k*.46,_t=ct.map(Zt=>Zt*.55),Jt=ct;f(ft,at,lt,V,Pt,Ct,[U,v+.02],[kt,v+.02],[kt,v+.48],_t,_t,Jt,j,j,G,0),f(ft,lt,P,V,Ct,ht,[U,v+.02],[kt,v+.48],[U,v+.48],_t,Jt,Jt,j,G,G,0)}},[m,b]=Yd[s.cell],M=[0,(s.base+s.top)/2+.02,0],y=(S,_,A,K=1,k=0)=>{let j=Math.abs(_[1])<.85?[0,1,0]:[1,0,0],G=[_[1]*j[2]-_[2]*j[1],_[2]*j[0]-_[0]*j[2],_[0]*j[1]-_[1]*j[0]],L=Math.hypot(...G);G=G.map(Ct=>Ct/L);let tt=[_[1]*G[2]-_[2]*G[1],_[2]*G[0]-_[0]*G[2],_[0]*G[1]-_[1]*G[0]],E=r()*6.28,J=Math.cos(E),ot=Math.sin(E),rt=[G[0]*J+tt[0]*ot,G[1]*J+tt[1]*ot,G[2]*J+tt[2]*ot],Tt=[tt[0]*J-G[0]*ot,tt[1]*J-G[1]*ot,tt[2]*J-G[2]*ot];if(k){tt=[0,-1,0],G=[_[2],0,-_[0]];let Ct=Math.hypot(...G)||1;G=G.map(P=>P/Ct),rt.splice(0,3,...G),Tt.splice(0,3,...tt)}let Ut=A/2,ct=A*K/2,q=(Ct,P)=>[S[0]+rt[0]*Ut*Ct+Tt[0]*ct*P,S[1]+rt[1]*Ut*Ct+Tt[1]*ct*P,S[2]+rt[2]*Ut*Ct+Tt[2]*ct*P],ft=[q(-1,-1),q(1,-1),q(1,1),q(-1,1)],V=ft.map(Ct=>{let P=[Ct[0]-M[0],(Ct[1]-M[1])*1.3,Ct[2]-M[2]],ht=Math.hypot(...P)||1,U=[P[0]/ht*.75+_[0]*.25,P[1]/ht*.75+_[1]*.25,P[2]/ht*.75+_[2]*.25],kt=Math.hypot(...U);return U.map(_t=>_t/kt)}),at=ft.map(Ct=>{let P=Math.hypot(Ct[0]-M[0],(Ct[1]-M[1])*1.2,Ct[2]-M[2])/(s.spread+.05),ht=Mo((Ct[1]-s.base)/(s.top-s.base),0,1),U=Mo(.14+.86*Math.pow(.55*Mo(P,0,1)+.45*ht,1.35),.12,1)*(.62+.38*(_[1]*.5+.5));return[U,U*.98,U*.94]}),Pt=[[m+.01,b+.01],[m+.49,b+.01],[m+.49,b+.49],[m+.01,b+.49]],lt=ft.map(Ct=>Mo(Ct[1],.2,1));f(ft[0],ft[1],ft[2],V[0],V[1],V[2],Pt[0],Pt[1],Pt[2],at[0],at[1],at[2],lt[0],lt[1],lt[2],1),f(ft[0],ft[2],ft[3],V[0],V[2],V[3],Pt[0],Pt[2],Pt[3],at[0],at[2],at[3],lt[0],lt[2],lt[3],1)},I=Math.max(4,Math.round((e?s.far:s.cards)*(n&&!e?.62:1))),T=e?4:6,C=[(r()-.5)*.06,0,(r()-.5)*.06];if(i==="pine"){g([0,0,0],[C[0],1,C[2]],.016,.003,T,0,.6);for(let S=0;S<I;S++){let _=S/I,A=s.base+(s.top-s.base)*(1-Math.pow(1-_,1.2))*.95,K=(1-(A-s.base)/(s.top-s.base))*.27+.03,k=S*2.4+r()*.6,j=K*(.5+r()*.5),G=[Math.cos(k)*j+C[0]*A,A,Math.sin(k)*j+C[2]*A];y(G,[Math.cos(k)*.5,.85,Math.sin(k)*.5],(e?.3:.17)*(.8+K*2),1)}}else if(i==="bush")for(let S=0;S<I;S++){let _=r()*6.28,A=r()*1.3,K=.35+r()*.2,k=[Math.cos(_)*Math.cos(A),Math.sin(A),Math.sin(_)*Math.cos(A)];y([k[0]*K,.35+k[1]*K*.7,k[2]*K],k,e?.75:.5,1)}else{let S=s.base+.04+r()*.06,_=[C[0],S,C[2]],A=i==="birch"?.011:i==="dead"?.026:.02;g([0,-.05,0],_,A*1.35,A,T,0,.15);let K=[],k=s.lumps+Math.floor(r()*2);for(let j=0;j<k;j++){let G=j/k*6.28+r()*.8,L=r(),tt=s.spread*(.45+r()*.4)*(i==="beech"||i==="birch"?.75:1),E=s.base+.12+(s.top-s.base-.2)*(i==="beech"?L:.25+L*.6);K.push([Math.cos(G)*tt*.7+C[0],E,Math.sin(G)*tt*.7+C[2],s.spread*(.3+r()*.16)])}K.push([C[0],s.top-s.spread*.3,C[2],s.spread*.38]);for(let[j,G,L]of K){let tt=[_[0]+(j-_[0])*.5+(r()-.5)*.05,_[1]+(G-_[1])*.55,_[2]+(L-_[2])*.5+(r()-.5)*.05];g(_,tt,A*.75,A*.5,Math.max(4,T-2),.15,.4),e||g(tt,[j*.92,G-.02,L*.92],A*.5,A*.22,4,.4,.7),i==="dead"&&g([j*.92,G-.02,L*.92],[j*1.25+(r()-.5)*.1,G+.1,L*1.25],A*.22,.003,4,.7,.9)}for(let j=0;j<I;j++){let G=K[j%K.length],L=r()*6.28,tt=(r()-.3)*1.6,E=G[3]*(.45+.55*Math.sqrt(r())),J=[Math.cos(L)*Math.cos(tt),Math.sin(tt),Math.sin(L)*Math.cos(tt)],ot=[G[0]+J[0]*E,G[1]+J[1]*E*.8,G[2]+J[2]*E],rt=(e?.42:.19)*(i==="birch"?.8:1)*(.85+r()*.3);i==="willow"?y([ot[0]*1.08,ot[1]-.06,ot[2]*1.08],J,rt*.7,2.4,1):y(ot,J,rt,1)}}let D=new je;return D.setAttribute("position",new Le(o,3)),D.setAttribute("normal",new Le(a,3)),D.setAttribute("uv",new Le(l,2)),D.setAttribute("color",new Le(c,3)),D.setAttribute("wind",new Le(h,1)),D.setAttribute("leaf",new Le(d,1)),D.computeBoundingSphere(),D}function My(i,t,e){let n=new cn({map:i,vertexColors:!0,roughness:.62,side:pn,alphaTest:.42,envMapIntensity:.5});return n.alphaToCoverage=!0,n.customProgramCacheKey=()=>"forest",n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{uSunView:e,uSun:{value:new Ce(16767144)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      attribute float wind; attribute float leaf; attribute vec3 tint; attribute float fade;
      uniform float uTime, uWind; varying float vLeaf; varying vec3 vTint; varying vec3 vWorld; varying float vFade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vLeaf = leaf; vTint = tint; vFade = fade;
      {
        vec3 ip = vec3(instanceMatrix[3]);
        float ph = ip.x * 0.13 + ip.z * 0.17;
        float sway = sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 1.9 + ph * 1.7) * 0.4;
        float bend = wind * uWind * transformed.y;
        transformed.x += sway * 0.022 * bend;
        transformed.z += cos(uTime * 0.9 + ph) * 0.016 * bend;
        transformed += objectNormal * sin(uTime * 6.0 + ph * 3.0 + position.x * 40.0 + position.z * 31.0) * 0.006 * leaf * uWind;
      }`).replace("#include <project_vertex>",`#include <project_vertex>
      vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      uniform vec3 uSunView, uSun; varying float vLeaf; varying vec3 vTint; varying vec3 vWorld; varying float vFade;`).replace("#include <color_fragment>",`#include <color_fragment>
      if (fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) > vFade) discard;
      diffuseColor.rgb *= mix(vec3(1.0), vTint * 1.4, vLeaf);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      if (vLeaf > 0.5) normal = normalize(vNormal);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      {
        vec3 V = normalize(vViewPosition);
        float back = pow(max(dot(-V, uSunView), 0.0), 2.5);
        totalEmissiveRadiance += uSun * diffuseColor.rgb * back * vLeaf * 0.55;
        // Rim: the low sun catches the edges of the crown on its side.
        float rim = pow(1.0 - abs(dot(normal, V)), 3.0) * smoothstep(-0.1, 0.5, dot(normal, uSunView));
        totalEmissiveRadiance += uSun * diffuseColor.rgb * rim * vLeaf * 0.7;
      }`)},n}var bu=["oak","beech","birch","pine","willow","dead","bush"],bo=4,Jd=2,by=(i,t)=>{let e=i*2-1,n=t*2-1,s=(e+n)/2,r=(e-n)/2;return new ut(s,Math.max(0,1-Math.abs(s)-Math.abs(r)),r).normalize()},wy=`
  vec2 hemiEnc(vec3 d) {
    d.y = max(d.y, 0.0);
    d /= abs(d.x) + abs(d.y) + abs(d.z);
    return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
  }
  vec3 impRight(vec3 v) { vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;function Zd(i,t,e,n,s,r){let o={tImpA:{value:i},tImpN:{value:t},uBox:{value:n},uN:{value:e},uTime:s.uTime,uWind:s.uWind},a=r?new jo({depthPacking:du}):new cn({roughness:.8,envMapIntensity:.45,alphaTest:.5,side:pn});return r||(a.alphaToCoverage=!0),a.customProgramCacheKey=()=>r?"imp-depth":"imp",a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 tint; attribute float fam; attribute float fade;
      uniform vec4 uBox[${bu.length}]; uniform float uN, uTime, uWind;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      ${wy}`).replace("#include <begin_vertex>",`
      int fi = int(fam + 0.5);
      vec4 box = uBox[fi];
      mat4 IM = modelMatrix * instanceMatrix;
      vec3 camL = (inverse(IM) * vec4(cameraPosition, 1.0)).xyz;
      vec3 v = normalize(camL - box.xyz);
      v.y = max(v.y, 0.0); v = normalize(v + vec3(0.0, 1e-4, 0.0));
      vec3 right = impRight(v), up = cross(v, right);
      vec3 transformed = box.xyz + (right * position.x + up * position.y) * 2.0 * box.w${r?" - v * box.w":""};
      float sway = sin(uTime * 1.1 + IM[3].x * 0.13 + IM[3].z * 0.17) * 0.015 * uWind * max(position.y + 0.5, 0.0);
      transformed.x += sway;
      vQ = position.xy + 0.5;
      vec2 g = hemiEnc(v) * (uN - 1.0), f0 = floor(g), fr = g - f0;
      vec2 A, B, C;
      if (fr.x + fr.y < 1.0) { A = f0; B = f0 + vec2(1.0, 0.0); C = f0 + vec2(0.0, 1.0); vWt = vec3(1.0 - fr.x - fr.y, fr.x, fr.y); }
      else { A = f0 + 1.0; B = f0 + vec2(0.0, 1.0); C = f0 + vec2(1.0, 0.0); vWt = vec3(fr.x + fr.y - 1.0, 1.0 - fr.x, 1.0 - fr.y); }
      vF01 = vec4(clamp(A, 0.0, uN - 1.0), clamp(B, 0.0, uN - 1.0)); vF2 = clamp(C, 0.0, uN - 1.0);
      vCell = vec2(mod(float(fi), ${bo}.0), floor(float(fi) / ${bo}.0));
      vTint = tint; vFade = fade;
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uN;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      vec2 impUV(vec2 f) { return (vCell * uN + f + clamp(vQ, 0.01, 0.99)) / vec2(${bo}.0 * uN, ${Jd}.0 * uN); }
      vec4 impA, impN;`);let c=`
      impA = texture2D(tImpA, impUV(vF01.xy)) * vWt.x + texture2D(tImpA, impUV(vF01.zw)) * vWt.y + texture2D(tImpA, impUV(vF2)) * vWt.z;
      if (fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) > vFade) discard;`;r?l.fragmentShader=l.fragmentShader.replace("#include <alphatest_fragment>",`${c}
        if (impA.a < 0.5) discard;`):l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`${c}
          impN = texture2D(tImpN, impUV(vF01.xy)) * vWt.x + texture2D(tImpN, impUV(vF01.zw)) * vWt.y + texture2D(tImpN, impUV(vF2)) * vWt.z;
          diffuseColor.rgb = impA.rgb / max(impA.a, 1e-3) * mix(vec3(1.0), vTint * 1.4, impN.a);
          diffuseColor.a = impA.a;
          // Trees on the plateau seen from far up: lift the crowns so the wood inside the wall
          // reads as lit canopy, not a flat dark carpet (the wild wood below keeps its depth).
          { vec3 wp = (inverse(viewMatrix) * vec4(-vViewPosition, 1.0)).xyz;
            diffuseColor.rgb *= 1.0 + 0.55 * smoothstep(250.0, 1000.0, length(vViewPosition)) * smoothstep(-40.0, -10.0, wp.y); }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
          { vec3 nl = normalize(impN.xyz * 2.0 - 1.0);
            normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>")},a}function Sy(i,t,{N:e,F:n}){let s=bo*e*n,r=Jd*e*n,o={generateMipmaps:!0,minFilter:vs,magFilter:Ii,depthBuffer:!0},a=new Rn(s,r,{...o,colorSpace:wn}),l=new Rn(s,r,o),c=`attribute float leaf; varying vec2 vUv; varying vec3 vCol; varying vec3 vN; varying float vLeaf;
    void main() { vUv = uv; vCol = color; vN = normal; vLeaf = leaf; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,h=(M,y)=>new vn({uniforms:{map:{value:y}},vertexColors:!0,side:pn,vertexShader:c,fragmentShader:M}),d=t[0].map,u=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vCol; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(t.rgb * vCol * mix(1.0, 0.85, vLeaf), 1.0); }`,d),f=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vLeaf); }`,d),p=new Ws,v=new os(-1,1,1,-1,.01,10),g=[],m={rt:i.getRenderTarget(),color:i.getClearColor(new Ce),alpha:i.getClearAlpha(),auto:i.autoClear,tone:i.toneMapping};i.autoClear=!1,i.toneMapping=Di;let b=performance.now();for(let[M,y,I]of[[a,u,[0,0,0]],[l,f,[.5,1,.5]]])i.setRenderTarget(M),i.setClearColor(new Ce(...I),0),i.clear(),bu.forEach((T,C)=>{let S=t.find(L=>L.fam===T).hi;S.computeBoundingSphere();let _=S.boundingSphere,A=_.radius*1.02,K=_.center;g[C]=new Sn(K.x,K.y,K.z,A);let k=new Ye(S,y);p.add(k),v.left=-A,v.right=A,v.top=A,v.bottom=-A,v.near=.01,v.far=A*6,v.updateProjectionMatrix();let j=C%bo,G=Math.floor(C/bo);for(let L=0;L<e;L++)for(let tt=0;tt<e;tt++){let E=by(tt/(e-1),L/(e-1)),J=new ut(E.z,0,-E.x);J.length()<1e-4&&J.set(1,0,0),J.normalize(),v.up.copy(new ut().crossVectors(E,J)),v.position.copy(K).addScaledVector(E,A*3),v.lookAt(K),M.viewport.set((j*e+tt)*n,(G*e+L)*n,n,n),M.scissor.copy(M.viewport),M.scissorTest=!0,i.setRenderTarget(M),i.render(p,v)}p.remove(k)}),M.scissorTest=!1,M.viewport.set(0,0,s,r),M.scissor.set(0,0,s,r);return i.setRenderTarget(m.rt),i.setClearColor(m.color,m.alpha),i.autoClear=m.auto,i.toneMapping=m.tone,u.dispose(),f.dispose(),{atlasA:a.texture,atlasN:l.texture,boxes:g,ms:performance.now()-b,bytes:s*r*4*2*4/3,size:[s,r]}}function Kd(i,{phone:t,sunDir:e,bushes:n=[],hAt:s,U:r,nearWater:o,wild:a=null,impostors:l=!0}){let c=new xi(_y(t?512:1024));c.colorSpace=wn,c.anisotropy=4;let h={value:new ut},d=My(c,r,h),u=new Mn,f=[],p=["oak","beech","birch","pine","willow","dead","bush"];for(let q of p)for(let ft=0;ft<(q==="dead"||q==="bush"?2:3);ft++){let V=p.indexOf(q)*10+ft;f.push({fam:q,map:c,hi:$d(q,V,!1,t),lo:$d(q,V,!0,t)})}let v=q=>f.map((ft,V)=>ft.fam===q?V:-1).filter(ft=>ft>=0),g=[],m=new En,b=sn(29),M=(q,ft)=>{let V=(U,kt)=>{let _t=Math.sin(U*127.1+kt*311.7)*43758.5453;return _t-Math.floor(_t)},at=Math.floor(q),Pt=Math.floor(ft),lt=q-at,Ct=ft-Pt,P=lt*lt*(3-2*lt),ht=Ct*Ct*(3-2*Ct);return(V(at,Pt)*(1-P)+V(at+1,Pt)*P)*(1-ht)+(V(at,Pt+1)*(1-P)+V(at+1,Pt+1)*P)*ht},y=(q,ft=0,V=0)=>{let at=M(ft/130+4.2,V/130-2.6),Pt=M(ft/210-1.3,V/210+5.1)-.5,lt=Mu[q].tint,Ct=(.78+b()*.42)*(.66+.5*at),P=(b()-.5)*.18+Pt*.22,ht=b()<.06?1:0;return[lt[0]*Ct*(1+P+ht*.6),lt[1]*Ct*(1-ht*.15),lt[2]*Ct*(1-P)]};function I(q,ft,V,at,Pt,lt=s){let Ct=v(q),P=Ct[Math.floor(b()*Ct.length)],ht=q==="bush"?at:Mo(at*1.55+2.5,5,19)*(q==="pine"?1.25:q==="birch"?1.1:1)*(.85+b()*.3),U=lt(ft,V);m.position.set(ft,U-.05,-V),m.rotation.set((b()-.5)*.08,b()*6.3,(b()-.5)*.08);let kt=q==="bush"?1.6+b()*.8:.9+b()*.3;return m.scale.set(ht*kt,ht*(q==="bush"?.8:1),ht*kt*(.9+b()*.2)),m.updateMatrix(),{id:Pt,type:"tree",fam:q,kind:P,x:ft,y:V,size:at,H:ht,z:U,matrix:m.matrix.clone(),tint:y(q,ft,V),r:ht*.35,blot:0}}i.forEach(([q,ft,V,at],Pt)=>{let lt=qd(q*.37+ft*1.13),Ct;o(q,ft)&&lt<.55?Ct="willow":lt<.03?Ct="dead":at?Ct=lt<.42?"oak":lt<.64?"beech":lt<.84?"birch":"pine":Ct=lt<.45?"oak":lt<.75?"beech":lt<.9?"pine":"birch",g.push(I(Ct,q,ft,V,`t${Pt}`))}),n.forEach(([q,ft,V],at)=>g.push(I("bush",q,ft,V*1.6,`b${at}`)));let T=[];a&&a.list.forEach(([q,ft,V],at)=>{let Pt=qd(q*.11+ft*.7);T.push(I(Pt<.4?"pine":Pt<.75?"oak":"beech",q,ft,V,`w${at}`,a.at))});let C=(q,ft)=>(q.geometry.setAttribute("tint",new Ss(new Float32Array(ft*3),3)),q.geometry.setAttribute("fade",new Ss(new Float32Array(ft).fill(1),1)),q.count=0,q.frustumCulled=!1,q.userData.items=[],u.add(q),q),D=q=>g.filter(ft=>ft.kind===q).length+64,S=f.map((q,ft)=>{let V=at=>{let Pt=D(ft),lt=C(new ei(at,d,Pt),Pt);return lt.castShadow=!0,lt.receiveShadow=!0,lt};return{hi:V(q.hi.clone()),lo:V(q.lo.clone())}}),_=null,A=null,K=t?150:230,k=t?260:420,j=30,G=new cr,L=new tn,tt=new ws,E={p:new ut(1e9,0,0),q:new ss},J=!0,ot=l,rt=(q,ft,V)=>{let at=q.count++;q.instanceMatrix.array.set(ft.matrix.elements,at*16),q.geometry.attributes.tint.array.set(ft.tint,at*3),q.geometry.attributes.fade.array[at]=V,q.geometry.attributes.fam&&(q.geometry.attributes.fam.array[at]=bu.indexOf(ft.fam)),q.userData.items.push(ft)};function Tt(q){L.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),G.setFromProjectionMatrix(L);let ft=[...S.flatMap(lt=>[lt.hi,lt.lo]),..._?[_]:[]];for(let lt of ft)lt.count=0,lt.userData.items.length=0;let V=q.position,at=_&&ot,Pt=(lt,Ct)=>{if(lt.edit?.del)return;let P=lt.matrix.elements;if(tt.center.set(P[12],P[13]+lt.H*.5,P[14]),tt.radius=lt.H*.7+10,!G.intersectsSphere(tt))return;let ht=V.distanceTo(tt.center);if(Ct){at&&rt(_,lt,1);return}ht<K?rt(S[lt.kind].hi,lt,1):(!at||ht<k)&&rt(S[lt.kind].lo,lt,at&&ht>k-j?(k-ht)/j:1),at&&ht>k-j&&rt(_,lt,ht<k?1-(k-ht)/j:1)};for(let lt of g)Pt(lt,!1);for(let lt of T)Pt(lt,!0);for(let lt of ft){lt.instanceMatrix.needsUpdate=!0;for(let Ct of["tint","fade","fam"])lt.geometry.attributes[Ct]&&(lt.geometry.attributes[Ct].needsUpdate=!0);lt.visible=lt.count>0}E.p.copy(V),E.q.copy(q.quaternion),J=!1}let Ut=0,ct={impostorMs:0,impostorBytes:0,atlas:null};return{group:u,count:g.length,items:g,material:d,stats:ct,lod(q){h.value.copy(e).transformDirection(q.matrixWorldInverse);let ft=q.position.distanceTo(E.p)>Math.max(4,q.position.y*.04)||1-Math.abs(q.quaternion.dot(E.q))>4e-4;(J||ft)&&Tt(q)},bake(q){if(A||!l)return;A=Sy(q,f,t?{N:8,F:64}:{N:8,F:96});let ft=g.length+T.length+64;_=C(new ei(new hi(1,1),Zd(A.atlasA,A.atlasN,8,A.boxes,r,!1),ft),ft),_.geometry.setAttribute("fam",new Ss(new Float32Array(ft),1)),_.customDepthMaterial=Zd(A.atlasA,A.atlasN,8,A.boxes,r,!0),_.castShadow=!0,_.receiveShadow=!0,ct.impostorMs=Math.round(A.ms),ct.impostorBytes=Math.round(A.bytes),ct.atlas=A.size,J=!0},setImpostors(q){ot=q,J=!0},get baked(){return!!A},dirty(){J=!0},pickables(){return S.flatMap(q=>[q.hi,q.lo]).filter(q=>q.count>0)},add(q,ft,V,at){let Pt=at?at.fam:q.startsWith("tree:")?q.slice(5):q==="bush"?"bush":["oak","beech","birch","pine"][Math.floor(b()*4)],lt=I(Pt,ft,V,at?at.size:Pt==="bush"?2:6,`ta${Ut++}`);return at&&(lt.kind=at.kind,lt.tint=at.tint.slice()),g.filter(Ct=>Ct.kind===lt.kind).length+1>=S[lt.kind].hi.instanceMatrix.count?null:(g.push(lt),J=!0,lt)}}}var wu=i=>i*i*(3-2*i),Ey=(i,t,e)=>wu(Math.min(1,Math.max(0,(e-i)/(t-i))));function Ty(i,t,e=0){let n=(l,c)=>{let h=Math.sin(l*127.1+c*311.7+e*74.7)*43758.5453;return h-Math.floor(h)},s=Math.floor(i),r=Math.floor(t),o=wu(i-s),a=wu(t-r);return(n(s,r)*(1-o)+n(s+1,r)*o)*(1-a)+(n(s,r+1)*(1-o)+n(s+1,r+1)*o)*a}var Nl=(i,t,e=5)=>{let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*Ty(i*r,t*r,o),r*=2.03,s*=.5;return n};function jd({half:i,phone:t,noiseTex:e,U:n,floor:s=-150}){let r=new Mn,o=i*.92,a=9e3,l=t?56:96,c=t?112:192,h=C=>o*2.1+Math.sin(C*3)*160+Math.sin(C*7+1.3)*70,d=(C,D)=>{let S=Math.hypot(C,D),_=Nl(C/900,D/900)*150+Nl(C/230+7,D/230)*40,A=Math.max(0,(S-1500)/6e3)*380,K=Math.abs(S-h(Math.atan2(D,C))),k=Math.exp(-((K/260)**2))*70,j=Math.min(1,Math.max(0,(S-o)/300));return s-30+(_-60-k)*(.35+.65*j)+A},u=(C,D)=>{let S=Math.hypot(C,D),_=Math.abs(S-h(Math.atan2(D,C))),A=6,K=Math.hypot(d(C+A,D)-d(C-A,D),d(C,D+A)-d(C,D-A))/(2*A),k=Nl(C/1300+3.1,D/1300-1.7,4)*.9+Nl(C/330,D/330,3)*.35+K*1.6;return k+=(d(C,D)-s)/900,k-=Math.exp(-((_/650)**2))*.32,k+=Math.exp(-(((S-o)/220)**2))*.5,Ey(.55,.63,k)},f=[],p=[],v=[];for(let C=0;C<=l;C++){let D=C/l,S=o*.35,_=S*Math.pow(a/S,D*D*.4+D*.6);for(let A=0;A<=c;A++){let K=A/c*Math.PI*2,k=Math.cos(K)*_,j=Math.sin(K)*_;f.push(k,d(k,j),-j),v.push(_<o?1:u(k,j))}}for(let C=0;C<l;C++)for(let D=0;D<c;D++){let S=C*(c+1)+D,_=S+c+1;p.push(S,_,S+1,S+1,_,_+1)}let g=new je;g.setAttribute("position",new Le(f,3)),g.setAttribute("wood",new Le(v,1)),g.setIndex(p),g.computeVertexNormals();let m={tNoise:{value:e},uR0:{value:o},...n},b=new cn({roughness:1,color:16777215});b.customProgramCacheKey=()=>"wild2",b.onBeforeCompile=C=>{Object.assign(C.uniforms,m),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute float wood; varying vec3 vW; varying vec3 vN; varying float vWood;`).replace("#include <project_vertex>",`#include <project_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = normal; vWood = wood;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vW; varying vec3 vN; varying float vWood; uniform sampler2D tNoise; uniform float uR0, uTime, uCloudSh;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float gWk = 0.0;`).replace("#include <map_fragment>",`#include <map_fragment>
      {
        vec2 w = vW.xz;
        float px = length(fwidth(w));                         // metres a pixel covers here
        // Far off, every small-scale term would tile into a regular dot grid (the noise picture
        // repeats every texture unit): past a few metres a pixel they give way to large rotated,
        // incommensurate samples, so the far wood is one continuous canopy broken by noise.
        float far = smoothstep(1.2, 5.0, px);
        float f1 = texture2D(tNoise, mat2(0.6, 0.8, -0.8, 0.6) * w / 730.0 + 0.17).g, f2 = texture2D(tNoise, mat2(0.92, -0.39, 0.39, 0.92) * w / 1930.0 + 0.53).b;
        float f3 = texture2D(tNoise, mat2(0.28, 0.96, -0.96, 0.28) * w / 311.0 + 0.71).r;
        float a = mix(texture2D(tNoise, w / 61.0).r, f1 * 0.6 + f3 * 0.4, far), b = mix(texture2D(tNoise, w / 17.0 + 0.3).g, f3 * 0.55 + f2 * 0.45, far), c = texture2D(tNoise, w / 420.0).b;
        float big = texture2D(tNoise, w / 2900.0 + 0.41).r;
        // Wood: dark olive masses, crowns catching the light, darker hollows.
        float bF = mix(texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w / 53.0).r, b, 1.0 - smoothstep(1.2, 5.0, px));
        bF = mix(bF, f3 * 0.5 + f1 * 0.3 + f2 * 0.2, far);
        float crowns = smoothstep(0.35, 0.7, bF * 0.75 + texture2D(tNoise, w / 6.3).r * 0.45 * (1.0 - smoothstep(0.6, 3.0, px)));
        crowns = mix(crowns, 0.08 + 0.42 * smoothstep(0.3, 0.75, bF), far);
        vec3 forest = mix(vec3(0.03, 0.042, 0.025), vec3(0.105, 0.12, 0.055), crowns);
        forest = mix(forest, forest * vec3(1.25, 1.05, 0.8), smoothstep(0.55, 0.8, c) * 0.7);    // oak and beech stands, warmer
        forest = mix(forest, vec3(0.035, 0.05, 0.04), smoothstep(0.6, 0.85, a) * 0.6);           // pine, bluer and darker
        // Fields: strips and closes in staggered rows, each its own crop, turned with the lie of
        // the land; hedges between the closes.
        float ang = floor(big * 7.0) * 0.45 + 0.3;
        mat2 R = mat2(cos(ang), sin(ang), -sin(ang), cos(ang));
        vec2 p = R * w;
        vec2 sz = vec2(190.0, 80.0);
        float row = floor(p.y / sz.y);
        p.x += h21(vec2(row, 3.0)) * sz.x;
        vec2 cell = floor(p / sz), f = fract(p / sz);
        float hc = h21(cell);
        float strips = 1.0 + floor(hc * 4.0);
        float sx = f.x * strips, sid = floor(sx);
        float hs = h21(cell * 7.13 + sid);
        vec2 em = vec2(min(fract(sx), 1.0 - fract(sx)) * sz.x / strips, min(f.y, 1.0 - f.y) * sz.y);
        float hedgeD = min(min(f.x, 1.0 - f.x) * sz.x, em.y);
        vec3 crop;
        if (hs < 0.18) crop = vec3(0.11, 0.08, 0.055) * (0.85 + 0.3 * smoothstep(-0.2, 0.2, sin(p.y * 3.0) * (1.0 - smoothstep(0.15, 0.5, px))));   // ploughed
        else if (hs < 0.62) crop = mix(vec3(0.085, 0.11, 0.045), vec3(0.14, 0.16, 0.065), a);         // pasture
        else if (hs < 0.72) crop = vec3(0.24, 0.19, 0.09) * (0.9 + 0.2 * b);                         // ripe corn
        else if (hs < 0.82) crop = vec3(0.17, 0.16, 0.08) * (0.9 + 0.2 * b);                         // stubble, hay
        else crop = mix(vec3(0.11, 0.12, 0.05), vec3(0.16, 0.14, 0.07), b);                          // fallow, weedy
        crop *= 0.85 + 0.3 * h21(cell * 3.7 + sid * 1.3);
        crop = mix(crop, crop * 1.18, (1.0 - smoothstep(0.0, 1.5, em.x)) * 0.5);                    // the balk between strips
        float hedge = 1.0 - smoothstep(1.5, 3.5 + px * 0.6, hedgeD);
        hedge *= step(0.25, h21(floor(p / 23.0) + cell));                                            // gaps in the hedges
        crop = mix(crop, vec3(0.04, 0.055, 0.03), hedge * 0.9);
        // Wood or field, with a broken edge.
        // (The edge noise fades with distance as the mipmapped near terms used to, so the
        // painted wood stays where the impostor trees stand.)
        float aM = texture2D(tNoise, vec2(0.5), 16.0).r, bM = texture2D(tNoise, vec2(0.5), 16.0).g;   // what the near terms average to
        float wk = smoothstep(0.35, 0.65, vWood + mix((b - 0.5) * 0.5 + (a - 0.5) * 0.3, (bM - 0.5) * 0.5 + (aM - 0.5) * 0.3 + (f3 - 0.5) * 0.12, far));
        vec3 col = mix(crop, forest, wk); gWk = wk;
        // Bare earth and scree where the ground is steep.
        col = mix(col, vec3(0.24, 0.22, 0.19) * (0.8 + 0.4 * a), smoothstep(0.78, 0.6, normalize(vN).y) * 0.7);
        diffuseColor.rgb = col;
        // Shadows of the clouds drifting over the low country.
        vec2 cw = vW.xz / 2300.0 + vec2(uTime * 0.0028, uTime * 0.0011);
        float cl = smoothstep(0.5, 0.68, texture2D(tNoise, cw).r * 0.62 + texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * cw * 2.7 + 0.37).g * 0.38);
        diffuseColor.rgb *= 1.0 - cl * 0.42 * uCloudSh * (1.0 - smoothstep(-60.0, -20.0, vW.y));
      }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {
        float pxw = length(fwidth(vW.xz)), fine = 1.0 - smoothstep(1.2, 5.0, pxw);
        float hb = (texture2D(tNoise, vW.xz / 17.0 + 0.3).g * 0.7 * fine + texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * vW.xz / 53.0).r * 0.6) * 9.0 * gWk * (1.0 - smoothstep(1.2, 5.0, pxw));
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx);
        float det = dot(sx, R1);
        vec3 grad = sign(det) * (dFdx(hb) * R1 + dFdy(hb) * R2);
        normal = normalize(abs(det) * normal - grad);
      }`)};let M=new Ye(g,b);M.receiveShadow=!1,r.add(M);let y=[];{let C=sn(55),D=t?3e3:9e3;for(let S=0;S<D*4&&y.length<D;S++){let _=C()*Math.PI*2,A=o+20+Math.pow(C(),1.8)*950,K=Math.cos(_)*A,k=Math.sin(_)*A;u(K,k)<.55+C()*.3||y.push([K,k,7+C()*7])}for(let S=0;S<(t?120:360);S++){let _=C()*Math.PI*2,A=o+200+C()*900,K=Math.cos(_)*A,k=Math.sin(_)*A;u(K,k)>.3||y.push([K,k,8+C()*6])}}{let C=[];for(let k=0;k<=360;k++){let j=k/360*Math.PI*2,G=h(j);C.push([Math.cos(j)*G,Math.sin(j)*G])}let S=[];for(let k=0;k<C.length-1;k++){let[j,G]=C[k],[L,tt]=C[k+1],E=Math.hypot(L-j,tt-G),J=-(tt-G)/E,ot=(L-j)/E,rt=14*(.8+.4*Math.sin(k*.37)),Tt=14*(.8+.4*Math.sin((k+1)*.37)),Ut=d(j,G)+3,ct=d(L,tt)+3,q=[[j-J*rt,G-ot*rt,Ut],[j+J*rt,G+ot*rt,Ut],[L+J*Tt,tt+ot*Tt,ct],[L-J*Tt,tt-ot*Tt,ct]];for(let ft of[0,2,1,0,3,2])S.push(q[ft][0],q[ft][2],-q[ft][1])}let _=new je;_.setAttribute("position",new Le(S,3));let A=new Float32Array(S.length);for(let k=1;k<A.length;k+=3)A[k]=1;_.setAttribute("normal",new ln(A,3));let K=new cn({color:1713190,roughness:.06,metalness:0,envMapIntensity:2.2,side:pn});r.add(new Ye(_,K))}let I={tNoise:{value:e},uTime:n.uTime,uColor:{value:new Ce(14208962)},uFog:{value:1},uR0:{value:o}},T=new vn({uniforms:I,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1900.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 700.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w), ang = atan(-w.y, w.x);
        float riv = uR0 * 2.1 + sin(ang * 3.0) * 160.0 + sin(ang * 7.0 + 1.3) * 70.0;
        float valley = exp(-pow((r - riv) / 520.0, 2.0));
        float a = smoothstep(0.32, 0.8, n) * (0.25 + 0.75 * valley) * smoothstep(uR0 * 1.02, uR0 * 1.4, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.18 * uFog);
      }`});for(let C of[s-55,s-25]){let D=new Ye(new fr(o,a*.95,96,1),T);D.rotation.x=-Math.PI/2,D.position.y=C,D.renderOrder=2,r.add(D)}return{group:r,height:d,trees:y,mist:I}}var $t=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},si=(i,t,e)=>Math.max(t,Math.min(e,i)),xr=(i,t,e)=>i+(t-i)*e,Ai=i=>i*Math.PI/180,vi=0,qt=(i,t,e)=>[i,e+vi,-t],jt=(i,t=1)=>{let e=new Ce(i);return[e.r*t,e.g*t,e.b*t]},Ay=(i,t,e)=>[xr(i[0],t[0],e),xr(i[1],t[1],e),xr(i[2],t[2],e)],xe=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],yi=i=>{let t=0;for(let e=0;e<i.length-1;e++)t+=i[e][0]*i[e+1][1]-i[e+1][0]*i[e][1];return t/2},wo=i=>{let t=0,e=0,n=i.length-1;for(let s=0;s<n;s++)t+=i[s][0],e+=i[s][1];return[t/n,e/n]},Ry={clay:"town-clay.jpg",clayN:"town-clay-n.jpg",slate:"town-slate.jpg",slateN:"town-slate-n.jpg",road:"town-road.jpg",yard:"town-yard.jpg",grass:"town-grass.jpg",meadow:"town-meadow.jpg",stone:"town-stone.jpg",wood:"town-wood.jpg",plaster:"plaster.jpg"};function n0(i=""){let t={};return Promise.all(Object.entries(Ry).map(([e,n])=>new Promise(s=>{let r=new Image;r.onload=()=>{t[e]=r,s()},r.onerror=()=>s(),r.src=i+n}))).then(()=>t)}var Ni={sun:16765858,sunPower:3.6,elevation:22,sky:11056320,horizon:15912856,below:6114102,envPower:.62,fog:13217416,fogDensity:.0011};function Cy(i,t=[0,0]){if(Number.isInteger(i.landmark)&&i.walls[i.landmark])return Math.floor(i.walls[i.landmark].g/64);let e=new Map,n=new Set;for(let o of i.walls){let a=Math.floor(o.g/64);e.has(a)||e.set(a,{pts:[],A:0});let l=e.get(a);l.pts.push(...o.p.slice(0,-1)),l.A+=Math.abs(yi(o.p));for(let c=0;c<o.p.length-1;c++)qn(t[0],t[1],...o.p[c],...o.p[c+1])<10&&n.add(a)}let s=-1,r=-1;for(let[o,a]of e){if(a.A<180||n.has(o))continue;let l=as(a.pts,a.A);if(!l||l.fill<.6||l.a>32||l.b<4)continue;let c=Math.hypot(l.c[0]-t[0],l.c[1]-t[1]),h=Math.min(a.A,600)*Math.exp(-c/70)*(.8+.4*$t(o*1.37+.2));h>r&&(r=h,s=o)}return s}function Qd(i,t){let e=[],n=0;for(let s of i.walls)Math.floor(s.g/64)===t&&(e.push(...s.p.slice(0,-1)),n+=Math.abs(yi(s.p)));return e.length?as(e,n):null}function Py(i,{exaggerate:t=1,area:e=null}={}){let n=i.height,s=i.half,r=2,o=Math.ceil(2*s/r)+1,a=new Float32Array(o*o),l=(p,v,g,m)=>{g=si(g,0,v-1.001),m=si(m,0,v-1.001);let b=Math.floor(g),M=Math.floor(m),y=g-b,I=m-M,T=M*v+b;return(p[T]*(1-y)+p[T+1]*y)*(1-I)+(p[T+v]*(1-y)+p[T+v+1]*y)*I},c=()=>0;if(n){let p=n.n,v=n.step,g=new Float32Array(p*p),m=new Float32Array(p*p);for(let M=0;M<p*p;M++)g[M]=n.min+n.d[M]*n.q;for(let M=0;M<2;M++){for(let y=0;y<p;y++)for(let I=0;I<p;I++){let T=0,C=0;for(let D=-1;D<=1;D++)for(let S=-1;S<=1;S++){let _=I+S,A=y+D;_>=0&&A>=0&&_<p&&A<p&&(T+=g[A*p+_],C++)}m[y*p+I]=T/C}[g,m]=[m,g]}let b=l(g,p,(p-1)/2,(p-1)/2);c=(M,y)=>(l(g,p,(M+s)/v,(y+s)/v)-b)*t}let h=(p,v,g,m)=>{for(let b=0;b<p.length-1;b++){let[M,y]=p[b],[I,T]=p[b+1],C=v/2+m,D=Math.max(0,Math.floor((Math.min(M,I)-C+s)/r)),S=Math.min(o-1,Math.ceil((Math.max(M,I)+C+s)/r)),_=Math.max(0,Math.floor((Math.min(y,T)-C+s)/r)),A=Math.min(o-1,Math.ceil((Math.max(y,T)+C+s)/r));for(let K=_;K<=A;K++)for(let k=D;k<=S;k++){let j=qn(-s+k*r,-s+K*r,M,y,I,T);if(j>=C)continue;let G=j<v/2?1:1-(j-v/2)/m,L=G*G*(3-2*G),tt=K*o+k;g*L>a[tt]&&(a[tt]=g*L)}}};for(let p of i.waterLines||[])h(p.p,p.w+1,1.5,6);for(let p of[...i.water||[],...i.pools||[]])for(let v of p){h(v,1,.9,3);let g=1e9,m=1e9,b=-1e9,M=-1e9;for(let[y,I]of v)g=Math.min(g,y),b=Math.max(b,y),m=Math.min(m,I),M=Math.max(M,I);for(let y=m;y<=M;y+=r)for(let I=g;I<=b;I+=r)if(ha(v,I,y)){let T=Math.round((y+s)/r)*o+Math.round((I+s)/r);T>=0&&T<a.length&&(a[T]=Math.max(a[T],1.2))}}for(let p of i.lines)p.k!=="trail"&&h(p.p,p.w,.12,1.5);let d=(p,v)=>c(p,v)-l(a,o,(p+s)/r,(v+s)/r);if(!e)return{at:d,flat:!n};let u=1e9;for(let p=0;p<e.length;p++)u=Math.min(u,qn(0,0,...e[p],...e[(p+1)%e.length]));return{at:(p,v)=>{let g=d(p,v);if(Math.hypot(p,v)<u-8)return g;let m=Eu(e,p,v);if(m>-5)return g;let b=Math.sin(p*.031+v*.017)*Math.sin(v*.027-p*.013),M=(gr(p*.06+1,v*.055+2)-.5)*2,y=Math.max(0,-m-5+b*10+M*4),I=Math.min(1,y/60),T=Math.sin(p*.0041+v*.0027)*.9+Math.sin(v*.011-p*.007)*.35,C=Fl(.55,.85,Math.sin(p*.057+v*.021+b*2)*Math.sin(v*.049-p*.033)*.5+.5),D=I*5+T+M*.3,S=D-Math.floor(D),_=(Math.floor(D)-T+xr(Fl(.5,1,S),S,C))/5,A=si(_*.7+I*.3,0,1),K=Fl(0,.08,I)*A,k=((gr(p*.045+v*.012,v*.05-p*.01)-.5)*1.6+(gr(p*.17+3.1,v*.15-p*.06)-.5)*.9+(gr(p*.43-v*.2,v*.39+5.7)-.5)*.4)*6;return g-K*(150+k*2)-Math.min(y,4)*.6+k*K-Math.min(140,Math.max(0,y-58)*1.5)},flat:!n,floor:-150}}function gr(i,t){let e=(c,h)=>{let d=Math.sin(c*127.1+h*311.7)*43758.5453;return d-Math.floor(d)},n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o);return(e(n,s)*(1-a)+e(n+1,s)*a)*(1-l)+(e(n,s+1)*(1-a)+e(n+1,s+1)*a)*l}var Fl=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function ls(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function cs(i,{repeat:t=!0,srgb:e=!0,aniso:n=8}={}){let s=i instanceof HTMLCanvasElement?new xi(i):new Vn(i);return e&&(s.colorSpace=wn),t&&(s.wrapS=s.wrapT=Hs),s.anisotropy=n,s.needsUpdate=!0,s}function Iy(i=256,t=9){let e=ls(i),n=e.getContext("2d"),s=n.createImageData(i,i),r=sn(t),o=l=>{let c=new Float32Array(l*l);for(let h=0;h<c.length;h++)c[h]=r();return(h,d)=>{let u=h/i*l,f=d/i*l,p=Math.floor(u),v=Math.floor(f),g=u-p,m=f-v,b=(I,T)=>c[(T%l+l)%l*l+(I%l+l)%l],M=g*g*(3-2*g),y=m*m*(3-2*m);return xr(xr(b(p,v),b(p+1,v),M),xr(b(p,v+1),b(p+1,v+1),M),y)}},a=[[o(4),o(8),o(16)],[o(8),o(16),o(32)],[o(16),o(32),o(64)]];for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(l*i+c)*4;for(let d=0;d<3;d++){let[u,f,p]=a[d];s.data[h+d]=si((u(c,l)*.55+f(c,l)*.3+p(c,l)*.15)*255,0,255)}s.data[h+3]=255}return n.putImageData(s,0,0),e}var Dy=(()=>{let t=(n,s,r,o,a={})=>({x:n/512,y:1-s/512,w:r/512,h:o/512,...a}),e=(n,s,r)=>({x:n/512,y:r/2/512,w:s/512,h:r/512,door:!0});return{timber:[t(66,88,48,56),t(320,88,48,56),t(192,214,44,46),t(448,214,44,46),t(66,344,48,56),t(448,344,48,56),e(260,46,150)],stone:[t(128,110,34,64,{arch:!0}),t(384,110,34,64,{arch:!0}),t(100,370,34,64,{arch:!0}),e(330,52,150)],plank:[t(150,100,40,40),t(400,110,40,40),t(120,360,40,40),e(330,60,160)]}})();function Ly(i,t){let s=ls(512,512),r=s.getContext("2d"),o=sn(i.length*7+3),a=(u,f,p,v=1)=>{if(u){r.globalAlpha=v;for(let g=0;g<512;g+=p)for(let m=0;m<512;m+=f)r.drawImage(u,m,g,f,p);r.globalAlpha=1}},l=[],c=(u,f,p,v,g=!1)=>{if(r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-p/2-4,f-v/2-4,p+8,v+8),r.fillStyle="#0e0c0b",r.beginPath(),g?(r.moveTo(u-p/2,f+v/2),r.lineTo(u-p/2,f-v/2+p/2),r.arc(u,f-v/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,f+v/2)):r.rect(u-p/2,f-v/2,p,v),r.fill(),r.fillStyle="rgba(70,52,36,0.9)",r.fillRect(u-1.5,f-v/2,3,v),r.fillRect(u-p/2,f-1.5,p,3),r.fillStyle="rgba(150,140,120,0.55)",r.fillRect(u-p/2-6,f+v/2+2,p+12,5),!g&&o()<.7){let m=["#3f5a4a","#5a3f30","#44505e","#6a5a3a","#4a3a2a"][Math.floor(o()*5)];r.fillStyle=m,r.fillRect(u-p/2-4-p*.48,f-v/2-2,p*.46,v+4),r.fillRect(u+p/2+4,f-v/2-2,p*.46,v+4),r.fillStyle="rgba(0,0,0,0.25)";for(let b of[u-p/2-4-p*.48,u+p/2+4])for(let M=1;M<4;M++)r.fillRect(b,f-v/2+M*v/4,p*.46,2)}l.push([u,f,p,v,g])},h=(u,f,p)=>{r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-f/2-4,512-p-4,f+8,p+4),r.fillStyle="#4a3424",r.fillRect(u-f/2,512-p,f,p),r.fillStyle="rgba(0,0,0,0.3)";for(let v=1;v<4;v++)r.fillRect(u-f/2+v*f/4,512-p,2,p);r.fillStyle="#1c1814",r.fillRect(u+f/4,512-p/2,4,4)};if(i==="timber"){r.fillStyle="#e9e2d2",r.fillRect(0,0,512,512),a(t.plaster,256,256,.75);for(let f=0;f<1800;f++)r.fillStyle=`rgba(${80+o()*50},${62+o()*40},${40+o()*30},${o()*.08})`,r.fillRect(o()*512,o()*512,3+o()*30,2+o()*12);let u=(f,p,v,g,m)=>{r.strokeStyle="#2e2219",r.lineWidth=m,r.beginPath(),r.moveTo(f,p),r.lineTo(v,g),r.stroke()};for(let f of[0,256]){for(let v of[5,128,256,384,507])u(v,f,v,f+256,10);u(0,f+5,512,f+5,11),u(0,f+168,512,f+168,9),u(0,f+251,512,f+251,11);let p=f?1:-1;for(let[v,g]of[[5,128],[256,384]])u(p>0?v:g,f+168,p>0?g:v,f+8,7);for(let[v,g]of[[128,256],[507,384]])u(v,f+168,g,f+8,7)}t.wood&&(r.save(),r.globalCompositeOperation="multiply",r.globalAlpha=.35,a(t.wood,128,128),r.restore()),c(66,88,48,56),c(320,88,48,56),c(192,214,44,46),c(448,214,44,46),c(66,344,48,56),c(448,344,48,56),h(260,46,150)}else if(i==="stone")r.fillStyle="#b8ab98",r.fillRect(0,0,512,512),a(t.stone,256,256),c(128,110,34,64,!0),c(384,110,34,64,!0),c(100,370,34,64,!0),h(330,52,150);else{if(r.fillStyle="#7a6650",r.fillRect(0,0,512,512),t.wood){r.save(),r.translate(512,0),r.rotate(Math.PI/2);for(let u=0;u<512;u+=256)for(let f=0;f<768;f+=256)r.drawImage(t.wood,f-128,u,256,256);r.restore()}r.fillStyle="rgba(255,235,200,0.16)",r.fillRect(0,0,512,512),c(150,100,40,40),c(400,110,40,40),c(120,360,40,40),h(330,60,160)}for(let u=0;u<120;u++){let f=o()*512,p=4+o()*26,v=o()<.5?0:256,g=r.createLinearGradient(0,v,0,v+60+o()*120);g.addColorStop(0,`rgba(40,30,20,${.08+o()*.15})`),g.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=g,r.fillRect(f,v,p,200)}let d=r.createLinearGradient(0,422,0,512);d.addColorStop(0,"rgba(40,32,22,0)"),d.addColorStop(1,"rgba(40,32,22,0.35)"),r.fillStyle=d,r.fillRect(0,422,512,90),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="rgba(0,0,0,0.55)";for(let[u,f,p,v,g]of l)r.beginPath(),g?(r.moveTo(u-p/2,f+v/2),r.lineTo(u-p/2,f-v/2+p/2),r.arc(u,f-v/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,f+v/2)):r.rect(u-p/2+2,f-v/2+2,p-4,v-4),r.fill();return r.restore(),s}function Uy(i){let t=ls(256),e=t.getContext("2d");return e.fillStyle="#6a5440",e.fillRect(0,0,256,256),i.wood&&e.drawImage(i.wood,0,0,256,256),t}function Ny(i,t){let s=ls(256,128),r=s.getContext("2d"),o=h=>`#${new Ce(h).getHexString()}`,a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,o(Ni.sky)),a.addColorStop(.42,o(14206632)),a.addColorStop(.5,o(Ni.horizon)),a.addColorStop(.52,o(9074008)),a.addColorStop(1,o(Ni.below)),r.fillStyle=a,r.fillRect(0,0,256,128);let l=((-i+90)/360%1+1)%1,c=.5-t/180;for(let h of[-256,0,256]){let d=r.createRadialGradient(l*256+h,c*128,0,l*256+h,c*128,56.32);d.addColorStop(0,"rgba(255,236,190,1)"),d.addColorStop(.08,"rgba(255,214,150,0.85)"),d.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=d,r.fillRect(0,0,256,128)}return s}var Bl=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}get count(){return this.pos.length/9}tri(t,e,n,s,r,o,a,l,c=l,h=l){let d=e[0]-t[0],u=e[1]-t[1],f=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2],m=u*g-f*v,b=f*p-d*g,M=d*v-u*p;if(!s){let y=Math.hypot(m,b,M)||1;s=[m/y,b/y,M/y],s[1]<-.01&&(s=s.map(I=>-I))}m*s[0]+b*s[1]+M*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,d=h,u=h,f=h){this.tri(t,e,n,r,o,a,l,h,d,u),this.tri(t,n,s,r,o,l,c,h,u,f)}box(t,e,n,s,r,o,a,l,c=l,h=1){let d=Math.cos(a),u=Math.sin(a),f=-u,p=d,v=(m,b,M)=>qt(t+d*m+f*b,e+u*m+p*b,M),g=[[-r,-o],[r,-o],[r,o],[-r,o]];for(let m=0;m<4;m++){let[b,M]=g[m],[y,I]=g[(m+1)%4],T=(b+y)/2,C=(M+I)/2,D=Math.hypot(T,C),S=[(d*T+f*C)/D,0,-(u*T+p*C)/D],_=Math.hypot(y-b,I-M)/h,A=(s-n)/h;this.quad(v(b,M,n),v(y,I,n),v(y,I,s),v(b,M,s),S,[0,0],[_,0],[_,A],[0,A],xe(l,.8),xe(l,.8),l,l)}this.quad(v(-r,-o,s),v(r,-o,s),v(r,o,s),v(-r,o,s),[0,1,0],[0,0],[2*r/h,0],[2*r/h,2*o/h],[0,2*o/h],c)}geometry(){let t=new je;return t.setAttribute("position",new Le(this.pos,3)),t.setAttribute("normal",new Le(this.nor,3)),t.setAttribute("uv",new Le(this.uv,2)),t.setAttribute("color",new Le(this.col,3)),t}mesh(t){let e=new Ye(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},Fy=["#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;`],Su=["#include <project_vertex>",`#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
    vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
    vWorld = (modelMatrix * wp).xyz; vWorldN = normalize(mat3(modelMatrix) * wn); }`];function So(i,t,e,n){return i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace(...Fy).replace(Su[0],i.isMeshBasicMaterial?Su[1].replace("objectNormal","vec3(0.0, 1.0, 0.0)"):Su[1]),e.vhead&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+e.vhead)),e.vertex&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.vertex)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;
`+(e.head||""));for(let[r,o]of Object.entries(e))r==="head"||r==="vhead"||r==="vertex"||(r[0]==="="?s.fragmentShader=s.fragmentShader.replace(`#include <${r.slice(1)}>`,o):s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,`#include <${r}>
${o}`))},i}var i0=`
  vec4 noTile(sampler2D t, vec2 uv, vec2 w, float scale) {
    float k = texture2D(tNoise, w / scale).r * 8.0;
    float i = floor(k), f = fract(k);
    vec2 oa = sin(vec2(3.0, 7.0) * i), ob = sin(vec2(3.0, 7.0) * (i + 1.0));
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec4 a = textureGrad(t, uv + oa, dx, dy), b = textureGrad(t, uv + ob, dx, dy);
    return mix(a, b, smoothstep(0.2, 0.8, f - 0.1 * dot(a.rgb - b.rgb, vec3(1.0))));
  }`;function mr(i,t,{roof:e=!1,tiles:n=8,key:s,windows:r=!1,U:o={},noTile:a=!1}){return So(i,{tNoise:{value:t},...o},{head:"uniform sampler2D tNoise; uniform float uNight, uWet; float gWin; float gThatch = 0.0;"+i0,[a?"=map_fragment":"map_fragment"]:(a?`
      #ifdef USE_MAP
        vec4 sampledDiffuseColor = noTile(map, vMapUv, vWorld.xz + vWorld.y, 41.0);
        diffuseColor *= sampledDiffuseColor;
      #endif
      `:"")+`{
      float n1 = texture2D(tNoise, vWorld.xz / 29.0 + vWorld.y / 53.0).r;
      float n2 = texture2D(tNoise, vWorld.xz / 6.1 + vec2(vWorld.y / 9.0, 0.0)).g;
      float n3 = texture2D(tNoise, vWorld.xz / 1.7 + vec2(0.0, vWorld.y / 2.3)).b;
      float grime = smoothstep(0.38, 0.8, n1 * 0.65 + n2 * 0.45 + n3 * 0.1);
      diffuseColor.rgb *= mix(vec3(1.0), vec3(0.6, 0.55, 0.48), grime * ${e?"0.55":"0.6"});
      gWin = 0.0;
      ${r?`
      #ifdef USE_MAP
      gWin = 1.0 - texture2D(map, vMapUv).a;
      #endif`:""}
      ${e?`
      #ifdef USE_MAP
      vec2 tc = floor(vMapUv * ${n.toFixed(1)});
      float th = fract(sin(dot(tc, vec2(12.9898, 78.233))) * 43758.5453);
      diffuseColor.rgb *= 0.74 + 0.46 * th;
      // A few replaced tiles, brighter and redder; a few missing, dark.
      float odd = fract(sin(dot(tc, vec2(39.3468, 11.135))) * 43758.5453);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 1.05, 0.85), step(0.985, odd));
      diffuseColor.rgb *= 1.0 - 0.75 * step(0.996, odd);
      #endif
      // Patches of relaid roof: newer, cleaner tiles in blocks.
      float relaid = smoothstep(0.7, 0.74, texture2D(tNoise, floor(vWorld.xz / 1.6) / 37.0 + vec2(vWorld.y * 0.01, 0.0)).r);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, 1.0, 0.94), relaid * 0.8);
      // Moss gathers on the shaded north slopes and low on the roof.
      float moss = smoothstep(0.56, 0.82, n2 * 0.7 + n3 * 0.35 + n1 * 0.2 + smoothstep(0.0, 0.6, -vWorldN.z) * 0.18);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.052, 0.022) * (0.7 + n3 * 0.6), moss * 0.45);
      // Lichen: pale grey-gold spots; rain streaks running down the slope.
      // (Small spots a hand across, gathered where a larger term allows, not big pale blotches.)
      float lich = smoothstep(0.7, 0.78, texture2D(tNoise, vWorld.xz / 0.42 + vWorld.y * 0.13).g) * smoothstep(0.45, 0.65, n2);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.16, 0.12), lich * 0.35);
      #ifdef USE_MAP
      // (Offset per roof face, not by height: a height offset shears the streaks into long
      // diagonal stripes across the slope.)
      float runR = texture2D(tNoise, vec2(vMapUv.x * 0.9, vMapUv.y * 0.04) + vec2(vWorldN.x * 3.1 + vWorldN.z * 1.7, vWorldN.z * 0.9)).r;
      diffuseColor.rgb *= mix(1.05, 0.78, smoothstep(0.48, 0.7, runR) * smoothstep(0.3, 0.6, n1 + n2 * 0.4));
      #endif
      float soot = smoothstep(0.7, 0.95, n1 * 0.6 + n2 * 0.5);
      diffuseColor.rgb *= 1.0 - soot * 0.35;
      // From far up the fine wear averages into a dull dark mass: lift and vary roofs with
      // distance (per roof face), so streets of roofs still read from the whole-plateau view.
      { float fd = smoothstep(220.0, 900.0, distance(vWorld, cameraPosition));
        float fv = fract(sin(dot(floor(vWorld.xz / 7.0), vec2(41.3, 17.9))) * 4375.85);
        diffuseColor.rgb *= 1.0 + fd * (0.35 + 0.3 * fv); }`:`
      diffuseColor.rgb *= mix(0.86, 1.08, n3);`}
      diffuseColor.rgb *= 1.0 - uWet * ${e?"0.3":"0.18"};
    }`,...e?{color_fragment:`
      #if defined(USE_COLOR) && defined(USE_MAP)
      gThatch = step(5.0, vColor.r);
      ${s==="slate"?`
      // Slate is dark and cool, whatever the warm light does to it.
      { float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(vec3(l) * vec3(0.78, 0.85, 1.0), diffuseColor.rgb, 0.25) * 0.62; }`:""}
      if (gThatch > 0.5) {
        // Thatch: long straw laid in courses, golden-grey when fresh, grey-brown with age,
        // re-laid patches, moss and rot low on the roof, a thick dark edge at the eave.
        vec2 tu = vMapUv * 2.2;
        float fw = fwidth(tu.y);
        float strand = texture2D(tNoise, vec2(tu.x * 1.7, tu.y * 0.08) + vWorld.xz * 0.01).r;
        float course = mix(smoothstep(0.0, 0.3, fract(tu.y / 0.42)), 0.85, smoothstep(0.05, 0.2, fw));
        float age = texture2D(tNoise, vWorld.xz / 27.0 + 0.4).g;
        vec3 th = mix(vec3(0.2, 0.15, 0.09), vec3(0.095, 0.083, 0.064), smoothstep(0.36, 0.62, age));
        th *= (0.72 + 0.5 * strand) * mix(0.8, 1.0, course);
        // Rain has run down it in dark streaks; the straw lies in long combed bands.
        float runs = texture2D(tNoise, vec2(tu.x * 0.45, tu.y * 0.035) + vColor.g).g, runs2 = texture2D(tNoise, vec2(tu.x * 0.11, tu.y * 0.012) + vColor.g * 3.0).r;
        th *= mix(1.15, 0.6, smoothstep(0.42, 0.68, runs)) * mix(1.15, 0.55, smoothstep(0.4, 0.7, runs2));
        th *= 0.86 + 0.28 * texture2D(tNoise, vWorld.xz / 2.9 + vWorld.y * 0.1).r;
        th *= 0.88 + 0.24 * texture2D(tNoise, vec2(tu.x * 0.12, tu.y * 0.6) + 0.3).b;
        // Close up: single straws and bundles running down the slope, each course of bundles
        // ending in a shaded butt edge. (Faded to their mean where they would shimmer.)
        { float sx = tu.x * 130.0 + texture2D(tNoise, vec2(tu.x * 0.4, tu.y * 0.06)).r * 24.0;
          float cid = floor(tu.y / 0.42), sh = fract(sin(floor(sx) * 91.3 + cid * 17.1) * 43758.5);
          float bx = tu.x * 24.0 + texture2D(tNoise, vec2(tu.x * 0.2, tu.y * 0.03) + 0.5).g * 6.0, bh = fract(sin(floor(bx) * 37.7 + cid * 5.3) * 43758.5);
          float fine = 1.0 - smoothstep(0.25, 0.8, fwidth(sx));
          float cf = fract(tu.y / 0.42);
          float butt = smoothstep(0.0, 0.12, cf) * (0.8 + 0.2 * smoothstep(0.6, 1.0, cf));
          th *= mix(1.0, (0.72 + 0.56 * sh) * (0.85 + 0.3 * bh) * mix(0.55, 1.0, butt), fine); }
        float pn = texture2D(tNoise, vWorld.xz / 8.0 + vec2(0.2, vWorld.y * 0.05)).b;
        th = mix(th, th * vec3(1.35, 1.25, 1.05), smoothstep(0.6, 0.85, pn) * 0.5);
        float lowR = 1.0 - smoothstep(0.0, 2.8, tu.y);
        float mossT = smoothstep(0.5, 0.95, texture2D(tNoise, vWorld.xz / 3.7).g * 0.8 + texture2D(tNoise, vWorld.xz / 0.9).b * 0.2 + lowR * 0.3);
        th = mix(th, vec3(0.05, 0.058, 0.025), mossT * 0.4);
        th *= mix(0.55, 1.0, smoothstep(0.0, 0.5, tu.y));
        diffuseColor.rgb = th * vColor.g * (1.0 - uWet * 0.3);
      }
      #endif`,normal_fragment_maps:"if (gThatch > 0.5) normal = normalize(mix(normal, nonPerturbedNormal, 0.9));",roughnessmap_fragment:"roughnessFactor *= 1.0 - uWet * 0.45; roughnessFactor = mix(roughnessFactor, 0.97, gThatch);"}:{roughnessmap_fragment:"roughnessFactor *= 1.0 - uWet * 0.45;"},emissivemap_fragment:r?`{
      vec2 cell = floor(vMapUv * vec2(4.0, 2.0)) + floor(vWorld.xz / 5.0);
      float on = step(0.35, fract(sin(dot(cell, vec2(17.1, 91.7))) * 43758.5453));
      totalEmissiveRadiance += vec3(1.0, 0.58, 0.24) * smoothstep(0.2, 0.5, gWin) * on * uNight * 2.6;
    }`:""},s+(a?"-nt":"")+(r?"-w":""))}function By(i,t){let e=t||i.boundary;if(e&&e.length>2)return yi([...e,e[0]])<0?[...e].reverse():e.slice();let n=i.half-58,s=4.2,r=[];for(let o=0;o<112;o++){let a=o/112*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=n/Math.pow(Math.abs(l)**s+Math.abs(c)**s,1/s);r.push([Math.round(l*h*10)/10,Math.round(c*h*10)/10])}return r}function Eu(i,t,e){let n=1e9,s=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[r],[c,h]=i[o];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s),n=Math.min(n,qn(t,e,a,l,c,h))}return s?n:-n}function Oy(i,t={},e=[]){let n=[],s=(i.waterLines||[]).map(u=>({...u})),r=[...i.water||[]],o=(u,f)=>{let p=t[f];if(!p?.del){if(p?.k==="water"){s.push({p:u.p,w:Math.max(2.5,(p.w??u.w)*.7),i:f});return}n.push({...u,w:p?.w??u.w,i:f})}};i.lines.forEach(o),e.forEach((u,f)=>{!u?.p||u.p.length<2||(u.k==="road"?o({k:"road",w:u.w||5,p:u.p,drawn:f},`d${f}`):u.k==="river"?s.push({p:u.p,w:u.w||6,i:`d${f}`,drawn:f}):u.k==="lake"&&u.p.length>2&&r.push([[...u.p,u.p[0]]]))});let a=n.filter(u=>u.k!=="trail").map(u=>{let f=1e9,p=1e9,v=-1e9,g=-1e9;for(let[m,b]of u.p)f=Math.min(f,m),v=Math.max(v,m),p=Math.min(p,b),g=Math.max(g,b);return{l:u,x0:f,y0:p,x1:v,y1:g,m:u.w/2+8}}),l=u=>{let f=0,p=0;for(let v=1;v<u.p.length;v++){let[g,m]=u.p[v-1],[b,M]=u.p[v],y=Math.max(1,Math.ceil(Math.hypot(b-g,M-m)/3));for(let I=0;I<y;I++){let T=g+(b-g)*I/y,C=m+(M-m)*I/y;f++,a.some(D=>T>D.x0-D.m&&T<D.x1+D.m&&C>D.y0-D.m&&C<D.y1+D.m&&D.l.p.some((S,_)=>_>0&&qn(T,C,...D.l.p[_-1],...S)<D.m))&&p++}}return f>0&&p/f>.7},c=n.filter(u=>u.k!=="trail"||u.drawn!==void 0||!l(u)),h=u=>{let f=u.slice(0,-1);for(let p=0;p<2;p++){let v=[];for(let g=0;g<f.length;g++){let m=f[g],b=f[(g+1)%f.length];v.push([m[0]*.75+b[0]*.25,m[1]*.75+b[1]*.25],[m[0]*.25+b[0]*.75,m[1]*.25+b[1]*.75])}f=v}return[...f,f[0]]},d=(i.pools||[]).map(u=>[h(u[0]),...u.slice(1)]);return{...i,lines:c,waterLines:s,water:r,pools:d}}function s0(i,t={}){let e=t.art||{},n=t.tier==="phone",s=!n,r=t.edits||{},o=Oy(i,r.roads,r.drawn),a=o.half,l=new Mn,c=sn(21),h=By(o,t.boundary),d=Py(o,{exaggerate:t.exaggerate??1,area:h}),u=d.at,f=(x,R,F=0)=>Eu(h,x,R)>F,p=t.landmark??Cy(o,t.centre||[0,0]),v=t.sunAzimuth??235,g=t.sunElevation??Ni.elevation,m=new ut(Math.sin(Ai(v))*Math.cos(Ai(g)),Math.sin(Ai(g)),-Math.cos(Ai(v))*Math.cos(Ai(g))).normalize(),b={buildings:0,trees:0,clutter:0,infill:0,types:{}},M=cs(Iy(),{srgb:!1,aniso:1}),y=new ii(a),I=new ii(a),T=[],C=[],D=[],S=[],_=[],A=[],K=new ii(a);for(let x of o.wood)K.fill(x);{let x=new ii(a);x.fill([h]);for(let R=0;R<y.d.length;R++)x.d[R]||(y.d[R]=1);y.stroke(h,11,!0)}let k=(x,R=!0)=>e[x]?cs(e[x],{repeat:R}):null,j=x=>e[x]?cs(e[x],{srgb:!1}):null,G={uNight:{value:0},uWet:{value:0},uRain:{value:0},uTime:{value:0},uWind:{value:1},uSkyC:{value:new Ce(9414082)},uCloudSh:{value:1}},L={};for(let x of["timber","stone","plank"])L[x]=mr(new cn({map:cs(Ly(x,e)),vertexColors:!0,roughness:.93}),M,{key:"wall",windows:!0,U:G});let tt={clay:mr(new cn({map:k("clay"),normalMap:j("clayN"),normalScale:new ie(2.4,2.4),vertexColors:!0,roughness:.78}),M,{roof:!0,tiles:8,key:"clay",U:G,noTile:!0}),slate:mr(new cn({map:k("slate"),normalMap:j("slateN"),normalScale:new ie(1.3,1.3),vertexColors:!0,roughness:.7}),M,{roof:!0,tiles:24,key:"slate",U:G,noTile:!0})},E=mr(new cn({map:cs(Uy(e)),vertexColors:!0,roughness:.9}),M,{key:"trim",U:G}),J=mr(new cn({map:k("stone"),vertexColors:!0,roughness:.95}),M,{key:"stone",U:G,noTile:!0}),ot=So(new Bn({vertexColors:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),G,{head:"uniform float uNight;",color_fragment:"diffuseColor.rgb = mix(vec3(0.03, 0.026, 0.022), diffuseColor.rgb * 2.2, uNight) + diffuseColor.rgb * 0.06;"},"glow"),rt=["timber","stone","plank","clay","slate","trim","masonry","glow","detail","near","nearS"],Tt=new Set(["near","nearS"]),Ut=x=>x in L?L[x]:x in tt?tt[x]:x==="trim"||x==="detail"||x==="near"?E:x==="glow"?ot:J,ct=128,q=24,ft=new Map,V=[],at=new Map,Pt=[.035,.03,.026],lt=()=>{let x=Object.fromEntries(rt.map(F=>[F,new Bl])),R=x.glow.tri.bind(x.glow);return x.glow.tri=(F,O,Z,Q,Y,B,vt,H,st,$)=>{R(F,O,Z,Q,Y,B,vt,H,st,$),x.trim.tri(F,O,Z,Q,Y,B,vt,Pt)},x},Ct=(x,R)=>{let F=`${Math.floor(x/ct)}:${Math.floor(R/ct)}`;return ft.has(F)||ft.set(F,lt()),ft.get(F)},P=null,ht=null;function U(x,R,F,O,Z,Q,Y){P=Y||Ct(F,O);let B=u(F,O),vt=B;for(let[H,st]of Q||[]){let $=u(H,st);B=Math.max(B,$),vt=Math.min(vt,$)}return vi=B,ht={id:x,type:R,x:F,y:O,r:Z,z:B,drop:vt-B,T:P,start:rt.map(H=>P[H].pos.length/3)},b.types[R]=(b.types[R]||0)+1,ht}function kt(x={}){let R=Object.assign(ht,x);return R.end=rt.map(F=>R.T[F].pos.length/3),V.push(R),at.set(R.id,R),ht=null,vi=0,R}let _t=6.4,Jt=6.4,Zt=[15853263,15259316,15722972,14468768,15127232,14077368,13615784].map(x=>jt(x,1)),ve=[16777215,15260875,13682876,15786184,13156532].map(x=>jt(x)),ue=[16777215,14206124,12101780,10128508].map(x=>jt(x)),z=[[1.35,1,.82],[1.2,1.02,.9],[1.05,.86,.74],[1.4,1,.74],[.9,.8,.7],[1.25,.92,.78],[.8,.72,.64],[1.15,.78,.6]],w=[[.56,.6,.68],[.46,.5,.57],[.52,.52,.55],[.62,.58,.56],[.4,.44,.5]],dt=(x,R)=>x[Math.floor(R*x.length)%x.length],bt=jt(13486271),At=jt(1183500),Mt=jt(13616046);function ee(x,R,F,O,Z=0,Q={}){let Y=x.length-1,B=yi(x)>0?1:-1,vt=P[F],H=Q.jetty?Math.min(3,R-1.4):0,st=H?t0(x,.42):x,$=Dt=>Dt/Math.max(Jt,R+.1),W=Math.min(0,Q.drop??ht?.drop??0)-.25,nt=(Dt,St,It,Lt,se,ge)=>{let Ft=Z;for(let Rt=0;Rt<Y;Rt++){let[Kt,Ot]=Dt[Rt],[Gt,Wt]=Dt[Rt+1],re=Math.hypot(Gt-Kt,Wt-Ot);if(re<.1)continue;let he=(Wt-Ot)/re*B,ne=-(Gt-Kt)/re*B,Vt=Ft/_t,_e=(Ft+re)/_t;if(vt.quad(qt(Kt,Ot,St),qt(Gt,Wt,St),qt(Gt,Wt,It),qt(Kt,Ot,It),[he,0,-ne],[Vt,$(St)],[_e,$(St)],[_e,$(It)],[Vt,$(It)],Lt,Lt,se,se),F==="timber"&&et(Kt,Ot,(Gt-Kt)/re,(Wt-Ot)/re,he,ne,re,Ft,St,It),ge){let de=F==="stone"?.02:.07,be=F==="stone"?.25:.6;P.masonry.quad(qt(Kt+he*de,Ot+ne*de,W),qt(Gt+he*de,Wt+ne*de,W),qt(Gt+he*de,Wt+ne*de,be),qt(Kt+he*de,Ot+ne*de,be),[he,0,-ne],[Ft/2,W/2],[(Ft+re)/2,W/2],[(Ft+re)/2,be/2],[Ft/2,be/2],jt(6971476),jt(6971476),jt(10523780),jt(10523780));{let Pe=F==="stone"?.08:.1,Re=jt(9076848);P.nearS.quad(qt(Kt,Ot,be),qt(Gt,Wt,be),qt(Gt+he*Pe,Wt+ne*Pe,be),qt(Kt+he*Pe,Ot+ne*Pe,be),[0,1,0],[Ft/2,0],[(Ft+re)/2,0],[(Ft+re)/2,.05],[Ft/2,.05],Re),P.nearS.quad(qt(Kt+he*Pe,Ot+ne*Pe,W+.3),qt(Gt+he*Pe,Wt+ne*Pe,W+.3),qt(Gt+he*Pe,Wt+ne*Pe,be),qt(Kt+he*Pe,Ot+ne*Pe,be),[he,0,-ne],[Ft/2,W/2],[(Ft+re)/2,W/2],[(Ft+re)/2,be/2],[Ft/2,be/2],jt(6182218),jt(6182218),jt(10129022),jt(10129022))}}Ft+=re}},it=Math.max(Jt,R+.1),X=[.42,.36,.3];function et(Dt,St,It,Lt,se,ge,Ft,Rt,Kt,Ot){let Gt=(Pe,Re,De)=>qt(Dt+It*Pe+se*Re,St+Lt*Pe+ge*Re,De),Wt=[It,0,-Lt],re=[se,0,-ge],he=P.near,ne=Math.max(Kt,.62),Vt=.045;Ot-=.35;let _e=Pe=>(1-Pe/512)*it,de=Math.floor(Rt/_t),be=Math.floor((Rt+Ft)/_t);for(let Pe=de;Pe<=be;Pe++){for(let[Re,De]of[[0,.2],[128,.125],[256,.125],[384,.125]]){let on=(Pe+Re/512)*_t-Rt;if(on-De/2<.2||on+De/2>Ft-.2)continue;let ce=Re===256?Math.max(ne,_e(362)):ne;ce<Ot-.1&&yt(he,Gt,on-De/2,on+De/2,ce,Ot,0,Vt,X,Wt,re,7)}for(let[Re,De,on]of[[424,.12,!0],[256,.3,!1],[168,.11,!1],[5,.13,!1]]){let ce=_e(Re);if(!(ce-De/2<ne||ce+De/2>Ot-.02))for(let[ze,Ie]of[[0,128],[128,256],[256,384],[384,512]]){if(on&&ze>=128&&Ie<=384)continue;let Ne=Math.max(.2,(Pe+ze/512)*_t-Rt+(ze?.0625:.1)),Te=Math.min(Ft-.2,(Pe+Ie/512)*_t-Rt-(Ie===512?.1:.0625));Te-Ne>.05&&yt(he,Gt,Ne,Te,ce-De/2,ce+De/2,0,Vt*.9,X,Wt,re,25)}}}yt(he,Gt,0,.2,ne,Ot,0,Vt*1.2,X,Wt,re,3),yt(he,Gt,Ft-.2,Ft,ne,Ot,0,Vt*1.2,X,Wt,re,5)}let gt=xe(O,.5),Nt=xe(O,.97),te=xe(O,.78);if(H){nt(x,0,1,gt,Nt,!0),nt(x,1,H,Nt,xe(O,.8));let Dt=.9;nt(st,H,R-Dt,xe(O,.95),te);for(let St=0;St<Y;St++){let It=x[St],Lt=x[St+1],se=st[St],ge=st[St+1],Ft=Math.hypot(Lt[0]-It[0],Lt[1]-It[1]);if(Ft<.1)continue;let Rt=(Lt[1]-It[1])/Ft*B,Kt=-(Lt[0]-It[0])/Ft*B;vt.quad(qt(se[0],se[1],R-Dt),qt(ge[0],ge[1],R-Dt),qt(Lt[0],Lt[1],R),qt(It[0],It[1],R),[Rt*.9,.42,-Kt*.9],[0,$(R-Dt)],[Ft/_t,$(R-Dt)],[Ft/_t,$(R)],[0,$(R)],te)}for(let St=0;St<Y;St++){let It=x[St],Lt=x[St+1],se=st[St],ge=st[St+1],Ft=Math.hypot(Lt[0]-It[0],Lt[1]-It[1]);if(Ft<.1)continue;let Rt=(Lt[1]-It[1])/Ft*B,Kt=-(Lt[0]-It[0])/Ft*B;P.trim.quad(qt(It[0],It[1],H),qt(Lt[0],Lt[1],H),qt(ge[0],ge[1],H),qt(se[0],se[1],H),[0,-1,0],[0,0],[Ft/1.5,0],[Ft/1.5,.2],[0,.2],jt(2760728)),P.trim.quad(qt(se[0]+Rt*.03,se[1]+Kt*.03,H-.02),qt(ge[0]+Rt*.03,ge[1]+Kt*.03,H-.02),qt(ge[0]+Rt*.03,ge[1]+Kt*.03,H+.3),qt(se[0]+Rt*.03,se[1]+Kt*.03,H+.3),[Rt,0,-Kt],[0,0],[Ft/1.5,0],[Ft/1.5,.15],[0,.15],jt(4864040));{let Ot=(Lt[0]-It[0])/Ft,Gt=(Lt[1]-It[1])/Ft,Wt=(re,he,ne)=>qt(It[0]+Ot*re+Rt*he,It[1]+Gt*re+Kt*he,ne);for(let re=.35;re<Ft-.3;re+=.5)yt(P.near,Wt,re-.06,re+.06,H-.17,H-.01,0,.44,[.36,.3,.24],[Ot,0,-Gt],[Rt,0,-Kt],23)}}}else nt(x,0,1,gt,Nt,!0),nt(x,1,R,Nt,te);Q.quoins&&Yt(x,R,B),(s||Q.detail)&&pt(H?[[x,0,H],[st,H,R]]:[[x,0,R]],F,Z,B,R)}function pt(x,R,F,O,Z){let Q=Dy[R];if(!Q)return;let Y=Math.max(Jt,Z+.1),B=P.detail,vt=Math.abs(F*13.7+Z*3.1),H=[jt(11024938),jt(14200896),jt(9067168),jt(15261904),jt(12081770)],st=[jt(3820092),jt(5913130),jt(4081232),jt(5917748),jt(4864554),jt(6960166)];for(let[$,W,nt]of x){let it=F;for(let X=0;X<$.length-1;X++){let[et,gt]=$[X],[Nt,te]=$[X+1],Dt=Math.hypot(Nt-et,te-gt);if(Dt<.1)continue;let St=(Nt-et)/Dt,It=(te-gt)/Dt,Lt=It*O,se=-St*O;for(let ge of Q){let Ft=ge.y*Y,Rt=Ft+ge.h*Y/2,Kt=Ft-ge.h*Y/2;if(!(Kt<W+.2||Rt>nt-.15))for(let Ot=Math.floor((it-F)/_t)-1;Ot*_t+F<it+Dt+_t;Ot++){let Gt=(Ot+ge.x)*_t+F-it,Wt=ge.w*_t/2;if(Gt-Wt<.45||Gt+Wt>Dt-.45)continue;let re=$t(vt+Ot*7.1+ge.x*31+X*3.3),he=et+St*Gt,ne=gt+It*Gt,Vt=(de,be,Pe)=>qt(he+St*de+Lt*be,ne+It*de+se*be,Pe),_e=[Lt,0,-se];if(ge.door){let de=Wt+.25,be=Rt+.12,Pe=.65;B.quad(Vt(-de,.02,be+.35),Vt(de,.02,be+.35),Vt(de,Pe,be),Vt(-de,Pe,be),[Lt*.5,.86,-se*.5],[0,0],[1,0],[1,.3],[0,.3],jt(6961704));for(let Re of[-1,1])B.tri(Vt(Re*de,.02,be+.35),Vt(Re*de,Pe,be),Vt(Re*de,.02,be-.3),[St*Re,0,-It*Re],[0,0],[.2,0],[0,.2],jt(3811870));{let Re=[St,0,-It],De=[.4,.33,.26],on=R==="stone"?jt(11839632):De,ce=R==="stone"?P.nearS:P.near;yt(P.near,Vt,-Wt-.13,-Wt,.6,Rt,0,.12,De,Re,_e,7),yt(P.near,Vt,Wt,Wt+.13,.6,Rt,0,.12,De,Re,_e,7),yt(ce,Vt,-Wt-.2,Wt+.2,Rt,Rt+.2,0,.13,on,Re,_e,31),yt(P.nearS,Vt,-Wt-.15,Wt+.15,0,.2,.05,.45,jt(10129536),Re,_e,15)}continue}{let de=R==="stone",be=jt(de?11576462:4863526),Pe=Math.atan2(It,St),Re=Wt+.14,De=.13;B.quad(Vt(-Re,De,Kt-.16),Vt(Re,De,Kt-.16),Vt(Re,De,Kt-.02),Vt(-Re,De,Kt-.02),_e,[0,0],[.2,0],[.2,.05],[0,.05],xe(be,.75)),de&&B.quad(Vt(-Re-.06,.05,Rt+.02),Vt(Re+.06,.05,Rt+.02),Vt(Re+.06,.05,Rt+.2),Vt(-Re-.06,.05,Rt+.2),_e,[0,0],[.2,0],[.2,.05],[0,.05],xe(be,.95))}{let de=R==="stone",be=[St,0,-It],Pe=de?.15:.09,Re=de?.11:.08,De=de?jt(11576462):[.42,.35,.28],on=de?P.nearS:P.near;yt(on,Vt,-Wt-Re,-Wt,Kt-.02,Rt,0,Pe,De,be,_e,7),yt(on,Vt,Wt,Wt+Re,Kt-.02,Rt,0,Pe,De,be,_e,7),yt(on,Vt,-Wt-Re,Wt+Re,Rt,Rt+Re,0,Pe,De,be,_e,31),yt(P.nearS,Vt,-Wt-.14,Wt+.14,Kt-.16,Kt-.02,0,.13,jt(de?10523776:9076332),be,_e,14)}if(!ge.arch){if(re<.8){let de=Wt*.95,be=1.2+$t(re*9.1)*.9,Pe=st[Math.floor($t(re*3.7)*6)];for(let Re of[-1,1]){let De=Re*(Wt+.04),on=Math.cos(be),ce=Math.sin(be),ze=De+Re*de*on,Ie=.04+de*ce,Ne=[St*Re*ce-Lt*on,0,-(It*Re*ce-se*on)];for(let Te=0;Te<2;Te++){let Ae=Te/2+.015,Ve=(Te+1)/2-.015,Se=De+(ze-De)*Ae,He=De+(ze-De)*Ve,_n=.04+(Ie-.04)*Ae+.005,fn=.04+(Ie-.04)*Ve+.005;B.quad(Vt(Se,_n,Kt-.02),Vt(He,fn,Kt-.02),Vt(He,fn,Rt+.02),Vt(Se,_n,Rt+.02),Ne,[0,0],[.25,0],[.25,.5],[0,.5],xe(Pe,.62+.22*$t(re*11.3+Te+Re)))}B.quad(Vt(ze,Ie,Kt-.02),Vt(De,.04,Kt-.02),Vt(De,.04,Rt+.02),Vt(ze,Ie,Rt+.02),[-St*Re*ce,0,It*Re*ce],[0,0],[.25,0],[.25,.5],[0,.5],xe(Pe,.7))}}if(re>.45&&Kt>1.6){let de=Wt+.05,be=Kt-.05;B.box(he+Lt*.14,ne+se*.14,be-.2,be,de,.12,Math.atan2(It,St),jt(4863012),jt(3811868),.5);let Pe=H[Math.floor($t(re*5.3)*5)];B.box(he+Lt*.16,ne+se*.16,be,be+.16,de*.92,.13,Math.atan2(It,St),xe(jt(3824170),.9),Pe,.5)}}}}it+=Dt}}}function yt(x,R,F,O,Z,Q,Y,B,vt,H,st,$=31){let W=xe(vt,.82),nt=(it,X)=>[it*.5,X*.5];$&1&&x.quad(R(F,B,Z),R(O,B,Z),R(O,B,Q),R(F,B,Q),st,nt(F,Z),nt(O,Z),nt(O,Q),nt(F,Q),vt),$&2&&x.quad(R(F,Y,Z),R(F,B,Z),R(F,B,Q),R(F,Y,Q),[-H[0],0,-H[2]],nt(0,Z),nt(.1,Z),nt(.1,Q),nt(0,Q),W),$&4&&x.quad(R(O,B,Z),R(O,Y,Z),R(O,Y,Q),R(O,B,Q),H,nt(0,Z),nt(.1,Z),nt(.1,Q),nt(0,Q),W),$&8&&x.quad(R(F,B,Q),R(O,B,Q),R(O,Y,Q),R(F,Y,Q),[0,1,0],nt(F,0),nt(O,0),nt(O,.1),nt(F,.1),xe(vt,1.08)),$&16&&x.quad(R(F,Y,Z),R(O,Y,Z),R(O,B,Z),R(F,B,Z),[0,-1,0],nt(F,0),nt(O,0),nt(O,.1),nt(F,.1),xe(vt,.5))}function Yt(x,R,F){let O=x.length-1;for(let Z=0;Z<O;Z++){let Q=x[Z],Y=x[(Z-1+O)%O],B=x[Z+1],vt=[Y[0]-Q[0],Y[1]-Q[1]],H=[B[0]-Q[0],B[1]-Q[1]],st=Math.hypot(...vt),$=Math.hypot(...H);if(!(st<1.5||$<1.5||Math.abs((vt[0]*H[0]+vt[1]*H[1])/(st*$))>.5))for(let[W,nt,it,X]of[[vt,st,Y,Q],[H,$,Q,B]]){let et=(X[1]-it[1])/nt*F,gt=-(X[0]-it[0])/nt*F,Nt=W[0]/nt,te=W[1]/nt,Dt=0;for(let St=.6;St<R-.3;St+=.34,Dt++){let It=(Dt%2?.32:.6)*(.9+$t(Z+St)*.2),Lt=Q[0]+et*.035,se=Q[1]+gt*.035,ge=xe(jt(14866112),.85+$t(St*7+Z)*.25);P.masonry.quad(qt(Lt,se,St),qt(Lt+Nt*It,se+te*It,St),qt(Lt+Nt*It,se+te*It,St+.3),qt(Lt,se,St+.3),[et,0,-gt],[0,St/2],[It/2,St/2],[It/2,(St+.3)/2],[0,(St+.3)/2],ge);let Ft=(Rt,Kt,Ot)=>qt(Q[0]+Nt*Rt+et*Kt,Q[1]+te*Rt+gt*Kt,Ot);yt(P.nearS,Ft,0,It,St+.01,St+.29,0,.07,ge,[Nt,0,-te],[et,0,-gt],29)}}}}function xt(x){let[R,F]=x.c,[O,Z]=x.u,Q=-Z,Y=O,B=(Ft,Rt,Kt)=>qt(R+O*Ft+Q*Rt,F+Z*Ft+Y*Rt,Kt),vt=P[x.mat],H=x.mat==="clay"?2.6:2.2,st=x.seed??0,$=x.eave+x.rise,W=x.oe??.5,nt=x.og??.3,it=x.eave-x.rise*W/x.b,X=x.b+W,et=x.a+nt,gt=Math.hypot(X,$-it),Nt=xe(x.tint,.8),te=x.tint,Dt=x.hip?Math.max(0,et-X):et,St=Math.max(1,Math.min(6,Math.round(et/2.2))),It=x.sag??0,Lt=Ft=>$-It*Math.sin(Math.PI*Ft),se=Ft=>it-It*.35*Math.sin(Math.PI*Ft);for(let Ft of[1,-1]){for(let Rt=0;Rt<St;Rt++){let Kt=Rt/St,Ot=(Rt+1)/St,Gt=-et+2*et*Kt,Wt=-et+2*et*Ot,re=Gt*Dt/et,he=Wt*Dt/et,ne=.86+.28*$t(st*3.7+Rt*5.1+Ft),Vt=.94+.12*$t(st+Rt*1.9-Ft),_e=[Nt[0]*ne*Vt,Nt[1]*ne,Nt[2]*ne/Vt],de=[te[0]*ne*Vt,te[1]*ne,te[2]*ne/Vt];vt.quad(B(Gt,Ft*X,se(Kt)),B(Wt,Ft*X,se(Ot)),B(he,0,Lt(Ot)),B(re,0,Lt(Kt)),null,[Gt/H,0],[Wt/H,0],[he/H,gt/H],[re/H,gt/H],_e,_e,de,de)}if(P.trim.quad(B(-et,Ft*X,it),B(et,Ft*X,it),B(et,Ft*X,it-.22),B(-et,Ft*X,it-.22),[Q*Ft,0,-Y*Ft],[0,0],[2*et/1.5,0],[2*et/1.5,.15],[0,.15],jt(4864556)),X-x.b>.12){let Rt=[Q*Ft*.25,-.97,-Y*Ft*.25];for(let Wt=0;Wt<St;Wt++){let re=Wt/St,he=(Wt+1)/St,ne=-et+2*et*re,Vt=-et+2*et*he,_e=se(re)-.2,de=se(he)-.2;P.near.quad(B(ne,Ft*(x.b-.05),x.eave-.2),B(Vt,Ft*(x.b-.05),x.eave-.2),B(Vt,Ft*X,de),B(ne,Ft*X,_e),Rt,[0,0],[1,0],[1,.3],[0,.3],[.2,.16,.13])}let Kt=(Wt,re,he)=>B(Wt,Ft*re,he),Ot=[O,0,-Z],Gt=[0,-1,0];for(let Wt=-et+.3;Wt<et-.25;Wt+=.6){let re=(Wt+et)/(2*et),he=se(re)-.2,ne=x.eave-.22-It*.4;P.near.quad(Kt(Wt-.05,x.b,ne-.1),Kt(Wt+.05,x.b,ne-.1),Kt(Wt+.05,X-.05,he-.12),Kt(Wt-.05,X-.05,he-.12),Gt,[0,0],[.1,0],[.1,.3],[0,.3],[.24,.19,.15]);for(let Vt of[-1,1])P.near.quad(Kt(Wt+Vt*.05,x.b,ne-.1),Kt(Wt+Vt*.05,X-.05,he-.12),Kt(Wt+Vt*.05,X-.05,he-.02),Kt(Wt+Vt*.05,x.b,ne),[O*Vt,0,-Z*Vt],[0,0],[.1,0],[.1,.3],[0,.3],[.3,.24,.19])}}}if(x.tint[0]>5){let Ft=xe(x.tint,1),Rt=[x.tint[0],x.tint[1]*.85,x.tint[2]*.85],Kt=(Ot,Gt)=>[[Ot-.55,Gt+($-it)*(.55/X)+.04],[Ot+.12,Gt+.26],[Ot+.3,Gt-.02],[Ot+.12,Gt-.32],[Ot-.25,Gt-.36]];for(let Ot of[1,-1])for(let Gt=0;Gt<St;Gt++){let Wt=Gt/St,re=(Gt+1)/St,he=-et+2*et*Wt,ne=-et+2*et*re,Vt=Kt(X,se(Wt)),_e=Kt(X,se(re));for(let de=0;de<Vt.length-1;de++){let be=[B(he,Ot*Vt[de][0],Vt[de][1]),B(ne,Ot*_e[de][0],_e[de][1]),B(ne,Ot*_e[de+1][0],_e[de+1][1]),B(he,Ot*Vt[de+1][0],Vt[de+1][1])],Pe=Vt[de+1][0]-Vt[de][0],Re=Vt[de+1][1]-Vt[de][1],De=Math.hypot(Pe,Re)||1,on=-Re/De,ce=Pe/De;vt.quad(...be,[Q*Ot*on,ce,-Y*Ot*on],[he/H,0],[ne/H,0],[ne/H,.05],[he/H,.05],Ft)}}if(x.hip)for(let Ot of[1,-1]){let Gt=Kt(et,it);for(let Wt=0;Wt<Gt.length-1;Wt++){let re=Gt[Wt+1][0]-Gt[Wt][0],he=Gt[Wt+1][1]-Gt[Wt][1],ne=Math.hypot(re,he)||1,Vt=-he/ne,_e=re/ne;vt.quad(B(Ot*Gt[Wt][0],-X,Gt[Wt][1]),B(Ot*Gt[Wt][0],X,Gt[Wt][1]),B(Ot*Gt[Wt+1][0],X,Gt[Wt+1][1]),B(Ot*Gt[Wt+1][0],-X,Gt[Wt+1][1]),[O*Ot*Vt,_e,-Z*Ot*Vt],[-X/H,0],[X/H,0],[X/H,.05],[-X/H,.05],Ft)}}if(Dt>.3){let Ot=[[-.6,-.28],[-.36,.14],[0,.3],[.36,.14],[.6,-.28]];for(let Gt=0;Gt<St;Gt++){let Wt=Gt/St,re=(Gt+1)/St,he=(-et+2*et*Wt)*Dt/et,ne=(-et+2*et*re)*Dt/et;for(let Vt=0;Vt<Ot.length-1;Vt++){let _e=Ot[Vt+1][0]-Ot[Vt][0],de=Ot[Vt+1][1]-Ot[Vt][1],be=Math.hypot(_e,de),Pe=-de/be,Re=_e/be;vt.quad(B(he,Ot[Vt+1][0],Lt(Wt)+Ot[Vt+1][1]),B(ne,Ot[Vt+1][0],Lt(re)+Ot[Vt+1][1]),B(ne,Ot[Vt][0],Lt(re)+Ot[Vt][1]),B(he,Ot[Vt][0],Lt(Wt)+Ot[Vt][1]),[Q*Pe,Re,-Y*Pe],[he/H,1.2],[ne/H,1.2],[ne/H,1.3],[he/H,1.3],Rt)}}}}if(x.hip){let Ft=Math.hypot(et-Dt,$-it);for(let Kt of[1,-1])vt.tri(B(Kt*et,-X,it),B(Kt*et,X,it),B(Kt*Dt,0,$),null,[-X/H,0],[X/H,0],[0,Ft/H],Nt,Nt,te);let Rt=xe(x.tint,.62);if(x.tint[0]<5)for(let Kt of[1,-1])for(let Ot of[1,-1]){let Gt=B(Kt*Dt,0,$+.08),Wt=B(Kt*et,Ot*X,it+.06),re=[Q*.12,0,-Y*.12];vt.quad([Gt[0]-re[0],Gt[1],Gt[2]-re[2]],[Gt[0]+re[0],Gt[1],Gt[2]+re[2]],[Wt[0]+re[0],Wt[1],Wt[2]+re[2]],[Wt[0]-re[0],Wt[1],Wt[2]-re[2]],null,[0,.1],[.1,.1],[.1,.2],[0,.2],Rt)}}else for(let Ft of[1,-1]){let Rt=P[x.wall],Kt=Ft*x.a,Ot=.56;Rt.tri(B(Kt,-x.b,x.eave),B(Kt,x.b,x.eave),B(Kt,0,$-.05),[O*Ft,0,-Z*Ft],[0,Ot],[2*x.b/_t,Ot],[x.b/_t,Math.min(.98,Ot+($-x.eave)/Jt)],x.gable,x.gable,xe(x.gable,1.05));for(let Gt of[1,-1])P.trim.quad(B(Ft*et,Gt*X,it),B(Ft*et,0,$),B(Ft*et,0,$-.25),B(Ft*et,Gt*X,it-.25),[O*Ft,0,-Z*Ft],[0,0],[1,0],[1,.1],[0,.1],jt(4075556))}if(Dt>.3){let Ft=xe(x.tint,.62);for(let Rt=0;Rt<St;Rt++){let Kt=Rt/St,Ot=(Rt+1)/St,Gt=(-et+2*et*Kt)*Dt/et,Wt=(-et+2*et*Ot)*Dt/et;for(let re of[1,-1])vt.quad(B(Gt,0,Lt(Kt)+.12),B(Wt,0,Lt(Ot)+.12),B(Wt,re*.22,Lt(Ot)-.06),B(Gt,re*.22,Lt(Kt)-.06),null,[0,.1],[(Wt-Gt)/H,.1],[(Wt-Gt)/H,.18],[0,.18],Ft)}if(x.tint[0]<5){let Rt=x.mat==="clay"?[.3,.12,.065]:[.11,.105,.1],Kt=[[-.2,-.04],[-.15,.08],[0,.15],[.15,.08],[.2,-.04]];for(let Ot=-Dt;Ot<Dt-.05;Ot+=.42){let Gt=Math.min(Dt,Ot+.44),Wt=(Ot+et)/(2*et),re=(Gt+et)/(2*et),he=.85+.3*$t(Ot*3.1+st),ne=Lt(Wt)+.1,Vt=Lt(re)+.08,_e=xe(Rt,he);for(let de=0;de<Kt.length-1;de++){let[be,Pe]=Kt[de],[Re,De]=Kt[de+1],on=Re-be,ce=De-Pe,ze=Math.hypot(on,ce),Ie=-ce/ze,Ne=on/ze;P.nearS.quad(B(Ot,be*1.08,ne+Pe*1.08),B(Gt,be,Vt+Pe),B(Gt,Re,Vt+De),B(Ot,Re*1.08,ne+De*1.08),[Q*Ie,Ne,-Y*Ie],[Ot,0],[Gt,0],[Gt,.2],[Ot,.2],_e)}for(let de=0;de<Kt.length-1;de++){let[be,Pe]=Kt[de],[Re,De]=Kt[de+1];P.nearS.tri(B(Ot,be*1.08,ne+Pe*1.08),B(Ot,Re*1.08,ne+De*1.08),B(Ot,0,ne-.05),[-O,0,Z],[0,0],[.1,0],[.05,.1],xe(_e,.4))}}}}let ge=Ft=>$-($-x.eave)*Ft/x.b;for(let Ft of x.dormers||[]){let{s:Rt,side:Kt}=Ft,Ot=.75,Gt=x.b*.72,Wt=ge(Gt)-.1,re=Wt+1.15,he=re+.62;if(he>$-.3)continue;let ne=($-he)*x.b/($-x.eave),Vt=($-re)*x.b/($-x.eave),_e=(be,Pe,Re)=>B(Rt+be,Kt*Pe,Re),de=Ay(x.gable,[.3,.25,.2],.25);P.trim.quad(_e(-Ot,Gt,Wt),_e(Ot,Gt,Wt),_e(Ot,Gt,re),_e(-Ot,Gt,re),[Q*Kt,0,-Y*Kt],[0,0],[1,0],[1,.7],[0,.7],de),P.trim.tri(_e(-Ot,Gt,re),_e(Ot,Gt,re),_e(0,Gt,he),[Q*Kt,0,-Y*Kt],[0,0],[1,0],[.5,.4],de),P.glow.quad(_e(-Ot*.55,Gt+.02,Wt+.2),_e(Ot*.55,Gt+.02,Wt+.2),_e(Ot*.55,Gt+.02,re-.15),_e(-Ot*.55,Gt+.02,re-.15),[Q*Kt,0,-Y*Kt],[0,0],[.1,0],[.1,.1],[0,.1],[.9,.55,.22]);for(let be of[1,-1])P.trim.tri(_e(be*Ot,Gt,Wt),_e(be*Ot,Gt,re),_e(be*Ot,Vt,re),[O*be,0,-Z*be],[0,0],[0,.5],[.8,.5],xe(de,.8));for(let be of[1,-1])vt.quad(_e(be*(Ot+.18),Gt+.18,re-.1),_e(0,Gt+.18,he+.04),_e(0,ne,he+.04),_e(be*(Ot+.18),ne,re-.1),null,[0,0],[.4,0],[.4,.6],[0,.6],xe(x.tint,.92))}for(let Ft of x.chimneys||[]){let Rt=Ft.t,Kt=ge(Math.abs(Rt))-.6,Ot=$+.9+Ft.up,Gt=Ft.big?.7:.42,Wt=R+O*Ft.s+Q*Rt,re=F+Z*Ft.s+Y*Rt;P.masonry.box(Wt,re,Kt,Ot,Gt,Gt*.8,Math.atan2(Z,O),jt(11839638),jt(3814448),1.6),P.masonry.box(Wt,re,Ot,Ot+.14,Gt+.08,Gt*.8+.08,Math.atan2(Z,O),jt(9076848),jt(2499102),1.6);{let he=1+Math.floor($t(Wt*1.3+re*.7)*(Ft.big?3:2)),ne=[jt(9062962),jt(8012852),jt(10115642)][Math.floor($t(Wt+re)*3)];for(let Vt=0;Vt<he;Vt++){let _e=he===1?0:(Vt/(he-1)-.5)*Gt*1.1,de=Wt+O*_e,be=re+Z*_e,Pe=.3+$t(Vt*7.7+Wt)*.35,Re=.1+$t(Vt*3.3+re)*.04,De=Ot+.14;for(let on=0;on<6;on++){let ce=on/6*Math.PI*2,ze=(on+1)/6*Math.PI*2,Ie=(ce+ze)/2,Ne=(Te,Ae,Ve)=>qt(de+Math.cos(Te)*Ve,be+Math.sin(Te)*Ve,Ae);P.near.quad(Ne(ce,De,Re*1.15),Ne(ze,De,Re*1.15),Ne(ze,De+Pe,Re),Ne(ce,De+Pe,Re),[Math.cos(Ie),.1,-Math.sin(Ie)],[0,0],[.1,0],[.1,.3],[0,.3],ne,ne,xe(ne,.7),xe(ne,.7)),P.near.tri(Ne(ce,De+Pe,Re),Ne(ze,De+Pe,Re),qt(de,be,De+Pe-.05),[0,1,0],[0,0],[.1,0],[.05,.1],[.02,.018,.016])}}}S.push({x:Wt,y:re,z:Ot+.2+vi,owner:ht?.id,dark:!!Ft.big})}}function Xt(x,R,F,O,Z={}){let Q=Z.sides||14,Y=P.masonry,B=Math.min(0,ht?.drop??0)-.5,vt=Z.tint||bt;for(let H=0;H<Q;H++){let st=H/Q*Math.PI*2,$=(H+1)/Q*Math.PI*2,W=(st+$)/2,nt=(X,et,gt=1)=>qt(x+Math.cos(X)*F*gt,R+Math.sin(X)*F*gt,et),it=F*2*Math.PI/Q/3;if(Y.quad(nt(st,B),nt($,B),nt($,O),nt(st,O),[Math.cos(W),0,-Math.sin(W)],[H*it,B/3],[(H+1)*it,B/3],[(H+1)*it,O/3],[H*it,O/3],xe(vt,.55),xe(vt,.55),vt,vt),Z.slits&&H%3===0)for(let X of Z.slits)P.glow.quad(nt(W-.04,X,1.01),nt(W+.04,X,1.01),nt(W+.04,X+1.1,1.01),nt(W-.04,X+1.1,1.01),[Math.cos(W),0,-Math.sin(W)],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}if(Z.cone){let H=Z.cone,st=1.18,$=Z.coneMat||"slate",W=Z.coneTint||[.6,.6,.66];for(let nt=0;nt<Q;nt++){let it=nt/Q*Math.PI*2,X=(nt+1)/Q*Math.PI*2;P[$].tri(qt(x+Math.cos(it)*F*st,R+Math.sin(it)*F*st,O-.3),qt(x+Math.cos(X)*F*st,R+Math.sin(X)*F*st,O-.3),qt(x,R,O+H),null,[nt*.6,0],[(nt+1)*.6,0],[(nt+.5)*.6,H/2],xe(W,.8),xe(W,.8),W)}P.trim.box(x,R,O+H,O+H+1.2,.05,.05,0,jt(2762274))}else{Y.box(x,R,O,O+.3,F+.35,F+.35,0,jt(11576464),jt(9076848),1.6);let H=Math.max(8,Math.round(F*2*Math.PI/1.9));for(let st=0;st<H;st+=2){let $=st/H*Math.PI*2;Y.box(x+Math.cos($)*(F+.05),R+Math.sin($)*(F+.05),O+.3,O+1.5,.45,.35,$+Math.PI/2,xe(vt,.95),xe(vt,.8),1.6)}}}let oe=(x,R,F,O,Z,Q="lamp")=>_.push({x,y:R,z:F+vi,c:O,s:Z,kind:Q,owner:ht?.id});function ae(x,R,F,O){let[Z,Q]=R.u,Y=-Q,B=Z,vt=(st,$)=>[R.c[0]+Z*st+Y*$,R.c[1]+Q*st+B*$],H=$t(O*2.2)<.5?1:-1;if(x==="tavern"){let[st,$]=vt(R.a*.6,H*(R.b+.1)),[W,nt]=vt(R.a*.6,H*(R.b+1.4));P.trim.quad(qt(st,$,3.25),qt(W,nt,3.25),qt(W,nt,3.33),qt(st,$,3.33),[Z,0,-Q],[0,0],[.5,0],[.5,.05],[0,.05],jt(1709844));let[it,X]=vt(R.a*.6,H*(R.b+1));P.trim.box(it,X,2.25,3.2,.04,.45,Math.atan2(Q,Z),jt(6965802),jt(6965802),.5),P.glow.box(it,X,2.4,2.75,.06,.2,Math.atan2(Q,Z),[.8,.6,.15]);let[et,gt]=vt(-R.a*.3,H*(R.b+.35));P.glow.box(et,gt,2.4,2.75,.13,.13,0,[1.4,.9,.4]),oe(et,gt,2.6,[1,.62,.3],4.5);let[Nt,te]=vt(-R.a*.1,H*(R.b+.8));P.trim.box(Nt,te,0,.45,1.2,.2,Math.atan2(Q,Z),jt(5914672),jt(8018496),.6)}else if(x==="smithy"){let[st,$]=vt(R.a*.2,H*(R.b+.05)),W=(X,et,gt)=>{let[Nt,te]=vt(R.a*.2+X,H*(R.b+et));return qt(Nt,te,gt)};P.glow.quad(W(-1.1,.06,.2),W(1.1,.06,.2),W(1.1,.06,1.9),W(-1.1,.06,1.9),[Y*H,0,-B*H],[0,0],[0,0],[0,0],[0,0],[1.6,.55,.12],[1.6,.55,.12],[.5,.15,.03],[.5,.15,.03]),P.clay.quad(W(-2,-.1,2.9),W(2,-.1,2.9),W(2,2.2,2.2),W(-2,2.2,2.2),null,[0,1],[1.5,1],[1.5,0],[0,0],[.9,.75,.62]);for(let X of[-1.9,1.9]){let[et,gt]=vt(R.a*.2+X,H*(R.b+2.1));P.trim.box(et,gt,0,2.25,.09,.09,0,jt(4864040))}let[nt,it]=vt(R.a*.2+1.2,H*(R.b+1.4));P.masonry.box(nt,it,0,.55,.3,.2,.3,jt(3814964)),oe(st,$,1,[1,.45,.12],6,"forge")}else if(x==="mill"){let st=null,$=1e9;for(let Nt of o.waterLines||[])for(let te=0;te<Nt.p.length-1;te++){let Dt=qn(R.c[0],R.c[1],...Nt.p[te],...Nt.p[te+1]);Dt<$&&($=Dt,st=[...Nt.p[te],...Nt.p[te+1]])}let W=st&&Math.sign(((st[0]+st[2])/2-R.c[0])*Y+((st[1]+st[3])/2-R.c[1])*B)||1,[nt,it]=vt(0,W*(R.b+.7)),X=2.6,et=Math.atan2(Q,Z),gt=Math.max(1.2,X-.6+Math.min(0,ht.drop));if($<30){A.push({x:nt,y:it,z:gt+vi,ang:et,R:X,owner:ht?.id}),P.trim.box(nt,it,gt-.3,gt+.3,.3,.6,et,jt(3812384));return}if($>=30)return;for(let Nt=0;Nt<12;Nt++){let te=Nt/12*Math.PI*2,Dt=Math.cos(te),St=Math.sin(te);P.trim.box(nt+Z*Dt*X,it+Q*Dt*X,gt+St*X-.08,gt+St*X+.5,.55,.06,et+Math.PI/2,jt(5915696)),P.trim.box(nt+Z*Dt*X*.5,it+Q*Dt*X*.5,gt+St*X*.5-.05,gt+St*X*.5+.05,X*.5,.05,et,jt(4864040))}P.trim.box(nt,it,gt-.3,gt+.3,.3,.6,et,jt(3812384))}else if(x==="manor"){let[st,$]=vt(R.a,H*R.b);Xt(st,$,2.2,F+3.5,{cone:5.5,sides:12,coneTint:[.55,.56,.62],slits:[3,6]})}else if(x==="hall"||x==="barn"){let st=($,W,nt)=>{let[it,X]=vt($,H*(R.b+W));return qt(it,X,nt)};P.trim.quad(st(-1.4,.05,0),st(1.4,.05,0),st(1.4,.05,Math.min(3.2,F-.4)),st(-1.4,.05,Math.min(3.2,F-.4)),[Y*H,0,-B*H],[0,0],[1.5,0],[1.5,1.5],[0,1.5],jt(3812384))}}let le=(x,R)=>x==="timber"?dt(Zt,$t(R*2.2)):x==="stone"?dt(ve,$t(R)):dt(ue,$t(R*3.1)),pe=x=>R=>$t(R*x),Fe={cottage:{kind:x=>pe(1)(x)<.62?"timber":pe(1.9)(x)<.6?"stone":"plank",mat:x=>pe(4.4)(x)<.3?"slate":"clay",eave:x=>3.4+pe(5.1)(x)*1.6,pitch:50,hip:x=>pe(7.3)(x)<.2,dormers:!0,chimney:!0},townhouse:{kind:x=>pe(1)(x)<.8?"timber":"stone",mat:x=>pe(4.4)(x)<.35?"slate":"clay",eave:x=>6.2+pe(5.1)(x)*1.2,pitch:56,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},hall:{kind:x=>pe(1)(x)<.5?"plank":"stone",mat:x=>pe(4.4)(x)<.4?"slate":"clay",eave:x=>3.8+pe(5.1)(x)*.8,pitch:54,hip:x=>pe(7.3)(x)<.5},barn:{kind:()=>"plank",mat:x=>pe(4.4)(x)<.3?"slate":"clay",eave:x=>3.2+pe(5.1)(x)*.8,pitch:52,hip:x=>pe(7.3)(x)<.6},manor:{kind:()=>"stone",mat:x=>pe(4.4)(x)<.6?"slate":"clay",eave:x=>6.4+pe(5.1)(x),pitch:52,hip:x=>pe(7.3)(x)<.6,dormers:!0,chimney:!0},tavern:{kind:()=>"timber",mat:()=>"clay",eave:x=>5.8+pe(5.1)(x)*.8,pitch:54,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},smithy:{kind:()=>"stone",mat:x=>pe(4.4)(x)<.5?"slate":"clay",eave:()=>3,pitch:44,hip:()=>!1},mill:{kind:x=>pe(1)(x)<.6?"stone":"timber",mat:()=>"clay",eave:x=>5+pe(5.1)(x),pitch:52,hip:()=>!1},shed:{kind:x=>pe(1)(x)<.6?"plank":pe(1.9)(x)<.6?"timber":"stone",mat:x=>pe(4.4)(x)<.25?"slate":"clay",eave:x=>2.3+pe(5.1)(x),pitch:42,hip:()=>!1}},Ge={market(x,R){let[F,O]=x.u,Z=-O,Q=F,Y=(H,st)=>[x.c[0]+F*H+Z*st,x.c[1]+O*H+Q*st];P.masonry.box(x.c[0],x.c[1],-.3,.35,x.a+.4,x.b+.4,Math.atan2(O,F),jt(11576464),jt(12629152),2);let B=2*x.a/Math.max(2,Math.round(x.a/2));for(let H=-x.a;H<=x.a+.01;H+=B)for(let st of[-x.b,x.b]){let[$,W]=Y(H,st);P.trim.box($,W,.35,3.6,.17,.17,Math.atan2(O,F),jt(4864040))}xt({c:x.c,u:x.u,a:x.a,b:x.b,eave:3.6,rise:Math.min(x.b*1.3,6),hip:!0,mat:"clay",tint:dt(z,$t(R)),wall:"timber",gable:bt,oe:.7,og:.6,seed:R,sag:.1});let vt=[[1.2,.5,.35],[.4,.5,.75],[.9,.8,.45],[.4,.6,.4]];for(let H=0;H<4;H++){let[st,$]=Y((H-1.5)*x.a*.45,($t(R+H)-.5)*x.b);P.trim.box(st,$,.35,1.2,.8,.45,Math.atan2(O,F),jt(6966324),xe(vt[H],.6))}},windmill(x,R){let[F,O]=x.c,Z=3.2,Q=11;Xt(F,O,Z,Q,{cone:3.2,sides:10,coneTint:[.62,.5,.42],coneMat:"clay",slits:[3,7]});let Y=$t(R)*6.28,B=Math.cos(Y),vt=Math.sin(Y),H=F+B*(Z+.6),st=O+vt*(Z+.6),$=Q+.9;P.trim.box(H,st,$-.35,$+.35,.4,.35,Y,jt(3812384));for(let W=0;W<4;W++){let nt=W*Math.PI/2+.4,it=Math.cos(nt),X=Math.sin(nt);for(let et=.6;et<8.5;et+=.5)P.trim.box(H-vt*it*et,st+B*it*et,$+X*et-.06,$+X*et+.06,.06,et>2?.8:.08,Y,jt(5916726))}},watchtower(x){let[R,F]=x.c,O=Math.atan2(x.u[1],x.u[0]),Z=15;P.masonry.box(R,F,Math.min(0,ht.drop)-.5,Z,2.4,2.4,O,bt,jt(9076848),3),P.masonry.box(R,F,Z,Z+.4,2.8,2.8,O,jt(11576464),jt(9076848),3);for(let[Q,Y]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]])P.masonry.box(R+Math.cos(O)*Q*2.5-Math.sin(O)*Y*2.5,F+Math.sin(O)*Q*2.5+Math.cos(O)*Y*2.5,Z+.4,Z+1.6,.4,.4,O,xe(bt,.95),xe(bt,.8),3);oe(R,F,Z+1,[1,.6,.3],5)},wizard(x){let[R,F]=x.c;Xt(R,F,3.4,20,{cone:11,sides:16,coneTint:[.42,.42,.55],slits:[4,9,14,18],tint:jt(13616824)}),Xt(R+3.2,F+1.2,1.4,14,{cone:5,sides:10,coneTint:[.42,.42,.55]}),oe(R,F,18.5,[.55,.7,1.4],6,"magic")},well(x){let[R,F]=x.c;for(let O=0;O<10;O++){let Z=O/10*Math.PI*2;P.masonry.box(R+Math.cos(Z)*.95,F+Math.sin(Z)*.95,-.2,.85,.32,.2,Z+Math.PI/2,xe(bt,.8+$t(O)*.3),jt(10129020),1)}for(let O of[-1,1])P.trim.box(R+O*1,F,0,2.3,.08,.08,0,jt(4864040));P.trim.box(R,F,2,2.1,1.1,.05,0,jt(3812384));for(let O of[-1,1])P.clay.quad(qt(R-1.3,F+O*.9,2.1),qt(R+1.3,F+O*.9,2.1),qt(R+1.3,F,2.7),qt(R-1.3,F,2.7),null,[0,0],[1,0],[1,.5],[0,.5],[1.1,.85,.7]);P.trim.quad(qt(R-.75,F-.75,.6),qt(R+.75,F-.75,.6),qt(R+.75,F+.75,.6),qt(R-.75,F+.75,.6),[0,1,0],[0,0],[0,0],[0,0],[0,0],jt(658444))},stones(x,R){let[F,O]=x.c,Z=9,Q=6.5;for(let Y=0;Y<Z;Y++){let B=Y/Z*Math.PI*2+$t(R+Y)*.2,vt=2.2+$t(R*3+Y)*1.6,H=F+Math.cos(B)*Q,st=O+Math.sin(B)*Q;P.masonry.box(H,st,-.4,vt,.55,.32,B+Math.PI/2+($t(Y)-.5)*.3,xe(jt(10131084),.8+$t(Y*7)*.3),jt(6973022),1.5),P.glow.box(H-Math.cos(B)*.34,st-Math.sin(B)*.34,vt*.4,vt*.7,.12,.02,B+Math.PI/2,[.15,.3,.6])}P.masonry.box(F,O,-.3,.9,1.4,.7,$t(R)*3,jt(9078396),jt(6973022),1.5),oe(F,O,1.2,[.45,.65,1.3],7,"magic")},lantern(x){let[R,F]=x.c;P.trim.box(R,F,0,3.1,.07,.07,0,jt(1973274)),P.trim.box(R+.35,F,3,3.06,.38,.03,0,jt(1973274)),P.glow.box(R+.62,F,2.55,2.9,.11,.11,0,[1.5,1,.45]),oe(R+.62,F,2.7,[1,.66,.32],5)}},mt={shed:[1.6,2.6,1.4,1.3],cottage:[2.8,2.4,2.4,1.2],townhouse:[3.2,1.4,3,1],barn:[5.5,3,4,1.5],hall:[7,4,3.6,1],manor:[7,3,5,1.5],tavern:[5,2,3.4,.8],smithy:[3,1,2.6,.6],mill:[4,1.5,3.2,.8],market:[6,2,3.5,1],windmill:[3.4,0,3.4,0],watchtower:[2.8,0,2.8,0],wizard:[4.5,0,4.5,0],well:[1.3,0,1.3,0],stones:[7.5,0,7.5,0],lantern:[.8,0,.8,0]},fe=(x,R,F)=>{let[O,Z,Q,Y]=mt[x];return[O+R*Z,Q+F*Y]};function Bt(x,R,F,O,Z,Q,Y,B){let vt=Math.cos(Z),H=Math.sin(Z),st=Math.abs(F*3.7+O*1.3)+1,$=[[-Q,-Y],[Q,-Y],[Q,Y],[-Q,Y],[-Q,-Y]].map(([ge,Ft])=>[F+vt*ge-H*Ft,O+H*ge+vt*Ft]),W={c:[F,O],u:[vt,H],a:Q,b:Y};if(U(x,R,F,O,Math.hypot(Q,Y)+(R==="windmill"?7:0),$,B),Ge[R])return Ge[R](W,st),kt({rings:[$]});let nt=Fe[R]||Fe.cottage,it=nt.kind(st),X=le(it,st),et=nt.mat(st),gt=nt.eave(st),Nt=Ro(R,F,O,st,et,dt(et==="clay"?z:w,$t(st*6.6))),te=Nt.mat,Dt=Nt.rtint;ee($,gt,it,X,$t(st)*_t,{jetty:nt.jetty&&it==="timber"&&gt>5,quoins:s&&it==="stone"&&R!=="shed"});let St=Ai(nt.pitch+$t(st*6.2)*8+(Nt.thatch?6:0)),It=Math.min(Y*Math.tan(St),7.5),Lt=nt.dormers&&Q>3&&$t(st*2.1)<.5?[{s:($t(st*4.4)-.5)*Q*.6,side:$t(st*3.3)<.5?1:-1}]:[],se=R==="smithy"?[{s:-Q+.8,t:0,up:1.2,big:!0}]:nt.chimney&&$t(st*8.1)<.8?[{s:($t(st*9.1)<.5?1:-1)*(Q-.4),t:0,up:$t(st)*.5}]:[];return xt({c:[F,O],u:[vt,H],a:Q,b:Y,eave:gt,rise:It,hip:nt.hip(st)||Nt.thatch&&$t(st*4.1)<.4,mat:te,tint:Dt,wall:it,gable:X,oe:Nt.thatch?.7:R==="shed"?.3:.45,og:.28,seed:st,sag:s?.05+$t(st*8.8)*.15:.05,dormers:Lt,chimneys:se}),ae(R,W,gt,st),kt({rings:[$]})}function Qt(x,R,F,O,Z,Q,Y,B,vt){let H=$t(vt*6.3)<.5?1:-1,st=si(x.a*.3,1.5,2.6),$=si(($t(vt*7.9)-.5)*2*(x.a-st),-(x.a-st-.3),x.a-st-.3),[W,nt]=x.u,it=-nt,X=W,et=(St,It)=>[x.c[0]+W*St+it*It,x.c[1]+nt*St+X*It],gt=1.3+$t(vt*8.3)*1.9;for(let St=$-st-.5;St<=$+st+.5&&gt;St+=1)for(let It=x.b+.6;It<=x.b+gt+.8;It+=1){let[Lt,se]=et(St,H*It);if(y.at(Lt,se)){gt=0;break}}let Nt=null;gt&&(Nt=[et($-st,H*(x.b-.3)),et($+st,H*(x.b-.3)),et($+st,H*(x.b+gt)),et($-st,H*(x.b+gt)),et($-st,H*(x.b-.3))],ee(Nt,R,Z,Q,0,{quoins:s&&Z==="stone"}),y.fill([Nt.slice(0,-1)]),I.fill([Nt.slice(0,-1)]));let te=Math.min(st*Math.tan(O),F*.82),Dt=(x.b+gt)/2;return xt({c:et($,H*Dt),u:[it*H,X*H],a:Dt,b:st,eave:R,rise:te,hip:!1,mat:Y,tint:xe(B,.96),wall:Z,gable:xe(Q,.95),oe:.35,og:gt?.3:.12,seed:vt+5,sag:0}),Nt}function we(x,R,F,O,Z,Q,Y){let B=$t(Y*2.7)<.5?1:-1,vt=1.9+$t(Y*3.9)*.9,H=x.a*(.4+$t(Y*4.7)*.4),[st,$]=x.u,W=-$,nt=st,it=($t(Y*5.3)-.5)*(x.a-H),X=(It,Lt)=>[x.c[0]+st*It+W*Lt,x.c[1]+$*It+nt*Lt];for(let It=it-H;It<=it+H;It+=1)for(let Lt=x.b+.6;Lt<=x.b+vt+.6;Lt+=1){let[se,ge]=X(It,B*Lt);if(y.at(se,ge))return null}let et=Math.min(R-.35,3.3),gt=Math.max(1.9,et-vt*.6),Nt=[X(it-H,B*x.b),X(it+H,B*x.b),X(it+H,B*(x.b+vt)),X(it-H,B*(x.b+vt)),X(it-H,B*x.b)];ee(Nt,gt,F,O,0);for(let It of[-1,1]){let[Lt,se]=X(it+It*H,B*x.b),[ge,Ft]=X(it+It*H,B*(x.b+vt));P[F].tri(qt(Lt,se,gt),qt(ge,Ft,gt),qt(Lt,se,et),[st*It,0,-$*It],[0,.3],[vt/_t,.3],[0,.3+(et-gt)/Jt],xe(O,.8))}let te=Z==="clay"?2.6:2.2,Dt=Math.hypot(vt+.4,et-gt),St=(It,Lt,se)=>{let[ge,Ft]=X(It,B*Lt);return qt(ge,Ft,se)};return P[Z].quad(St(it-H-.2,x.b-.05,et+.12),St(it+H+.2,x.b-.05,et+.12),St(it+H+.2,x.b+vt+.35,gt-.12),St(it-H-.2,x.b+vt+.35,gt-.12),null,[0,Dt/te],[2*H/te,Dt/te],[2*H/te,0],[0,0],xe(Q,.95),xe(Q,.95),xe(Q,.78),xe(Q,.78)),y.fill([Nt.slice(0,-1)]),I.fill([Nt.slice(0,-1)]),Nt}function Me(x,R,F){let O=new Ui(x.slice(0,-1).map(([B,vt])=>new ie(B,vt))),Z=new Es(O),Q=Z.getAttribute("position"),Y=Z.getIndex();for(let B=0;B<Y.count;B+=3){let vt=[0,1,2].map(H=>{let st=Y.getX(B+H);return qt(Q.getX(st),Q.getY(st),R)});P.trim.tri(vt[0],vt[1],vt[2],[0,1,0],[0,0],[.3,0],[0,.3],F)}Z.dispose()}for(let x of o.lines)y.stroke(x.p,x.k==="trail"?x.w/2+.3:x.w/2+.8);for(let x of o.waterLines||[])y.stroke(x.p,x.w/2+1.2);let Xe=(r.drawn||[]).filter(x=>x?.k==="wall"&&x.p?.length>1);for(let x of Xe)y.stroke(x.p,2.6);let mn=(r.drawn||[]).filter(x=>x?.p?.length>1),Cn=x=>mn.some(R=>{let F=R.k==="wall"?2.2:R.k==="lake"?0:(R.w||5)/2+.6;return R.k==="lake"?x.some(([O,Z])=>ha([...R.p,R.p[0]],O,Z)):x.some(([O,Z])=>R.p.some((Q,Y)=>Y&&qn(O,Z,...R.p[Y-1],...Q)<F))||R.p.some(([O,Z])=>ha(x,O,Z))});for(let x of[...o.water,...o.pools])y.fill(x);let Qe=null;{let x=p>=0?Qd(o,p):null;if(x&&f(x.c[0],x.c[1],25)){let R=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([F,O])=>[x.c[0]+x.u[0]*F*x.a-x.u[1]*O*x.b,x.c[1]+x.u[1]*F*x.a+x.u[0]*O*x.b]);U("church","church",x.c[0],x.c[1],Math.hypot(x.a,x.b)+4,R),Qe=qe(x),kt({rings:[Qe.yard.concat([Qe.yard[0]])]}),y.fill([Qe.yard])}}let ui=x=>x.s?2.7:si(.5+(x.h>=9?2.4:x.h>=6.4?1.9:1.5)*2.75+($t(x.g*3.1)-.5)*.7+x.h%1*.3,3.4,7.6),fi=new Map;for(let x of o.roofs)fi.has(x.g)||fi.set(x.g,[]),fi.get(x.g).push(x);let ma=(x,R)=>Ai((R==="slate"?54:50)+$t(x*5.3)*8),Ks=(()=>{let x=p>=0?Qd(o,p):null;return x?x.c:[0,0]})(),Ri=0;for(let[x,R]of h)Ri=Math.max(Ri,Math.hypot(x-Ks[0],R-Ks[1]));let Mr=(x,R)=>1-Fl(Ri*.12,Ri*.8,Math.hypot(x-Ks[0],R-Ks[1])),ga={cottage:1,shed:1,barn:1,smithy:.8,mill:.7,hall:.4,townhouse:.3};function Ro(x,R,F,O,Z,Q){let Y=ga[x]||0,B=Y*Math.pow(1-Mr(R,F),1.6)*.6;if($t(O*13.7+.21)<B){b.thatch=(b.thatch||0)+1;let vt=.8+$t(O*3.1)*.35;return{mat:"slate",rtint:[10,vt,vt],thatch:!0}}return Z==="clay"&&$t(O*5.9)<Mr(R,F)*.2?{mat:"slate",rtint:dt(w,$t(O*2.2))}:{mat:Z,rtint:Q}}let hs=o.walls.map(x=>{let[R,F]=wo(x.p);return f(R,F,14)});o.walls.forEach((x,R)=>{hs[R]&&(y.fill([x.p.slice(0,-1)]),I.fill([x.p.slice(0,-1)]))});let xa=(x,R,F,O)=>o.lines.some(Z=>F(Z)&&Z.p.some((Q,Y)=>Y&&qn(x,R,...Z.p[Y-1],...Q)<O+Z.w/2)),Ts=(x,R,F)=>(o.waterLines||[]).some(O=>O.p.some((Z,Q)=>Q&&qn(x,R,...O.p[Q-1],...Z)<F)),di=0,Co=-1,$l=["timber","stone","plank"],Zl=420,va=1700,N=new Set;{let x=o.walls.map((O,Z)=>[Z,Math.abs(yi(O.p)),wo(O.p)]).filter(([,O])=>O>=va).sort((O,Z)=>Z[1]-O[1]),R=[],F=Math.max(1,Math.round(a*a/8e4));for(let[O,,Z]of x)R.length<F&&R.every(Q=>Math.hypot(Q[0]-Z[0],Q[1]-Z[1])>320)&&(R.push(Z),N.add(O))}let wt=[jt(10103328),jt(2768778),jt(11569712),jt(2779706)];function zt(x,R,F,O,Z=!0){let Q=x.length,Y=bt;for(let B=0;B<(Z?Q:Q-1);B++){let[vt,H]=x[B],[st,$]=x[(B+1)%Q],W=Math.hypot(st-vt,$-H);if(W<.5)continue;let nt=(vt+st)/2,it=(H+$)/2,X=Math.atan2($-H,st-vt),et=($-H)/W*O,gt=-(st-vt)/W*O;P.masonry.box(nt,it,Math.min(0,ht.drop)-.5,R,W/2+.05,F/2,X,Y,jt(10129020),3);for(let Nt=-W/2+.6;Nt<W/2-.3;Nt+=1.9)P.masonry.box(nt+Math.cos(X)*Nt+et*(F/2-.3),it+Math.sin(X)*Nt+gt*(F/2-.3),R,R+1.1,.5,.3,X,xe(Y,.92+$t(Nt+nt)*.12),xe(Y,.75),1.6)}}function Ht(x,R){let F=[];for(let O=0;O<x.length-1;O++){let Z=x[O];(!F.length||Math.hypot(Z[0]-F[F.length-1][0],Z[1]-F[F.length-1][1])>R)&&F.push(Z)}return F}function Et(x,R,F,O,Z,Q,Y){U(x,"castle",F,O,Z,R);let B=yi(R)>0?1:-1,vt=t0(R,-1.6),H=Ht(vt,2.5),st=9+$t(Y)*3;zt(H,st,2.6,B);let $=[];for(let Dt=0;Dt<H.length;Dt++){let St=H[(Dt-1+H.length)%H.length],It=H[Dt],Lt=H[(Dt+1)%H.length],se=Math.atan2(It[1]-St[1],It[0]-St[0]),ge=Math.atan2(Lt[1]-It[1],Lt[0]-It[0]),Ft=Math.abs(ge-se);Ft>Math.PI&&(Ft=2*Math.PI-Ft),Ft>.5&&$.every(Rt=>Math.hypot(Rt[0]-It[0],Rt[1]-It[1])>14)&&$.push(It)}for(let Dt=0;Dt<H.length&&$.length<16;Dt++){let St=H[Dt];$.every(It=>Math.hypot(It[0]-St[0],It[1]-St[1])>34)&&$.push(St)}$.slice(0,16).forEach(([Dt,St],It)=>{let Lt=$t(Y+It*1.7)<.5;if(Xt(Dt,St,3.4,st+4.5,Lt?{cone:6,coneTint:[.5,.52,.58],slits:[4,8,11]}:{slits:[4,8,11]}),It%2===0){let se=wt[Math.floor($t(Y)*4)];P.trim.box(Dt,St,st+5.5,st+(Lt?12.5:9),.04,.04,0,jt(2762274)),P.trim.quad(qt(Dt,St,st+(Lt?12:8.5)),qt(Dt+1.6,St,st+(Lt?12:8.5)),qt(Dt+1.6,St,st+(Lt?11:7.5)),qt(Dt,St,st+(Lt?11:7.5)),[0,0,1],[0,0],[0,0],[0,0],[0,0],se)}});let W=0,nt=1e9;for(let Dt=0;Dt<H.length;Dt++){let St=H[Dt],It=H[(Dt+1)%H.length],Lt=(St[0]+It[0])/2,se=(St[1]+It[1])/2;for(let ge of o.lines)for(let Ft=1;Ft<ge.p.length;Ft++){let Rt=qn(Lt,se,...ge.p[Ft-1],...ge.p[Ft]);Rt<nt&&(nt=Rt,W=Dt)}}{let Dt=H[W],St=H[(W+1)%H.length],It=(Dt[0]+St[0])/2,Lt=(Dt[1]+St[1])/2,se=Math.hypot(St[0]-Dt[0],St[1]-Dt[1])||1,ge=(St[0]-Dt[0])/se,Ft=(St[1]-Dt[1])/se,Rt=Math.atan2(Ft,ge);for(let Gt of[-1,1])Xt(It+ge*Gt*4.6,Lt+Ft*Gt*4.6,2.9,st+6,{slits:[5,9,12],sides:12});P.masonry.box(It,Lt,st-3,st+3,4.2,2.2,Rt,bt,jt(10129020),3);let Kt=Ft*B,Ot=-ge*B;P.trim.quad(qt(It-ge*1.9+Kt*2.25,Lt-Ft*1.9+Ot*2.25,0),qt(It+ge*1.9+Kt*2.25,Lt+Ft*1.9+Ot*2.25,0),qt(It+ge*1.9+Kt*2.25,Lt+Ft*1.9+Ot*2.25,5),qt(It-ge*1.9+Kt*2.25,Lt-Ft*1.9+Ot*2.25,5),[Kt,0,-Ot],[0,0],[0,0],[0,0],[0,0],jt(920586));for(let Gt of[-1,1])oe(It+ge*Gt*2.4+Kt*2.6,Lt+Ft*Gt*2.4+Ot*2.6,4.5,[1,.6,.28],5,"torch")}let it=F,X=O;ha(R,it,X)||(it=(R[0][0]+R[Math.floor(R.length/2)][0])/2,X=(R[0][1]+R[Math.floor(R.length/2)][1])/2);let et=1e9;for(let Dt=0;Dt<H.length;Dt++)et=Math.min(et,qn(it,X,...H[Dt],...H[(Dt+1)%H.length]));let gt=si(Math.min(et-6,Math.sqrt(Q)*.18),5,11),Nt=st+12+$t(Y*3)*6,te=Math.atan2(H[1][1]-H[0][1],H[1][0]-H[0][0]);if(et>9){P.masonry.box(it,X,Math.min(0,ht.drop)-.5,Nt,gt,gt,te,bt,jt(10129020),3);for(let St=0;St<4;St++){let It=te+St*Math.PI/2;for(let Lt=-gt+.6;Lt<gt-.3;Lt+=1.9)P.masonry.box(it+Math.cos(It)*Lt-Math.sin(It)*(gt-.3),X+Math.sin(It)*Lt+Math.cos(It)*(gt-.3),Nt,Nt+1.2,.5,.3,It,bt,xe(bt,.8),1.6)}for(let[St,It]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Lt=it+Math.cos(te)*St*gt-Math.sin(te)*It*gt,se=X+Math.sin(te)*St*gt+Math.cos(te)*It*gt;vi+=Nt-3,Xt(Lt,se,1.8,6,{cone:4,coneTint:[.5,.52,.58],sides:10}),vi-=Nt-3}for(let St=0;St<4;St++){let It=te+St*Math.PI/2,Lt=Math.cos(It),se=Math.sin(It);for(let ge of[Nt*.45,Nt*.7]){let Ft=it+Lt*(gt+.02),Rt=X+se*(gt+.02);P.glow.quad(qt(Ft-se*.35,Rt+Lt*.35,ge),qt(Ft+se*.35,Rt-Lt*.35,ge),qt(Ft+se*.35,Rt-Lt*.35,ge+1.6),qt(Ft-se*.35,Rt+Lt*.35,ge+1.6),[Lt,0,-se],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}}let Dt=wt[Math.floor($t(Y*7)*4)];P.trim.box(it,X,Nt,Nt+7,.06,.06,0,jt(2762274)),P.trim.quad(qt(it,X,Nt+6.8),qt(it+2.6,X,Nt+6.5),qt(it+2.6,X,Nt+5),qt(it,X,Nt+5.2),[0,0,1],[0,0],[0,0],[0,0],[0,0],Dt),S.push({x:it+gt*.5,y:X,z:Nt+1+vi,owner:x})}return b.castles=(b.castles||0)+1,kt({rings:[R]})}function me(x,R,F,O,Z,Q,Y,B){let vt=Y.a/Math.max(Y.b,.5),H=$t(B*1.91),$=vt>1.7?H<.4?"chapel":H<.7?"greathall":"tithebarn":H<.45?"courtyard":H<.72?"covered":"guildhall";if(U(x,$,F,O,Z,R),$==="chapel"){let et=qe({...Y,a:Math.min(Y.a,17),b:si(Y.b,5.5,7)},!0);return b.big=(b.big||0)+1,kt({rings:[R,et.yard.concat([et.yard[0]])]})}if($==="covered")return Ge.market({c:Y.c,u:Y.u,a:Y.a*.92,b:Y.b*.92},B),b.big=(b.big||0)+1,kt({rings:[R]});let W=$==="guildhall"||$==="courtyard"?"stone":"timber",nt=le(W,B),it=$==="tithebarn"?"clay":$t(B*2.2)<.5?"slate":"clay",X=dt(it==="clay"?z:w,$t(B*3.3));if($==="courtyard"){let et=Ht(R,4),gt=yi(R)>0?1:-1,Nt=3.6,te=6+$t(B)*1.5;for(let Dt=0;Dt<et.length;Dt++){let[St,It]=et[Dt],[Lt,se]=et[(Dt+1)%et.length],ge=Math.hypot(Lt-St,se-It);if(ge<6)continue;let Ft=(Lt-St)/ge,Rt=(se-It)/ge,Kt=-Rt*gt,Ot=Ft*gt,Gt=[(St+Lt)/2+Kt*Nt,(It+se)/2+Ot*Nt],Wt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([re,he])=>[Gt[0]+Ft*re*ge/2-Rt*he*Nt,Gt[1]+Rt*re*ge/2+Ft*he*Nt]);ee(Wt,te,Dt%3?W:"timber",nt,Dt*2.1,{quoins:s}),xt({c:Gt,u:[Ft,Rt],a:ge/2+.3,b:Nt,eave:te,rise:Nt*1.1,hip:!1,mat:it,tint:X,wall:W,gable:nt,oe:.4,og:.25,seed:B+Dt,sag:.08,dormers:ge>14?[{s:0,side:1}]:[],chimneys:$t(B+Dt)<.5?[{s:ge/2-1,t:0,up:.6}]:[]})}Ge.well({c:Y.c,u:Y.u,a:1.3,b:1.3},B)}else{let et=$==="guildhall"?8.5:$==="greathall"?7.5:5.5;ee(R,et,W,nt,$t(B)*_t,{quoins:s&&W==="stone"});for(let gt of e0(R)){let Nt=Math.min(gt.b*1.25,11),te=$!=="tithebarn"&&$t(B+gt.a)<.5,Dt={b:gt.b,mat:it,wall:W,gable:nt,oe:.5,og:.3,dormers:[]};if(gt.a>7){let[St,It]=gt.u,Lt=.2+$t(B*4.1)*.35,se=-gt.a+2*gt.a*Lt,ge=(se+gt.a)/2,Ft=(gt.a-se)/2,Rt=[gt.c[0]+St*(se-ge),gt.c[1]+It*(se-ge)],Kt=[gt.c[0]+St*(se+Ft),gt.c[1]+It*(se+Ft)],Ot=$t(B*5.7)<.5,Gt=.7+$t(B*6.1)*.9;xt({...Dt,c:Rt,u:gt.u,a:ge+.15,eave:et-(Ot?Gt:0),rise:Nt*(Ot?.86:1),hip:te&&$t(B*2.9)<.5,tint:xe(X,.9+$t(B*7.3)*.2),seed:B+gt.a,sag:$==="tithebarn"?.3:.14,chimneys:[]}),xt({...Dt,c:Kt,u:gt.u,a:Ft+.15,eave:et-(Ot?0:Gt),rise:Nt*(Ot?1:.86),hip:te,tint:xe(X,.92+$t(B*8.9)*.18),seed:B+gt.a+3,sag:$==="tithebarn"?.2:.08,chimneys:$==="tithebarn"?[]:[{s:Ft*.5,t:0,up:1}]}),Qt({...gt,c:gt.c},et-.4,Nt,Ai(52),W,nt,it,X,B*1.7),$t(B*9.1)<.75&&we(gt,et,W,nt,it,xe(X,.95),B*2.3)}else xt({...Dt,c:gt.c,u:gt.u,a:gt.a,eave:et,rise:Nt,hip:te,tint:X,seed:B+gt.a,sag:$==="tithebarn"?.25:.1,chimneys:$==="tithebarn"?[]:[{s:gt.a*.6,t:0,up:1}]})}if($==="guildhall"){let[gt,Nt]=Y.u,te=Y.c[0]+gt*(Y.a+.5)-Nt*(Y.b*.5),Dt=Y.c[1]+Nt*(Y.a+.5)+gt*(Y.b*.5);Xt(te,Dt,2.6,et+9,{cone:6,coneTint:[.5,.52,.58],slits:[4,8,12]})}if($==="tithebarn"){let[gt,Nt]=Y.u;for(let te of[-1,1]){let Dt=Y.c[0]-Nt*te*(Y.b+.05),St=Y.c[1]+gt*te*(Y.b+.05);P.trim.quad(qt(Dt-gt*2,St-Nt*2,0),qt(Dt+gt*2,St+Nt*2,0),qt(Dt+gt*2,St+Nt*2,4.5),qt(Dt-gt*2,St-Nt*2,4.5),[-Nt*te,0,-gt*te],[0,0],[0,0],[0,0],[0,0],jt(2760728))}}}return b.big=(b.big||0)+1,kt({rings:[R]})}o.walls.forEach((x,R)=>{let F=x.p,O=Math.floor(x.g/64);if(O===p||!hs[R]||mn.length&&Cn(F))return;{let Rt=Math.abs(yi(F)),Kt=t.home&&Math.hypot(F[0][0]-t.home[0],F[0][1]-t.home[1])<70;if(Rt>=Zl&&!x.s&&!Kt){let[Ot,Gt]=wo(F),Wt=0;for(let[he,ne]of F)Wt=Math.max(Wt,Math.hypot(he-Ot,ne-Gt));let re=as(F.slice(0,-1),Rt);if(Rt>=va&&N.has(R)){Et(`w${R}`,F,Ot,Gt,Wt,Rt,x.g*1.37+3);return}if(re){me(`w${R}`,F,Ot,Gt,Wt,Rt,re,x.g*1.37+3);return}}}O!==Co?(di=0,Co=O):di++,b.buildings++;let[Z,Q]=wo(F),Y=Math.abs(yi(F)),B=as(F.slice(0,-1),Y),vt=0;for(let[Rt,Kt]of F)vt=Math.max(vt,Math.hypot(Rt-Z,Kt-Q));let H=fi.get(x.g),st=!!(H&&H.some(Rt=>Rt.row)),$=B?B.a/Math.max(B.b,.5):1,W=$t(x.g*2.71+.13),nt="house";x.s||Y<32?nt="shed":!st&&Y<320&&Ts(Z,Q,18)?nt="mill":!st&&Y>230&&$<2.2&&W<.55?nt="manor":!st&&$>2.5&&Y>100?nt=W<.5?"hall":"barn":Y>60&&Y<260&&W<.14&&xa(Z,Q,Rt=>Rt.k!=="trail"&&Rt.w>=5,9)?nt="tavern":!st&&Y<110&&W>.93&&(nt="smithy"),U(`w${R}`,nt==="house"?st?"townhouse":"cottage":nt,Z,Q,vt,F);let it=nt==="house"?null:Fe[nt],X=nt==="shed"?2.7:it?Math.min(it.eave(x.g),ui(x)+1.5):ui(x),et=it&&nt!=="shed"?it.kind(x.g):x.s?"plank":st?$l[(Math.floor($t(O*1.7)*3)+di)%3]:$t(O*1.7+.3)<.62?"timber":$t(O*2.9)<.6?"stone":"plank",gt=le(et,x.g*.37+O+di),Nt=it?it.mat(x.g):$t(O*4.1+.7)<.3!=(di%3===2)?"slate":"clay",te=Ro(nt==="house"?st?"townhouse":"cottage":nt,Z,Q,x.g*1.7+di,Nt,Nt==="clay"?dt(z,$t(x.g*2.3+.1)+di*.37):dt(w,$t(x.g*2.3+.1)+di*.41)),Dt=te.mat,St=te.rtint,It=[],Lt=[],se=0;if(H&&H.length)for(let Rt of H)Rt.row&&Rt.a>1.8&&Rt.a<4.6&&$t(x.g*6.1+.4)<.38?(It.push({c:Rt.c,u:[-Rt.u[1],Rt.u[0]],a:Rt.b,b:Rt.a,row:!0,front:!0}),se=.9):It.push({c:Rt.c,u:Rt.u,a:Rt.a,b:Rt.b,row:!!Rt.row});else for(let Rt of e0(F))It.push(Rt);X+=se+(st?($t(x.g*1.3+di)-.5)*1.2:0);let ge=(nt==="house"||nt==="tavern")&&et==="timber"&&X>5&&$t(O*3.3+di*.7)<.75;ee(F,X,et,gt,$t(x.g)*_t,{jetty:ge,quoins:s&&et==="stone"});let Ft=0;for(let Rt of It){Ft+=4*Rt.a*Rt.b;let Kt=Rt.b>10?Math.min(3,Math.ceil(Rt.b/7)):1;for(let Ot=0;Ot<Kt;Ot++){let Gt=Rt.b/Kt,Wt=-Rt.b+Gt*(2*Ot+1),re=[Rt.c[0]-Rt.u[1]*Wt,Rt.c[1]+Rt.u[0]*Wt],he=(it?Ai(it.pitch+$t(x.g+Ot)*6):ma(x.g+Ot+di,Dt))+(te.thatch?Ai(5):0),ne=Math.min(Gt*Math.tan(he),7.5),Vt=x.g*7.7+Ot,_e=Rt.a*Gt>120,de=it?it.hip(Vt):!Rt.row&&Kt===1&&(_e||$t(Vt*1.3)<.32&&Rt.a<Gt*2.4),be=[];if((!it||it.dormers||Rt.a>12)&&Rt.a>3.2&&Gt>2.6&&(Rt.a>12||$t(Vt*2.1)<(Rt.row?.42:.55))){let De=Rt.a>12?Math.min(6,Math.floor(Rt.a/4.5)):Rt.a>7?2:1,on=$t(Vt*3.3)<.5?1:-1;for(let ce=0;ce<De;ce++)be.push({s:De===1?($t(Vt*4.4)-.5)*Rt.a*.6:De===2?(ce?1:-1)*Rt.a*.45:-Rt.a*.75+1.5*Rt.a*ce/(De-1)+($t(Vt+ce)-.5)*1.2,side:De>2&&$t(Vt*7.7+ce)<.35?-on:on});$t(Vt*5.5)<.3&&be.push({s:($t(Vt*6.6)-.5)*Rt.a*.5,side:-on})}let Pe=[];nt==="smithy"?Pe.push({s:-Rt.a+.8,t:0,up:1.2,big:!0}):it&&!it.chimney||(Rt.row?$t(Vt*8.8)<.65&&Pe.push({s:($t(Vt*9.1)<.5?1:-1)*(Rt.a-.35),t:0,up:$t(Vt)*.6}):$t(Vt*8.8)<.7&&Rt.a>2.5&&Pe.push({s:($t(Vt*9.1)-.5)*Rt.a*1.2,t:($t(Vt*9.9)-.5)*Gt*.7,up:$t(Vt)*.8}));let Re=s?(.04+$t(Vt*7.1)*.2)*Math.min(2.2,Rt.a/6):.06;if(xt({c:re,u:Rt.u,a:Rt.a,b:Gt,eave:X,rise:ne,hip:de,mat:Dt,tint:St,wall:et,gable:xe(gt,.95),oe:Rt.front?.05:ge?.8:te.thatch?.7:.5,og:Rt.front?.45:Rt.row?.04:.32,dormers:Rt.front?[]:be,chimneys:Pe,seed:Vt,sag:Re}),nt==="house"&&!Rt.row&&Kt===1&&!_e&&It.length===1){if(Rt.a>3.8&&Gt>2.4&&$t(Vt*4.9)<.5){let De=Qt({...Rt,b:Gt},X,ne,he,et,gt,Dt,St,Vt);De&&Lt.push(De)}else if(Rt.a>2.8&&$t(Vt*5.9)<.45){let De=we({...Rt,b:Gt},X,et,gt,Dt,St,Vt);De&&Lt.push(De)}}}}nt!=="house"&&nt!=="shed"&&It[0]&&ae(nt,It[0],X,x.g),(!H||Ft<Y*.98)&&Me(F,X+.05,jt(Dt==="clay"?6964784:4868684)),kt({rings:[F,...Lt]})});let ye=(x,R,F,O,Z,Q,Y)=>{for(let B=-Z-Y;B<=Z+Y;B+=1)for(let vt=-Q-Y;vt<=Q+Y;vt+=1){let H=x+F*B-O*vt,st=R+O*B+F*vt;if(y.at(H,st)||K.at(H,st))return!1}return!0},Be=x=>{for(let R of x.rings)y.fill([R.slice(0,-1)]),I.fill([R.slice(0,-1)])},Ue=new ii(a);o.walls.forEach((x,R)=>{hs[R]&&Ue.stroke(x.p,40,!0)});{let x=sn(303),R=($,W)=>{for(let nt=0;nt<$;nt++){let it=(x()-.5)*2*a,X=(x()-.5)*2*a;if(W(it,X))return[it,X]}return null},F=($,W,nt=x()*Math.PI)=>{if(!W)return;let[it,X]=fe($,.5,.5),et=Math.cos(nt),gt=Math.sin(nt);ye(W[0],W[1],et,gt,it,X,1)&&Be(Bt(`k${$}${V.length}`,$,W[0],W[1],nt,it,X))},O=null,Z=-1e9;for(let $=0;$<1500;$++){let W=(x()-.5)*2*a,nt=(x()-.5)*2*a;if(!f(W,nt,30)||y.at(W,nt)||K.at(W,nt))continue;let it=u(W,nt);it>Z&&ye(W,nt,1,0,4,4,2)&&(Z=it,O=[W,nt])}F("windmill",O);let Q=new ii(a);for(let $ of o.wood)Q.stroke($[0],12,!0);F("wizard",R(4e3,($,W)=>f($,W,40)&&Q.at($,W)&&!K.at($,W)&&ye($,W,1,0,5,5,2))),F("stones",R(4e3,($,W)=>f($,W,40)&&!Ue.at($,W)&&ye($,W,1,0,8,8,1))||R(4e3,($,W)=>f($,W,40)&&ye($,W,1,0,8,8,1)));let Y=null,B=0;for(let $ of o.lawns){if($.k==="play")continue;let[W,nt]=wo($.p[0]),it=Math.abs(yi($.p[0])),X=it*Math.exp(-Math.hypot(W,nt)/250);it>150&&X>B&&f(W,nt,30)&&(B=X,Y=[W,nt])}F("market",Y||R(4e3,($,W)=>f($,W,30)&&Ue.at($,W)&&ye($,W,1,0,7,4.5,1.5)),.3);for(let $=0;$<2;$++)F("watchtower",R(4e3,(W,nt)=>f(W,nt,20)&&Eu(h,W,nt)<90&&Ue.at(W,nt)&&ye(W,nt,1,0,3,3,1)));let vt=new Map;for(let $ of o.lines)for(let W of[$.p[0],$.p[$.p.length-1]]){let nt=`${Math.round(W[0]/4)}:${Math.round(W[1]/4)}`;vt.set(nt,(vt.get(nt)||[]).concat([W]))}let H=0;for(let $ of vt.values()){if($.length<3||H>=(n?5:9))continue;let[W,nt]=$[0];for(let it of[.8,2.4,4,5.5]){let X=W+Math.cos(it)*7,et=nt+Math.sin(it)*7;if(Ue.at(X,et)&&ye(X,et,1,0,1.4,1.4,.5)){Be(Bt(`well${H++}`,"well",X,et,0,1.3,1.3));break}}}let st=0;for(let $ of o.lines){if($.k==="trail"||$.w<5)continue;let W=x()*20;for(let nt=0;nt<$.p.length-1;nt++){let[it,X]=$.p[nt],[et,gt]=$.p[nt+1],Nt=Math.hypot(et-it,gt-X),te=(et-it)/Nt,Dt=(gt-X)/Nt;for(let St=W;St<Nt&&st<(n?50:120);St+=32){let It=st%2*2-1,Lt=it+te*St-Dt*It*($.w/2+1.2),se=X+Dt*St+te*It*($.w/2+1.2);Ue.at(Lt,se)&&!y.at(Lt,se)&&(Bt(`lamp${st++}`,"lantern",Lt,se,Math.atan2(Dt,te)+(It>0?Math.PI/2:-Math.PI/2),.4,.4),y.stroke([[Lt,se],[Lt,se]],1))}W=0}}}{let x=sn(77),R=n?420:900,F=0,O=["cottage","cottage","townhouse","cottage","smithy","cottage","townhouse","tavern","cottage","hall"];for(let Z of o.lines)if(!(Z.k==="trail"||F>=R))for(let Q of[1,-1]){let Y=x()*6;for(let B=0;B<Z.p.length-1&&F<R;B++){let[vt,H]=Z.p[B],[st,$]=Z.p[B+1],W=Math.hypot(st-vt,$-H);if(W<4)continue;let nt=(st-vt)/W,it=($-H)/W,X=Math.atan2(it,nt),et=Y;for(;et<W-2;){let gt=x()<.9?O[Math.floor(x()*7)]:O[7+Math.floor(x()*3)],[Nt,te]=fe(gt,x(),x()),Dt=Z.w/2+1.8+te+x()*1.2,St=vt+nt*(et+Nt)-it*Q*Dt,It=H+it*(et+Nt)+nt*Q*Dt;Ue.at(St,It)&&ye(St,It,nt,it,Nt,te,.6)?(Be(Bt(`f${F}`,gt,St,It,X+(Q<0?Math.PI:0),Nt,te)),F++,et+=2*Nt+.15+(x()<.25?2+x()*7:0)):et+=2.5}Y=Math.max(0,et-W)}}b.infill=F}{let x=new Map,R=12;for(let H of o.roofs)x.set(`${Math.floor(H.c[0]/R)}:${Math.floor(H.c[1]/R)}`,Math.atan2(H.u[1],H.u[0]));let F=(H,st)=>{let $=Math.floor(H/R),W=Math.floor(st/R);for(let nt=0;nt<3;nt++)for(let it=-nt;it<=nt;it++)for(let X=-nt;X<=nt;X++){let et=x.get(`${$+it}:${W+X}`);if(et!==void 0)return et}return null},O=new ii(a);o.walls.forEach((H,st)=>{hs[st]&&O.stroke(H.p,20,!0)});let Z=n?420:1e3,Q=5,Y=sn(55),B=[];for(let H=-a+8;H<a-8;H+=Q)for(let st=-a+8;st<a-8;st+=Q)B.push([H+(Y()-.5)*3,st+(Y()-.5)*3,Y()]);B.sort((H,st)=>H[2]-st[2]);let vt=0;for(let[H,st]of B){if(vt>=Z)break;let $=Y();if(!O.at(H,st)||K.at(H,st)||y.at(H,st))continue;let W=F(H,st)??Y()*Math.PI,nt=Math.cos(W),it=Math.sin(W);if($>.55){$>.86&&!y.at(H+2,st)&&!y.at(H-2,st)?T.push([H,st,4.5+Y()*3.5,1]):$>.7&&C.push([H,st,.9+Y()*1.4]);continue}if($<.08){let Nt=3+Y()*3,te=2.4+Y()*1.8;if(ye(H,st,nt,it,Nt,te,.8)){D.push({c:[H,st],u:[nt,it],a:Nt,b:te});let Dt=[[-Nt,-te],[Nt,-te],[Nt,te],[-Nt,te]].map(([St,It])=>[H+nt*St-it*It,st+it*St+nt*It]);y.fill([Dt])}continue}let X=$<.11?"barn":$<.14?"hall":$<.2?"cottage":"shed",[et,gt]=fe(X,Y(),Y());ye(H,st,nt,it,et,gt,X==="shed"?.7:1)&&(Be(Bt(`s${vt}`,X,H,st,W,et,gt)),vt++)}b.sheds=vt}{let x=(O,Z,Q,Y)=>{let B=[Z[0]-O[0],Z[1]-O[1]],vt=[Y[0]-Q[0],Y[1]-Q[1]],H=B[0]*vt[1]-B[1]*vt[0];if(Math.abs(H)<1e-9)return null;let st=((Q[0]-O[0])*vt[1]-(Q[1]-O[1])*vt[0])/H,$=((Q[0]-O[0])*B[1]-(Q[1]-O[1])*B[0])/H;return st>=0&&st<=1&&$>=0&&$<=1?[O[0]+B[0]*st,O[1]+B[1]*st]:null},R=0,F=[];for(let O of o.lines)for(let Z=1;Z<O.p.length;Z++)for(let Q of o.waterLines||[])for(let Y=1;Y<Q.p.length;Y++){let B=x(O.p[Z-1],O.p[Z],Q.p[Y-1],Q.p[Y]);if(!B||!f(B[0],B[1],4)||F.some(Lt=>Math.hypot(Lt[0]-B[0],Lt[1]-B[1])<8))continue;F.push(B);let vt=O.p[Z][0]-O.p[Z-1][0],H=O.p[Z][1]-O.p[Z-1][1],st=Math.hypot(vt,H)||1,$=vt/st,W=H/st,nt=Q.w+5,it=O.w/2+.4,X=Math.atan2(W,$),et=O.k==="main",gt=u(B[0]-$*nt/2,B[1]-W*nt/2),Nt=u(B[0]+$*nt/2,B[1]+W*nt/2),te=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([Lt,se])=>[B[0]+$*Lt*nt/2-W*se*it,B[1]+W*Lt*nt/2+$*se*it]);U(`br${R++}`,"bridge",B[0],B[1],nt/2+2,te);let Dt=Math.max(gt,Nt)-ht.z+.45,St=et?P.masonry:P.trim,It=et?bt:jt(9071178);St.box(B[0],B[1],Dt-(et?1.4:.35),Dt,nt/2,it,X,It,xe(It,.9),et?3:1.2);for(let Lt of[-1,1]){let se=B[0]-W*Lt*(it-.15),ge=B[1]+$*Lt*(it-.15);if(et)St.box(se,ge,Dt,Dt+.9,nt/2,.22,X,It,xe(It,.85),3);else{P.trim.box(se,ge,Dt+.85,Dt+.95,nt/2,.06,X,jt(5915696));for(let Ft=-nt/2;Ft<=nt/2+.01;Ft+=1.6)P.trim.box(se+$*Ft,ge+W*Ft,Dt-.3,Dt+.95,.07,.07,X,jt(4864040))}}if(et)for(let Lt of[-nt/4,nt/4])P.masonry.box(B[0]+$*Lt,B[1]+W*Lt,Math.min(0,ht.drop)-1.5,Dt-1.4,.7,it-.2,X,xe(bt,.8),bt,3);else for(let Lt of[-nt/3,0,nt/3])for(let se of[-1,1])P.trim.box(B[0]+$*Lt-W*se*(it-.5),B[1]+W*Lt+$*se*(it-.5),Math.min(0,ht.drop)-1.5,Dt-.3,.12,.12,X,jt(3812384));kt({rings:[te]})}b.bridges=R}(r.drawn||[]).forEach((x,R)=>{if(x?.k!=="wall"||!x.p||x.p.length<2)return;let F=[],O=[];for(let X=1;X<x.p.length;X++){let[et,gt]=x.p[X-1],[Nt,te]=x.p[X],Dt=Math.hypot(Nt-et,te-gt),St=Math.max(1,Math.ceil(Dt/2));for(let It=X===1?0:1;It<=St;It++)F.push([et+(Nt-et)*It/St,gt+(te-gt)*It/St])}let Z=(X,et)=>o.lines.some(gt=>gt.p.some((Nt,te)=>te&&qn(X,et,...gt.p[te-1],...Nt)<gt.w/2+1.2)),Q=0,Y=0;for(let[X,et]of F)Q+=X,Y+=et;Q/=F.length,Y/=F.length;let B=0;for(let[X,et]of F)B=Math.max(B,Math.hypot(X-Q,et-Y));U(`dw${R}`,"wall",Q,Y,B+4,F);let vt=x.h||8,H=2.2,st=[],$=()=>{st.length>1&&zt(st,vt,H,1,!1),st=[]},W=!1;for(let X of F){let et=Z(...X);et&&!W&&(st.length&&O.push(st[st.length-1]),$(),W=!0),!et&&W&&(O.push(X),W=!1),et||st.push(X)}$();let nt=[F[0],F[F.length-1],...O],it=0;for(let X=1;X<F.length-1;X++){it+=Math.hypot(F[X][0]-F[X-1][0],F[X][1]-F[X-1][1]);let et=Math.atan2(F[X][1]-F[X-1][1],F[X][0]-F[X-1][0]),gt=Math.atan2(F[X+1][1]-F[X][1],F[X+1][0]-F[X][0]),Nt=Math.abs(gt-et);Nt>Math.PI&&(Nt=2*Math.PI-Nt),(Nt>.6||it>34)&&nt.every(te=>Math.hypot(te[0]-F[X][0],te[1]-F[X][1])>10)&&(nt.push(F[X]),it=0)}nt.forEach(([X,et],gt)=>Xt(X,et,2.8,vt+4,$t(X+et+gt)<.4?{cone:5,coneTint:[.5,.52,.58],slits:[3,7]}:{slits:[3,7]}));for(let X of O)oe(X[0],X[1],4.5,[1,.6,.28],5,"torch");kt({rings:[]})});let We=(()=>{let x=lt();P=x,vi=0;let R=h.length,F=12,O=4.4,Z=P.masonry,Q=bt,Y=[];for(let W of o.lines)if(W.k!=="trail")for(let nt=0;nt<W.p.length-1;nt++){let[it,X]=W.p[nt],[et,gt]=W.p[nt+1];if(f(it,X)===f(et,gt))continue;let Nt=0,te=1;for(let It=0;It<20;It++){let Lt=(Nt+te)/2;f(it+(et-it)*Lt,X+(gt-X)*Lt)===f(it,X)?Nt=Lt:te=Lt}let Dt=it+(et-it)*Nt,St=X+(gt-X)*Nt;Y.every(It=>Math.hypot(It.x-Dt,It.y-St)>140)&&Y.push({x:Dt,y:St,w:W.w,score:W.w+(W.k==="main"?10:0)})}Y.sort((W,nt)=>nt.score-W.score),Y.length=Math.min(Y.length,4);let B=[];for(let W=0;W<R;W++){let nt=h[W],it=h[(W+1)%R],X=Math.hypot(it[0]-nt[0],it[1]-nt[1]),et=Math.max(1,Math.round(X/6));for(let gt=0;gt<et;gt++)B.push([nt[0]+(it[0]-nt[0])*gt/et,nt[1]+(it[1]-nt[1])*gt/et])}let vt=(W,nt)=>Y.find(it=>Math.hypot(it.x-W,it.y-nt)<it.w/2+4.5),H=0,st=30,$=[];for(let W=0;W<B.length;W++){let[nt,it]=B[W],[X,et]=B[(W+1)%B.length],gt=Math.hypot(X-nt,et-it),Nt=(et-it)/gt,te=-(X-nt)/gt,Dt=(nt+X)/2,St=(it+et)/2;if(H+=gt,st+=gt,vt(Dt,St))continue;let It=Math.min(u(nt,it),u(X,et)),Lt=Math.max(u(nt,it),u(X,et))+F,se=(_e,de,be)=>[_e+Nt*be,de+te*be],[ge,Ft]=se(nt,it,O/2),[Rt,Kt]=se(X,et,O/2),[Ot,Gt]=se(nt,it,-O/2),[Wt,re]=se(X,et,-O/2),he=H/4.5,ne=(H+gt)/4.5,Vt=It-7;Z.quad(qt(ge,Ft,Vt),qt(Rt,Kt,Vt),qt(Rt,Kt,Lt+1.5),qt(ge,Ft,Lt+1.5),[Nt,0,-te],[he,Vt/4.5],[ne,Vt/4.5],[ne,(Lt+1.5)/4.5],[he,(Lt+1.5)/4.5],xe(Q,.4),xe(Q,.4),Q,Q),Z.quad(qt(Wt,re,It-1),qt(Ot,Gt,It-1),qt(Ot,Gt,Lt),qt(Wt,re,Lt),[-Nt,0,te],[ne,0],[he,0],[he,F/3.1],[ne,F/3.1],xe(Q,.5),xe(Q,.5),xe(Q,.92),xe(Q,.92)),Z.quad(qt(Ot,Gt,Lt),qt(ge,Ft,Lt),qt(Rt,Kt,Lt),qt(Wt,re,Lt),[0,1,0],[he,0],[he,1.4],[ne,1.4],[ne,0],jt(10129020)),Z.box(...se(Dt,St,-O/2+.2),Lt,Lt+.7,gt/2,.2,Math.atan2(et-it,X-nt),xe(Q,.85),xe(Q,.7),1.6);for(let _e=-gt/2+.7;_e<gt/2-.4;_e+=2.2){let de=Dt+(X-nt)/gt*_e,be=St+(et-it)/gt*_e,[Pe,Re]=se(de,be,O/2-.35);Z.box(Pe,Re,Lt+1.5,Lt+2.7,.6,.35,Math.atan2(et-it,X-nt),xe(Q,.9+$t(de)*.15),xe(Q,.75),1.6)}st>72&&($.push([Dt,St,Nt,te]),st=0)}for(let[W,nt,it,X]of $)vi=u(W,nt),ht={drop:-8},Xt(W+it*2,nt+X*2,5.4,18+$t(W)*4,$t(nt)<.35?{cone:9,coneTint:[.5,.52,.58],slits:[5,10,15]}:{slits:[5,10,15]}),ht=null;for(let W of Y){vi=u(W.x,W.y);let nt=1e9,it=[1,0];for(let gt=0;gt<R;gt++){let Nt=h[gt],te=h[(gt+1)%R],Dt=qn(W.x,W.y,...Nt,...te);if(Dt<nt){nt=Dt;let St=Math.hypot(te[0]-Nt[0],te[1]-Nt[1]);it=[(te[0]-Nt[0])/St,(te[1]-Nt[1])/St]}}let X=W.w/2+4.5,et=Math.atan2(it[1],it[0]);ht={drop:-8};for(let gt of[-1,1])Xt(W.x+it[0]*gt*(X+2),W.y+it[1]*gt*(X+2),4.6,20,{sides:12,slits:[6,12,16]});P.masonry.box(W.x,W.y,6.5,17,X+1,O/2+1,et,Q,jt(10129020),3);for(let gt=-X;gt<=X;gt+=2.2)P.masonry.box(W.x+it[0]*gt-it[1]*(O/2+.7),W.y+it[1]*gt+it[0]*(O/2+.7),17,18.2,.6,.35,et,xe(Q,.9),xe(Q,.75),1.6);for(let gt of[-1,1]){let Nt=-it[1]*gt,te=it[0]*gt,Dt=(St,It)=>qt(W.x+it[0]*St+Nt*(O/2+1.02),W.y+it[1]*St+te*(O/2+1.02),It);P.trim.quad(Dt(-W.w/2-.6,0),Dt(W.w/2+.6,0),Dt(W.w/2+.6,6.5),Dt(-W.w/2-.6,6.5),[Nt,0,-te],[0,0],[0,0],[0,0],[0,0],jt(920586));for(let St=-W.w/2;St<=W.w/2;St+=.5)P.trim.box(W.x+it[0]*St+Nt*(O/2+1.1),W.y+it[1]*St+te*(O/2+1.1),5,6.4,.04,.04,et,jt(1841688))}for(let gt of[-1,1])oe(W.x-it[1]*gt*(O/2+2),W.y+it[0]*gt*(O/2+2),5.5,[1,.6,.28],6,"torch");ht=null}vi=0;for(let W of rt)if(x[W].count&&!Tt.has(W)){let nt=x[W].mesh(Ut(W));W==="glow"&&(nt.castShadow=!1),l.add(nt)}return{gates:Y,towers:$}})();function qe(x,R=!1){let[F,O]=x.u,Z=-O,Q=F,Y=Math.min(x.a,R?17:24),B=si(x.b,5.5,8),vt=si(B*1.45,7.5,10.5),H=Y-vt/2,st=(2*Y-vt)/2-.5,$=-Y+st,W=(ce,ze)=>[x.c[0]+F*ce+Z*ze,x.c[1]+O*ce+Q*ze],nt=Math.min(0,ht?.drop??0)-.3,it=(ce,ze,Ie,Ne,Te,Ae,Ve=P.masonry,Se=jt(14208960))=>{let He=[W(ce,Ie),W(ze,Ie),W(ze,Ne),W(ce,Ne),W(ce,Ie)],_n=yi(He)>0?1:-1,fn=Te===0?nt:Te;for(let zn=0;zn<4;zn++){let[Nn,oi]=He[zn],[Hn,mi]=He[zn+1],Hi=Math.hypot(Hn-Nn,mi-oi),Cs=(mi-oi)/Hi*_n,Sr=-(Hn-Nn)/Hi*_n;Ve.quad(qt(Nn,oi,fn),qt(Hn,mi,fn),qt(Hn,mi,Ae),qt(Nn,oi,Ae),[Cs,0,-Sr],[0,fn/4.5],[Hi/4.5,fn/4.5],[Hi/4.5,Ae/4.5],[0,Ae/4.5],xe(Se,.55),xe(Se,.55),Se,Se)}Ve.quad(qt(...He[0],Ae),qt(...He[1],Ae),qt(...He[2],Ae),qt(...He[3],Ae),[0,1,0],[0,0],[1,0],[1,1],[0,1],xe(Se,.7))},X=jt(15789284),et=(ce,ze,Ie,Ne,Te,Ae,Ve=!0)=>{let Se=(_n,fn,zn)=>{let[Nn,oi]=Ve?W(ce+_n,ze+Ie*zn):W(ce+Ie*zn,ze+_n);return qt(Nn,oi,fn)},He=Ve?[Z*Ie,0,-Q*Ie]:[F*Ie,0,-O*Ie];P.masonry.quad(Se(-Ae-.22,Ne-.25,.06),Se(Ae+.22,Ne-.25,.06),Se(Ae+.22,Te,.06),Se(-Ae-.22,Te,.06),He,[0,0],[.3,0],[.3,1],[0,1],Mt),P.masonry.tri(Se(-Ae-.22,Te,.06),Se(Ae+.22,Te,.06),Se(0,Te+Ae*1.6+.3,.06),He,[0,0],[.3,0],[.15,.4],Mt),P.masonry.quad(Se(-Ae-.3,Ne-.3,.2),Se(Ae+.3,Ne-.3,.2),Se(Ae+.3,Ne-.15,.2),Se(-Ae-.3,Ne-.15,.2),He,[0,0],[.3,0],[.3,.05],[0,.05],xe(Mt,1.1)),P.glow.quad(Se(-Ae,Ne,.1),Se(Ae,Ne,.1),Se(Ae,Te,.1),Se(-Ae,Te,.1),He,[0,0],[0,0],[0,0],[0,0],[.8,.5,.25]),P.glow.tri(Se(-Ae,Te,.1),Se(Ae,Te,.1),Se(0,Te+Ae*1.5,.1),He,[0,0],[0,0],[0,0],[.8,.5,.25])},gt=10.5,Nt=R?0:3.2,te=Nt>0,Dt=5,St=8,It=B+(te?Nt:0);it($-st,$+st,-B,B,0,gt,P.masonry,X),it($-st-.12,$+st+.12,-B-.12,B+.12,gt-.7,gt-.4,P.masonry,jt(12102808));let Lt=$+st*(.12+$t(x.c[0]*.37)*.2),se=2.4+(R?0:.6);if(te)for(let ce of[-1,1]){it($-st+.4,$+st-.4,ce>0?B:-B-Nt,ce>0?B+Nt:-B,0,Dt,P.masonry,xe(X,.96));let ze=[.47,.49,.53],Ie=2.2;for(let[Ne,Te,Ae]of[[$-st+.1,Lt,0],[Lt,$+st-.1,.25]]){let Ve=Dt-.25-Ae*.4,Se=St+Ae,He=ce*(B+Nt+.45),_n=ce*B,fn=(Hn,mi,Hi)=>{let[Cs,Sr]=W(Hn,mi);return qt(Cs,Sr,Hi)},zn=Math.hypot(Nt+.45,Se-Ve),Nn=.9+.2*$t(Ne*1.3+ce),oi=ce>0?[fn(Ne,He,Ve),fn(Te,He,Ve),fn(Te,_n,Se),fn(Ne,_n,Se)]:[fn(Te,He,Ve),fn(Ne,He,Ve),fn(Ne,_n,Se),fn(Te,_n,Se)];P.slate.quad(...oi,null,[0,0],[(Te-Ne)/Ie,0],[(Te-Ne)/Ie,zn/Ie],[0,zn/Ie],xe(ze,.8*Nn),xe(ze,.8*Nn),xe(ze,Nn),xe(ze,Nn));for(let Hn of[Ne,Te])if(Hn===$-st+.1||Hn===$+st-.1){let[mi,Hi]=W(Hn,He),[Cs,Sr]=W(Hn,_n),Ku=Hn<Lt?-1:1;P.masonry.tri(qt(mi,Hi,Ve),qt(Cs,Sr,Ve),qt(Cs,Sr,Se),[F*Ku,0,-O*Ku],[0,0],[.5,0],[.5,.5],xe(X,.9))}}for(let Ne=$-st+3.2;Ne<$+st-2;Ne+=4.4+$t(Ne*3.1)*1.4)Math.abs(Ne-Lt)>se+1.4&&(et(Ne,ce*(B+Nt),ce,1.7,3.6,.5),et(Ne+.4,ce*B,ce,St+.7,gt-1.3,.38))}else for(let ce=$-st+4.8;ce<$+st-2;ce+=4.6)for(let ze of[-1,1])Math.abs(ce-Lt)>se+1.2&&et(ce,ze*B,ze,3,7.6,.62);let ge=Lt,Ft=(ge-($-st))/2,Rt=($+st-ge)/2,Kt=Math.min(B*Math.tan(Ai(56)),11);xt({c:W($-st+Ft,0),u:x.u,a:Ft,b:B,eave:gt,rise:Kt,hip:!1,mat:"slate",tint:[.47,.49,.53],wall:"stone",gable:X,oe:.4,og:.1,seed:3,sag:.35,dormers:Ft>6?[{s:-Ft*.5,side:1},{s:-Ft*.05,side:-1},{s:Ft*.45,side:1}]:[]}),xt({c:W(ge+Rt,0),u:x.u,a:Rt,b:B,eave:gt,rise:Kt-.35,hip:!1,mat:"slate",tint:[.58,.56,.55],wall:"stone",gable:X,oe:.4,og:.3,seed:7,sag:.18,dormers:Rt>6?[{s:-Rt*.3,side:1},{s:Rt*.3,side:-1}]:[]});{let ce=It+2.2,ze=gt-1.2,Ie=Math.min(se*Math.tan(Ai(58)),Kt-.8);it(Lt-se,Lt+se,-ce,ce,0,ze,P.masonry,xe(X,.97)),xt({c:W(Lt,0),u:[Z,Q],a:ce,b:se,eave:ze,rise:Ie,hip:!1,mat:"slate",tint:[.5,.51,.55],wall:"stone",gable:X,oe:.35,og:.3,seed:11,sag:.1});for(let Ne of[-1,1])et(Lt,Ne*ce,Ne,2.4,ze-1.6,.9)}{let ce=It+.45,ze=te?Dt-.4:7.4;for(let Ie=$-st+1.6+$t(x.c[1])*1.2,Ne=0;Ie<$+st-1.2;Ie+=3.6+$t(Ie*7.7+Ne)*2.6,Ne++)if(!(Math.abs(Ie-Lt)<se+.9))for(let Te of[-1,1]){if($t(Ie*1.7+Te*3.3)<.18)continue;let Ae=Te*ce,Ve=.36+$t(Ie+Te)*.14,Se=.42+$t(Ie*2.3+Te)*.2,He=ze-$t(Ie*5.1+Te)*.9;it(Ie-Ve,Ie+Ve,Ae-Se,Ae+Se,0,He*.55,P.masonry,xe(X,.88+$t(Ie)*.08)),it(Ie-Ve*.8,Ie+Ve*.8,Ae-Se*.55-Te*.15,Ae+Se*.55-Te*.15,He*.55,He,P.masonry,xe(X,.86));let[_n,fn]=W(Ie-Ve*.8,Ae+Te*Se*.4),[zn,Nn]=W(Ie+Ve*.8,Ae+Te*Se*.4),[oi,Hn]=W(Ie+Ve*.8,Ae-Te*Se*.7),[mi,Hi]=W(Ie-Ve*.8,Ae-Te*Se*.7),Cs=Te>0?[qt(_n,fn,He),qt(zn,Nn,He),qt(oi,Hn,He+.7),qt(mi,Hi,He+.7)]:[qt(zn,Nn,He),qt(_n,fn,He),qt(mi,Hi,He+.7),qt(oi,Hn,He+.7)];P.masonry.quad(...Cs,null,[0,0],[.2,0],[.2,.2],[0,.2],xe(X,.8))}}let Ot=3.2,Gt=B*.72,Wt=$-st-Ot+.2;it(Wt-Ot,Wt+Ot,-Gt,Gt,0,7.5,P.masonry,X),et(Wt-Ot,0,-1,2.6,5.6,.75,!1),xt({c:W(Wt,0),u:x.u,a:Ot,b:Gt,eave:7.5,rise:Gt*Math.tan(Ai(54)),hip:!0,mat:"slate",tint:[.48,.5,.53],wall:"stone",gable:X,oe:.35,og:.2,seed:4});let re=si(Lt+(Lt<$?1:-1)*(se+3.2),$-st+2.2,$+st-2.2),he=It;it(re-1.8,re+1.8,he,he+3.6,0,3.6,P.masonry,X),xt({c:W(re,he+1.9),u:[Z,Q],a:1.9,b:1.8,eave:3.6,rise:2.4,hip:!1,mat:"slate",tint:[.52,.54,.58],wall:"stone",gable:X,oe:.3,og:.3,seed:5});{let ce=(Ie,Ne,Te)=>{let[Ae,Ve]=W(re+Ie,Ne);return qt(Ae,Ve,Te)},ze=[Z,0,-Q];P.trim.quad(ce(-.7,he+3.62,0),ce(.7,he+3.62,0),ce(.7,he+3.62,2.6),ce(-.7,he+3.62,2.6),ze,[0,0],[.1,0],[.1,.1],[0,.1],At),it(re-1.4,re+1.4,he+3.6,he+4.4,0,.18,P.masonry,jt(11576464)),it(re-1.2,re+1.2,he+3.6,he+4,.18,.36,P.masonry,jt(12102808))}let ne=vt/2,Vt=R?12:21,_e=R?17:31;it(H-ne,H+ne,-ne,ne,0,Vt,P.masonry,X),it(H-ne*.92,H+ne*.92,-ne*.92,ne*.92,Vt,_e,P.masonry,xe(X,.95));for(let ce of[7,14])it(H-ne-.12,H+ne+.12,-ne-.12,ne+.12,ce,ce+.3,P.masonry,jt(12102808));it(H-ne-.25,H+ne+.25,-ne-.25,ne+.25,Vt-.6,Vt,P.masonry,jt(11576464)),it(H-ne*.92-.3,H+ne*.92+.3,-ne*.92-.3,ne*.92+.3,_e,_e+.7,P.masonry,jt(11576464));for(let ce of[-1,1])for(let ze of[-1,1])it(H+ce*ne-.65,H+ce*ne+.65,ze*ne-.65,ze*ne+.65,0,9,P.masonry,xe(X,.9)),it(H+ce*ne-.5,H+ce*ne+.5,ze*ne-.5,ze*ne+.5,9,Vt-2,P.masonry,xe(X,.88));let de=ne*.92;for(let ce=0;ce<4;ce++){let ze=ce*Math.PI/2,Ie=Math.cos(ze),Ne=Math.sin(ze),Te=[F*Ie-Z*Ne,0,-(O*Ie-Q*Ne)];for(let Ve of[-.42,.42]){let Se=(He,_n,fn)=>{let zn=H+Ie*(de+fn)-Ne*(Ve*de+He),Nn=Ne*(de+fn)+Ie*(Ve*de+He),[oi,Hn]=W(zn,Nn);return qt(oi,Hn,_n)};P.masonry.quad(Se(-.8,Vt+2.7,.04),Se(.8,Vt+2.7,.04),Se(.8,Vt+7.6,.04),Se(-.8,Vt+7.6,.04),Te,[0,0],[.4,0],[.4,1],[0,1],Mt),P.masonry.tri(Se(-.8,Vt+7.6,.04),Se(.8,Vt+7.6,.04),Se(0,Vt+8.6,.04),Te,[0,0],[.4,0],[.2,.3],Mt),P.trim.quad(Se(-.55,Vt+3,.08),Se(.55,Vt+3,.08),Se(.55,Vt+7.4,.08),Se(-.55,Vt+7.4,.08),Te,[0,0],[.1,0],[.1,.1],[0,.1],At),P.trim.tri(Se(-.55,Vt+7.4,.08),Se(.55,Vt+7.4,.08),Se(0,Vt+8.1,.08),Te,[0,0],[.1,0],[0,.1],At);for(let He=Vt+3.4;He<Vt+7.2;He+=.55)P.trim.quad(Se(-.5,He,.14),Se(.5,He,.14),Se(.5,He+.12,.1),Se(-.5,He+.12,.1),[Te[0],.5,Te[2]],[0,0],[.2,0],[.2,.05],[0,.05],jt(3812900))}let Ae=(Ve,Se,He)=>{let _n=H+Ie*(ne+He)-Ne*Ve,fn=Ne*(ne+He)+Ie*Ve,[zn,Nn]=W(_n,fn);return qt(zn,Nn,Se)};P.masonry.quad(Ae(-.7,8.7,.04),Ae(.7,8.7,.04),Ae(.7,13.2,.04),Ae(-.7,13.2,.04),Te,[0,0],[.3,0],[.3,1],[0,1],Mt),P.trim.quad(Ae(-.45,9,.08),Ae(.45,9,.08),Ae(.45,13,.08),Ae(-.45,13,.08),Te,[0,0],[.1,0],[.1,.1],[0,.1],At);for(let Ve=0;Ve<12;Ve++){let Se=Ve/12*Math.PI*2,He=(Ve+1)/12*Math.PI*2;P.masonry.tri(Ae(0,17,.05),Ae(Math.cos(Se),17+Math.sin(Se),.05),Ae(Math.cos(He),17+Math.sin(He),.05),Te,[0,0],[.1,0],[0,.1],jt(15722192))}}let be=(ce,ze,Ie,Ne,Te,Ae,Ve,Se)=>{for(let He=0;He<Ae;He++){let _n=He/Ae*Math.PI*2+Math.PI/Ae,fn=(He+1)/Ae*Math.PI*2+Math.PI/Ae,zn=qt(ce+Math.cos(_n)*Te,ze+Math.sin(_n)*Te,Ie),Nn=qt(ce+Math.cos(fn)*Te,ze+Math.sin(fn)*Te,Ie),oi=qt(ce,ze,Ne),Hn=Math.hypot(Te,Ne-Ie),mi=2*Te*Math.sin(Math.PI/Ae);P[Ve].tri(zn,Nn,oi,null,[0,0],[mi/2.4,0],[mi/4.8,Hn/2.4],xe(Se,.85),xe(Se,.85),Se)}};for(let ce of[-1,1])for(let ze of[-1,1]){let[Ie,Ne]=W(H+ce*(ne*.92+.05),ze*(ne*.92+.05));P.masonry.box(Ie,Ne,_e,_e+1.6,.45,.45,Math.atan2(O,F),jt(13155238),jt(13155238),1.6),be(Ie,Ne,_e+1.6,_e+5.2,.5,4,"masonry",jt(12628636))}let[Pe,Re]=W(H,0),De=vt*(R?1:2.35);be(Pe,Re,_e+.6,_e+.6+De,ne,8,"slate",[.5,.52,.56]);for(let ce=0;ce<4;ce++){let ze=ce*Math.PI/2+Math.atan2(O,F),Ie=Math.cos(ze),Ne=Math.sin(ze),Te=ne*.62,Ae=_e+.6+De*.28,Ve=(Se,He,_n)=>qt(Pe+Ie*Se-Ne*He,Re+Ne*Se+Ie*He,_n);P.trim.quad(Ve(Te,-.5,Ae),Ve(Te,.5,Ae),Ve(Te,.5,Ae+1.3),Ve(Te,-.5,Ae+1.3),[Ie,0,-Ne],[0,0],[.1,0],[.1,.1],[0,.1],jt(1380622));for(let Se of[1,-1])P.slate.quad(Ve(Te+.3,Se*.7,Ae+1.2),Ve(Te+.3,0,Ae+1.9),Ve(Te-.9,0,Ae+1.9),Ve(Te-.9,Se*.7,Ae+1.2),null,[0,0],[.3,0],[.3,.4],[0,.4],[.55,.56,.6])}P.trim.box(Pe,Re,_e+.6+De,_e+2.4+De,.06,.06,0,jt(2762274)),P.trim.box(Pe,Re,_e+1.6+De,_e+1.75+De,.5,.05,Math.atan2(O,F),jt(2762274));let on=[W(-Y-6,-B-6),W(Y+4,-B-6),W(Y+4,B+6),W(-Y-6,B+6)];return{centre:W(H,0),top:_e+.6+De+vi,yard:on,ring:[W(-Y-7,-It-2.5),W(Y,-It-2.5),W(Y,It+4),W(-Y-7,It+4)]}}let Oe=new Mn,Ke=[];l.add(Oe);function un(x,R){let F={};for(let Z of rt){let Q=x[Z];if(!Q.count||Tt.has(Z))continue;let Y=Q.mesh(Ut(Z));if(Z==="glow"&&(Y.castShadow=!1,$n.push(Y),Y.visible=G.uNight.value>.02),Y.userData.ranges=[],R.add(Y),Ke.push(Y),F[Z]=Y,Z==="detail"){Y.castShadow=!0,Y.geometry.computeBoundingSphere();let B=Y.geometry.boundingSphere.center;Y.userData.centre=[B.x,B.y,B.z],gn.push(Y)}}let O=new Map;for(let Z of V)Z.T===x&&(Z.ranges=[],rt.forEach((Q,Y)=>{let B=Z.end[Y]-Z.start[Y];if(B<=0)return;if(Tt.has(Q)){let H=`${Q}:${Math.floor(Z.x/q)}:${Math.floor(Z.y/q)}`;O.has(H)||O.set(H,{k:Q,parts:[]}),O.get(H).parts.push([Z,Z.start[Y],B]);return}let vt={mesh:F[Q],start:Z.start[Y],count:B};Z.ranges.push(vt),F[Q].userData.ranges.push([vt.start,vt.start+B,Z])}));for(let{k:Z,parts:Q}of O.values()){let Y=x[Z],B=Q.reduce((et,gt)=>et+gt[2],0),vt=new Float32Array(B*3),H=new Float32Array(B*3),st=new Float32Array(B*2),$=new Float32Array(B*3),W=0;for(let[,et,gt]of Q)vt.set(Y.pos.slice(et*3,(et+gt)*3),W*3),H.set(Y.nor.slice(et*3,(et+gt)*3),W*3),st.set(Y.uv.slice(et*2,(et+gt)*2),W*2),$.set(Y.col.slice(et*3,(et+gt)*3),W*3),W+=gt;let nt=new je;nt.setAttribute("position",new ln(vt,3)),nt.setAttribute("normal",new ln(H,3)),nt.setAttribute("uv",new ln(st,2)),nt.setAttribute("color",new ln($,3));let it=new Ye(nt,Ut(Z));it.castShadow=it.receiveShadow=!0,it.visible=!1,nt.computeBoundingSphere();let X=nt.boundingSphere.center;it.userData.centre=[X.x,X.y,X.z],it.userData.rad=nt.boundingSphere.radius,it.userData.ranges=[],W=0;for(let[et,,gt]of Q){let Nt={mesh:it,start:W,count:gt};et.ranges.push(Nt),it.userData.ranges.push([W,W+gt,et]),W+=gt}R.add(it),Ke.push(it),rn.push(it)}for(let Z of V)Z.T===x&&(delete Z.T,delete Z.start,delete Z.end);for(let Z of rt)x[Z]=null;return F}let gn=[],$n=[],rn=[];for(let x of ft.values())un(x,Oe);b.buildings+=b.infill+(b.sheds||0);let ke=jd({half:a,phone:n,noiseTex:M,U:G,floor:d.floor??-150});l.add(ke.group);let zi=V.filter(x=>x.rings).flatMap(x=>x.rings),Ze=5,Un=Math.ceil(2*a/Ze),Qi=new Float32Array(Un*Un).fill(1e9);for(let x of V)if(x.rings&&x.r){let R=Math.max(0,Math.floor((x.x-x.r-45+a)/Ze)),F=Math.min(Un-1,Math.floor((x.x+x.r+45+a)/Ze)),O=Math.max(0,Math.floor((x.y-x.r-45+a)/Ze)),Z=Math.min(Un-1,Math.floor((x.y+x.r+45+a)/Ze));for(let Q=O;Q<=Z;Q++)for(let Y=R;Y<=F;Y++){let B=Math.hypot(Y*Ze-a+2.5-x.x,Q*Ze-a+2.5-x.y)-x.r;B<Qi[Q*Un+Y]&&(Qi[Q*Un+Y]=B)}}let Kn=(x,R)=>{let F=Math.floor((x+a)/Ze),O=Math.floor((R+a)/Ze);return F>=0&&O>=0&&F<Un&&O<Un?Qi[O*Un+F]:1e9},As={at:(x,R)=>Kn(x,R)<20},xn={at:(x,R)=>Kn(x,R)<45},bi=(x,R)=>gr(x/85+3.1,R/85-1.7)*.75+gr(x/31-7.3,R/31+2.2)*.25,Rs=o.trees.filter(([x,R,,F])=>{if(I.at(x,R)||!f(x,R,8))return!1;if(F)return!0;let O=$t(x*.71+R*1.37),Z=bi(x,R);return Z<.4?O<.06:As.at(x,R)?O<.5+(Z-.4)*.8:xn.at(x,R)?O<.8:!0});if(s||n)for(let x=-a;x<a;x+=7)for(let R=-a;R<a;R+=7){let F=R+($t(x*.13)-.5)*2,O=x+($t(R*.17)-.5)*1.2;bi(F,O)>.34||!xn.at(F,O)||As.at(F,O)&&$t(F+O)<.5||gr(F/60+9.1,O/60)<.45||!f(F,O,10)||y.at(F,O)||I.at(F,O)||Ts(F,O,6)||Rs.push([F,O,1.6+$t(F*3.1+O)*.8,1])}let pi=Rs.concat(T),kn=Kd(pi,{phone:n,sunDir:m,bushes:C.filter(([x,R])=>f(x,R,8)),hAt:u,U:G,nearWater:(x,R)=>Ts(x,R,14),wild:{list:ke.trees,at:ke.height},impostors:t.impostors!==!1});l.add(kn.group),b.trees=kn.count;let jn=l_(o,{occ:y,houses:I,r:c,art:e,noiseTex:M,church:Qe,phone:n,plots:D,hAt:u,U:G,inside:f,rings:zi,markets:V.filter(x=>x.type==="market"||x.type==="covered"),gates:We?.gates||[]});l.add(jn.group),b.clutter=jn.count;for(let x of[...kn.items,...jn.items])V.push(x),at.set(x.id,x);Ke.push(...jn.pickables);let br=()=>({rings:V.filter(x=>x.rings&&!x.edit?.del).flatMap(x=>x.edit?x.rings.map(R=>R.map(F=>wr(x,F))):x.rings),trees:V.filter(x=>x.type==="tree"&&!x.edit?.del).map(x=>{let[R,F]=x.edit?wr(x,[x.x,x.y]):[x.x,x.y];return[R,F,x.H*.6*(x.edit?.s??1)]}),blots:V.filter(x=>x.blot&&!x.edit?.del).map(x=>{let[R,F]=x.edit?wr(x,[x.x,x.y]):[x.x,x.y];return[R,F,x.blot*(x.edit?.s??1)]})}),us=h_(o,{art:e,size:t.groundSize||(n?2048:4096),noiseTex:M,church:Qe,half:a,plots:D,hAt:u,phone:n,U:G,...br()});l.add(us.mesh),us.water&&l.add(us.water);let Wu=c_({ground:us,hAt:u,half:a,phone:n,onBuilding:(x,R)=>I.at(x,R)===1,inside:f,mats:jn.mats});l.add(Wu.group);let ri=new co(Ni.sun,Ni.sunPower);ri.castShadow=!0;let Jl=t.shadowSize||(n?2048:4096);ri.shadow.mapSize.set(Jl,Jl),ri.shadow.bias=-3e-4,ri.shadow.normalBias=.25,ri.shadow.camera.near=1,ri.shadow.camera.far=1800;let Xu=new lo(9345248,6968384,.5);l.add(ri,ri.target,Xu);let qu=cs(Ny(v,g),{repeat:!1,aniso:1});qu.mapping=Yo;let Ci=null,Po=new Sl,C0=new Xi(new ut(0,1,0),0),Yu=new ut;function P0(x,R){x.updateMatrixWorld();let F=1e9,O=1e9,Z=-1e9,Q=-1e9;for(let[W,nt]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){Po.setFromCamera(new ie(W,nt),x);let it=Po.ray.direction,X;it.y<-.05&&Po.ray.intersectPlane(C0,Yu)?X=Yu.clone():X=Po.ray.origin.clone().addScaledVector(new ut(it.x,0,it.z).normalize(),900);let et=Po.ray.origin;X.distanceTo(et)>1100&&(X=et.clone().add(X.sub(et).setLength(1100))),F=Math.min(F,X.x),Z=Math.max(Z,X.x),O=Math.min(O,X.z),Q=Math.max(Q,X.z)}let Y=(F+Z)/2,B=(O+Q)/2,vt=Math.max(40,Math.hypot(Z-F,Q-O)/2)*1.1+30;if(vt=Math.min(vt,n?380:520),!R&&Ci&&Math.hypot(Ci.x-Y,Ci.z-B)<Ci.R*.22&&vt<Ci.R*1&&vt>Ci.R*.6)return!1;vt=Math.ceil(vt/20)*20;let H=2*vt/Jl,st=W=>Math.round(W/H)*H;Ci={x:st(Y),z:st(B),R:vt};let $=ri.shadow.camera;return $.left=-vt,$.right=vt,$.top=vt,$.bottom=-vt,$.updateProjectionMatrix(),ri.target.position.set(Ci.x,u(Ci.x,-Ci.z),Ci.z),ri.position.copy(ri.target.position).addScaledVector(m,800),ri.target.updateMatrixWorld(),ri.updateMatrixWorld(),!0}let I0=new tn,D0=new tn,L0=new tn,U0=new tn,N0=new tn;function wr(x,[R,F]){let O=x.edit||{},Z=Math.cos(O.rot||0),Q=Math.sin(O.rot||0),Y=O.s??1,B=R-x.x,vt=F-x.y;return[x.x+(O.dx||0)+Y*(Z*B-Q*vt),x.y+(O.dy||0)+Y*(Q*B+Z*vt)]}function F0(x,R,F){let O=R.del?1e-4:R.s??1,Z=x.x+(R.dx||0),Q=x.y+(R.dy||0),Y=u(Z,Q)-u(x.x,x.y)+(R.lift||0);return F.makeTranslation(Z,x.z0+Y,-Q),F.multiply(D0.makeRotationY(R.rot||0)).multiply(L0.makeScale(O,O,O)).multiply(U0.makeTranslation(-x.x,-x.z0,x.y)),F}function $u(x){x.z0===void 0&&(x.z0=x.z??u(x.x,x.y));let R=x.edit||{},F=F0(x,R,I0),O=F.elements,Z=Math.cos(R.rot||0),Q=Math.sin(R.rot||0);for(let Y of x.ranges||[]){let B=Y.mesh.geometry,vt=B.attributes.position,H=B.attributes.normal,st=Y.start*3,$=(Y.start+Y.count)*3;Y.base||(Y.base={p:vt.array.slice(st,$),n:H.array.slice(st,$)});let W=Y.base.p,nt=Y.base.n,it=vt.array,X=H.array;for(let et=0;et<W.length;et+=3){let gt=W[et],Nt=W[et+1],te=W[et+2];it[st+et]=O[0]*gt+O[4]*Nt+O[8]*te+O[12],it[st+et+1]=O[1]*gt+O[5]*Nt+O[9]*te+O[13],it[st+et+2]=O[2]*gt+O[6]*Nt+O[10]*te+O[14];let Dt=nt[et],St=nt[et+2];X[st+et]=Z*Dt+Q*St,X[st+et+1]=nt[et+1],X[st+et+2]=-Q*Dt+Z*St}vt.addUpdateRange(st,$-st),vt.needsUpdate=!0,H.addUpdateRange(st,$-st),H.needsUpdate=!0,Y.mesh.userData.dirty=!0}if(x.inst){let[Y,B]=x.inst;x.baseM||(x.baseM=new tn,Y.getMatrixAt(B,x.baseM)),Y.setMatrixAt(B,N0.multiplyMatrices(F,x.baseM)),Y.instanceMatrix.needsUpdate=!0,Y.userData.dirty=!0}x.matrix&&(x.baseM||(x.baseM=x.matrix.clone()),x.matrix.multiplyMatrices(F,x.baseM),kn.dirty())}let Kl=new Mn;l.add(Kl);function Zu(x){let{id:R,x:F,y:O}=x;if(at.has(R))return at.get(R);let Z=null;if(x.from){let Q=at.get(x.from);if(!Q)return null;if(Q.ranges){Z={id:R,type:Q.type,x:F,y:O,r:Q.r,z:u(F,O),ranges:[],rings:Q.rings&&Q.rings.map(H=>H.map(([st,$])=>[st+F-Q.x,$+O-Q.y]))};let Y=Z.z-(Q.z0??Q.z),B=F-Q.x,vt=O-Q.y;for(let H of Q.ranges){let st=H.mesh.geometry,$=H.start*3,W=(H.start+H.count)*3,nt=new je,it=(H.base?H.base.p:st.attributes.position.array.slice($,W)).slice();for(let et=0;et<it.length;et+=3)it[et]+=B,it[et+1]+=Y,it[et+2]-=vt;nt.setAttribute("position",new ln(it,3)),nt.setAttribute("normal",new ln((H.base?H.base.n:st.attributes.normal.array.slice($,W)).slice(),3)),nt.setAttribute("uv",new ln(st.attributes.uv.array.slice(H.start*2,(H.start+H.count)*2),2)),nt.setAttribute("color",new ln(st.attributes.color.array.slice($,W),3));let X=new Ye(nt,H.mesh.material);X.castShadow=H.mesh.castShadow,X.receiveShadow=!0,X.userData.ranges=[[0,H.count,Z]],Kl.add(X),Ke.push(X),Z.ranges.push({mesh:X,start:0,count:H.count})}}else Q.type==="tree"?Z=kn.add(Q.kind,F,O,Q):Q.inst&&(Z=jn.add(Q.kind,F,O,Q))}else if(mt[x.type]||x.type==="church"){let Q=lt(),Y=x.rot0??0;if(x.type==="church"){let vt={c:[F,O],u:[Math.cos(Y),Math.sin(Y)],a:17,b:6.5,fill:1},H=[[-17,-6.5],[17,-6.5],[17,6.5],[-17,6.5]].map(([$,W])=>[F+vt.u[0]*$-vt.u[1]*W,O+vt.u[1]*$+vt.u[0]*W]);U(R,"church",F,O,22,H,Q);let st=qe(vt);Z=kt({rings:[st.yard.concat([st.yard[0]])]})}else{let[vt,H]=fe(x.type,.5,.5);Z=Bt(R,x.type,F,O,Y,vt,H,Q)}V.pop(),at.delete(R),Z.T=Q;let B=V.length;V.push(Z),un(Q,Kl),V.length=B}else x.type==="tree"||x.type==="bush"||x.type.startsWith("tree:")?Z=kn.add(x.type,F,O,null):Z=jn.add(x.type,F,O,null);return Z?(Z.id=R,Z.added=!0,V.push(Z),at.set(R,Z),Z):null}for(let x of r.added||[])Zu(x);for(let[x,R]of Object.entries(r.objects||{})){let F=at.get(x);F&&(F.edit=R,$u(F))}let Ju=()=>{for(let x of Ke)x.userData.dirty&&(x.geometry.computeBoundingSphere(),x.isInstancedMesh&&x.computeBoundingSphere(),x.userData.dirty=!1)};(Object.keys(r.objects||{}).length||(r.added||[]).length)&&(Ju(),us.repaint(br()));let B0=(x,R)=>{let F=x.userData.ranges,O=0,Z=F.length-1;for(;O<=Z;){let Q=O+Z>>1;if(R<F[Q][0])Z=Q-1;else if(R>=F[Q][1])O=Q+1;else return F[Q][2]}return null};return{root:l,sun:ri,fill:Xu,sunDir:m,sky:qu,stats:b,church:Qe,scene:o,objects:V,plots:D,byId:at,hAt:u,ground:us,U:G,smoke:S,glows:_,area:h,wall:We,inside:f,trees:kn,wild:ke,land:d,fog:new ro(Ni.fog,Ni.fogDensity),background:new Ce(Ni.fog),update(x,R=!1){kn.lod(x),Wu.update(x);let F=n?80:100,O=G.uNight.value>.02;for(let Y of $n)Y.visible=O;for(let Y of gn){let B=Y.userData.centre;Y.visible=Math.hypot(x.position.x-B[0],x.position.y-B[1],x.position.z-B[2])<F+ct*.71}let Z=!1,Q=n?34:48;for(let Y of rn){let B=Y.userData.centre,vt=Math.hypot(x.position.x-B[0],x.position.y-B[1],x.position.z-B[2])<Q+Y.userData.rad;vt!==Y.visible&&(Y.visible=vt,Z=!0)}return P0(x,R||Z)},setSun(x){m.copy(x),Ci=null},materials:[kn.material],pick(x){let R=x.intersectObjects([...Ke,...kn.pickables()],!1);for(let B of R){let vt=B.object.userData.ranges?B0(B.object,B.faceIndex*3):B.object.userData.items?.[B.instanceId];if(vt&&!vt.edit?.del)return{object:vt,point:B.point}}let F=x.intersectObject(us.mesh,!1)[0];if(!F)return null;let O=F.point.x,Z=-F.point.z,Q=null,Y=1e9;for(let B of[...o.lines,...o.waterLines||[]])if(B.i!==void 0)for(let vt=0;vt<B.p.length-1;vt++){let H=qn(O,Z,...B.p[vt],...B.p[vt+1])-B.w/2;H<Y&&(Y=H,Q=B)}return{point:F.point,line:Y<1.5?Q:null}},groundAt(x){let R=x.intersectObject(us.mesh,!1)[0];return R?R.point:null},onBuilding(x,R){return I.at(x,R)===1},edit(x,R){x.edit=R,$u(x)},add:Zu,commit({ground:x=!0}={}){Ju(),x&&us.repaint(br())},smokeNow(){return S.map(x=>{let R=x.owner&&at.get(x.owner);if(!R||!R.edit)return x;if(R.edit.del)return null;let[F,O]=wr(R,[x.x,x.y]);return{...x,x:F,y:O,z:x.z+u(F,O)-u(x.x,x.y)}}).filter(Boolean)},wheelsNow(){return A.map(x=>{let R=x.owner&&at.get(x.owner);if(!R||!R.edit)return x;if(R.edit.del)return null;let[F,O]=wr(R,[x.x,x.y]);return{...x,x:F,y:O,z:x.z+u(F,O)-u(x.x,x.y),ang:x.ang+(R.edit.rot||0),R:x.R*(R.edit.s??1)}}).filter(Boolean)},glowsNow(){return _.map(x=>{let R=x.owner&&at.get(x.owner);if(!R||!R.edit)return x;if(R.edit.del)return null;let[F,O]=wr(R,[x.x,x.y]);return{...x,x:F,y:O,z:x.z+u(F,O)-u(x.x,x.y)}}).filter(Boolean)}}}function t0(i,t){let e=i.length-1,n=yi(i)>0?1:-1,s=[],r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[1]-o[1])/l*n,-(a[0]-o[0])/l*n]};for(let o=0;o<e;o++){let a=i[(o-1+e)%e],l=i[o],c=i[o+1],h=r(a,l),d=r(l,c),u=1+h[0]*d[0]+h[1]*d[1],f=t/Math.max(u,.3);s.push([l[0]+(h[0]+d[0])*f,l[1]+(h[1]+d[1])*f])}return s.push(s[0]),s}function ha(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function e0(i){let t=i.slice(0,-1),e=Math.abs(yi(i)),n=as(t,e);if(!n)return[];if(n.fill>.9||e<40)return[{c:n.c,u:n.u,a:n.a,b:n.b}];let[s,r]=n.u,o=-r,a=s,l=.5,c=Math.ceil(2*n.a/l),h=Math.ceil(2*n.b/l),d=t.map(([v,g])=>[(v-n.c[0])*s+(g-n.c[1])*r,(v-n.c[0])*o+(g-n.c[1])*a]),u=new Uint8Array(c*h);for(let v=0;v<h;v++){let g=-n.b+(v+.5)*l,m=[];for(let b=0;b<d.length;b++){let M=d[b],y=d[(b+1)%d.length];M[1]>g!=y[1]>g&&m.push(M[0]+(g-M[1])/(y[1]-M[1])*(y[0]-M[0]))}m.sort((b,M)=>b-M);for(let b=0;b+1<m.length;b+=2)for(let M=Math.max(0,Math.ceil((m[b]+n.a)/l-.5));M<Math.min(c,Math.floor((m[b+1]+n.a)/l+.5));M++)u[v*c+M]=1}let f=[],p=new Int32Array(c);for(let v=0;v<5;v++){let g=null;p.fill(0);for(let T=0;T<h;T++){for(let D=0;D<c;D++)p[D]=u[T*c+D]?p[D]+1:0;let C=[];for(let D=0;D<=c;D++){let S=D<c?p[D]:0,_=D;for(;C.length&&C[C.length-1][1]>=S;){let[A,K]=C.pop(),k=K*(D-A);K>0&&(!g||k>g.area)&&(g={area:k,i0:A,i1:D,j0:T-K+1,j1:T+1}),_=A}C.push([_,S])}}if(!g)break;let m=(g.i1-g.i0)*l,b=(g.j1-g.j0)*l;if(Math.min(m,b)<2.6||m*b<14)break;for(let T=g.j0;T<g.j1;T++)for(let C=g.i0;C<g.i1;C++)u[T*c+C]=0;let M=-n.a+(g.i0+g.i1)/2*l,y=-n.b+(g.j0+g.j1)/2*l,I=[n.c[0]+s*M+o*y,n.c[1]+r*M+a*y];f.push(m>=b?{c:I,u:[s,r],a:m/2,b:b/2}:{c:I,u:[o,a],a:b/2,b:m/2})}return f}function an(i,t){let e=i.getAttribute("position").count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t[0],n[s*3+1]=t[1],n[s*3+2]=t[2];return i.setAttribute("color",new ln(n,3)),i.index?i.toNonIndexed():i}function ky(){let i=new In(.32,.32,.92,9,3),t=i.getAttribute("position"),e=t.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){let r=t.getY(s),o=1+.12*Math.cos(r/.46*Math.PI*.5);t.setX(s,t.getX(s)*o),t.setZ(s,t.getZ(s)*o);let a=Math.abs(Math.abs(r)-.3)<.05||Math.abs(r)>.44?.45:1;n[s*3]=n[s*3+1]=n[s*3+2]=a}return i.translate(0,.46,0),i.computeVertexNormals(),i.setAttribute("color",new ln(n,3)),i.toNonIndexed()}function zy(){let i=[],t=new Pn(2.3,.18,1.25);t.translate(0,.72,0),i.push(an(t,[1,1,1]));for(let s of[-.6,.6]){let r=new Pn(2.3,.4,.07);r.translate(0,.98,s),i.push(an(r,[.9,.9,.9]))}for(let s of[-1.12,1.12]){let r=new Pn(.07,.4,1.25);r.translate(s,.98,0),i.push(an(r,[.9,.9,.9]))}for(let s of[-.72,.72]){let r=new In(.55,.55,.09,14);r.rotateX(Math.PI/2),r.translate(.15,.55,s),i.push(an(r,[.5,.45,.4]))}for(let s of[-.35,.35]){let r=new Pn(1.9,.08,.08);r.rotateZ(.28),r.translate(2,.42,s),i.push(an(r,[.8,.8,.8]))}let e=new Pn(1.4,.4,.9);e.translate(-.2,1,0),i.push(an(e,[1.3,1.15,.8]));let n=Xn(i);return n.computeVertexNormals(),n}function Hy(){let i=[],t=[[4,0],[3,1],[2,2]];for(let[e,n]of t)for(let s=0;s<e;s++){let r=new In(.13,.13,1.6,7);r.rotateX(Math.PI/2),r.translate((s-(e-1)/2)*.27,.13+n*.23,0),i.push(an(r,[.85+s%2*.15,.8,.72]))}return Xn(i)}function Tu(i){let t=new ur(.5,0),e=t.getAttribute("position"),n=sn(i);for(let r=0;r<e.count;r++){let o=.75+n()*.4;e.setXYZ(r,e.getX(r)*o,e.getY(r)*o*.6,e.getZ(r)*o)}let s=aa(t,.001);return s.computeVertexNormals(),an(s.toNonIndexed(),[1,1,1])}function Vy(){return an(new Pn(.8,.7,.8).translate(0,.35,0),[1,1,1])}function Gy(){let i=new qs(.32,8,6);return i.scale(1,.75,.8),i.translate(0,.22,0),an(i,[1.5,1.35,1.05])}function r0(i){let t=sn(i),e=[],n=[];for(let o=0;o<9;o++){let a=t()*6.28,l=t()*.12,c=Math.cos(a)*l,h=Math.sin(a)*l,d=.25+t()*.35,u=.025+t()*.02,f=.1+t()*.18,p=a+(t()-.5),v=c+Math.cos(p)*f,g=h+Math.sin(p)*f,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,v,d,g);let M=.75+t()*.5;n.push(.35,.35,.3,.35,.35,.3,M,M,M*.9)}let s=new je;s.setAttribute("position",new Le(e,3)),s.setAttribute("color",new Le(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function Wy(){let i=[],t=new Pn(.11,1.05,.11);t.translate(-1.25,.52,0),i.push(an(t,[.8,.8,.8]));for(let[e,n]of[[.42,.02],[.82,-.03]]){let s=new Pn(2.55,.07,.05);s.rotateZ(n),s.translate(0,e,0),i.push(an(s,[1,1,1]))}return Xn(i)}function Xy(){let i=[];for(let t=0;t<5;t++){let e=new In(.03,.035,.9,4);e.translate(-1+t*.5,.45,0),i.push(an(e.toNonIndexed(),[.7,.7,.7]))}for(let t=0;t<6;t++){let e=new Pn(2,.09,.07);e.translate(0,.12+t*.13,t%2?.02:-.02),i.push(an(e,[.95-t%2*.12,.92,.85]))}return Xn(i)}function qy(){let i=new qs(1.3,10,7,0,Math.PI*2,0,Math.PI*.62);i.scale(1,1.25,1);let t=i.attributes.position;for(let n=0;n<t.count;n++){let s=1+Math.sin(t.getX(n)*7+t.getY(n)*5)*.04;t.setXYZ(n,t.getX(n)*s,t.getY(n),t.getZ(n)*s)}i.translate(0,-.35,0),i.computeVertexNormals();let e=[];for(let n=0;n<t.count;n++){let s=t.getY(n),r=.55+.45*Math.min(1,Math.max(0,(s+.35)/1.6)),o=.9+.2*Math.sin(t.getX(n)*13+t.getZ(n)*11);e.push(.95*r*o,.8*r*o,.52*r*o)}return i.setAttribute("color",new Le(e,3)),i.index?i.toNonIndexed():i}function Yy(){let i=[],t=new Pn(2,.5,.7);t.translate(0,.35,0),i.push(an(t,[.9,.9,.9]));let e=new Pn(1.85,.05,.55);return e.translate(0,.58,0),i.push(an(e,[.18,.2,.2])),Xn(i)}function yn(i,t,e,n,s,r,o,a=0,l=0){let c=new Pn(i,t,e);return a&&c.rotateX(a),l&&c.rotateZ(l),c.translate(n,s,r),an(c,o)}function $y(){let i=[],t=Math.atan2(.9,3.8);for(let e of[-.22,.22])i.push(yn(.06,3.9,.06,e,1.95,.5,[.9,.85,.75],t));for(let e=0;e<11;e++){let n=.3+e*.33;i.push(yn(.5,.04,.04,0,n,.95-n/3.9*.9,[.8,.75,.66]))}return Xn(i)}function Zy(){return Xn([yn(1.6,.07,.34,0,.45,.35,[1,.95,.85]),yn(.08,.45,.3,-.65,.22,.35,[.8,.75,.68]),yn(.08,.45,.3,.65,.22,.35,[.8,.75,.68])])}function Jy(i){let t=sn(i),e=[],n=[],s=[];for(let o=0;o<52;o++){let a=Math.pow(t(),1.3)*4.4,l=(t()-.5)*(2.4-a*.35),c=.16+t()*.2,h=.05+t()*.12,d=t()*6.3,u=.4+t()*.45;for(let f=0;f<3;f++){let p=d+f*2.09+(t()-.5)*.9,v=c*(.6+t()*.7);n.push(l+Math.cos(p)*v,a+.15+Math.sin(p)*v,h+(t()-.5)*.08),s.push(.06*u,.095*u,.035*u)}}let r=new je;return r.setAttribute("position",new Le(n,3)),r.setAttribute("color",new Le(s,3)),r.setAttribute("uv",new Le(new Array(n.length/3*2).fill(.5),2)),r.computeVertexNormals(),r}function Ky(i){let t=sn(i),e=[],n=[];for(let o=0;o<16;o++){let a=t()*6.28,l=t()*.35,c=Math.cos(a)*l,h=Math.sin(a)*l,d=.9+t()*.9,u=.02+t()*.015,f=a+(t()-.5),p=.08+t()*.25,v=c+Math.cos(f)*p,g=h+Math.sin(f)*p,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,v,d,g);let M=.7+t()*.4,y=t()<.3;if(n.push(.3,.32,.22,.3,.32,.22,y?.9*M:.55*M,y?.75*M:.62*M,y?.45*M:.32*M),o%5===0){let I=d*.82,T=d*.97,C=.035;for(let[D,S]of[[C,0],[0,C]])e.push(v*.85-D,I,g*.85-S,v*.85+D,I,g*.85+S,v*.9,T,g*.9),n.push(.22,.14,.08,.22,.14,.08,.26,.17,.1)}}let s=new je;s.setAttribute("position",new Le(e,3)),s.setAttribute("color",new Le(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function jy(){let i=new Pn(2.4,1.6,1.2);i.translate(0,.8,0);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.getY(r)>1&&s.getZ(r)>0&&s.setZ(r,s.getZ(r)-.7)}i.computeVertexNormals();let t=new In(.55,.55,.3,12);t.rotateX(Math.PI/2-.35),t.translate(0,.95,.42);let e=new Xs(.2,10);e.rotateX(-.35),e.translate(0,.98,.6);let n=new Xs(.07,8);return n.rotateX(-.35),n.translate(0,.98,.61),Xn([an(i.toNonIndexed(),[.32,.36,.18]),an(t.toNonIndexed(),[.9,.75,.45]),an(e.toNonIndexed(),[1.3,1.3,1.25]),an(n.toNonIndexed(),[.08,.06,.05])])}function Qy(){let i=[yn(1.3,.8,1,0,.75,0,[1,.92,.8]),yn(1.5,.06,1.25,0,1.25,0,[.7,.6,.5],.25),yn(.3,.04,1,.55,.2,.75,[.85,.8,.7],-.45)];for(let[t,e]of[[-.55,-.4],[.55,-.4],[-.55,.4],[.55,.4]])i.push(yn(.07,.4,.07,t,.18,e,[.7,.65,.58]));return Xn(i)}function t_(){let i=[];for(let t=0;t<5;t++){i.push(yn(3.4,.12,.42,0,.06,-1.1+t*.55,[.42,.3,.2]));for(let e=0;e<8;e++){let n=new qs(.17,5,3);n.scale(1,.7,1),n.translate(-1.5+e*.43,.2,-1.1+t*.55),i.push(an(n,t%2?[.38,.55,.2]:[.3,.46,.22]))}}return Xn(i)}function e_(){let i=[yn(.08,2.2,.08,-2.4,1.1,0,[.7,.62,.52]),yn(.08,2.2,.08,2.4,1.1,0,[.7,.62,.52]),yn(4.8,.015,.015,0,2.05,0,[.5,.48,.45])],t=[[.44,.41,.36],[.4,.36,.3],[.36,.15,.1],[.38,.37,.36],[.17,.2,.3]];for(let e=0;e<5;e++){let n=.5+e%3*.2,s=.6+e%2*.35,r=new hi(n,s);r.translate(-1.8+e*.9,2.04-s/2,0),i.push(an(r,t[e]))}return Xn(i)}function n_(){let i=[];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,n=new oo(.17,0);n.scale(1.2,.7,1),n.translate(Math.cos(e)*.62,.08,Math.sin(e)*.62),i.push(an(n,[.26+t%3*.04,.24,.22]))}for(let t=0;t<3;t++){let e=new In(.06,.07,.9,5);e.rotateZ(Math.PI/2-.25),e.rotateY(t/3*Math.PI*2),e.translate(0,.16,0),i.push(an(e,[.12,.09,.07]))}i.push(an(new In(.4,.45,.05,8).translate(0,.03,0),[.08,.06,.05]));for(let t=0;t<3;t++){let e=t/3*Math.PI*2+.5,n=new In(.025,.03,1.5,4);n.rotateX(.32),n.translate(0,.72,.24),n.rotateY(e),i.push(an(n,[.42,.34,.26]))}return i.push(an(new In(.2,.15,.24,8).translate(0,.6,0),[.16,.15,.15])),Xn(i.map(t=>t.index?t.toNonIndexed():t).map(t=>(t.deleteAttribute("uv"),t)))}function i_(){let i=[];for(let e=0;e<3;e++){let n=e/3*Math.PI*2,s=new In(.025,.03,.95,4);s.rotateZ(.18),s.translate(.18,.47,0),s.rotateY(n),i.push(an(s,[.14,.13,.13]))}let t=new In(.36,.2,.26,10,1,!0);return t.translate(0,1,0),i.push(an(t,[.16,.14,.13])),i.push(an(new In(.33,.33,.04,10).translate(0,1.08,0),[.35,.12,.05])),Xn(i.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute("uv"),e)))}function s_(){let i=[];for(let[n,s]of[[-1.2,-.8],[1.2,-.8],[-1.2,.8],[1.2,.8]])i.push(yn(.08,s<0?2.5:2.1,.08,n,(s<0?2.5:2.1)/2,s,[.5,.42,.34]));let t=[[.5,.46,.38],[.5,.2,.13]];for(let n=0;n<6;n++){let s=new hi(.44,1.9);s.rotateX(-Math.PI/2+.21),s.translate(-1.1+n*.44,2.33,0),i.push(an(s,t[n%2]))}i.push(yn(2.4,.06,1,0,.85,.25,[.75,.62,.48]));for(let n of[-1,1])i.push(yn(.06,.85,.9,n,.42,.25,[.45,.38,.3]));let e=[[.9,.55,.25],[.55,.62,.3],[.95,.85,.6],[.7,.32,.22],[.6,.5,.35]];for(let n=0;n<7;n++){let s=new In(.15,.12,.14+n%3*.05,6);s.translate(-.95+n*.32,.95,.15+n%2*.25),i.push(an(s,e[n%5]))}return i.push(yn(.5,.35,.4,-.6,.17,.9,[.85,.75,.58]),yn(.4,.3,.4,.7,.15,.95,[.8,.72,.55])),Xn(i.map(n=>n.index?n.toNonIndexed():n).map(n=>(n.getAttribute("uv")&&n.deleteAttribute("uv"),n)))}function r_(){return Xn([yn(.06,.06,1,0,3.3,.5,[.35,.3,.26]),yn(.04,.5,.04,0,3.05,.95,[.35,.3,.26]),yn(.05,.55,.75,0,2.6,.75,[1.1,.9,.6])])}function o_(){return Xn([yn(.12,1.1,.12,-.9,.55,0,[.8,.72,.62]),yn(.12,1.1,.12,.9,.55,0,[.8,.72,.62]),yn(2,.09,.09,0,1,0,[.9,.82,.7])])}function a_(){let i=[];for(let t=0;t<3;t++)i.push(yn(3.2,.06,.28,(t-1)*.05,.05,(t-1)*.31,[.95-t*.07,.85,.72]));return i.push(yn(.2,.08,1,-1.3,.02,0,[.6,.55,.48]),yn(.2,.08,1,1.3,.02,0,[.6,.55,.48])),Xn(i)}function l_(i,{occ:t,houses:e,r:n,art:s,noiseTex:r,church:o,phone:a,plots:l=[],hAt:c,U:h,inside:d,rings:u,markets:f=[],gates:p=[]}){let v=s.wood?cs(s.wood):null,g=mr(new cn({map:v,vertexColors:!0,roughness:.9,color:new Ce(2.3,2.15,2)}),r,{key:"prop",U:h}),m=mr(new cn({vertexColors:!0,roughness:.95}),r,{key:"rock",U:h}),b=So(new cn({vertexColors:!0,roughness:1,side:pn,color:9083472}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); transformed.xz += vec2(sin(uTime * 1.7 + ip.x * 0.3), cos(uTime * 1.3 + ip.z * 0.3)) * 0.05 * uWind * position.y; }"},"tuft"),M={barrel:{geo:ky(),mat:g,list:[],pal:[10516560,9071176,11569760],blot:.7},crate:{geo:Vy(),mat:g,list:[],pal:[13149304,11045476,14203018],blot:.7},cart:{geo:zy(),mat:g,list:[],pal:[10123864,8808522],blot:1.8},woodpile:{geo:Hy(),mat:g,list:[],pal:[12095592,10517076],blot:1.1},fence:{geo:Wy(),mat:g,list:[],pal:[9075300,10126440,8022614],blot:.8},wattle:{geo:Xy(),mat:g,list:[],pal:[10126432,9074262],blot:.6},sack:{geo:Gy(),mat:m,list:[],pal:[12101768,11049080,13154456],blot:.5},rock:{geo:Tu(3),mat:m,list:[],pal:[9077880,10261640,7104094,11577496],blot:.6},haystack:{geo:qy(),mat:m,list:[],pal:[10521184,9337944,8154188],blot:1.6},trough:{geo:Yy(),mat:g,list:[],pal:[9075300,8022614],blot:1},pebble:{geo:Tu(7),mat:m,list:[],pal:[5919816,5130302,6445644,4538426],small:!0},ladder:{geo:$y(),mat:g,list:[],pal:[10123864,9071176],blot:.5},bench:{geo:Zy(),mat:g,list:[],pal:[10123864,9071176,10518624],blot:.6},coop:{geo:Qy(),mat:g,list:[],pal:[10520680,9073752],blot:.9},veg:{geo:t_(),mat:m,list:[],pal:[16777215,15790304],blot:0},washing:{geo:e_(),mat:m,list:[],pal:[16777215,16052198],blot:.3},hitch:{geo:o_(),mat:g,list:[],pal:[9075300,8022614],blot:.5},walkway:{geo:a_(),mat:g,list:[],pal:[11049608,10128506,11576464],blot:0},ivy:{geo:Jy(3),mat:m,list:[],pal:[16777215,15266016,14213320],small:!0,noShadow:!0},sign:{geo:r_(),mat:g,list:[],pal:[11567168,9067066,6978186,10107434],small:!0},tuft:{geo:r0(5),mat:b,list:[],pal:[8029256,6978112,9079376,5925432,8419912],small:!0,noShadow:!0},reed:{geo:Ky(9),mat:b,list:[],pal:[10132080,9079392,11051128],small:!0,noShadow:!0},butts:{geo:jy(),mat:m,list:[],pal:[16777215,15789280],blot:1.4},fire:{geo:n_(),mat:m,list:[],pal:[16777215,15261912],blot:.9},brazier:{geo:i_(),mat:m,list:[],pal:[16777215],blot:.4},stall:{geo:s_(),mat:m,list:[],pal:[16777215,15266047,16773336,14745568],blot:1.8}};M.washing.mat=So(new cn({vertexColors:!0,roughness:.95,side:pn}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); float hang = abs(position.x) < 2.2 ? max(0.0, 2.04 - position.y) : 0.0; float w = sin(uTime * 2.3 + ip.x * 0.7 + position.x * 1.7) * 0.6 + sin(uTime * 4.1 + position.x * 3.1) * 0.25 + 0.5; transformed.z += hang * w * 0.32 * min(uWind, 2.5); transformed.y += hang * abs(w) * 0.06 * min(uWind, 2.5); }"},"wash");let y=(L,tt,E=.6)=>d(L,tt,6)&&!t.at(L,tt)&&!t.at(L+E,tt)&&!t.at(L-E,tt)&&!t.at(L,tt+E)&&!t.at(L,tt-E),I=new ii(i.half);for(let L of u)I.stroke(L,9,!0);let T=(L,tt,E,J,ot=1,rt=0)=>{M[L].list.push([tt,E,J,ot,rt])},C=a?.65:1;for(let L of i.lines){if(L.k==="trail"&&n()<.5)continue;let tt=n()*8;for(let E=0;E<L.p.length-1;E++){let[J,ot]=L.p[E],[rt,Tt]=L.p[E+1],Ut=Math.hypot(rt-J,Tt-ot),ct=(rt-J)/Ut,q=(Tt-ot)/Ut,ft=Math.atan2(q,ct);for(let V=tt;V<Ut;V+=5+n()*9){if(n()>C)continue;let at=n()<.5?1:-1,Pt=L.w/2+1.2+n()*2.2,lt=J+ct*V-q*at*Pt,Ct=ot+q*V+ct*at*Pt;if(!y(lt,Ct,.9))continue;let P=I.at(lt,Ct),ht=n();if(!P){ht<.25?T("rock",lt,Ct,n()*6.3,.5+n()*.7):ht<.36?T("fence",lt,Ct,ft+(n()-.5)*.2):ht<.42&&T("haystack",lt,Ct,n()*6.3,.8+n()*.4);continue}if(ht<.06&&L.k!=="trail")T("cart",lt,Ct,ft+(n()<.5?0:Math.PI)+(n()-.5)*.4);else if(ht<.3){let U=1+Math.floor(n()*4);for(let kt=0;kt<U;kt++)T("barrel",lt+(n()-.5)*1.6,Ct+(n()-.5)*1.6,n()*6.3,.9+n()*.25)}else if(ht<.5){let U=1+Math.floor(n()*3);for(let kt=0;kt<U;kt++){let _t=lt+(n()-.5)*1.8,Jt=Ct+(n()-.5)*1.8,Zt=ft+(n()-.5)*.6;T("crate",_t,Jt,Zt,.85+n()*.35),n()<.35&&T("crate",_t,Jt,Zt+(n()-.5)*.5,.75,.7)}}else if(ht<.62)T("woodpile",lt,Ct,ft+(n()-.5)*.3,.9+n()*.3);else if(ht<.72){let U=2+Math.floor(n()*4);for(let kt=0;kt<U;kt++)T("sack",lt+(n()-.5)*1.4,Ct+(n()-.5)*1.4,n()*6.3,.9+n()*.3)}else ht<.78?T("trough",lt,Ct,ft+(n()-.5)*.2):ht<.92?T("fence",lt,Ct,ft+(n()-.5)*.15):T("rock",lt,Ct,n()*6.3,.6+n()*.6)}tt=0}}for(let{c:[L,tt],u:[E,J],a:ot,b:rt}of l){let Tt=Math.atan2(J,E),Ut=Math.floor(n()*4);[[ot,rt,0],[rt,ot,Math.PI/2],[ot,rt,Math.PI],[rt,ot,-Math.PI/2]].forEach(([ct,q,ft],V)=>{let at=Math.cos(Tt+ft),Pt=Math.sin(Tt+ft),lt=-Pt,Ct=at;for(let P=-ct+1;P<=ct-1+.001;P+=2)V===Ut&&Math.abs(P)<1.1||T("wattle",L+at*P-lt*q,tt+Pt*P-Ct*q,Tt+ft+(n()-.5)*.05)})}{let L=sn(91);for(let tt of[...i.pools||[],...i.water||[]]){let E=tt[0];for(let J=0;J<E.length-1;J++){let[ot,rt]=E[J],[Tt,Ut]=E[J+1],ct=Math.hypot(Tt-ot,Ut-rt);for(let q=L()*1.5;q<ct;q+=.9+L()*1.6){if(L()<.25)continue;let ft=q/ct,V=(L()-.3)*1.2,at=-(Ut-rt)/ct,Pt=(Tt-ot)/ct,lt=ot+(Tt-ot)*ft+at*V,Ct=rt+(Ut-rt)*ft+Pt*V;d(lt,Ct,6)&&!e.at(lt,Ct)&&T("reed",lt,Ct,L()*6.3,.8+L()*.6)}}}for(let tt of i.lawns){if(tt.k!=="pitch")continue;let E=tt.p[0].slice(0,-1),J=Math.abs(yi(tt.p[0])),ot=J>300?as(E,J):null;if(!ot||!d(ot.c[0],ot.c[1],10))continue;let[rt,Tt]=ot.u,Ut=si(Math.floor(ot.b/6),1,4);for(let ct=0;ct<Ut;ct++){let q=(ct-(Ut-1)/2)*6,ft=ot.c[0]+rt*(ot.a-3)-Tt*q,V=ot.c[1]+Tt*(ot.a-3)+rt*q;e.at(ft,V)||T("butts",ft,V,Math.atan2(-Tt,-rt)+Math.PI/2,1)}}}{let L=sn(77),tt=new ii(i.half);for(let E of i.lines)(E.k==="main"||E.k==="road")&&tt.stroke(E.p,E.w/2+6);for(let E of u){let J=E.length-1;if(J<3)continue;let ot=0;for(let Ut=0;Ut<J;Ut++)ot+=E[Ut][0]*E[Ut+1][1]-E[Ut+1][0]*E[Ut][1];if(Math.abs(ot/2)>700||Math.abs(ot/2)<25)continue;let rt=ot>0?1:-1,Tt=L()<.3;for(let Ut=0;Ut<J;Ut++){let[ct,q]=E[Ut],[ft,V]=E[Ut+1],at=Math.hypot(ft-ct,V-q);if(at<3)continue;let Pt=(ft-ct)/at,lt=(V-q)/at,Ct=lt*rt,P=-Pt*rt,ht=Math.atan2(P,Ct)+Math.PI/2;for(let U=.9+L()*1.5;U<at-.8;U+=2.2+L()*2.5){let kt=ct+Pt*U+Ct*.05,_t=q+lt*U+P*.05,Jt=kt+Ct*.8,Zt=_t+P*.8;if(e.at(Jt,Zt)||!d(Jt,Zt,4))continue;let ve=L();Tt&&ve<.4?T("ivy",kt,_t,ht,.8+L()*.6):ve<.07?T("ladder",kt,_t,ht,1):ve<.17?T("bench",kt,_t,ht,1):ve<.27?T("barrel",kt+Ct*.4,_t+P*.4,L()*6.3,.95):ve<.36&&tt.at(Jt,Zt)&&T("sign",kt,_t,ht,1)}}}for(let E=0;E<(a?900:2200);E++){let J=(L()-.5)*2*i.half,ot=(L()-.5)*2*i.half;if(!I.at(J,ot)||!y(J,ot,2.2))continue;let rt=L(),Tt=L()*6.3;rt<.035&&y(J,ot,3)?T("fire",J,ot,Tt,.9+L()*.2):rt<.25?T("coop",J,ot,Tt,.9+L()*.2):rt<.6?T("veg",J,ot,Tt,.8+L()*.4):rt<.85?T("washing",J,ot,Tt,.9+L()*.2):T("hitch",J,ot,Tt,1)}for(let E of i.lines)if(E.k!=="trail")for(let J=1;J<E.p.length;J++){let[ot,rt]=E.p[J-1],[Tt,Ut]=E.p[J],ct=Math.hypot(Tt-ot,Ut-rt),q=(Tt-ot)/ct,ft=(Ut-rt)/ct;for(let V=L()*20;V<ct;V+=18+L()*30){let at=L()<.5?1:-1,Pt=E.w/2-.6,lt=ot+q*V-ft*at*Pt,Ct=rt+ft*V+q*at*Pt;I.at(lt,Ct)&&!e.at(lt,Ct)&&T("walkway",lt,Ct,Math.atan2(ft,q)+(L()-.5)*.15,1)}}}for(let L of i.lines)for(let tt=0;tt<L.p.length-1;tt++){let[E,J]=L.p[tt],[ot,rt]=L.p[tt+1],Tt=Math.hypot(ot-E,rt-J),Ut=(ot-E)/Tt,ct=(rt-J)/Tt;for(let q=n()*2;q<Tt;q+=(a?2.6:1.5)+n()*2){let ft=(n()-.5)*(L.w+4),V=E+Ut*q-ct*ft,at=J+ct*q+Ut*ft;e.at(V,at)||!d(V,at,6)||o&&ha(o.yard,V,at)||T("pebble",V,at,n()*6.3,.22+n()*.4)}for(let q=n()*3;q<Tt;q+=(a?2.2:1.1)+n()*1.5){let ft=n()<.5?1:-1,V=L.w/2+.2+n()*1.8,at=E+Ut*q-ct*ft*V,Pt=J+ct*q+Ut*ft*V;if(t.at(at,Pt)||!d(at,Pt,6))continue;let lt=1+Math.floor(n()*3);for(let Ct=0;Ct<lt;Ct++)T("tuft",at+(n()-.5)*.8,Pt+(n()-.5)*.8,n()*6.3,.7+n()*.8)}}{let L=sn(91),tt=a?3500:9e3;for(let E=0;E<tt;E++){let J=(L()-.5)*2*i.half,ot=(L()-.5)*2*i.half;if(!I.at(J,ot)||t.at(J,ot)||!d(J,ot,6))continue;let rt=L();rt<.4?T("pebble",J,ot,L()*6.3,.25+L()*.45):rt<.75?T("tuft",J,ot,L()*6.3,.7+L()*.9):rt<.84?T("rock",J,ot,L()*6.3,.4+L()*.5):rt<.9?T("barrel",J,ot,L()*6.3,.9+L()*.2):rt<.95?T("crate",J,ot,L()*6.3,.8+L()*.3):rt<.98?T("sack",J,ot,L()*6.3,1):T("haystack",J,ot,L()*6.3,.7+L()*.3)}}let D=new Mn,S=new En,_=new Ce,A=[],K=[],k=0;for(let L of f){let[tt,E]=[L.x,L.y],J=(L.r||8)+2.5,ot=0;for(let rt=0;rt<40&&ot<(a?4:7);rt++){let Tt=rt*2.399%(Math.PI*2),Ut=J+rt%3*2.2,ct=tt+Math.cos(Tt)*Ut,q=E+Math.sin(Tt)*Ut;if(y(ct,q,1.9)&&(T("stall",ct,q,Math.atan2(E-q,tt-ct)+Math.PI/2,1),t.fill([[[ct-1.6,q-1.6],[ct+1.6,q-1.6],[ct+1.6,q+1.6],[ct-1.6,q+1.6]]]),ot++,ot%3===1)){let ft=ct+Math.cos(Tt+.5)*2.4,V=q+Math.sin(Tt+.5)*2.4;y(ft,V,.6)&&T("brazier",ft,V,0,1)}}}for(let L of p)for(let tt of[-1,1]){let E=L.x+tt*(L.w/2+2.2),J=L.y+3;y(E,J,.5)&&T("brazier",E,J,0,1)}let j={};for(let[L,tt]of Object.entries(M)){let E=tt.small?0:48;if(!tt.list.length&&!E)continue;let J=new ei(tt.geo,tt.mat,tt.list.length+E);J.userData.items=[],tt.list.forEach(([ot,rt,Tt,Ut,ct],q)=>{let ft=c(ot,rt);if(S.position.set(ot,ft+ct-.03,-rt),S.rotation.set(L==="rock"||L==="pebble"?n()*.5:0,Tt,0),S.scale.setScalar(Ut),S.updateMatrix(),J.setMatrixAt(q,S.matrix),J.setColorAt(q,_.setHex(tt.pal[Math.floor(n()*tt.pal.length)]).multiplyScalar(.85+n()*.3)),!tt.small){let V={id:`p${L}${q}`,type:"prop",kind:L,x:ot,y:rt,z:ft,r:(tt.blot||.6)*Ut*1.3,blot:ct?0:tt.blot*Ut,inst:[J,q]};A.push(V),J.userData.items[q]=V}}),J.count=tt.list.length,J.instanceColor||J.setColorAt(0,_.set(1,1,1)),J.castShadow=!tt.noShadow&&L!=="pebble",J.receiveShadow=!0,J.computeBoundingSphere(),D.add(J),j[L]=J,tt.small||K.push(J),k+=tt.list.length}let G=0;return{group:D,count:k,items:A,pickables:K,mats:{rock:m,grass:b},add(L,tt,E,J){let ot=J?J.kind:L,rt=j[ot];if(!rt||rt.count>=rt.instanceMatrix.count)return null;let Tt=rt.count++,Ut=c(tt,E);if(J){let q=new tn;J.inst[0].getMatrixAt(J.inst[1],q),q.elements[12]=tt,q.elements[13]=Ut-.03,q.elements[14]=-E,rt.setMatrixAt(Tt,q),J.inst[0].getColorAt(J.inst[1],_)}else S.position.set(tt,Ut-.03,-E),S.rotation.set(0,n()*6.3,0),S.scale.setScalar(1),S.updateMatrix(),rt.setMatrixAt(Tt,S.matrix),_.setHex(M[ot].pal[0]);rt.setColorAt(Tt,_),rt.instanceMatrix.needsUpdate=!0,rt.instanceColor.needsUpdate=!0,rt.userData.dirty=!0;let ct={id:`pa${G++}`,type:"prop",kind:ot,x:tt,y:E,z:Ut,r:M[ot].blot*1.3,blot:M[ot].blot,inst:[rt,Tt]};return rt.userData.items[Tt]=ct,A.push(ct),ct}}}function c_({ground:i,hAt:t,half:e,phone:n,onBuilding:s,inside:r,mats:o}){let a=new Mn,l=2,c=n?18:26,h=n?700:1600,d=n?900:2200,u=Xn([0,1,2].map(I=>{let T=Tu(11+I),C=[.22,.15,.11][I];return T.scale(C,C,C),T.translate((I-1)*.13,0,I%2*.1-.04),T})),f=new ei(u,o.rock,h),p=new ei(r0(23),o.grass,d);for(let I of[f,p])I.count=0,I.frustumCulled=!1,I.receiveShadow=!0,I.castShadow=!1,I.visible=!1,I.setColorAt(0,new Ce(1,1,1)),a.add(I);let v=new En,g=new Ce,m=new ut,b=null,M=(I,T,C)=>{let D=Math.sin(I*127.1+T*311.7+C*74.7)*43758.5453;return D-Math.floor(D)};function y(I){let T=t(I.position.x,-I.position.z),C=I.position.y-T,D=C<(n?30:42);if(f.visible=p.visible=D,!D)return;I.getWorldDirection(m);let S=Math.hypot(m.x,m.z)||1,_=Math.min(c*.7,C*Math.hypot(m.x,m.z)/Math.max(.2,-m.y)),A=I.position.x+m.x/S*_,K=-(I.position.z+m.z/S*_);if(b&&Math.hypot(b[0]-A,b[1]-K)<3)return;b=[A,K];let k=0,j=0;for(let G=Math.floor((A-c)/l);G<=Math.floor((A+c)/l);G++)for(let L=Math.floor((K-c)/l);L<=Math.floor((K+c)/l);L++){let tt=G*l,E=L*l;if(Math.hypot(tt+1-A,E+1-K)>c||Math.abs(tt)>e||Math.abs(E)>e)continue;let[J,ot,rt,Tt]=i.sample(tt+1,E+1);if(rt>.55||!r(tt+1,E+1,4))continue;let Ut=Math.floor((J*(1-ot)*(J>.7?1.2:2.6)+Tt*3)*M(G,L,1)*2.2);for(let ft=0;ft<Ut&&k<h;ft++){let V=tt+M(G,L,10+ft)*l,at=E+M(G,L,20+ft)*l;if(s(V,at))continue;let Pt=.25+M(G,L,30+ft)**2*.9;v.position.set(V,t(V,at)-.02*Pt,-at),v.rotation.set(M(G,L,40+ft)*.6,M(G,L,50+ft)*6.3,0),v.scale.set(Pt,Pt*(.6+M(G,L,60+ft)*.5),Pt),v.updateMatrix(),f.setMatrixAt(k,v.matrix);let lt=.06+M(G,L,70+ft)*.08;f.setColorAt(k,g.setRGB(lt*1.08,lt,lt*.86)),k++}let ct=ot*(1-ot)*4,q=Math.floor((ct*4+Tt*2.5+ot*.6)*(1-Math.max(0,J-.6)*2)*M(G,L,2)*2.4);for(let ft=0;ft<q&&j<d;ft++){let V=tt+M(G,L,80+ft)*l,at=E+M(G,L,90+ft)*l;if(s(V,at))continue;let Pt=.5+M(G,L,100+ft)*.9;v.position.set(V,t(V,at)-.03,-at),v.rotation.set(0,M(G,L,110+ft)*6.3,0),v.scale.set(Pt,Pt*(.7+M(G,L,120+ft)*.8),Pt),v.updateMatrix(),p.setMatrixAt(j,v.matrix);let lt=M(G,L,130+ft);p.setColorAt(j,g.setHex(lt<.3?6975544:lt<.6?5924400:lt<.85?8025152:9075272)),j++}}f.count=k,p.count=j;for(let G of[f,p])G.instanceMatrix.needsUpdate=!0,G.instanceColor.needsUpdate=!0}return{group:a,update:y}}function h_(i,{art:t,size:e,noiseTex:n,church:s,half:r,plots:o=[],hAt:a,phone:l,U:c,rings:h,trees:d,blots:u}){let f=e,p=f/(2*r),v=w=>(w+r)*p,g=w=>(r-w)*p,m=ls(f),b=m.getContext("2d"),M=ls(f),y=M.getContext("2d"),I=Math.min(f,2048),T=I/(2*r),C=ls(I),D=C.getContext("2d"),S=w=>(w+r)*T,_=w=>(r-w)*T,A=(w,dt,bt=v,At=g)=>{w.beginPath();for(let Mt of dt)for(let ee of Mt)ee.forEach(([pt,yt],Yt)=>Yt?w.lineTo(bt(pt),At(yt)):w.moveTo(bt(pt),At(yt))),w.closePath()},K=(w,dt)=>{w.beginPath(),dt.forEach(([bt,At],Mt)=>Mt?w.lineTo(v(bt),g(At)):w.moveTo(v(bt),g(At)))},k=(w,dt)=>{let bt=Math.ceil(f/w),At=ls(bt),Mt=At.getContext("2d");Mt.lineCap=Mt.lineJoin="round",Mt.scale(1/w,1/w),dt(Mt),y.imageSmoothingEnabled=!0,y.drawImage(At,0,0,f,f)},j=w=>{y.globalCompositeOperation="multiply",y.fillStyle=w,y.fillRect(0,0,f,f),y.globalCompositeOperation="source-over",b.globalCompositeOperation="lighter",b.drawImage(M,0,0),b.globalCompositeOperation="source-over",y.fillStyle="#000",y.fillRect(0,0,f,f)},G=i.lines.filter(w=>w.k!=="trail"),L=i.lines.filter(w=>w.k==="trail"),tt=i.waterLines||[],E=(w,dt,bt,At)=>{let Mt=sn(At),ee=[],pt=0;for(let yt=0;yt<w.length;yt++){let Yt=w[Math.max(0,yt-1)],xt=w[Math.min(w.length-1,yt+1)],Xt=Math.hypot(xt[0]-Yt[0],xt[1]-Yt[1])||1,oe=-(xt[1]-Yt[1])/Xt,ae=(xt[0]-Yt[0])/Xt;yt&&(pt+=Math.hypot(w[yt][0]-w[yt-1][0],w[yt][1]-w[yt-1][1]));let le=dt+Math.sin(pt/9+At)*bt+(Mt()-.5)*bt*.5;ee.push([w[yt][0]+oe*le,w[yt][1]+ae*le])}return ee},J=(w,dt=2.5)=>{let bt=[w[0]];for(let At=1;At<w.length;At++){let[Mt,ee]=w[At-1],[pt,yt]=w[At],Yt=Math.max(1,Math.ceil(Math.hypot(pt-Mt,yt-ee)/dt));for(let xt=1;xt<=Yt;xt++)bt.push([Mt+(pt-Mt)*xt/Yt,ee+(yt-ee)*xt/Yt])}return bt},ot=(w,dt,bt,At,Mt)=>{let ee=J(dt.p,3),pt=sn(At);w.strokeStyle=`rgba(255,255,255,${Mt})`;for(let yt=0;yt<ee.length-1;yt++){let Yt=(dt.w+bt)*(.8+.5*pt())*(1+.3*Math.sin(yt*.7+At));w.lineWidth=Math.max(1,Yt*p),w.beginPath(),w.moveTo(v(ee[yt][0]),g(ee[yt][1])),w.lineTo(v(ee[yt+1][0]),g(ee[yt+1][1])),w.stroke()}},rt=(w,dt=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([bt,At])=>[w.c[0]+w.u[0]*bt*(w.a-dt)-w.u[1]*At*(w.b-dt),w.c[1]+w.u[1]*bt*(w.a-dt)+w.u[0]*At*(w.b-dt)]),Tt=null,Ut=null;function ct({rings:w,trees:dt,blots:bt}){let At=sn(77);b.globalCompositeOperation="source-over",b.fillStyle="#000",b.fillRect(0,0,f,f),y.lineCap=y.lineJoin="round",y.fillStyle="rgb(165,165,165)",y.fillRect(0,0,f,f),y.fillStyle="#fff",A(y,i.wood),y.fill("evenodd");for(let pt of i.lawns)y.fillStyle=pt.k==="play"?"rgb(120,120,120)":pt.k==="pitch"?"rgb(200,200,200)":"rgb(175,175,175)",A(y,[pt.p]),y.fill("evenodd");k(6,pt=>{pt.strokeStyle="rgba(0,0,0,0.9)";for(let yt of G)pt.lineWidth=(yt.w+4)*p,K(pt,yt.p),pt.stroke();for(let yt of L)pt.lineWidth=(yt.w+1.5)*p,K(pt,yt.p),pt.stroke();pt.lineWidth=3*p,pt.fillStyle="rgba(0,0,0,0.85)",A(pt,w.map(yt=>[yt])),pt.stroke(),pt.fill();for(let yt of o)A(pt,[[rt(yt)]]),pt.fill();s&&(pt.fillStyle="#000",A(pt,[[s.yard]]),pt.fill())}),j("#00ff00"),k(4,pt=>{pt.strokeStyle="rgba(255,255,255,0.35)";for(let yt of G)pt.lineWidth=(yt.w+6)*p,K(pt,yt.p),pt.stroke();pt.strokeStyle="rgba(255,255,255,0.4)",pt.lineWidth=5*p,A(pt,w.map(yt=>[yt])),pt.stroke(),s&&(pt.fillStyle="rgba(255,255,255,0.55)",A(pt,[[s.yard]]),pt.fill());for(let yt of G)for(let Yt of[yt.p[0],yt.p[yt.p.length-1]]){let xt=(yt.w+4)*p,Xt=pt.createRadialGradient(v(Yt[0]),g(Yt[1]),0,v(Yt[0]),g(Yt[1]),xt);Xt.addColorStop(0,"rgba(255,255,255,0.7)"),Xt.addColorStop(1,"rgba(255,255,255,0)"),pt.fillStyle=Xt,pt.fillRect(v(Yt[0])-xt,g(Yt[1])-xt,2*xt,2*xt)}}),G.forEach((pt,yt)=>ot(y,pt,.8,yt*13+1,1)),k(2,pt=>{pt.strokeStyle="rgba(255,255,255,0.55)",pt.lineWidth=1.5*p;for(let yt of w){let[Yt,xt]=wo(yt),Xt=null;for(let le of G)for(let pe=1;pe<le.p.length;pe++){let[Fe,Ge]=le.p[pe-1],[mt,fe]=le.p[pe],Bt=mt-Fe,Qt=fe-Ge,we=Bt*Bt+Qt*Qt||1,Me=si(((Yt-Fe)*Bt+(xt-Ge)*Qt)/we,0,1),Xe=Fe+Bt*Me,mn=Ge+Qt*Me,Cn=Math.hypot(Xe-Yt,mn-xt);Cn<30&&(!Xt||Cn<Xt.d)&&(Xt={d:Cn,px:Xe,py:mn})}if(!Xt)continue;let oe=(Yt+Xt.px)/2+($t(Yt)-.5)*2,ae=(xt+Xt.py)/2+($t(xt)-.5)*2;pt.beginPath(),pt.moveTo(v(Yt),g(xt)),pt.quadraticCurveTo(v(oe),g(ae),v(Xt.px),g(Xt.py)),pt.stroke()}}),L.forEach((pt,yt)=>ot(y,pt,.2,yt*7+3,.75)),y.fillStyle="rgba(255,255,255,0.9)";for(let pt of o)A(y,[[rt(pt,.3)]]),y.fill();j("#ff0000");let Mt=[],ee=[];i.lines.forEach((pt,yt)=>{let Yt=J(pt.p),xt=pt.k==="trail"?.45:Math.min(pt.w/2-.3,.9);if((pt.k==="trail"?[-xt,xt]:[-xt,xt,(At()-.5)*2.4,(At()-.5)*1.6]).forEach((oe,ae)=>{ee.push({a:(pt.k==="trail"?.3:.5)*(ae<2?1:.6),w:ae<2?.8:.55,dash:ae>=2?[(6+At()*14)*p,(1+At()*6)*p,At()*50*p]:null,pts:E(Yt,oe,ae<2?.22:.8,yt*7+ae)})}),pt.k!=="trail")for(let oe=0;oe<Yt.length;oe++){if(At()>.14)continue;let ae=Yt[Math.max(0,oe-1)],le=Yt[Math.min(Yt.length-1,oe+1)],pe=Math.hypot(le[0]-ae[0],le[1]-ae[1])||1;if(a(Yt[oe][0],Yt[oe][1])-(a(ae[0],ae[1])+a(le[0],le[1]))/2>.05&&At()<.6)continue;let Ge=Math.atan2(le[1]-ae[1],le[0]-ae[0]),mt=-(le[1]-ae[1])/pe,fe=(le[0]-ae[0])/pe,Bt=At()<.6?At()<.5?-xt:xt:(At()-.5)*pt.w*.8;Mt.push([Yt[oe][0]+mt*Bt,Yt[oe][1]+fe*Bt,.8+At()*2.8,.4+At()*.8,Ge])}}),k(2,pt=>{for(let yt of ee)pt.strokeStyle=`rgba(255,255,255,${yt.a})`,pt.lineWidth=yt.w*p,yt.dash&&(pt.setLineDash([yt.dash[0],yt.dash[1]]),pt.lineDashOffset=yt.dash[2]),K(pt,yt.pts),pt.stroke(),pt.setLineDash([])});for(let[pt,yt,Yt,xt,Xt]of Mt){y.save(),y.translate(v(pt),g(yt)),y.rotate(-Xt);let oe=3+Math.floor(At()*5),ae=-Yt*.8*p;for(let le=0;le<oe;le++){ae+=(.25+At()*.5)*Yt*.55*p;let pe=(At()-.5)*xt*.5*p,Fe=(.3+At()*.6)*p*Math.min(1.4,Yt*.5),Ge=(.18+At()*.3)*p*Math.min(1.3,xt*1.1),mt=y.createRadialGradient(ae,pe,0,ae,pe,Fe);mt.addColorStop(0,"rgba(255,255,255,1)"),mt.addColorStop(.7,"rgba(255,255,255,0.9)"),mt.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=mt,y.save(),y.translate(ae,pe),y.scale(1,Ge/Fe),y.translate(-ae,-pe),y.beginPath(),y.arc(ae,pe,Fe,0,7),y.fill(),y.restore()}y.restore()}y.strokeStyle="rgba(255,255,255,0.35)",y.lineWidth=.25*p;for(let pt of o)for(let yt=-pt.b+.6;yt<pt.b-.4;yt+=.7){let Yt=pt.a-.5;K(y,[[pt.c[0]-pt.u[0]*Yt-pt.u[1]*yt,pt.c[1]-pt.u[1]*Yt+pt.u[0]*yt],[pt.c[0]+pt.u[0]*Yt-pt.u[1]*yt,pt.c[1]+pt.u[1]*Yt+pt.u[0]*yt]]),y.stroke()}k(4,pt=>{pt.strokeStyle="rgba(255,255,255,0.5)";for(let yt of tt)pt.lineWidth=(yt.w+6)*p,K(pt,yt.p),pt.stroke()}),y.strokeStyle="#fff";for(let pt of tt)y.lineWidth=(pt.w+.6)*p,K(y,pt.p),y.stroke();y.fillStyle="#fff",A(y,i.water),y.fill("evenodd"),A(y,i.pools),y.fill("evenodd"),j("#0000ff"),D.fillStyle="#fff",D.fillRect(0,0,I,I);{let yt=Math.ceil(I/3),Yt=ls(yt),xt=Yt.getContext("2d");xt.fillStyle="#fff",xt.fillRect(0,0,yt,yt),xt.scale(1/3,1/3),xt.strokeStyle="rgba(40,30,255,0.6)",xt.fillStyle="rgba(40,30,255,0.85)",xt.lineWidth=2.4*T,xt.lineJoin="round",A(xt,w.map(Xt=>[Xt]),S,_),xt.stroke(),xt.fill(),xt.globalCompositeOperation="multiply",xt.strokeStyle="rgba(255,255,0,0.85)",xt.lineWidth=2.6*T,A(xt,w.map(Xt=>[Xt]),S,_),xt.stroke(),xt.globalCompositeOperation="source-over",D.drawImage(Yt,0,0,I,I)}for(let[pt,yt,Yt]of dt){let xt=Math.max(2,Yt*.55*T),Xt=D.createRadialGradient(S(pt),_(yt),0,S(pt),_(yt),xt);Xt.addColorStop(0,"rgba(30,26,255,0.5)"),Xt.addColorStop(1,"rgba(30,26,255,0)"),D.fillStyle=Xt,D.fillRect(S(pt)-xt,_(yt)-xt,2*xt,2*xt)}for(let[pt,yt,Yt]of bt){let xt=Math.max(1.2,Yt*1.7*T),Xt=D.createRadialGradient(S(pt),_(yt),0,S(pt),_(yt),xt);Xt.addColorStop(0,"rgba(30,22,255,0.6)"),Xt.addColorStop(1,"rgba(30,22,255,0)"),D.fillStyle=Xt,D.fillRect(S(pt)-xt,_(yt)-xt,2*xt,2*xt)}Tt&&(Tt.needsUpdate=!0,Ut.needsUpdate=!0)}ct({rings:h,trees:d,blots:u}),Tt=cs(m,{repeat:!1,srgb:!1,aniso:4}),Ut=cs(C,{repeat:!1,srgb:!1,aniso:4});let q=w=>t[w]?cs(t[w]):null,ft={tMask:{value:Tt},tAO:{value:Ut},tNoise:{value:n},uHalf:{value:r},tRoad:{value:q("road")},tYard:{value:q("yard")},tGrass:{value:q("grass")},tMeadow:{value:q("meadow")},tRock:{value:q("stone")},uRoad:{value:new Ce(11573888)},uYard:{value:new Ce(8745056)},uSky:{value:new Ce(13157564)},...c},V=So(new cn({roughness:.95,color:16777215}),ft,{head:"uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow, tRock; uniform float uHalf, uWet, uRain, uTime; uniform vec3 uRoad, uYard, uSky, uSkyC; uniform float uNight; float gWet, gPud, gRut = 0.0, gDH = 0.0; vec3 gh3(vec2 p) { return fract(sin(vec3(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)))) * 43758.5453); }"+i0,map_fragment:`{
      vec2 muv = vec2((vWorld.x + uHalf) / (2.0 * uHalf), 1.0 - (vWorld.z + uHalf) / (2.0 * uHalf));
      vec3 m = texture2D(tMask, muv).rgb;
      float ao = texture2D(tAO, muv).r;
      vec2 w = vWorld.xz;
      float nL = texture2D(tNoise, w / 83.0).r, nM = texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w / 23.0).g, nS = texture2D(tNoise, mat2(0.6, -0.8, 0.8, 0.6) * w / 9.7 + 0.21).b;
      float nXL = texture2D(tNoise, w / 310.0 + 0.13).g;
      vec3 road = noTile(tRoad, w / 3.6, w, 37.0).rgb; road = mix(vec3(dot(road, vec3(0.3, 0.59, 0.11))), road, 0.3) * uRoad * 1.45;
      float damp = smoothstep(0.38, 0.72, texture2D(tNoise, w / 31.0 + 0.5).g * 0.7 + nS * 0.4);
      road = mix(road, road * vec3(0.42, 0.38, 0.36), damp);
      road = mix(road, road * vec3(0.7, 0.66, 0.62), smoothstep(0.45, 0.75, nM) * 0.6);
      road *= 0.88 + 0.24 * noTile(tRoad, w / 1.3 + 0.5, w * 1.7, 19.0).r;
      float hoof = smoothstep(0.78, 0.86, texture2D(tNoise, w * 1.9).r) * smoothstep(0.4, 0.7, nM);
      road *= 1.0 - hoof * 0.35;
      float straw = smoothstep(0.83, 0.9, texture2D(tNoise, vec2(w.x * 3.1 + w.y * 0.7, w.y * 0.35 - w.x * 0.2)).b) * (1.0 - damp);
      road = mix(road, vec3(0.62, 0.5, 0.3), straw * 0.55);
      vec3 yard = noTile(tYard, w / 2.9, w, 43.0).rgb * uYard * 1.3;
      // Yards: dry pale earth and dark damp earth in drifts, straw spread by doors, dung.
      yard = mix(yard * vec3(1.12, 1.06, 0.96), yard * vec3(0.58, 0.52, 0.48), smoothstep(0.35, 0.7, nM * 0.6 + nL * 0.5));
      float strawY = smoothstep(0.62, 0.8, texture2D(tNoise, w / 7.0 + 0.7).r * 0.7 + nS * 0.45) * smoothstep(0.4, 0.95, texture2D(tNoise, vec2(w.x * 2.3 + w.y, w.y * 0.6) ).g);
      yard = mix(yard, vec3(0.6, 0.5, 0.3), strawY * 0.6);
      float dung = smoothstep(0.84, 0.9, texture2D(tNoise, w / 1.9 + 0.33).b) * smoothstep(0.5, 0.7, nM);
      yard = mix(yard, vec3(0.12, 0.09, 0.06), dung * 0.7);
      vec3 grass = mix(noTile(tGrass, w / 3.3, w, 29.0).rgb, noTile(tMeadow, mat2(0.8, -0.6, 0.6, 0.8) * w / 5.1 + 0.37, w + 17.0, 51.0).rgb, smoothstep(0.3, 0.7, nM));
      grass *= mix(vec3(0.6, 0.72, 0.42), vec3(0.95, 1.0, 0.62), nL);
      grass *= mix(vec3(0.85, 0.9, 0.8), vec3(1.08, 1.0, 0.86), nXL);
      grass *= 0.78 + 0.45 * smoothstep(0.25, 0.75, nM) * nS;
      grass = mix(grass, yard * 0.9, smoothstep(0.62, 0.8, nS * 0.6 + texture2D(tNoise, mat2(0.9, 0.44, -0.44, 0.9) * w / 13.0 + 0.3).r * 0.6) * 0.6);
      float g = smoothstep(0.5, 0.62, m.g + (nL - 0.5) * 0.55 + (nM - 0.5) * 0.6 + (nS - 0.5) * 0.25);
      float rd = smoothstep(0.3, 0.62, m.r + (nS - 0.5) * 0.35 + (nM - 0.5) * 0.2);
      vec3 col = mix(yard, grass, g);
      col = mix(col, road, rd);
      // Lanes read as pale threads through the town from far up.
      col = mix(col, col * vec3(1.7, 1.6, 1.45), rd * smoothstep(160.0, 700.0, distance(vWorld, cameraPosition)));
      float wet = m.b + (nS - 0.5) * 0.18 + uWet * 0.15;
      float rut = smoothstep(0.12, 0.42, wet) * (0.55 + 0.45 * smoothstep(0.3, 0.6, nM));
      col = mix(col, col * vec3(0.5, 0.42, 0.34), rut * 0.6);
      // Ruts are pressed in: a dark trough with a lighter, drier crest of squeezed-up mud
      // either side, picked out again in the normal below.
      float rutEdge = smoothstep(0.04, 0.12, wet) * (1.0 - smoothstep(0.12, 0.3, wet));
      col = mix(col, col * vec3(1.03, 1.02, 1.01), rutEdge * rd * 0.15 * smoothstep(0.35, 0.65, nS + (nM - 0.5) * 0.6));
      gRut = rut * rd;
      col *= 1.0 - uWet * rd * 0.35 - uWet * 0.12;
      // Puddles: ragged edges (fine noise eats into the painted blob), a dark wet rim round
      // each, and water that holds the sky (see the emissive term) instead of a grey blot.
      float pn = texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w / 1.9 + 0.17).r * 0.6 + texture2D(tNoise, w / 0.7 + 0.4).g * 0.4;
      float pv = m.b + (nM - 0.5) * 0.2 + (pn - 0.5) * 0.42 + uWet * rd * (nS - 0.4) * 0.5;
      float p0 = mix(0.76, 0.5, uWet);
      gPud = smoothstep(p0, p0 + 0.05, pv);
      float rim = smoothstep(p0 - 0.14, p0, pv) * (1.0 - gPud);
      col = mix(col, col * vec3(0.45, 0.4, 0.36), rim * 0.85);
      col = mix(col, col * 0.05, gPud);
      gWet = max(rut * (0.5 + uWet * 0.4), max(max(gPud, rim * 0.8), uWet * 0.45));
      // Earth banked up against the foot of every wall (the AO picture's blue): darker, damper,
      // a little raised so it catches the light along its top.
      float foot = (1.0 - texture2D(tAO, muv).b) * (1.0 - g * 0.5);
      col = mix(col, col * vec3(0.66, 0.6, 0.54), foot * 0.55);
      gWet = max(gWet, foot * 0.3);
      gDH = foot * 0.22 - gRut * 0.07;
      // ---- Close up only: what a foot meets. Faded in near the eye, so it costs nothing
      // from the height of the opening view (the branch is skipped there). Clods and crumbs of
      // mud, stones pressed in, foot and hoof prints along the lanes, straw, wet patches. ----
      float camD = distance(vWorld, cameraPosition), nearK = 1.0 - smoothstep(22.0, 56.0, camD), fineK = 1.0 - smoothstep(14.0, 34.0, camD);
      if (nearK > 0.004) {
        float mud = clamp(max(rd, 1.0 - g * 1.2), 0.0, 1.0);
        float c1 = texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w * 1.27 + 0.31).r;
        float c2 = texture2D(tNoise, mat2(0.28, -0.96, 0.96, 0.28) * w * 1.63 + 0.7).g;
        float c3 = texture2D(tNoise, mat2(-0.6, 0.8, -0.8, -0.6) * w * 1.91 + 0.13).b;
        float clod = c1 * 0.5 + c2 * 0.32 + c3 * 0.18;
        float hN = (clod - 0.5) * 0.06 * mud;
        vec3 nc = col * mix(0.7, 1.22, smoothstep(0.3, 0.7, clod));
        // Wet patches: dark, and they shine softly (low roughness below).
        float wp = smoothstep(0.6, 0.7, texture2D(tNoise, w / 4.3 + 0.2).g * 0.65 + c1 * 0.35 + uWet * 0.2) * mud;
        nc *= 1.0 - wp * 0.38; hN -= wp * 0.01;
        // Stones pressed into the mud, a few cm across, rounded, each its own grey.
        vec2 pc = w * 4.0, pid = floor(pc), pf = fract(pc);
        vec3 ph = gh3(pid);
        float pr = 0.14 + 0.22 * ph.z;
        vec2 pcn = 0.5 + (ph.xy - 0.5) * (1.0 - 2.0 * pr);
        float pd = length((pf - pcn) * vec2(1.0, 1.25 + ph.x * 0.5)) / pr;
        float pdens = smoothstep(0.35, 0.75, texture2D(tNoise, w / 5.3 + 0.61).r * 0.7 + c2 * 0.3) * (0.3 + 0.7 * (1.0 - rd * 0.6)) + foot * 0.5;
        float peb = step(fract(ph.z * 17.3 + ph.x), 0.22 * pdens * mud) * smoothstep(1.0, 0.8, pd) * fineK;
        vec3 stoneC = mix(vec3(0.1, 0.095, 0.085), vec3(0.2, 0.17, 0.13), fract(ph.y * 11.7)) * (0.7 + 0.4 * (1.0 - pd));
        nc = mix(nc, mix(stoneC, nc, 0.25 * smoothstep(0.5, 1.0, pd)), peb);
        hN += peb * sqrt(max(0.0, 1.0 - pd * pd)) * 0.03;
        // Foot and hoof prints along the lanes: shallow, darker, the wettest hold water.
        vec2 fc = w / 0.6, fid = floor(fc);
        vec3 fh = gh3(fid + 17.0);
        float fa = fh.x * 6.2832;
        vec2 fq = mat2(cos(fa), sin(fa), -sin(fa), cos(fa)) * ((fract(fc) - 0.5) * 0.6);
        float isHoof = step(0.55, fh.z);
        float fe = mix(length((fq + vec2(0.0, 0.03 * sign(fq.x))) / vec2(0.11, 0.045)), length(fq) / 0.06, isHoof);
        float frog = isHoof * smoothstep(0.03, 0.015, abs(fq.x)) * step(0.0, fq.y);
        float pr2 = step(fh.y, 0.6 * rd) * smoothstep(1.0, 0.75, fe) * (1.0 - frog) * fineK;
        float rim2 = step(fh.y, 0.6 * rd) * smoothstep(1.35, 1.0, fe) * (1.0 - smoothstep(1.0, 0.9, fe)) * fineK;
        nc *= 1.0 - pr2 * 0.45; nc *= 1.0 + rim2 * 0.15;
        hN += rim2 * 0.006 - pr2 * 0.018;
        gWet = max(gWet, pr2 * 0.45);
        // Straw: single stalks lying about, more in the yards and by the walls.
        vec2 sc = w / 0.2, sid = floor(sc);
        vec3 sh = gh3(sid + 41.0);
        float sa = sh.x * 3.1416;
        vec2 sq = mat2(cos(sa), sin(sa), -sin(sa), cos(sa)) * ((fract(sc) - 0.5) * 0.2 + (sh.yz - 0.5) * 0.06);
        float fw2 = fwidth(w.x) * 0.7;
        float stalk = step(sh.z, (0.03 + foot * 0.25 + (1.0 - rd) * 0.06) * mud * smoothstep(0.4, 0.7, c1 + 0.2)) * fineK * (1.0 - smoothstep(0.004 - fw2, 0.004 + fw2, abs(sq.y))) * step(abs(sq.x), 0.055 + sh.y * 0.04);
        nc = mix(nc, vec3(0.3, 0.24, 0.13) * (0.7 + 0.5 * sh.x), stalk * 0.75);
        hN += stalk * 0.004;
        float nk = nearK * (1.0 - gPud);
        col = mix(col, nc, nk);
        gWet = max(gWet, wp * 0.65 * nk);
        gDH += hN * nk;
      }
      // Stone where the ground is steep: the cliffs. Bedded rock in uneven courses with dark
      // breaks under each bed, vertical clefts and rain streaks, scrub and scree on the ledges.
      float steep = smoothstep(0.75, 0.55, vWorldN.y);
      vec3 an = abs(vWorldN);
      float along = an.x > an.z ? w.y : w.x;
      vec2 rp = vec2(along, vWorld.y);
      float r1 = texture2D(tNoise, mat2(0.91, 0.42, -0.42, 0.91) * rp / vec2(23.0, 15.0)).r, r2 = texture2D(tNoise, mat2(0.8, -0.6, 0.6, 0.8) * rp / vec2(90.0, 50.0) + 0.3).g, r3 = texture2D(tNoise, rp / vec2(380.0, 210.0) + 0.6).b;
      vec3 rock = vec3(0.55 + 0.6 * (r1 * 0.35 + r2 * 0.4 + r3 * 0.25)) * mix(vec3(0.95, 0.97, 1.02), vec3(1.05, 0.98, 0.9), r3);
      rock *= mix(1.0, 0.6, smoothstep(0.55, 0.75, r1 * 0.6 + r2 * 0.5) * 0.7);
      // Beds of uneven thickness that wander up and down along the face; the dark break under a
      // bed comes and goes, so no line runs the whole face. Clefts and rain streaks are warped by
      // height and broken into runs, with widths that vary.
      float bw1 = texture2D(tNoise, vec2(along / 173.0, 0.37)).r, bw2 = texture2D(tNoise, vec2(along / 47.0 + 0.2, vWorld.y / 61.0)).g;
      float bed = vWorld.y / (7.0 + 5.0 * texture2D(tNoise, vec2(along / 611.0, vWorld.y / 397.0 + 0.4)).b) + bw1 * 5.0 + bw2 * 1.6;
      float bf = fract(bed), bid = floor(bed);
      float bh = fract(sin(bid * 91.7) * 4375.5);
      vec3 stoneC = mix(vec3(0.5, 0.47, 0.42), vec3(0.6, 0.52, 0.4), bh) * mix(0.8, 1.1, fract(bh * 7.3));
      rock *= stoneC * 0.85;
      float brk = smoothstep(0.42, 0.62, texture2D(tNoise, vec2(along / 37.0 + bid * 0.31, bid * 0.17)).r);
      rock *= mix(mix(0.66, 0.92, step(0.45, fract(bh * 13.1))), 1.0, max(smoothstep(0.0, 0.12 + 0.2 * bw2, bf), 1.0 - brk));
      float wy = vWorld.y + (texture2D(tNoise, vec2(along / 29.0, vWorld.y / 23.0)).r - 0.5) * 18.0;
      float al = along + (texture2D(tNoise, vec2(vWorld.y / 41.0, along / 83.0 + 0.6)).g - 0.5) * 22.0;
      float cleft = texture2D(tNoise, mat2(0.97, 0.24, -0.24, 0.97) * vec2(al / 113.0, wy / 900.0)).b * 0.6 + texture2D(tNoise, vec2(al / 41.0 + 0.5, wy / 260.0)).r * 0.4;
      float run = smoothstep(0.35, 0.6, texture2D(tNoise, vec2(al / 151.0 + 0.3, wy / 77.0)).g);
      rock *= mix(1.0, 0.4, smoothstep(0.6, 0.7, cleft) * run);                 // clefts
      float streak = texture2D(tNoise, vec2(al / 31.0 + 0.7, wy / 170.0 + 0.3)).r;
      rock *= mix(1.0, 0.72, smoothstep(0.55, 0.72, streak) * 0.8 * (1.0 - run * 0.5));   // rain streaks
      rock *= mix(1.0, 0.55, smoothstep(-30.0, -170.0, vWorld.y));                // the foot, in shade and damp
      float ledge = smoothstep(0.3, 0.7, vWorldN.y);
      vec3 scrub = mix(vec3(0.07, 0.085, 0.04), vec3(0.15, 0.16, 0.07), nS) * (0.8 + 0.4 * nM);
      vec3 scree = vec3(0.42, 0.4, 0.36) * (0.75 + 0.5 * nS);
      rock = mix(rock, mix(scrub, scree, smoothstep(0.55, 0.75, nL)), ledge * smoothstep(0.35, 0.6, nM + 0.15) * 0.9);
      // The brow of the cliff: no hard pale band where grass meets rock, but scrub and broken
      // rock running up over the rounding edge, ragged by noise.
      float brow = smoothstep(0.97, 0.8, vWorldN.y + (nM - 0.5) * 0.12) * (1.0 - steep);
      col = mix(col, mix(scrub * 0.85, rock * 0.8, smoothstep(0.4, 0.7, nS)), brow * 0.85);
      col = mix(col, rock, steep);
      gWet *= 1.0 - steep;
      gPud *= 1.0 - steep;
      col *= mix(0.86, 1.1, nL) * mix(0.35, 1.0, ao);
      diffuseColor.rgb = col;
    }`,roughnessmap_fragment:"roughnessFactor = mix(0.97, 0.04, gWet);",normal_fragment_maps:`{
      vec2 w = vWorld.xz * 2.3;
      vec2 cell = floor(w), f = fract(w) - 0.5;
      float ph = fract(sin(dot(cell, vec2(12.9, 78.2))) * 43758.5);
      float t = fract(uTime * 0.9 + ph), d = length(f);
      float ring = sin((d - t * 0.5) * 40.0) * smoothstep(0.5, 0.0, d) * (1.0 - t);
      vec2 rip = f / max(d, 1e-3) * ring * uRain * 0.35;
      rip += vec2(sin(vWorld.x * 3.0 + uTime * 1.6), cos(vWorld.z * 2.7 + uTime * 1.3)) * 0.02;
      normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz * gPud);
      // The rut's trough and crests, from the wet channel's slope.
      { vec2 g2 = vec2(dFdx(gRut), dFdy(gRut)); vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx);
        float det = dot(sx, R1); normal = normalize(abs(det) * normal + sign(det) * (g2.x * R1 + g2.y * R2) * 0.1 * (1.0 - gPud));
        // Close-up relief (clods, stones, prints) and the banked wall feet, in metres.
        vec2 dB = vec2(dFdx(gDH), dFdy(gDH)) * (1.0 - gPud);
        normal = normalize(abs(det) * normal - sign(det) * (dB.x * R1 + dB.y * R2)); }
    }`,emissivemap_fragment:`{
      // Still water holds the sky: more of it the more grazing the view, and a hot glint where
      // it faces the low sun (the sun's own highlight comes from the light).
      vec3 vd = normalize(vViewPosition);
      float fres = pow(1.0 - clamp(dot(normal, vd), 0.0, 1.0), 4.0);
      totalEmissiveRadiance += uSkyC * (0.05 + 0.5 * fres) * gPud * (1.0 - uNight * 0.85);
    }`},"ground"),at=l?4:2.5,Pt=Math.round(2*r/at),lt=140,Ct=10,P=[];for(let w=0;w<Ct;w++)P.push(-r-lt+lt*w/Ct);for(let w=0;w<=Pt;w++)P.push(-r+2*r*w/Pt);for(let w=1;w<=Ct;w++)P.push(r+lt*w/Ct);let ht=P.length,U=new Float32Array(ht*ht*3),kt=[];for(let w=0;w<ht;w++)for(let dt=0;dt<ht;dt++){let bt=(w*ht+dt)*3,At=P[dt],Mt=-P[w];U[bt]=At,U[bt+1]=a(At,Mt),U[bt+2]=-Mt}for(let w=0;w<ht-1;w++)for(let dt=0;dt<ht-1;dt++){let bt=w*ht+dt,At=bt+ht;kt.push(bt,At,bt+1,bt+1,At,At+1)}let _t=new je;_t.setAttribute("position",new ln(U,3)),_t.setIndex(ht*ht>65535?new no(kt,1):new eo(kt,1)),_t.computeVertexNormals(),_t.computeBoundingSphere(),_t.computeBoundingBox();let Jt=new Ye(_t,V);Jt.receiveShadow=!0;let Zt=null;if(tt.length||i.water.length||i.pools.length){let w=new Bl,dt=[1,1,1];for(let At of tt){let Mt=J(At.p,3),ee=At.w*.45,pt=Mt.map(([Yt,xt])=>a(Yt,xt)),yt=pt.map((Yt,xt)=>{let Xt=1e9;for(let oe=Math.max(0,xt-4);oe<=Math.min(pt.length-1,xt+4);oe++)Xt=Math.min(Xt,pt[oe]);return Xt+.35});for(let Yt=0;Yt<Mt.length-1;Yt++){let[xt,Xt]=Mt[Yt],[oe,ae]=Mt[Yt+1],le=Math.hypot(oe-xt,ae-Xt)||1,pe=-(ae-Xt)/le,Fe=(oe-xt)/le;if(pt[Yt]<-40||pt[Yt+1]<-40)continue;let Ge=ee*(.85+.3*$t(Yt+xt)),mt=ee*(.85+.3*$t(Yt+1+oe)),fe=yt[Yt],Bt=yt[Yt+1];w.quad(qt(xt-pe*Ge,Xt-Fe*Ge,fe),qt(xt+pe*Ge,Xt+Fe*Ge,fe),qt(oe+pe*mt,ae+Fe*mt,Bt),qt(oe-pe*mt,ae-Fe*mt,Bt),[0,1,0],[0,0],[1,0],[1,1],[0,1],dt);for(let Qt=0;Qt<6;Qt++){let we=Qt/6*Math.PI*2,Me=(Qt+1)/6*Math.PI*2;w.tri(qt(oe,ae,Bt),qt(oe+Math.cos(we)*mt,ae+Math.sin(we)*mt,Bt),qt(oe+Math.cos(Me)*mt,ae+Math.sin(Me)*mt,Bt),[0,1,0],[0,0],[0,0],[0,0],dt)}}}for(let At of[...i.water,...i.pools]){let Mt=1e9;for(let[xt,Xt]of At[0]){let oe=a(xt,Xt);oe>-40&&(Mt=Math.min(Mt,oe))}if(Mt>1e8)continue;let ee=new Ui(At[0].map(([xt,Xt])=>new ie(xt,Xt))),pt=new Es(ee),yt=pt.getAttribute("position"),Yt=pt.getIndex();for(let xt=0;xt<Yt.count;xt+=3){let Xt=[0,1,2].map(oe=>{let ae=Yt.getX(xt+oe);return qt(yt.getX(ae),yt.getY(ae),Mt-.15)});w.tri(Xt[0],Xt[1],Xt[2],[0,1,0],[0,0],[0,0],[0,0],dt)}}let bt=So(new cn({color:1844768,roughness:.04,metalness:0,envMapIntensity:1.7}),c,{head:"uniform float uTime, uRain;",normal_fragment_maps:"{ vec2 w = vWorld.xz; vec2 rip = vec2(sin(w.x * 1.7 + w.y * 0.6 + uTime * 1.9) + sin(w.x * 4.1 - uTime * 2.7), cos(w.y * 1.9 - w.x * 0.4 + uTime * 1.6) + cos(w.y * 4.7 + uTime * 3.1)) * (0.03 + uRain * 0.06); normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz); }"},"water");Zt=new Ye(w.geometry(),bt),Zt.receiveShadow=!0}let ve=null,ue=w=>{ve=null,ct(w)};function z(w,dt){if(!ve){let Yt=Math.min(1024,f),xt=ls(Yt),Xt=xt.getContext("2d",{willReadFrequently:!0});Xt.drawImage(m,0,0,Yt,Yt);let oe=Xt.getImageData(0,0,Yt,Yt).data;Xt.drawImage(C,0,0,Yt,Yt);let ae=Xt.getImageData(0,0,Yt,Yt).data;ve={MS:Yt,m:oe,a:ae}}let{MS:bt,m:At,a:Mt}=ve,ee=si(Math.floor((w+r)/(2*r)*bt),0,bt-1),pt=si(Math.floor((r-dt)/(2*r)*bt),0,bt-1),yt=(pt*bt+ee)*4;return[At[yt]/255,At[yt+1]/255,At[yt+2]/255,1-Mt[yt+2]/255,Mt[yt]/255]}return{mesh:Jt,water:Zt,repaint:ue,material:V,sample:z}}var Au="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ol=class{constructor(t,{samples:e=4,rays:n=!0}={}){this.renderer=t,this.rays=n,this.target=new Rn(4,4,{type:ni,samples:e,depthBuffer:!0}),this.small=[0,1].map(()=>new Rn(4,4,{type:ni,depthBuffer:!1})),this.quad=new Ye(new hi(2,2)),this.quad.frustumCulled=!1,this.flat=new Ws,this.flat.add(this.quad),this.cam=new os(-1,1,1,-1,0,1),this.sunUV=new ie(.2,1.4),this.bright=new vn({uniforms:{tScene:{value:null}},vertexShader:Au,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.3, 1.2, l) * (0.35 + 0.65 * vUv.y) + c * smoothstep(1.6, 4.0, l), 1.0); }`}),this.smear=new vn({uniforms:{tSrc:{value:null},uSun:{value:this.sunUV},uAspect:{value:1}},vertexShader:Au,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = (uSun - vUv); float L = length(d * vec2(uAspect, 1.0)); d *= min(1.0, 0.55 / max(L, 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 24; i++) { s += texture2D(tSrc, p).rgb * w; tot += w; w *= 0.93; p += d / 24.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`}),this.final=new vn({uniforms:{tScene:{value:null},tRays:{value:null},uRays:{value:n?1:0},uSun:{value:this.sunUV},uAspect:{value:1},uExposure:{value:1.45},uTop:{value:1},uGrain:{value:.012},uHaze:{value:new Ce(1,.78,.5)},uRaysK:{value:1},uRain:{value:0},uTime:{value:0},uNight:{value:0},uDim:{value:0},tBright:{value:null},uPx:{value:new ie(1,1)}},vertexShader:Au,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene, tRays, tBright; uniform float uRays, uAspect, uExposure, uTop, uGrain, uRaysK, uRain, uTime, uNight, uDim; uniform vec2 uSun, uPx; uniform vec3 uHaze; varying vec2 vUv;
        vec3 aces(vec3 v){ v *= 0.6; return clamp((v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14), 0.0, 1.0); }
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
        void main(){
          vec3 c = texture2D(tScene, vUv).rgb * uExposure;
          vec2 d = (vUv - uSun) * vec2(uAspect, 1.0);
          float toward = exp(-length(d) * 1.1);
          // Warm air between us and the far ground, thickest toward the sun.
          vec3 haze = uHaze;
          c += haze * (0.005 + 0.05 * toward) * smoothstep(0.3, 1.0, vUv.y) * uTop;
          // The side of the frame toward the sun glows, as a lens does looking into low light.
          vec2 sd = normalize((uSun - 0.5) * vec2(uAspect, 1.0) + 1e-4);
          float side = clamp(dot((vUv - 0.5) * vec2(uAspect, 1.0), sd) * 1.4 + 0.15, 0.0, 1.0);
          // Shafts: the glow broken into rays fanning from the sun, through the haze.
          float ang = atan(d.y, d.x);
          float streak = 0.55 + 0.45 * sin(ang * 61.0 + sin(ang * 17.0) * 2.3) * sin(ang * 23.0 + 1.7);
          c += haze * side * side * 0.07 * uTop * uRaysK * mix(1.0, streak * 1.5, 0.7);
          c += texture2D(tRays, vUv).rgb * haze * 2.4 * uRays * uRaysK;
          // Bloom: a soft halo round the brightest things (lanterns at night, glints by day).
          vec3 b = vec3(0.0);
          for (int i = 0; i < 8; i++) { float a = float(i) * 0.785; b += texture2D(tBright, vUv + vec2(cos(a), sin(a)) * uPx * 3.0).rgb + texture2D(tBright, vUv + vec2(cos(a + 0.39), sin(a + 0.39)) * uPx * 7.0).rgb * 0.6; }
          c += b / 12.8 * (0.35 + uNight * 0.9);
          // Rain: fine slanting streaks.
          if (uRain > 0.0) {
            vec2 r = vec2(vUv.x * uAspect * 90.0 + vUv.y * 9.0, vUv.y * 3.0 + uTime * 5.5);
            float col = floor(r.x), ph = h(vec2(col, 1.0));
            float y = fract(r.y + ph * 7.0);
            float streak = smoothstep(0.0, 0.03, y) * smoothstep(0.22, 0.0, y) * step(0.55, h(vec2(col, floor(r.y + ph * 7.0)))) * smoothstep(0.5, 0.0, abs(fract(r.x) - 0.5));
            c += vec3(0.7, 0.75, 0.8) * streak * 0.12 * min(uRain, 1.5) * (0.4 + 0.6 * (1.0 - uNight));
            c = mix(c, c * vec3(0.92, 0.95, 1.0), uRain * 0.3);
          }
          c = aces(c);
          c = srgb(c);
          // Grade: warm highlights, brown lifted shadows, a little less saturation, an S curve.
          float l = dot(c, vec3(0.299, 0.587, 0.114));
          c = mix(vec3(l), c, 0.8);
          // Split tone: warm light, cool shade, so the picture is not one flat orange.
          vec3 warm = mix(vec3(1.05, 0.99, 0.9), vec3(0.95, 0.98, 1.05), uNight);
          // ...but light that is already cool (the far air, the sky) stays cool: warming it
          // too would grey the aerial perspective into a muddy beige.
          warm = mix(warm, vec3(0.97, 1.0, 1.06), clamp((c.b - c.r) * 8.0, 0.0, 1.0));
          c = pow(c, vec3(1.04)) * mix(vec3(0.86, 0.93, 1.14), warm, smoothstep(0.1, 0.5, l)) + vec3(0.012, 0.013, 0.018) * (1.0 - l);
          // A gentle S curve; the shade is lifted toward a cool sky blue-violet so detail in long
          // shadows stays readable rather than crushing to black.
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
          c += vec3(0.03, 0.036, 0.07) * pow(1.0 - l, 3.0) * (1.0 - uNight * 0.7);
          // Lens: corners fall away, fine grain.
          vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0) / max(uAspect, 1.0);
          c *= mix(0.62, 1.0, smoothstep(0.9, 0.25, length(q)));
          c += (h(vUv * 911.7) - 0.5) * uGrain;
          c = mix(c, c * 0.55, uDim);
          gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
        }`})}setSize(t,e){this.target.setSize(t,e);for(let n of this.small)n.setSize(Math.max(4,Math.round(t/4)),Math.max(4,Math.round(e/4)));this.final.uniforms.uAspect.value=this.smear.uniforms.uAspect.value=t/e,this.final.uniforms.uPx.value.set(4/t,4/e)}aim(t,e){let n=t.position.clone().addScaledVector(e,5e3).project(t),s=t.getWorldDirection(new ut).dot(e)<-.2;this.sunUV.set(n.x*.5+.5,n.y*.5+.5),(s||!isFinite(n.x))&&this.sunUV.set(.5,3),this.final.uniforms.uTop.value=Ad.clamp((t.getWorldDirection(new ut).y+.98)*6,0,1)}mood({exposure:t,haze:e,rays:n,rain:s,night:r}){let o=this.final.uniforms;o.uExposure.value=t,o.uHaze.value.copy(e),o.uRaysK.value=n,o.uRain.value=s,o.uNight.value=r}render(t,e,n=0){let s=this.renderer;this.final.uniforms.uTime.value=n,s.setRenderTarget(this.target),s.render(t,e),this.quad.material=this.bright,this.bright.uniforms.tScene.value=this.target.texture,s.setRenderTarget(this.small[0]),s.render(this.flat,this.cam),this.rays&&(this.quad.material=this.smear,this.smear.uniforms.tSrc.value=this.small[0].texture,s.setRenderTarget(this.small[1]),s.render(this.flat,this.cam)),this.quad.material=this.final,this.final.uniforms.tScene.value=this.target.texture,this.final.uniforms.tRays.value=this.small[1].texture,this.final.uniforms.tBright.value=this.small[0].texture,s.setRenderTarget(null),s.render(this.flat,this.cam)}dispose(){this.target.dispose();for(let t of this.small)t.dispose();this.quad.geometry.dispose();for(let t of[this.bright,this.smear,this.final])t.dispose()}};var u_=12,f_=32,a0=new TextDecoder,d_=0,p_=1,o0=2,m_=5,kl=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,g_(s,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?u_:f_)?a0.decode(this.buf.subarray(e,t)):x_(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd(),s=this.buf,r=this.pos;for(;r<n;){let o=s[r];if(o<128){t.push(o),r++;continue}let a=s[r+1];if(a<128){t.push(o&127|a<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===o0?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===d_)for(;this.buf[this.pos++]>127;);else if(e===o0)this.pos=this.readVarint()+this.pos;else if(e===m_)this.pos+=4;else if(e===p_)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function g_(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return Eo(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function Eo(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function x_(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){let o=i[s+1]^128,a=i[s+2]^128;if(r>=194&&r<224&&o<64&&s+1<e)r=(r&31)<<6|o,s++;else if((r&240)===224&&o<64&&a<64&&s+2<e&&(r=(r&15)<<12|o<<6|a)>=2048&&(r<55296||r>57343))s+=2;else return a0.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}function Ji(i,t){this.x=i,this.y=t}Ji.prototype={clone(){return new Ji(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Ji};Ji.convert=function(i){if(i instanceof Ji)return i;if(Array.isArray(i))return new Ji(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Ji(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var zl=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Ji(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Ji(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let d=t.readVarint();if(n=d&7,s=d>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(u){return[(u.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(u.y+o)*2/s)*Math.PI))-90]}function c(u){return u.map(l)}let h;if(this.type===1){let u=[];for(let p of a)u.push(p[0]);let f=c(u);h=u.length===1?{type:"Point",coordinates:f[0]}:{type:"MultiPoint",coordinates:f}}else if(this.type===2){let u=a.map(c);h=u.length===1?{type:"LineString",coordinates:u[0]}:{type:"MultiLineString",coordinates:u}}else if(this.type===3){let u=v_(a),f=[];for(let p of u)f.push(p.map(c));h=f.length===1?{type:"Polygon",coordinates:f[0]}:{type:"MultiPolygon",coordinates:f}}else throw new Error("unknown feature type");let d={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(d.id=this.id),d}};zl.types=["Unknown","Point","LineString","Polygon"];function v_(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=y_(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function y_(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var Ru=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(__(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new zl(this._pbf,e,this.extent,this._keys,this._values)}};function __(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var Hl=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new Ru(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var M_="https://tiles.openfreemap.org/planet",h0="\xA9 OpenStreetMap contributors \xB7 OpenMapTiles \xB7 OpenFreeMap",Vl=14,To=6371e3,Fi=Math.PI/180,Cu=["building","transportation","water","waterway","landcover","landuse","park"],l0=i=>(i+180)/360*2**Vl,c0=i=>(1-Math.log(Math.tan(i*Fi)+1/Math.cos(i*Fi))/Math.PI)/2*2**Vl;function b_(i,t,e){let n=e/To/Fi,s=e/(To*Math.cos(t*Fi))/Fi,r=Math.floor(l0(i-s)),o=Math.floor(l0(i+s)),a=Math.floor(c0(t+n)),l=Math.floor(c0(t-n)),c=[];for(let h=r;h<=o;h++)for(let d=a;d<=l;d++)c.push({z:Vl,x:h,y:d});return c}function w_(i,t,e){let n=i;for(let[s,r,o]of[[0,t,!1],[0,e,!0],[1,t,!1],[1,e,!0]]){let a=[],l=c=>o?c[s]<=r:c[s]>=r;for(let c=0;c<n.length;c++){let h=n[c],d=n[(c+1)%n.length],u=l(h),f=l(d);if(u&&a.push(h),u!==f){let p=(r-h[s])/(d[s]-h[s]);a.push([h[0]+(d[0]-h[0])*p,h[1]+(d[1]-h[1])*p])}}if(n=a,n.length<3)return[]}return n}function Gl(i,t,e,n,s){let r=[],o=null;for(let a=0;a<i.length-1;a++){let l=i[a],c=i[a+1],h=c[0]-l[0],d=c[1]-l[1],u=0,f=1,p=!0;for(let[m,b]of[[-h,l[0]-t],[h,n-l[0]],[-d,l[1]-e],[d,s-l[1]]])if(m===0)b<0&&(p=!1);else{let M=b/m;m<0?M>f?p=!1:M>u&&(u=M):M<u?p=!1:M<f&&(f=M)}if(!p||u>=f){o=null;continue}let v=[l[0]+h*u,l[1]+d*u],g=[l[0]+h*f,l[1]+d*f];o&&u===0?o.push(g):(o=[v,g],r.push(o)),f<1&&(o=null)}return r}var S_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2};function E_(i,{x:t,y:e},n,s=[0,0]){let r=new Hl(new kl(new Uint8Array(i))),o=To*Fi*Math.cos(n.lat*Fi),a=To*Fi,l=2**Vl,c={};for(let h of Cu){let d=r.layers[h],u=c[h]=[];if(!d)continue;let f=d.extent,p=([v,g])=>{let m=(t+v/f)/l*360-180,b=Math.atan(Math.sinh(Math.PI*(1-2*(e+g/f)/l)))/Fi;return[(m-n.lng)*o-s[0],(b-n.lat)*a-s[1]]};for(let v=0;v<d.length;v++){let g=d.feature(v),m=g.loadGeometry().map(b=>b.map(M=>[M.x,M.y]));if(g.type===2)for(let b of m)for(let M of Gl(b,0,0,f,f))u.push({line:M.map(p),props:g.properties});else if(g.type===3){let b=0,M=null;for(let y of m){y.length>1&&y[0][0]===y[y.length-1][0]&&y[0][1]===y[y.length-1][1]&&y.pop();let I=S_(y);b||(b=Math.sign(I));let T=w_(y,0,f).map(p);Math.sign(I)===b?(M=T.length?[T]:null,M&&u.push({poly:M,props:g.properties})):M&&T.length&&M.push(T)}}}}return c}async function Pu(i,t,e=fetch,n=[0,0]){let s={lat:i.lat+n[1]/To/Fi,lng:i.lng+n[0]/(To*Math.cos(i.lat*Fi))/Fi},o=(await(await e(M_)).json()).tiles[0],a=b_(s.lng,s.lat,t),l=await Promise.all(a.map(async h=>{let d=await e(o.replace("{z}",h.z).replace("{x}",h.x).replace("{y}",h.y));if(d.status===204||d.status===404)return null;if(!d.ok)throw new Error(`map data: ${d.status}`);return E_(await d.arrayBuffer(),h,i,n)})),c=Object.fromEntries(Cu.map(h=>[h,[]]));for(let h of l)if(h)for(let d of Cu)c[d].push(...h[d]);return c}var Tn=(i,t=2)=>Math.round(i*10**t)/10**t,T_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},ua=i=>{let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i)r<t&&(t=r),r>n&&(n=r),o<e&&(e=o),o>s&&(s=o);return[t,e,n,s]};function A_(i){let t=[];for(let e=0;e<i.length;e++){let n=t.length?t[t.length-1]:i[(e+i.length-1)%i.length],s=i[e],r=i[(e+1)%i.length];Math.hypot(s[0]-n[0],s[1]-n[1])<.12||qn(s[0],s[1],n[0],n[1],r[0],r[1])<.12&&(s[0]-n[0])*(r[0]-s[0])+(s[1]-n[1])*(r[1]-s[1])>0||t.push(s)}return t}var R_={motorway:["main",16],trunk:["main",14],primary:["main",13],secondary:["main",10],tertiary:["main",8.5],minor:["road",6.5],busway:["road",6.5],raceway:["road",6.5],service:["road",3.8],track:["trail",2.6],path:["trail",1.7]};function Iu(i,t=400,{canopy:e=null}={}){let n=sn(7),s=(_,A=0)=>_[2]>-t-A&&_[0]<t+A&&_[3]>-t-A&&_[1]<t+A,r=_=>_.map(([A,K])=>[Tn(A),Tn(K)]),o=[];for(let _ of i.transportation){if(!_.line||_.props.brunnel==="tunnel")continue;let A=R_[_.props.class];if(!A)continue;let[K,k]=A;_.props.class==="path"&&_.props.subclass==="pedestrian"&&(k=3),_.props.class==="path"&&_.props.subclass==="cycleway"&&(k=2.2);for(let j of Gl(_.line,-t,-t,t,t)){let G=0;for(let L=1;L<j.length;L++)G+=Math.hypot(j[L][0]-j[L-1][0],j[L][1]-j[L-1][1]);G>4&&o.push({k:K,w:k,p:r(j)})}}let a=[],l=[],c=[];for(let _ of i.water)!_.poly||_.props.brunnel==="tunnel"||!s(ua(_.poly[0]))||(_.props.class==="swimming_pool"?l:a).push(_.poly.map(r));for(let _ of i.waterway)if(!(!_.line||_.props.brunnel==="tunnel"))for(let A of Gl(_.line,-t,-t,t,t))c.push({w:_.props.class==="river"?6.4:4.4,p:r(A)});let h=[];for(let _ of i.building){if(!_.poly||_.props.hide_3d)continue;let A=A_(_.poly[0]),K=Math.abs(T_(A));if(A.length<3||K<6)continue;let k=ua(A);if(!s([(k[0]+k[2])/2,(k[1]+k[3])/2,(k[0]+k[2])/2,(k[1]+k[3])/2]))continue;let j=+_.props.render_height;h.push({ring:A,A:K,b:k,h:j&&j!==5?j:0})}let d=h.map((_,A)=>A),u=_=>{for(;d[_]!==_;)d[_]=d[d[_]],_=d[_];return _};{let A=new Map;h.forEach((k,j)=>{for(let G=Math.floor((k.b[0]-1)/40);G<=Math.floor((k.b[2]+1)/40);G++)for(let L=Math.floor((k.b[1]-1)/40);L<=Math.floor((k.b[3]+1)/40);L++){let tt=G*100003+L;A.has(tt)||A.set(tt,[]),A.get(tt).push(j)}});let K=(k,j)=>{if(k.b[0]>j.b[2]+.45||j.b[0]>k.b[2]+.45||k.b[1]>j.b[3]+.45||j.b[1]>k.b[3]+.45)return!1;for(let[G,L]of[[k.ring,j.ring],[j.ring,k.ring]])for(let[tt,E]of G)for(let J=0;J<L.length;J++){let ot=L[J],rt=L[(J+1)%L.length];if(qn(tt,E,ot[0],ot[1],rt[0],rt[1])<.45)return!0}return!1};for(let k of A.values())for(let j=0;j<k.length;j++)for(let G=j+1;G<k.length;G++){let L=u(k[j]),tt=u(k[G]);L!==tt&&K(h[k[j]],h[k[G]])&&(d[Math.max(L,tt)]=Math.min(L,tt))}}let f=new Map;h.forEach((_,A)=>{let K=u(A);f.has(K)||f.set(K,[]),f.get(K).push(_)});let p=[],v=[],g=[],m=0;for(let _ of f.values()){let A=_.map(rt=>rt.h).filter(Boolean).sort((rt,Tt)=>rt-Tt),K=_.reduce((rt,Tt)=>rt+Tt.A,0),k=_.every(rt=>rt.A<28),j=K>900||A.length&&A[A.length>>1]>13,G=Math.max(2.4,A.length?A[A.length>>1]:k?2.6:j?9.5:6.4+n()*1.6),L=n(),tt=j?null:as(_.flatMap(rt=>rt.ring),K),E=!!tt&&tt.fill>.72&&tt.b<9,J=0,ot=0;E&&(J=Math.min(4.2,Math.max(1.2,tt.b*.62)),ot=Math.max(2.2,G-J*.55)),_.forEach((rt,Tt)=>{let Ut=E||j?null:as(rt.ring,rt.A),ct=!!Ut&&Ut.fill>.7&&Ut.b<9,q=E?ot:G,ft=m*64+Tt%64;if(E){let at=1e9,Pt=-1e9;for(let[lt,Ct]of rt.ring){let P=(lt-tt.c[0])*tt.u[0]+(Ct-tt.c[1])*tt.u[1];P<at&&(at=P),P>Pt&&(Pt=P)}if(at=Math.max(-tt.a,at),Pt=Math.min(tt.a,Pt),Pt-at>1){let lt=(at+Pt)/2;q=ot+(n()-.5)*1.1;let Ct=n()<.8?L:n();v.push({c:[Tn(tt.c[0]+tt.u[0]*lt),Tn(tt.c[1]+tt.u[1]*lt)],u:tt.u,a:Tn((Pt-at)/2),b:tt.b,h:Tn(q),r:Tn(J*(.9+n()*.25)),t:Tn(Ct,3),g:ft,row:1})}}if(ct){let at=Math.min(4.2,Math.max(1,Ut.b*.62));q=Math.max(2.2,G-at*.55),v.push({c:Ut.c,u:Ut.u,a:Ut.a,b:Ut.b,h:Tn(q),r:Tn(at),t:Tn(L,3),g:ft})}let V=r([...rt.ring,rt.ring[0]]);p.push({p:V,h:Tn(q),t:Tn((L+n()*.25)%1,3),s:k?1:0,g:ft}),!E&&!ct&&g.push({p:V,h:Tn(q),t:Tn(L,3),g:m})}),m++}let b=[],M=[];for(let _ of i.landcover)!_.poly||!s(ua(_.poly[0]))||(_.props.class==="wood"?b.push(_.poly.map(r)):_.props.class==="grass"&&M.push({k:"lawn",p:_.poly.map(r)}));for(let _ of i.landuse){if(!_.poly||!s(ua(_.poly[0])))continue;let A=_.props.class==="pitch"||_.props.class==="stadium"?"pitch":_.props.class==="playground"?"play":_.props.class==="cemetery"?"lawn":null;A&&M.push({k:A,p:_.poly.map(r)})}for(let _ of i.park)_.poly&&s(ua(_.poly[0]))&&M.push({k:"lawn",p:_.poly.map(r)});let y=new ii(t),I=new ii(t),T=new ii(t);for(let _ of o)y.stroke(_.p,_.w/2+(_.k==="trail"?.6:2));for(let _ of p)y.fill([_.p]),y.stroke(_.p,3.2),T.stroke(_.p,18);for(let _ of a)y.fill(_),y.stroke(_[0],.8,!0);for(let _ of c)y.stroke(_.p,_.w/2+.8);for(let _ of l)y.fill(_);for(let _ of M)_.k!=="lawn"&&y.fill(_.p);for(let _ of b)I.fill(_);let C=[],D=6.5,S=Math.floor(2*t/D);for(let _=0;_<S;_++)for(let A=0;A<S;A++){let K=-t+(_+.5+(n()-.5)*.9)*D,k=-t+(A+.5+(n()-.5)*.9)*D,j=n(),G=n();if(y.at(K,k))continue;let L=I.at(K,k);e?e(K,k)&&j<.9&&C.push([Tn(K,1),Tn(k,1),Tn((L?5.5:4.5)+G*4.5,1),L?0:1]):L?j<.86&&C.push([Tn(K,1),Tn(k,1),Tn(5.5+G*4.5,1),0]):j<(T.at(K,k)?.17:.06)&&C.push([Tn(K,1),Tn(k,1),Tn(4+G*3.5,1),1])}return{half:t,walls:p,roofs:v,flats:g,lines:o,water:a,waterLines:c,pools:l,wood:b,lawns:M,trees:C}}var C_="https://nominatim.openstreetmap.org/search",d0="Search \xA9 OpenStreetMap contributors (Nominatim)",P_="https://s3.amazonaws.com/elevation-tiles-prod/terrarium",u0=6371e3,fa=Math.PI/180;function I_(i){let t=String(i).trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(!t)return null;let e=+t[1],n=+t[2];return Math.abs(e)<=85&&Math.abs(n)<=180?{lat:e,lng:n,name:`${e.toFixed(4)}, ${n.toFixed(4)}`}:null}var f0=0;async function p0(i,t=fetch){let e=I_(i);if(e)return e;let n=f0+1100-Date.now();n>0&&await new Promise(l=>setTimeout(l,n)),f0=Date.now();let s=`${C_}?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,r=await t(s,{headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`search: ${r.status}`);let o=await r.json();if(!o.length)return null;let a=o.find(l=>l.category==="place")||o.find(l=>l.category!=="boundary")||o[0];return{lat:+a.lat,lng:+a.lon,name:D_(a.display_name||i)}}var D_=i=>i.split(",").slice(0,3).map(t=>t.trim()).join(", ");async function m0(i,t,e=fetch,n=8){let o=u0*fa*Math.cos(i.lat*fa),a=u0*fa,l=G=>(G+180)/360*8388608,c=G=>(1-Math.log(Math.tan(G*fa)+1/Math.cos(G*fa))/Math.PI)/2*8388608,h=l(i.lng-t/o),d=l(i.lng+t/o),u=c(i.lat+t/a),f=c(i.lat-t/a),p=Math.floor(h/256),v=Math.floor(d/256),g=Math.floor(u/256),m=Math.floor(f/256),b=(v-p+1)*256,M=(m-g+1)*256,I=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(b,M):Object.assign(document.createElement("canvas"),{width:b,height:M})).getContext("2d",{willReadFrequently:!0}),T=[];for(let G=p;G<=v;G++)for(let L=g;L<=m;L++)T.push((async()=>{let tt=await e(`${P_}/15/${G}/${L}.png`,{mode:"cors"});if(!tt.ok)throw new Error(`heights: ${tt.status}`);let E=await createImageBitmap(await tt.blob());I.drawImage(E,(G-p)*256,(L-g)*256)})());try{await Promise.all(T)}catch{return null}let C;try{C=I.getImageData(0,0,b,M).data}catch{return null}let D=(G,L)=>{let tt=(Math.min(M-1,Math.max(0,L))*b+Math.min(b-1,Math.max(0,G)))*4;return C[tt]*256+C[tt+1]+C[tt+2]/256-32768},S=Math.floor(2*t/n)+1,_=new Array(S*S);for(let G=0;G<S;G++)for(let L=0;L<S;L++){let tt=-t+L*n,E=-t+G*n,J=l(i.lng+tt/o)-p*256,ot=c(i.lat+E/a)-g*256,rt=Math.floor(J),Tt=Math.floor(ot),Ut=J-rt,ct=ot-Tt;_[G*S+L]=(D(rt,Tt)*(1-Ut)+D(rt+1,Tt)*Ut)*(1-ct)+(D(rt,Tt+1)*(1-Ut)+D(rt+1,Tt+1)*Ut)*ct}let A=_.filter(G=>G>-100);if(!A.length)return null;let K=Math.min(...A);for(let G=0;G<_.length;G++)_[G]<K&&(_[G]=K);let k=K,j=.1;return{n:S,step:n,min:Math.round(k*10)/10,q:j,d:_.map(G=>Math.round((G-k)/j))}}var Fu=400,L_=230,Bu=i=>i!=="waste",pa={high:{ground:4096,shadow:4096,ratio:2,bloom:!0,trees:"near",rays:!0},mid:{ground:2048,shadow:2048,ratio:1.5,bloom:!0,trees:1,rays:!0},low:{ground:2048,shadow:2048,ratio:1.25,bloom:!1,trees:1,rays:!1}},U_=[{dist:150,pitch:62,ahead:16},{dist:330,pitch:52,ahead:40}],Ou=38,Yl=i=>{try{window.webkit.messageHandlers.layr.postMessage(i)}catch{(window.__said||=[]).push(i)}},da=i=>i*Math.PI/180,Js=(i,t=1)=>new Ce(i).multiplyScalar(t),Ln,ji,ql,_i,Oi,yr,Wl,Zs=null,Jn=null,Dn=null,ku=[0,0],zu=!1,Hu=!1,vr=null,g0="",_r=0,Vu=!1,en={x:0,y:0,h:0,dist:150,pitch:62,ahead:16,top:0,set:!1},Mi={pins:new Map,rings:new Map,lines:new Map},Ao=new Map,ki,Bi,Ki;function M0(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,Wl.ratio);if(Ln.setPixelRatio(e),Ln.setSize(i,t),ji&&(ji.setPixelRatio(e),ji.setSize(i,t)),Zs){let n=Ln.getDrawingBufferSize(new ie);Zs.setSize(n.x,n.y)}Oi.aspect=i/t,Oi.updateProjectionMatrix(),_r=performance.now()+500}function Gu(i){yr=i,Wl=pa[i],ji=null,Zs&&(Zs.dispose(),Zs=null),Jn&&Bu(Jn.theme)?Zs=new Ol(Ln,{samples:i==="low"?0:2,rays:Wl.rays}):Wl.bloom&&(ji=new Il(Ln,new Rn(4,4,{type:ni,samples:4})),ji.addPass(new Dl(_i,Oi)),ql=new go(new ie(256,256),Dn?Dn.theme.bloom:.5,.7,.9),ji.addPass(ql),ji.addPass(new Ll),ji.addPass(new mo({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.9, 0.3, length(d * vec2(0.9, 1.0)));
          c.rgb *= mix(0.8, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.02; gl_FragColor = c; }`}))),M0(),Yl({t:"tier",tier:i})}function N_(){Ln||(Ln=new ll({canvas:document.getElementById("world"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__keep}),Ln.info.autoReset=!1,Ln.shadowMap.enabled=!0,Ln.shadowMap.type=tu,Ln.shadowMap.autoUpdate=!1,Ln.toneMapping=ho,_i=new Ws,Oi=new ci(Ou,1,2,6e3),ki=new Mn,_i.add(ki),Ln.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),b0("The graphics were taken away.")}),addEventListener("resize",M0),requestAnimationFrame(R0))}function b0(i){Hu||(Hu=!0,Yl({t:"failed",why:String(i)}))}var F_=["ash","mud","cracked","asphalt","stained","rust"],x0=null,v0=null,w0=!1;function B_(){let i={};return Promise.all(F_.map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{i[t]=n,e()},n.onerror=()=>e(),n.src=`${t}.jpg`}))).then(()=>i)}function O_(i,t){let n=Math.PI/180,s={lat:i.lat+t[1]/6371e3/n,lng:i.lng+t[0]/(6371e3*Math.cos(i.lat*n))/n};return m0(s,Fu).catch(()=>null)}async function Du(i){zu=!0;let t=performance.now();try{let e=Jn.scene;if(!e){let[o,a]=await Promise.all([Pu(Jn.origin,Fu,fetch,i),Bu(Jn.theme)?O_(Jn.origin,i):null]);e=Iu(o,Fu),a&&(e.height=a)}let n=Bu(Jn.theme);n?v0||=await n0():x0||=await B_();let s=performance.now(),r=null;for(let o of Object.keys(pa).slice(Object.keys(pa).indexOf(yr)))try{let a=pa[o];if(n){let l=s0(e,{art:v0,tier:"phone",groundSize:a.ground,shadowSize:a.shadow,sunAzimuth:235,centre:[0,0]});r={root:l.root,fog:l.fog,town:l,theme:{fog:Ni.fog,exposure:1,bloom:0}}}else r=Xd(e,"apocalypse",{groundSize:a.ground,shadowSize:a.shadow,treeDetail:a.trees,chunk:130,art:x0});o!==yr&&Gu(o);break}catch(a){if(o==="low")throw a}if(Dn&&(_i.remove(Dn.root),ca(Dn.root)),Dn=r,ku=i,Dn.root.position.set(i[0],0,-i[1]),_i.add(Dn.root),_i.fog=Dn.fog,_i.background=new Ce(Dn.theme.fog),Ln.toneMappingExposure=Dn.theme.exposure,Ln.toneMapping=n?Di:ho,n){let o=new so(Ln);_i.environment&&_i.environment.dispose(),_i.environment=o.fromEquirectangular(Dn.town.sky).texture,_i.environmentIntensity=Ni.envPower,o.dispose(),Dn.town.trees.bake(Ln)}else _i.environment=null;ql&&(ql.strength=Dn.theme.bloom),Ln.shadowMap.needsUpdate=!0,_r=performance.now()+1500,Yl({t:"ready",fetch:Math.round(s-t),build:Math.round(performance.now()-s),houses:e.walls.length,trees:e.trees.length,tier:yr,credit:`${h0} \xB7 Heights: Mapzen / USGS${w0?` \xB7 ${d0}`:""}`})}catch(e){Dn||b0(e&&e.message?e.message:e)}zu=!1}function S0(){let i=document.createElement("canvas");i.width=4,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,128,0,0);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.12,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,4,128);let n=new xi(i);return n.colorSpace=wn,n}var E0;function T0(i,t,e,n,s=1){let r=[],o=[],a=[],l=n?i.length:i.length-1;for(let h=0;h<l;h++){let d=i[h],u=i[(h+1)%i.length],f=r.length/3;r.push(d[0],0,-d[1],u[0],0,-u[1],u[0],t,-u[1],d[0],t,-d[1]),o.push(0,0,1,0,1,1,0,1),a.push(f,f+1,f+2,f,f+2,f+3)}let c=new je;return c.setAttribute("position",new Le(r,3)),c.setAttribute("uv",new Le(o,2)),c.setIndex(a),new Ye(c,new Bn({map:E0||=S0(),color:Js(e,1.6*s),transparent:!0,blending:zs,side:pn,depthWrite:!1,toneMapped:!1,fog:!1}))}function Xl(i,t,e,n,s=1){let r=[],o=[],a=n?i.length:i.length-1;for(let h=0;h<a;h++){let d=i[h],u=i[(h+1)%i.length],f=Math.hypot(u[0]-d[0],u[1]-d[1])||1,p=-(u[1]-d[1])/f*t/2,v=(u[0]-d[0])/f*t/2,g=r.length/3;r.push(d[0]-p,0,-(d[1]-v),d[0]+p,0,-(d[1]+v),u[0]+p,0,-(u[1]+v),u[0]-p,0,-(u[1]-v)),o.push(g,g+1,g+2,g,g+2,g+3)}let l=new je;l.setAttribute("position",new Le(r,3)),l.setIndex(o);let c=new Ye(l,new Bn({color:Js(e,1.5),transparent:!0,opacity:s,side:pn,depthWrite:!1,toneMapped:!1}));return c.position.y=.3,c}function k_(){Ki&&(ki.remove(Ki),ca(Ki)),Ki=new Mn;let i=Jn.field;if(i&&i.boundary&&i.boundary.length>2){(i.lands||[]).forEach((e,n)=>{let s=new Ui(e.map(([a,l])=>new ie(a,l))),r=new Es(s);r.rotateX(-Math.PI/2);let o=new Ye(r,new Bn({color:Js(i.colors[n]??16777215,.7),transparent:!0,opacity:.045,depthWrite:!1}));o.position.y=.14,Ki.add(o,Xl(e,.45,i.colors[n]??16777215,!0,.4))});let t=Xl(i.boundary,4,i.edge??15779434,!0);Ki.userData.wide=t,Ki.add(T0(i.boundary,9,i.edge??15779434,!0),Xl(i.boundary,.7,i.edge??15779434,!0),t)}ki.add(Ki)}function z_(){let i=new Mn,t=new Ui;t.moveTo(0,1.25),t.lineTo(.85,-.9),t.lineTo(0,-.42),t.lineTo(-.85,-.9),t.closePath();let e=new Ye(new vl(t,{depth:.28,bevelEnabled:!1}),new Bn({color:16777215,toneMapped:!1,transparent:!0}));e.rotation.x=-Math.PI/2,e.position.y=1.4;let n=new Ye(new fr(2.05,2.3,64),new Bn({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:pn}));n.rotation.x=-Math.PI/2,n.position.y=.35;let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,0.55)"),o.addColorStop(.5,"rgba(255,255,255,0.16)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new Ye(new Xs(5,48),new Bn({map:new xi(s),transparent:!0,depthWrite:!1,toneMapped:!1,blending:zs}));return a.rotation.x=-Math.PI/2,a.position.y=.3,i.add(a,n,e),i.userData={arrow:e,halo:n,pool:a},i.visible=!1,i}function H_(i,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),s="#"+new Ce(i).getHexString();if(t==="ping"){let o=n.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,s),o.addColorStop(.25,s),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,96,96)}else n.translate(48,48),n.rotate(Math.PI/4),n.fillStyle="rgba(10,9,8,0.85)",n.fillRect(-30,-30,60,60),n.strokeStyle=s,n.lineWidth=5,n.strokeRect(-30,-30,60,60),n.fillStyle=s,n.fillRect(-9,-9,18,18);let r=new xi(e);return r.colorSpace=wn,r}function V_(){let i=new In(.1,.32,1,10,1,!0);return i.translate(0,.5,0),i}var G_;function y0(i){let t=new Set;for(let e of i){t.add(e.id);let n=Mi.pins.get(e.id);if(!n){let r=new hl(new ta({depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1,transparent:!0}));r.renderOrder=10;let o=new Ye(G_||=V_(),new Bn({map:E0||=S0(),transparent:!0,blending:zs,depthWrite:!1,toneMapped:!1,side:pn,fog:!1}));n={group:new Mn,sprite:r,beam:o,art:null},n.group.add(o,r),ki.add(n.group),Mi.pins.set(e.id,n)}n.group.position.set(e.x,0,-e.y);let s=Ao.has(e.art)?e.art:`plain:${e.kind}:${e.tint}`;n.art!==s&&(Ao.has(s)||Ao.set(s,{tex:H_(e.tint,e.kind),w:e.kind==="ping"?26:e.size,h:e.kind==="ping"?26:e.size,plain:!0}),n.art=s,n.sprite.material.map=Ao.get(s).tex,n.sprite.material.needsUpdate=!0),n.pin=e,n.sprite.material.opacity=e.faded?.45:1,n.beam.material.color.copy(Js(e.tint,e.faded?.5:1.3)),n.beam.visible=e.kind!=="ping",n.sprite.center.set(.5,e.kind==="ping"?.5:0)}for(let[e,n]of Mi.pins)t.has(e)||(ki.remove(n.group),n.sprite.material.dispose(),n.beam.material.dispose(),Mi.pins.delete(e))}var W_,X_;function q_(i){let t=new Set;for(let e of i){t.add(e.id);let n=Mi.rings.get(e.id);if(!n){let s=new Ye(W_||=new Xs(1,64),new Bn({transparent:!0,depthWrite:!1,toneMapped:!1,side:pn})),r=new Ye(X_||=new fr(.955,1,96),new Bn({transparent:!0,depthWrite:!1,toneMapped:!1,side:pn}));n=new Mn,n.add(s,r),n.rotation.x=-Math.PI/2,n.userData={disc:s,rim:r},ki.add(n),Mi.rings.set(e.id,n)}n.position.set(e.x,.22,-e.y),n.scale.setScalar(e.r),n.userData.disc.material.color.copy(Js(e.tint)),n.userData.disc.material.opacity=e.fill,n.userData.rim.material.color.copy(Js(e.tint,1.5)),n.userData.rim.material.opacity=.9}for(let[e,n]of Mi.rings)t.has(e)||(ki.remove(n),n.userData.disc.material.dispose(),n.userData.rim.material.dispose(),Mi.rings.delete(e))}function Y_(i){let t=new Set;for(let e of i){let n=e.id+JSON.stringify(e.pts)+e.tint;t.add(e.id);let s=Mi.lines.get(e.id);if(s&&s.key===n)continue;s&&(ki.remove(s.group),ca(s.group));let r=new Mn;r.add(Xl(e.pts,Math.max(.35,e.w*.16),e.tint,!1,.9)),e.tall&&r.add(T0(e.pts,2.4,e.tint,!1,1.4)),ki.add(r),Mi.lines.set(e.id,{key:n,group:r})}for(let[e,n]of Mi.lines)t.has(e)||(ki.remove(n.group),ca(n.group),Mi.lines.delete(e))}var Lu=0,Uu=0,Nu=0,_0=0,A0=0;function R0(i){requestAnimationFrame(R0);let t=Math.min(.1,(i-Lu)/1e3);if(i-_0<30||Vu||!Dn||!vr){(Vu||!Dn||!vr)&&(Lu=i);return}Lu=i;let e=vr.me,n=vr.zoom|0,s=n===2&&Jn.field?1:0,r=U_[Math.min(n,1)],o=en.set?1-Math.exp(-t*5):1,a=en.set?1-Math.exp(-t*3.2):1,l=s?0:e.x,c=s?0:e.y,d=(((s?0:e.h)-en.h)%360+540)%360-180,u=en.x+en.y+en.h+en.dist+en.pitch;en.x+=(l-en.x)*o,en.y+=(c-en.y)*o,en.h+=d*o;let p=(Jn.field?Jn.field.radius*2.7:300)/(2*Math.tan(da(Ou)/2)*Math.min(1,Oi.aspect));if(en.dist+=((s?p:r.dist)-en.dist)*a,en.pitch+=((s?.5:r.pitch)-en.pitch)*a,en.ahead+=((s?0:r.ahead)-en.ahead)*a,en.set=!0,Math.abs(en.x+en.y+en.h+en.dist+en.pitch-u)>.002&&(_r=Math.max(_r,i+250)),i>_r&&!window.__keep)return;_0=i;let v=da(en.h),g=Math.sin(v),m=-Math.cos(v),b=da(en.pitch),M=en.x+g*en.ahead,y=-en.y+m*en.ahead;Oi.position.set(M-g*en.dist*Math.sin(b),en.dist*Math.cos(b),y-m*en.dist*Math.sin(b)),Oi.up.set(g,0,m),Oi.lookAt(M,0,y),Ki&&Ki.userData.wide&&(Ki.userData.wide.visible=en.dist>420);let I=en.dist/150;if(Bi.visible=!!e.show,e.show){Bi.position.set(e.x,0,-e.y),Bi.rotation.y=-da(e.h),Bi.scale.setScalar(Math.max(1.5,I*1.5));let C=Js(e.tint,1.9);Bi.userData.arrow.material.color.copy(C),Bi.userData.halo.material.color.copy(C),Bi.userData.pool.material.color.copy(Js(e.tint)),Bi.userData.arrow.material.opacity=e.faded?.4:1,Bi.userData.halo.material.opacity=e.faded?.3:.8}let T=2*Math.tan(da(Ou)/2)/innerHeight;for(let C of Mi.pins.values()){let D=Ao.get(C.art),S=C.pin.kind==="ping"?1.5:7*I;C.sprite.position.y=S,C.sprite.scale.set(D.w*T,D.h*T,1),C.beam.scale.set(I,S,I)}if(Ln.info.reset(),A0++,Dn.town){let C=Dn.town,D=Oi.clone();D.position.x-=Dn.root.position.x,D.position.z-=Dn.root.position.z,D.updateMatrixWorld(),C.update(D)&&(Ln.shadowMap.needsUpdate=!0),Zs.aim(Oi,C.sunDir),Zs.render(_i,Oi)}else ji?ji.render():Ln.render(_i,Oi);Nu++,t>.055&&Uu++,Nu>=90&&(Uu>55&&yr!=="low"&&!window.__keep&&Gu(yr==="high"?"mid":"low"),Nu=Uu=0)}window.LayrWorld={async goTo(i){return!Jn||!i||!isFinite(i.lat)||!isFinite(i.lng)?null:(Jn={...Jn,origin:{lat:+i.lat,lng:+i.lng},scene:null},await Du([0,0]),i)},async goToAddress(i){w0=!0;let t=await p0(i);return t?this.goTo(t):null},start(i){Jn=i,Hu=!1,N_(),Bi||(Bi=z_(),ki.add(Bi)),Gu(pa[i.tier]?i.tier:"mid"),k_(),Du(i.centre||[0,0])},update(i){if(!Jn)return;let t=JSON.stringify(i);t!==g0&&(g0=t,vr=i,Vu=!!i.hidden,y0(i.pins||[]),q_(i.rings||[]),Y_(i.lines||[]),_r=performance.now()+400,!Jn.scene&&Dn&&!zu&&Math.hypot(i.me.x-ku[0],i.me.y-ku[1])>L_&&Du([i.me.x,i.me.y]))},stats(){let i=Ln.info;return{triangles:i.render.triangles,calls:i.render.calls,textures:i.memory.textures,geometries:i.memory.geometries,tier:yr,frames:A0}},art(i,t,e,n){new Ml().load(t,s=>{s.colorSpace=wn,Ao.set(i,{tex:s,w:e,h:n});for(let r of Mi.pins.values())r.pin.art===i&&(r.art=null);vr&&y0(vr.pins||[]),_r=performance.now()+400})}};Yl({t:"loaded"});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
