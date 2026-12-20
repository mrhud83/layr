(()=>{var Up=0,$u=1,Np=2;var cd=1,Kh=2,ms=3,Ns=0,pi=1,dn=2,ts=0,Gr=1,Fs=2,Zu=3,Ju=4,Fp=5,er=100,Bp=101,Op=102,kp=103,zp=104,Hp=200,Vp=201,Gp=202,Wp=203,Rc=204,Cc=205,Xp=206,qp=207,Yp=208,$p=209,Zp=210,Jp=211,Kp=212,jp=213,Qp=214,Ic=0,Pc=1,Dc=2,Yr=3,Lc=4,Uc=5,Nc=6,Fc=7,hd=0,t0=1,e0=2,Ii=0,jh=1,Qh=2,tu=3,ao=4,n0=5,eu=6,nu=7;var ud=300,$r=301,Zr=302,Xo=303,Bc=304,El=306,Bs=1e3,ir=1001,Oc=1002,bi=1003,i0=1004;var ya=1005;var Ci=1006,Zl=1007;var gs=1008;var ys=1009,fd=1010,dd=1011,qo=1012,iu=1013,sr=1014,Qi=1015,ii=1016,su=1017,ru=1018,Jr=1020,pd=35902,md=1021,gd=1022,Xi=1023,xd=1024,vd=1025,Wr=1026,Kr=1027,ou=1028,au=1029,yd=1030,lu=1031;var cu=1033,Za=33776,Ja=33777,Ka=33778,ja=33779,kc=35840,zc=35841,Hc=35842,Vc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,$c=37810,Zc=37811,Jc=37812,Kc=37813,jc=37814,Qc=37815,th=37816,eh=37817,nh=37818,ih=37819,sh=37820,rh=37821,Qa=36492,oh=36494,ah=36495,_d=36283,lh=36284,ch=36285,hh=36286;var tl=2300,uh=2301,Jl=2302,Ku=2400,ju=2401,Qu=2402;var s0=3200,hu=3201;var Md=0,r0=1,Ds="",En="srgb",lo="srgb-linear",Tl="linear",hn="srgb";var br=7680;var tf=519,o0=512,a0=513,l0=514,bd=515,c0=516,h0=517,u0=518,f0=519,fh=35044;var ef="300 es",xs=2e3,el=2001,Os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nf=1234567,zo=Math.PI/180,Yo=180/Math.PI;function es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]).toLowerCase()}function Zn(i,t,e){return Math.max(t,Math.min(e,i))}function uu(i,t){return(i%t+t)%t}function d0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function p0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ho(i,t,e){return(1-e)*i+e*t}function m0(i,t,e,n){return Ho(i,t,1-Math.exp(-e*n))}function g0(i,t=1){return t-Math.abs(uu(i,t*2)-t)}function x0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function v0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function y0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function _0(i,t){return i+Math.random()*(t-i)}function M0(i){return i*(.5-Math.random())}function b0(i){i!==void 0&&(nf=i);let t=nf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function w0(i){return i*zo}function S0(i){return i*Yo}function E0(i){return(i&i-1)===0&&i!==0}function T0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function A0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function R0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wd={DEG2RAD:zo,RAD2DEG:Yo,generateUUID:es,clamp:Zn,euclideanModulo:uu,mapLinear:d0,inverseLerp:p0,lerp:Ho,damp:m0,pingpong:g0,smoothstep:x0,smootherstep:v0,randInt:y0,randFloat:_0,randFloatSpread:M0,seededRandom:b0,degToRad:w0,radToDeg:S0,isPowerOfTwo:E0,ceilPowerOfTwo:T0,floorPowerOfTwo:A0,setQuaternionFromProperEuler:R0,normalize:fn,denormalize:Wi},jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=s[0],g=s[3],m=s[6],b=s[1],M=s[4],y=s[7],I=s[2],T=s[5],R=s[8];return r[0]=o*v+a*b+l*I,r[3]=o*g+a*M+l*T,r[6]=o*m+a*y+l*R,r[1]=c*v+h*b+d*I,r[4]=c*g+h*M+d*T,r[7]=c*m+h*y+d*R,r[2]=u*v+f*b+p*I,r[5]=u*g+f*M+p*T,r[8]=u*m+f*y+p*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new Xe;function Sd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function C0(){let i=$o("canvas");return i.style.display="block",i}var sf={};function Oo(i){i in sf||(sf[i]=!0,console.warn(i))}function I0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function P0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function D0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var en={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===hn&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===hn&&(i.r=Xr(i.r),i.g=Xr(i.g),i.b=Xr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ds?Tl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rf=[.64,.33,.3,.6,.15,.06],of=[.2126,.7152,.0722],af=[.3127,.329],lf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);en.define({[lo]:{primaries:rf,whitePoint:af,transfer:Tl,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:of,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:rf,whitePoint:af,transfer:hn,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:of,outputColorSpaceConfig:{drawingBufferColorSpace:En}}});var wr,dh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wr===void 0&&(wr=$o("canvas")),wr.width=t.width,wr.height=t.height;let n=wr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=wr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vs(e[n]/255)*255):e[n]=vs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L0=0,nl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var U0=0,Vn=class i extends Os{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ir,s=ir,r=Ci,o=gs,a=Xi,l=ys,c=i.DEFAULT_ANISOTROPY,h=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=es(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=ud;Vn.DEFAULT_ANISOTROPY=1;var Tn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,I=(m+1)/2,T=(h+u)/4,R=(d+v)/4,P=(p+g)/4;return M>y&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=R/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=P/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=R/r,s=P/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ph=class extends Os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Tn(0,0,t,e),this.scissorTest=!1,this.viewport=new Tn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new nl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends ph{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},il=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mh=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==p){let g=1-a,m=l*u+c*f+h*p+d*v,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let I=Math.sqrt(M),T=Math.atan2(I,m*b);g=Math.sin(g*T)/I,a=Math.sin(a*T)/I}let y=a*b;if(l=l*g+u*y,c=c*g+f*y,h=h*g+p*y,d=d*g+v*y,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ut=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ql=new ut,hf=new ns,_s=class{constructor(t=new ut(1/0,1/0,1/0),e=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Co),Ma.subVectors(this.max,Co),Sr.subVectors(t.a,Co),Er.subVectors(t.b,Co),Tr.subVectors(t.c,Co),Ts.subVectors(Er,Sr),As.subVectors(Tr,Er),$s.subVectors(Sr,Tr);let e=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-$s.z,$s.y,Ts.z,0,-Ts.x,As.z,0,-As.x,$s.z,0,-$s.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-$s.y,$s.x,0];return!tc(e,Sr,Er,Tr,Ma)||(e=[1,0,0,0,1,0,0,0,1],!tc(e,Sr,Er,Tr,Ma))?!1:(ba.crossVectors(Ts,As),e=[ba.x,ba.y,ba.z],tc(e,Sr,Er,Tr,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hs=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],zi=new ut,_a=new _s,Sr=new ut,Er=new ut,Tr=new ut,Ts=new ut,As=new ut,$s=new ut,Co=new ut,Ma=new ut,ba=new ut,Zs=new ut;function tc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=t.dot(Zs),c=e.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var N0=new _s,Io=new ut,ec=new ut,Ms=class{constructor(t=new ut,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):N0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Io.subVectors(t,this.center);let e=Io.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Io,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Io.copy(t.center).add(ec)),this.expandByPoint(Io.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},us=new ut,nc=new ut,wa=new ut,Rs=new ut,ic=new ut,Sa=new ut,sc=new ut,sl=class{constructor(t=new ut,e=new ut(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nc.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Rs.copy(this.origin).sub(nc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wa),a=Rs.dot(this.direction),l=-Rs.dot(wa),c=Rs.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nc).addScaledVector(wa,u),f}intersectSphere(t,e){us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){ic.subVectors(e,t),Sa.subVectors(n,t),sc.crossVectors(ic,Sa);let o=this.direction.dot(sc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rs.subVectors(this.origin,t);let l=a*this.direction.dot(Sa.crossVectors(Rs,Sa));if(l<0)return null;let c=a*this.direction.dot(ic.cross(Rs));if(c<0||l+c>o)return null;let h=-a*Rs.dot(sc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(F0,t,B0)}lookAt(t,e,n){let s=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Cs.crossVectors(n,_i),Cs.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Cs.crossVectors(n,_i)),Cs.normalize(),Ea.crossVectors(_i,Cs),s[0]=Cs.x,s[4]=Ea.x,s[8]=_i.x,s[1]=Cs.y,s[5]=Ea.y,s[9]=_i.y,s[2]=Cs.z,s[6]=Ea.z,s[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],b=n[3],M=n[7],y=n[11],I=n[15],T=s[0],R=s[4],P=s[8],S=s[12],_=s[1],A=s[5],$=s[9],B=s[13],Z=s[2],H=s[6],D=s[10],J=s[14],E=s[3],q=s[7],Q=s[11],j=s[15];return r[0]=o*T+a*_+l*Z+c*E,r[4]=o*R+a*A+l*H+c*q,r[8]=o*P+a*$+l*D+c*Q,r[12]=o*S+a*B+l*J+c*j,r[1]=h*T+d*_+u*Z+f*E,r[5]=h*R+d*A+u*H+f*q,r[9]=h*P+d*$+u*D+f*Q,r[13]=h*S+d*B+u*J+f*j,r[2]=p*T+v*_+g*Z+m*E,r[6]=p*R+v*A+g*H+m*q,r[10]=p*P+v*$+g*D+m*Q,r[14]=p*S+v*B+g*J+m*j,r[3]=b*T+M*_+y*Z+I*E,r[7]=b*R+M*A+y*H+I*q,r[11]=b*P+M*$+y*D+I*Q,r[15]=b*S+M*B+y*J+I*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+v*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],b=d*g*c-v*u*c+v*l*f-a*g*f-d*l*m+a*u*m,M=p*u*c-h*g*c-p*l*f+o*g*f+h*l*m-o*u*m,y=h*v*c-p*d*c+p*a*f-o*v*f-h*a*m+o*d*m,I=p*d*l-h*v*l-p*a*u+o*v*u+h*a*g-o*d*g,T=e*b+n*M+s*y+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=b*R,t[1]=(v*u*r-d*g*r-v*s*f+n*g*f+d*s*m-n*u*m)*R,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*R,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*R,t[4]=M*R,t[5]=(h*g*r-p*u*r+p*s*f-e*g*f-h*s*m+e*u*m)*R,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*R,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*R,t[8]=y*R,t[9]=(p*d*r-h*v*r-p*n*f+e*v*f+h*n*m-e*d*m)*R,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*R,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*R,t[12]=I*R,t[13]=(h*v*s-p*d*s+p*n*u-e*v*u-h*n*g+e*d*g)*R,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*R,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,v=o*h,g=o*d,m=a*d,b=l*c,M=l*h,y=l*d,I=n.x,T=n.y,R=n.z;return s[0]=(1-(v+m))*I,s[1]=(f+y)*I,s[2]=(p-M)*I,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+m))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(p+M)*R,s[9]=(g-b)*R,s[10]=(1-(u+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),a=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hi.copy(this);let c=1/r,h=1/o,d=1/a;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=d,Hi.elements[9]*=d,Hi.elements[10]*=d,e.setFromRotationMatrix(Hi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=xs){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,p;if(a===xs)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===el)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xs){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,p,v;if(a===xs)p=(o+r)*d,v=-2*d;else if(a===el)p=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ar=new ut,Hi=new Ze,F0=new ut(0,0,0),B0=new ut(1,1,1),Cs=new ut,Ea=new ut,_i=new ut,uf=new Ze,ff=new ns,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Zn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O0=0,df=new ut,Rr=new ns,fs=new Ze,Ta=new ut,Po=new ut,k0=new ut,z0=new ns,pf=new ut(1,0,0),mf=new ut(0,1,0),gf=new ut(0,0,1),xf={type:"added"},H0={type:"removed"},Cr={type:"childadded",child:null},rc={type:"childremoved",child:null},An=class i extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ut,e=new is,n=new ns,s=new ut(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Xe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ta.copy(t):Ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Po,Ta,this.up):fs.lookAt(Ta,Po,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(fs),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xf),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(H0),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xf),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,k0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};An.DEFAULT_UP=new ut(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new ut,ds=new ut,oc=new ut,ps=new ut,Ir=new ut,Pr=new ut,vf=new ut,ac=new ut,lc=new ut,cc=new ut,hc=new Tn,uc=new Tn,fc=new Tn,Ls=class i{constructor(t=new ut,e=new ut,n=new ut){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vi.subVectors(s,e),ds.subVectors(n,e),oc.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(ds),l=Vi.dot(oc),c=ds.dot(ds),h=ds.dot(oc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(o,ps.y),l.addScaledVector(a,ps.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return hc.setScalar(0),uc.setScalar(0),fc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),fc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hc,r.x),o.addScaledVector(uc,r.y),o.addScaledVector(fc,r.z),o}static isFrontFacing(t,e,n,s){return Vi.subVectors(n,e),ds.subVectors(t,e),Vi.cross(ds).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Vi.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,n),Pr.subVectors(r,n),ac.subVectors(t,n);let l=Ir.dot(ac),c=Pr.dot(ac);if(l<=0&&c<=0)return e.copy(n);lc.subVectors(t,s);let h=Ir.dot(lc),d=Pr.dot(lc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ir,o);cc.subVectors(t,r);let f=Ir.dot(cc),p=Pr.dot(cc);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Pr,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return vf.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(vf,a);let m=1/(g+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(Ir,o).addScaledVector(Pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,en.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=en.workingColorSpace){return this.r=t,this.g=e,this.b=n,en.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=en.workingColorSpace){if(t=uu(t,1),e=Zn(e,0,1),n=Zn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dc(o,r,t+1/3),this.g=dc(o,r,t),this.b=dc(o,r,t-1/3)}return en.toWorkingColorSpace(this,s),this}setStyle(t,e=En){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let n=Ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return en.fromWorkingColorSpace(ei.copy(this),t),Math.round(Zn(ei.r*255,0,255))*65536+Math.round(Zn(ei.g*255,0,255))*256+Math.round(Zn(ei.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=en.workingColorSpace){en.fromWorkingColorSpace(ei.copy(this),e);let n=ei.r,s=ei.g,r=ei.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=en.workingColorSpace){return en.fromWorkingColorSpace(ei.copy(this),e),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=En){en.fromWorkingColorSpace(ei.copy(this),t);let e=ei.r,n=ei.g,s=ei.b;return t!==En?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Is),this.setHSL(Is.h+t,Is.s+e,Is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Is),t.getHSL(Aa);let n=Ho(Is.h,Aa.h,e),s=Ho(Is.s,Aa.s,e),r=Ho(Is.l,Aa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new be;be.NAMES=Ed;var V0=0,ks=class extends Os{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=es(),this.name="",this.blending=Gr,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Cc,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gr&&(n.blending=this.blending),this.side!==Ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Cc&&(n.blendDst=this.blendDst),this.blendEquation!==er&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(n.stencilFail=this.stencilFail),this.stencilZFail!==br&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},On=class extends ks{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Bn=new ut,Ra=new jt,mn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix3(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fh&&(t.usage=this.usage),t}};var jr=class extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},G0=0,Ri=new Ze,pc=new An,Dr=new ut,Mi=new _s,Do=new _s,$n=new ut,Je=class i extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sd(t)?Qr:jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,n){return Ri.makeTranslation(t,e,n),this.applyMatrix4(Ri),this}scale(t,e,n){return Ri.makeScale(t,e,n),this.applyMatrix4(Ri),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?($n.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint($n),$n.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint($n)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(t){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?($n.addVectors(Mi.min,Do.min),Mi.expandByPoint($n),$n.addVectors(Mi.max,Do.max),Mi.expandByPoint($n)):(Mi.expandByPoint(Do.min),Mi.expandByPoint(Do.max))}Mi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$n.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(t,c),$n.add(Dr)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new ut,l[P]=new ut;let c=new ut,h=new ut,d=new ut,u=new jt,f=new jt,p=new jt,v=new ut,g=new ut;function m(P,S,_){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,_),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(A),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),a[P].add(v),a[S].add(v),a[_].add(v),l[P].add(g),l[S].add(g),l[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,S=b.length;P<S;++P){let _=b[P],A=_.start,$=_.count;for(let B=A,Z=A+$;B<Z;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new ut,y=new ut,I=new ut,T=new ut;function R(P){I.fromBufferAttribute(s,P),T.copy(I);let S=a[P];M.copy(S),M.sub(I.multiplyScalar(I.dot(S))).normalize(),y.crossVectors(T,S);let A=y.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,A)}for(let P=0,S=b.length;P<S;++P){let _=b[P],A=_.start,$=_.count;for(let B=A,Z=A+$;B<Z;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new ut,r=new ut,o=new ut,a=new ut,l=new ut,c=new ut,h=new ut,d=new ut;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new mn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new Ze,Js=new sl,Ca=new Ms,_f=new ut,Ia=new ut,Pa=new ut,Da=new ut,mc=new ut,La=new ut,Mf=new ut,Ua=new ut,We=class extends An{constructor(t=new Je,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){La.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(mc.fromBufferAttribute(d,t),o?La.addScaledVector(mc,h):La.addScaledVector(mc.sub(e),h))}e.add(La)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Ca.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Ca,_f)===null||Js.origin.distanceToSquared(_f)>(t.far-t.near)**2))&&(yf.copy(r).invert(),Js.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,I=M;y<I;y+=3){let T=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);s=Na(this,m,t,n,c,h,d,T,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let b=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=Na(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,I=M;y<I;y+=3){let T=y,R=y+1,P=y+2;s=Na(this,m,t,n,c,h,d,T,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let b=g,M=g+1,y=g+2;s=Na(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function W0(i,t,e,n,s,r,o,a){let l;if(t.side===pi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ns,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Na(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ia),i.getVertexPosition(l,Pa),i.getVertexPosition(c,Da);let h=W0(i,t,e,n,Ia,Pa,Da,Mf);if(h){let d=new ut;Ls.getBarycoord(Mf,Ia,Pa,Da,d),s&&(h.uv=Ls.getInterpolatedAttribute(s,a,l,c,d,new jt)),r&&(h.uv1=Ls.getInterpolatedAttribute(r,a,l,c,d,new jt)),o&&(h.normal=Ls.getInterpolatedAttribute(o,a,l,c,d,new ut),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new ut,materialIndex:0};Ls.getNormal(Ia,Pa,Da,u.normal),h.face=u,h.barycoord=d}return h}var Dn=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(d,2));function p(v,g,m,b,M,y,I,T,R,P,S){let _=y/R,A=I/P,$=y/2,B=I/2,Z=T/2,H=R+1,D=P+1,J=0,E=0,q=new ut;for(let Q=0;Q<D;Q++){let j=Q*A-B;for(let St=0;St<H;St++){let Pt=St*_-$;q[v]=Pt*b,q[g]=j*M,q[m]=Z,c.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[m]=T>0?1:-1,h.push(q.x,q.y,q.z),d.push(St/R),d.push(1-Q/P),J+=1}}for(let Q=0;Q<P;Q++)for(let j=0;j<R;j++){let St=u+j+H*Q,Pt=u+j+H*(Q+1),ht=u+(j+1)+H*(Q+1),z=u+(j+1)+H*Q;l.push(St,Pt,z),l.push(Pt,ht,z),E+=6}a.addGroup(f,E,S),f+=E,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function to(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function li(i){let t={};for(let e=0;e<i.length;e++){let n=to(i[e]);for(let s in n)t[s]=n[s]}return t}function X0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Td(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:en.workingColorSpace}var Gs={clone:to,merge:li},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ks{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=to(t.uniforms),this.uniformsGroups=X0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},rl=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=xs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ps=new ut,bf=new jt,wf=new jt,ci=class extends rl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,bf,wf),e.subVectors(wf,bf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Lr=-90,Ur=1,gh=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ci(Lr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new ci(Lr,Ur,t,e);r.layers=this.layers,this.add(r);let o=new ci(Lr,Ur,t,e);o.layers=this.layers,this.add(o);let a=new ci(Lr,Ur,t,e);a.layers=this.layers,this.add(a);let l=new ci(Lr,Ur,t,e);l.layers=this.layers,this.add(l);let c=new ci(Lr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===xs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===el)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ol=class extends Vn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$r,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xh=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ol(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:to(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pi,blending:ts});r.uniforms.tEquirect.value=e;let o=new We(s,r),a=e.minFilter;return e.minFilter===gs&&(e.minFilter=Ci),new gh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},gc=new ut,$0=new ut,Z0=new Xe,Gi=class{constructor(t=new ut(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gc.subVectors(n,e).cross($0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(gc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Z0.getNormalMatrix(t),s=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ks=new Ms,Fa=new ut,rr=class{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xs){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],p=s[9],v=s[10],g=s[11],m=s[12],b=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,g-f,y-m).normalize(),n[1].setComponents(l+r,u+c,g+f,y+m).normalize(),n[2].setComponents(l+o,u+h,g+p,y+b).normalize(),n[3].setComponents(l-o,u-h,g-p,y-b).normalize(),n[4].setComponents(l-a,u-d,g-v,y-M).normalize(),e===xs)n[5].setComponents(l+a,u+d,g+v,y+M).normalize();else if(e===el)n[5].setComponents(a,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){return Ks.center.set(0,0,0),Ks.radius=.7071067811865476,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ad(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function J0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hi=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let b=m*u-o;for(let M=0;M<c;M++){let y=M*d-r;p.push(y,-b,0),v.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let M=b+c*m,y=b+c*(m+1),I=b+1+c*(m+1),T=b+1+c*m;f.push(M,y,T),f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rm=`#ifdef USE_BATCHING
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
#endif`,om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,Mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,Zm=`struct PhysicalMaterial {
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
}`,Jm=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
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
}`,ix=`#if DEPTH_PACKING == 3200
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
}`,sx=`#define DISTANCE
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
}`,rx=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
}`,px=`#define MATCAP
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
}`,mx=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,xx=`#define NORMAL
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
}`,vx=`#define PHONG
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
}`,yx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,Mx=`#define STANDARD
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
}`,bx=`#define TOON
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
}`,wx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:K0,alphahash_pars_fragment:j0,alphamap_fragment:Q0,alphamap_pars_fragment:tm,alphatest_fragment:em,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:sm,batching_pars_vertex:rm,batching_vertex:om,begin_vertex:am,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:hm,bumpmap_pars_fragment:um,clipping_planes_fragment:fm,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:xm,color_pars_vertex:vm,color_vertex:ym,common:_m,cube_uv_reflection_fragment:Mm,defaultnormal_vertex:bm,displacementmap_pars_vertex:wm,displacementmap_vertex:Sm,emissivemap_fragment:Em,emissivemap_pars_fragment:Tm,colorspace_fragment:Am,colorspace_pars_fragment:Rm,envmap_fragment:Cm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Pm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Gm,envmap_vertex:Lm,fog_vertex:Um,fog_pars_vertex:Nm,fog_fragment:Fm,fog_pars_fragment:Bm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:km,lights_lambert_fragment:zm,lights_lambert_pars_fragment:Hm,lights_pars_begin:Vm,lights_toon_fragment:Wm,lights_toon_pars_fragment:Xm,lights_phong_fragment:qm,lights_phong_pars_fragment:Ym,lights_physical_fragment:$m,lights_physical_pars_fragment:Zm,lights_fragment_begin:Jm,lights_fragment_maps:Km,lights_fragment_end:jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:og,metalnessmap_fragment:ag,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:hg,morphnormal_vertex:ug,morphtarget_pars_vertex:fg,morphtarget_vertex:dg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:xg,normal_vertex:vg,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:wg,opaque_fragment:Sg,packing:Eg,premultiplied_alpha_fragment:Tg,project_vertex:Ag,dithering_fragment:Rg,dithering_pars_fragment:Cg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Ug,shadowmask_pars_fragment:Ng,skinbase_vertex:Fg,skinning_pars_vertex:Bg,skinning_vertex:Og,skinnormal_vertex:kg,specularmap_fragment:zg,specularmap_pars_fragment:Hg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Gg,transmission_fragment:Wg,transmission_pars_fragment:Xg,uv_pars_fragment:qg,uv_pars_vertex:Yg,uv_vertex:$g,worldpos_vertex:Zg,background_vert:Jg,background_frag:Kg,backgroundCube_vert:jg,backgroundCube_frag:Qg,cube_vert:tx,cube_frag:ex,depth_vert:nx,depth_frag:ix,distanceRGBA_vert:sx,distanceRGBA_frag:rx,equirect_vert:ox,equirect_frag:ax,linedashed_vert:lx,linedashed_frag:cx,meshbasic_vert:hx,meshbasic_frag:ux,meshlambert_vert:fx,meshlambert_frag:dx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:xx,meshphong_vert:vx,meshphong_frag:yx,meshphysical_vert:_x,meshphysical_frag:Mx,meshtoon_vert:bx,meshtoon_frag:wx,points_vert:Sx,points_frag:Ex,shadow_vert:Tx,shadow_frag:Ax,sprite_vert:Rx,sprite_frag:Cx},xe={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ji={basic:{uniforms:li([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:li([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:li([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:li([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:li([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:li([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:li([xe.points,xe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:li([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:li([xe.common,xe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:li([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:li([xe.sprite,xe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:li([xe.common,xe.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:li([xe.lights,xe.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ji.physical={uniforms:li([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Ba={r:0,b:0,g:0},js=new is,Ix=new Ze;function Px(i,t,e,n,s,r,o){let a=new be(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function p(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function v(b){let M=!1,y=p(b);y===null?m(a,l):y&&y.isColor&&(m(y,1),M=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let y=p(M);y&&(y.isCubeTexture||y.mapping===El)?(h===void 0&&(h=new We(new Dn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:to(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),js.copy(M.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(js)),h.material.toneMapped=en.getTransfer(y.colorSpace)!==hn,(d!==y||u!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new We(new hi(2,2),new xn({name:"BackgroundMaterial",uniforms:to(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=en.getTransfer(y.colorSpace)!==hn,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(Ba,Td(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:v,addToRenderList:g}}function Dx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,A,$,B,Z){let H=!1,D=d(B,$,A);r!==D&&(r=D,c(r.object)),H=f(_,B,$,Z),H&&p(_,B,$,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(_,A,$,B),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,A,$){let B=$.wireframe===!0,Z=n[_.id];Z===void 0&&(Z={},n[_.id]=Z);let H=Z[A.id];H===void 0&&(H={},Z[A.id]=H);let D=H[B];return D===void 0&&(D=u(l()),H[B]=D),D}function u(_){let A=[],$=[],B=[];for(let Z=0;Z<e;Z++)A[Z]=0,$[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:$,attributeDivisors:B,object:_,attributes:{},index:null}}function f(_,A,$,B){let Z=r.attributes,H=A.attributes,D=0,J=$.getAttributes();for(let E in J)if(J[E].location>=0){let Q=Z[E],j=H[E];if(j===void 0&&(E==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),E==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),Q===void 0||Q.attribute!==j||j&&Q.data!==j.data)return!0;D++}return r.attributesNum!==D||r.index!==B}function p(_,A,$,B){let Z={},H=A.attributes,D=0,J=$.getAttributes();for(let E in J)if(J[E].location>=0){let Q=H[E];Q===void 0&&(E==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),E==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor));let j={};j.attribute=Q,Q&&Q.data&&(j.data=Q.data),Z[E]=j,D++}r.attributes=Z,r.attributesNum=D,r.index=B}function v(){let _=r.newAttributes;for(let A=0,$=_.length;A<$;A++)_[A]=0}function g(_){m(_,0)}function m(_,A){let $=r.newAttributes,B=r.enabledAttributes,Z=r.attributeDivisors;$[_]=1,B[_]===0&&(i.enableVertexAttribArray(_),B[_]=1),Z[_]!==A&&(i.vertexAttribDivisor(_,A),Z[_]=A)}function b(){let _=r.newAttributes,A=r.enabledAttributes;for(let $=0,B=A.length;$<B;$++)A[$]!==_[$]&&(i.disableVertexAttribArray($),A[$]=0)}function M(_,A,$,B,Z,H,D){D===!0?i.vertexAttribIPointer(_,A,$,Z,H):i.vertexAttribPointer(_,A,$,B,Z,H)}function y(_,A,$,B){v();let Z=B.attributes,H=$.getAttributes(),D=A.defaultAttributeValues;for(let J in H){let E=H[J];if(E.location>=0){let q=Z[J];if(q===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(q=_.instanceColor)),q!==void 0){let Q=q.normalized,j=q.itemSize,St=t.get(q);if(St===void 0)continue;let Pt=St.buffer,ht=St.type,z=St.bytesPerElement,at=ht===i.INT||ht===i.UNSIGNED_INT||q.gpuType===iu;if(q.isInterleavedBufferAttribute){let G=q.data,ct=G.stride,Et=q.offset;if(G.isInstancedInterleavedBuffer){for(let C=0;C<E.locationSize;C++)m(E.location+C,G.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let C=0;C<E.locationSize;C++)g(E.location+C);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let C=0;C<E.locationSize;C++)M(E.location+C,j/E.locationSize,ht,Q,ct*z,(Et+j/E.locationSize*C)*z,at)}else{if(q.isInstancedBufferAttribute){for(let G=0;G<E.locationSize;G++)m(E.location+G,q.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let G=0;G<E.locationSize;G++)g(E.location+G);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let G=0;G<E.locationSize;G++)M(E.location+G,j/E.locationSize,ht,Q,j*z,j/E.locationSize*G*z,at)}}else if(D!==void 0){let Q=D[J];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(E.location,Q);break;case 3:i.vertexAttrib3fv(E.location,Q);break;case 4:i.vertexAttrib4fv(E.location,Q);break;default:i.vertexAttrib1fv(E.location,Q)}}}}b()}function I(){P();for(let _ in n){let A=n[_];for(let $ in A){let B=A[$];for(let Z in B)h(B[Z].object),delete B[Z];delete A[$]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let $ in A){let B=A[$];for(let Z in B)h(B[Z].object),delete B[Z];delete A[$]}delete n[_.id]}function R(_){for(let A in n){let $=n[A];if($[_.id]===void 0)continue;let B=$[_.id];for(let Z in B)h(B[Z].object),delete B[Z];delete $[_.id]}}function P(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Lx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v]*u[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ux(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Xi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ys&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Qi&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:I,maxSamples:T}}function Nx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gi,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,y=m.clippingState||null;l.value=y,y=h(p,u,M,f);for(let I=0;I!==M;++I)y[I]=e[I];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=f;M!==v;++M,y+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Fx(i){let t=new WeakMap;function e(o,a){return a===Xo?o.mapping=$r:a===Bc&&(o.mapping=Zr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xo||a===Bc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ss=class extends rl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hr=4,Sf=[.125,.215,.35,.446,.526,.582],nr=20,xc=new ss,Ef=new be,vc=null,yc=0,_c=0,Mc=!1,tr=(1+Math.sqrt(5))/2,Nr=1/tr,Tf=[new ut(-tr,Nr,0),new ut(tr,Nr,0),new ut(-Nr,0,tr),new ut(Nr,0,tr),new ut(0,tr,-Nr),new ut(0,tr,Nr),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)],eo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vc,yc,_c),this._renderer.xr.enabled=Mc,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$r||t.mapping===Zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ci,minFilter:Ci,generateMipmaps:!1,type:ii,format:Xi,colorSpace:lo,depthBuffer:!1},s=Af(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bx(r)),this._blurMaterial=Ox(r,t,e)}return s}_compileMaterial(t){let e=new We(this._lodPlanes[0],t);this._renderer.compile(e,xc)}_sceneToCubeUV(t,e,n,s){let a=new ci(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Ef),h.toneMapping=Ii,h.autoClear=!1;let f=new On({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),p=new We(new Dn,f),v=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Ef),v=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;Oa(s,b*M,m>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===$r||t.mapping===Zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,xc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tf[(s-r-1)%Tf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new We(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*nr-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):nr;g>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let m=[],b=0;for(let R=0;R<nr;++R){let P=R/v,S=Math.exp(-P*P/2);m.push(S),R===0?b+=S:R<g&&(b+=2*S)}for(let R=0;R<m.length;R++)m[R]=m[R]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let y=this._sizeLods[s],I=3*y*(s>M-Hr?s-M+Hr:0),T=4*(this._cubeSize-y);Oa(e,I,T,3*y,2*y),l.setRenderTarget(e),l.render(d,xc)}};function Bx(i){let t=[],e=[],n=[],s=i,r=i-Hr+1+Sf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Hr?l=Sf[o-i+Hr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,v=3,g=2,m=1,b=new Float32Array(v*p*f),M=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,P=T>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(S,v*p*T),M.set(u,g*p*T);let _=[T,T,T,T,T,T];y.set(_,m*p*T)}let I=new Je;I.setAttribute("position",new mn(b,v)),I.setAttribute("uv",new mn(M,g)),I.setAttribute("faceIndex",new mn(y,m)),t.push(I),s>Hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Af(i,t,e){let n=new In(i,t,e);return n.texture.mapping=El,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ox(i,t,e){let n=new Float32Array(nr),s=new ut(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Rf(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Cf(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function fu(){return`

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
	`}function kx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xo||l===Bc,h=l===$r||l===Zr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new eo(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new eo(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function zx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hx(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let v=u.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let v=f[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,p=d.attributes.position,v=0;if(f!==null){let b=f.array;v=f.version;for(let M=0,y=b.length;M<y;M+=3){let I=b[M+0],T=b[M+1],R=b[M+2];u.push(I,T,T,R,R,I)}}else if(p!==void 0){let b=p.array;v=p.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let I=M+0,T=M+1,R=M+2;u.push(I,T,T,R,R,I)}}else return;let g=new(Sd(u)?Qr:jr)(u,1);g.version=v;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Vx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,p);let m=0;for(let b=0;b<p;b++)m+=f[b]*v[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Gx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wx(i,t,e){let n=new WeakMap,s=new Tn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*I*4*d),R=new il(T,y,I,d);R.type=Qi,R.needsUpdate=!0;let P=M*4;for(let _=0;_<d;_++){let A=g[_],$=m[_],B=b[_],Z=y*I*4*_;for(let H=0;H<A.count;H++){let D=H*P;f===!0&&(s.fromBufferAttribute(A,H),T[Z+D+0]=s.x,T[Z+D+1]=s.y,T[Z+D+2]=s.z,T[Z+D+3]=0),p===!0&&(s.fromBufferAttribute($,H),T[Z+D+4]=s.x,T[Z+D+5]=s.y,T[Z+D+6]=s.z,T[Z+D+7]=0),v===!0&&(s.fromBufferAttribute(B,H),T[Z+D+8]=s.x,T[Z+D+9]=s.y,T[Z+D+10]=s.z,T[Z+D+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new jt(y,I)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Xx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var al=class extends Vn{constructor(t,e,n,s,r,o,a,l,c,h=Wr){if(h!==Wr&&h!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Wr&&(n=sr),n===void 0&&h===Kr&&(n=Jr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rd=new Vn,If=new al(1,1),Cd=new il,Id=new mh,Pd=new ol,Pf=[],Df=[],Lf=new Float32Array(16),Uf=new Float32Array(9),Nf=new Float32Array(4);function co(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pf[s];if(r===void 0&&(r=new Float32Array(s),Pf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2fv(this.addr,t),Wn(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Gn(e,t))return;i.uniform3fv(this.addr,t),Wn(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4fv(this.addr,t),Wn(e,t)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),Wn(e,n)}}function Kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),Wn(e,n)}}function jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;Lf.set(n),i.uniformMatrix4fv(this.addr,!1,Lf),Wn(e,n)}}function Qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2iv(this.addr,t),Wn(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3iv(this.addr,t),Wn(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4iv(this.addr,t),Wn(e,t)}}function i1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2uiv(this.addr,t),Wn(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3uiv(this.addr,t),Wn(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4uiv(this.addr,t),Wn(e,t)}}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(If.compareFunction=bd,r=If):r=Rd,e.setTexture2D(t||r,s)}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Id,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pd,s)}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cd,s)}function u1(i){switch(i){case 5126:return qx;case 35664:return Yx;case 35665:return $x;case 35666:return Zx;case 35674:return Jx;case 35675:return Kx;case 35676:return jx;case 5124:case 35670:return Qx;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}function f1(i,t){i.uniform1fv(this.addr,t)}function d1(i,t){let e=co(t,this.size,2);i.uniform2fv(this.addr,e)}function p1(i,t){let e=co(t,this.size,3);i.uniform3fv(this.addr,e)}function m1(i,t){let e=co(t,this.size,4);i.uniform4fv(this.addr,e)}function g1(i,t){let e=co(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function x1(i,t){let e=co(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v1(i,t){let e=co(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y1(i,t){i.uniform1iv(this.addr,t)}function _1(i,t){i.uniform2iv(this.addr,t)}function M1(i,t){i.uniform3iv(this.addr,t)}function b1(i,t){i.uniform4iv(this.addr,t)}function w1(i,t){i.uniform1uiv(this.addr,t)}function S1(i,t){i.uniform2uiv(this.addr,t)}function E1(i,t){i.uniform3uiv(this.addr,t)}function T1(i,t){i.uniform4uiv(this.addr,t)}function A1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Rd,r[o])}function R1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Id,r[o])}function C1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pd,r[o])}function I1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cd,r[o])}function P1(i){switch(i){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return y1;case 35667:case 35671:return _1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return w1;case 36294:return S1;case 36295:return E1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return I1}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=u1(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P1(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Ff(i,t){i.seq.push(t),i.map[t.id]=t}function D1(i,t,e){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),o=bc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ff(e,c===void 0?new vh(a,i,t):new yh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new _h(a),Ff(e,d)),e=d}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);D1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Bf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L1=37297,U1=0;function N1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Of=new Xe;function F1(i){en._getMatrix(Of,en.workingColorSpace,i);let t=`mat3( ${Of.elements.map(e=>e.toFixed(4))} )`;switch(en.getTransfer(i)){case Tl:return[t,"LinearTransferOETF"];case hn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+N1(i.getShaderSource(t),o)}else return s}function B1(i,t){let e=F1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function O1(i,t){let e;switch(t){case jh:e="Linear";break;case Qh:e="Reinhard";break;case tu:e="Cineon";break;case ao:e="ACESFilmic";break;case eu:e="AgX";break;case nu:e="Neutral";break;case n0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ka=new ut;function k1(){en.getLuminanceCoefficients(ka);let i=ka.x.toFixed(4),t=ka.y.toFixed(4),e=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function H1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ko(i){return i!==""}function zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(G1,X1)}var W1=new Map;function X1(i,t){let e=Ye[t];if(e===void 0){let n=W1.get(t);if(n!==void 0)e=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mh(e)}var q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(i){return i.replace(q1,Y1)}function Y1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ms&&(t="SHADOWMAP_TYPE_VSM"),t}function Z1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $r:case Zr:t="ENVMAP_TYPE_CUBE";break;case El:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zr&&(t="ENVMAP_MODE_REFRACTION"),t}function K1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hd:t="ENVMAP_BLENDING_MULTIPLY";break;case t0:t="ENVMAP_BLENDING_MIX";break;case e0:t="ENVMAP_BLENDING_ADD";break}return t}function j1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Q1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$1(e),c=Z1(e),h=J1(e),d=K1(e),u=j1(e),f=z1(e),p=H1(r),v=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ko).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(g=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Ye.tonemapping_pars_fragment:"",e.toneMapping!==Ii?O1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),k1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),o=Mh(o),o=zf(o,e),o=Hf(o,e),a=Mh(a),a=zf(a,e),a=Hf(a,e),o=Vf(o),a=Vf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+g+o,y=b+m+a,I=Bf(s,s.VERTEX_SHADER,M),T=Bf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,I),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(A){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(I).trim(),Z=s.getShaderInfoLog(T).trim(),H=!0,D=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,T);else{let J=kf(s,I,"vertex"),E=kf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+$+`
`+J+`
`+E)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(B===""||Z==="")&&(D=!1);D&&(A.diagnostics={runnable:H,programLog:$,vertexShader:{log:B,prefix:g},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(I),s.deleteShader(T),P=new qr(s,v),S=V1(s,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,L1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=T,this}var tv=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wh(t),e.set(t,n)),n}},wh=class{constructor(t){this.id=tv++,this.code=t,this.usedTimes=0}};function ev(i,t,e,n,s,r,o){let a=new Zo,l=new bh,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,_,A,$,B){let Z=$.fog,H=B.geometry,D=S.isMeshStandardMaterial?$.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||D),E=J&&J.mapping===El?J.image.height:null,q=p[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,j=Q!==void 0?Q.length:0,St=0;H.morphAttributes.position!==void 0&&(St=1),H.morphAttributes.normal!==void 0&&(St=2),H.morphAttributes.color!==void 0&&(St=3);let Pt,ht,z,at;if(q){let on=ji[q];Pt=on.vertexShader,ht=on.fragmentShader}else Pt=S.vertexShader,ht=S.fragmentShader,l.update(S),z=l.getVertexShaderID(S),at=l.getFragmentShaderID(S);let G=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Et=B.isInstancedMesh===!0,C=B.isBatchedMesh===!0,xt=!!S.map,ft=!!S.matcap,pt=!!J,U=!!S.aoMap,kt=!!S.lightMap,Rt=!!S.bumpMap,Yt=!!S.normalMap,Vt=!!S.displacementMap,le=!!S.emissiveMap,re=!!S.metalnessMap,F=!!S.roughnessMap,w=S.anisotropy>0,mt=S.clearcoat>0,Tt=S.dispersion>0,wt=S.iridescence>0,Mt=S.sheen>0,te=S.transmission>0,rt=w&&!!S.anisotropyMap,vt=mt&&!!S.clearcoatMap,zt=mt&&!!S.clearcoatNormalMap,yt=mt&&!!S.clearcoatRoughnessMap,Ht=wt&&!!S.iridescenceMap,$t=wt&&!!S.iridescenceThicknessMap,ie=Mt&&!!S.sheenColorMap,se=Mt&&!!S.sheenRoughnessMap,Te=!!S.specularMap,Ee=!!S.specularColorMap,Be=!!S.specularIntensityMap,dt=te&&!!S.transmissionMap,ae=te&&!!S.thicknessMap,Ft=!!S.gradientMap,Xt=!!S.alphaMap,pe=S.alphaTest>0,de=!!S.alphaHash,Oe=!!S.extensions,pn=Ii;S.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(pn=i.toneMapping);let Mn={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:Pt,fragmentShader:ht,defines:S.defines,customVertexShaderID:z,customFragmentShaderID:at,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:C,batchingColor:C&&B._colorsTexture!==null,instancing:Et,instancingColor:Et&&B.instanceColor!==null,instancingMorph:Et&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:lo,alphaToCoverage:!!S.alphaToCoverage,map:xt,matcap:ft,envMap:pt,envMapMode:pt&&J.mapping,envMapCubeUVHeight:E,aoMap:U,lightMap:kt,bumpMap:Rt,normalMap:Yt,displacementMap:u&&Vt,emissiveMap:le,normalMapObjectSpace:Yt&&S.normalMapType===r0,normalMapTangentSpace:Yt&&S.normalMapType===Md,metalnessMap:re,roughnessMap:F,anisotropy:w,anisotropyMap:rt,clearcoat:mt,clearcoatMap:vt,clearcoatNormalMap:zt,clearcoatRoughnessMap:yt,dispersion:Tt,iridescence:wt,iridescenceMap:Ht,iridescenceThicknessMap:$t,sheen:Mt,sheenColorMap:ie,sheenRoughnessMap:se,specularMap:Te,specularColorMap:Ee,specularIntensityMap:Be,transmission:te,transmissionMap:dt,thicknessMap:ae,gradientMap:Ft,opaque:S.transparent===!1&&S.blending===Gr&&S.alphaToCoverage===!1,alphaMap:Xt,alphaTest:pe,alphaHash:de,combine:S.combine,mapUv:xt&&v(S.map.channel),aoMapUv:U&&v(S.aoMap.channel),lightMapUv:kt&&v(S.lightMap.channel),bumpMapUv:Rt&&v(S.bumpMap.channel),normalMapUv:Yt&&v(S.normalMap.channel),displacementMapUv:Vt&&v(S.displacementMap.channel),emissiveMapUv:le&&v(S.emissiveMap.channel),metalnessMapUv:re&&v(S.metalnessMap.channel),roughnessMapUv:F&&v(S.roughnessMap.channel),anisotropyMapUv:rt&&v(S.anisotropyMap.channel),clearcoatMapUv:vt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:zt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:se&&v(S.sheenRoughnessMap.channel),specularMapUv:Te&&v(S.specularMap.channel),specularColorMapUv:Ee&&v(S.specularColorMap.channel),specularIntensityMapUv:Be&&v(S.specularIntensityMap.channel),transmissionMapUv:dt&&v(S.transmissionMap.channel),thicknessMapUv:ae&&v(S.thicknessMap.channel),alphaMapUv:Xt&&v(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Yt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(xt||Xt),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ct,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:St,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:pn,decodeVideoTexture:xt&&S.map.isVideoTexture===!0&&en.getTransfer(S.map.colorSpace)===hn,decodeVideoTextureEmissive:le&&S.emissiveMap.isVideoTexture===!0&&en.getTransfer(S.emissiveMap.colorSpace)===hn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===pi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||C)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Mn.vertexUv1s=c.has(1),Mn.vertexUv2s=c.has(2),Mn.vertexUv3s=c.has(3),c.clear(),Mn}function m(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)_.push(A),_.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(b(_,S),M(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function b(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function M(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let _=p[S.type],A;if(_){let $=ji[_];A=Gs.clone($.uniforms)}else A=S.uniforms;return A}function I(S,_){let A;for(let $=0,B=h.length;$<B;$++){let Z=h[$];if(Z.cacheKey===_){A=Z,++A.usedTimes;break}}return A===void 0&&(A=new Q1(i,_,S,r),h.push(A)),A}function T(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:I,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function nv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,p,v,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:v,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=v,m.group=g),t++,m}function a(d,u,f,p,v,g){let m=o(d,u,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(d,u,f,p,v,g){let m=o(d,u,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||iv),n.length>1&&n.sort(u||Wf),s.length>1&&s.sort(u||Wf)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function sv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xf,i.set(n,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ut,color:new be};break;case"SpotLight":e={position:new ut,direction:new ut,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ut,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ut,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return i[t.id]=e,e}}}function ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var av=0;function lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cv(i){let t=new rv,e=ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ut);let s=new ut,r=new Ze,o=new Ze;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,b=0,M=0,y=0,I=0,T=0,R=0;c.sort(lv);for(let S=0,_=c.length;S<_;S++){let A=c[S],$=A.color,B=A.intensity,Z=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=$.r*B,d+=$.g*B,u+=$.b*B;else if(A.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(A.sh.coefficients[D],B);R++}else if(A.isDirectionalLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let J=A.shadow,E=e.get(A);E.shadowIntensity=J.intensity,E.shadowBias=J.bias,E.shadowNormalBias=J.normalBias,E.shadowRadius=J.radius,E.shadowMapSize=J.mapSize,n.directionalShadow[f]=E,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=A.shadow.matrix,b++}n.directional[f]=D,f++}else if(A.isSpotLight){let D=t.get(A);D.position.setFromMatrixPosition(A.matrixWorld),D.color.copy($).multiplyScalar(B),D.distance=Z,D.coneCos=Math.cos(A.angle),D.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),D.decay=A.decay,n.spot[v]=D;let J=A.shadow;if(A.map&&(n.spotLightMap[I]=A.map,I++,J.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[v]=J.matrix,A.castShadow){let E=e.get(A);E.shadowIntensity=J.intensity,E.shadowBias=J.bias,E.shadowNormalBias=J.normalBias,E.shadowRadius=J.radius,E.shadowMapSize=J.mapSize,n.spotShadow[v]=E,n.spotShadowMap[v]=H,y++}v++}else if(A.isRectAreaLight){let D=t.get(A);D.color.copy($).multiplyScalar(B),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=D,g++}else if(A.isPointLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),D.distance=A.distance,D.decay=A.decay,A.castShadow){let J=A.shadow,E=e.get(A);E.shadowIntensity=J.intensity,E.shadowBias=J.bias,E.shadowNormalBias=J.normalBias,E.shadowRadius=J.radius,E.shadowMapSize=J.mapSize,E.shadowCameraNear=J.camera.near,E.shadowCameraFar=J.camera.far,n.pointShadow[p]=E,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=A.shadow.matrix,M++}n.point[p]=D,p++}else if(A.isHemisphereLight){let D=t.get(A);D.skyColor.copy(A.color).multiplyScalar(B),D.groundColor.copy(A.groundColor).multiplyScalar(B),n.hemi[m]=D,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==b||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==I||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,P.directionalLength=f,P.pointLength=p,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=b,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=I,P.numLightProbes=R,n.version=av++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function qf(i){let t=new cv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qf(i),t.set(s,[a])):r>=o.length?(a=new qf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jo=class extends ks{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=s0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sh=class extends ks{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`;function dv(i,t,e){let n=new rr,s=new jt,r=new jt,o=new Tn,a=new Jo({depthPacking:hu}),l=new Sh,c={},h=e.maxTextureSize,d={[Ns]:pi,[pi]:Ns,[dn]:dn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:uv,fragmentShader:fv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Je;p.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new We(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cd;let m=this.type;this.render=function(T,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),$=i.state;$.setBlending(ts),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let B=m!==ms&&this.type===ms,Z=m===ms&&this.type!==ms;for(let H=0,D=T.length;H<D;H++){let J=T[H],E=J.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let q=E.getFrameExtents();if(s.multiply(q),r.copy(E.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,E.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,E.mapSize.y=r.y)),E.map===null||B===!0||Z===!0){let j=this.type!==ms?{minFilter:bi,magFilter:bi}:{};E.map!==null&&E.map.dispose(),E.map=new In(s.x,s.y,j),E.map.texture.name=J.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();let Q=E.getViewportCount();for(let j=0;j<Q;j++){let St=E.getViewport(j);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),$.viewport(o),E.updateMatrices(J,j),n=E.getFrustum(),y(R,P,E.camera,J,this.type)}E.isPointLightShadow!==!0&&this.type===ms&&b(E,P),E.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,_,A)};function b(T,R){let P=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new In(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,P,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,P,f,v,null)}function M(T,R,P,S){let _=null,A=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)_=A;else if(_=P.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let $=_.uuid,B=R.uuid,Z=c[$];Z===void 0&&(Z={},c[$]=Z);let H=Z[B];H===void 0&&(H=_.clone(),Z[B]=H,R.addEventListener("dispose",I)),_=H}if(_.visible=R.visible,_.wireframe=R.wireframe,S===ms?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:d[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let $=i.properties.get(_);$.light=P}return _}function y(T,R,P,S,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===ms)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let B=t.update(T),Z=T.material;if(Array.isArray(Z)){let H=B.groups;for(let D=0,J=H.length;D<J;D++){let E=H[D],q=Z[E.materialIndex];if(q&&q.visible){let Q=M(T,q,S,_);T.onBeforeShadow(i,T,R,P,B,Q,E),i.renderBufferDirect(P,null,B,Q,T,E),T.onAfterShadow(i,T,R,P,B,Q,E)}}}else if(Z.visible){let H=M(T,Z,S,_);T.onBeforeShadow(i,T,R,P,B,H,null),i.renderBufferDirect(P,null,B,H,T,null),T.onAfterShadow(i,T,R,P,B,H,null)}}let $=T.children;for(let B=0,Z=$.length;B<Z;B++)y($[B],R,P,S,_)}function I(T){T.target.removeEventListener("dispose",I);for(let P in c){let S=c[P],_=T.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var pv={[Ic]:Pc,[Dc]:Nc,[Lc]:Fc,[Yr]:Uc,[Pc]:Ic,[Nc]:Dc,[Fc]:Lc,[Uc]:Yr};function mv(i,t){function e(){let dt=!1,ae=new Tn,Ft=null,Xt=new Tn(0,0,0,0);return{setMask:function(pe){Ft!==pe&&!dt&&(i.colorMask(pe,pe,pe,pe),Ft=pe)},setLocked:function(pe){dt=pe},setClear:function(pe,de,Oe,pn,Mn){Mn===!0&&(pe*=pn,de*=pn,Oe*=pn),ae.set(pe,de,Oe,pn),Xt.equals(ae)===!1&&(i.clearColor(pe,de,Oe,pn),Xt.copy(ae))},reset:function(){dt=!1,Ft=null,Xt.set(-1,0,0,0)}}}function n(){let dt=!1,ae=!1,Ft=null,Xt=null,pe=null;return{setReversed:function(de){if(ae!==de){let Oe=t.get("EXT_clip_control");ae?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let pn=pe;pe=null,this.setClear(pn)}ae=de},getReversed:function(){return ae},setTest:function(de){de?G(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(de){Ft!==de&&!dt&&(i.depthMask(de),Ft=de)},setFunc:function(de){if(ae&&(de=pv[de]),Xt!==de){switch(de){case Ic:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Dc:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case Lc:i.depthFunc(i.EQUAL);break;case Uc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=de}},setLocked:function(de){dt=de},setClear:function(de){pe!==de&&(ae&&(de=1-de),i.clearDepth(de),pe=de)},reset:function(){dt=!1,Ft=null,Xt=null,pe=null,ae=!1}}}function s(){let dt=!1,ae=null,Ft=null,Xt=null,pe=null,de=null,Oe=null,pn=null,Mn=null;return{setTest:function(on){dt||(on?G(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(on){ae!==on&&!dt&&(i.stencilMask(on),ae=on)},setFunc:function(on,Kn,ui){(Ft!==on||Xt!==Kn||pe!==ui)&&(i.stencilFunc(on,Kn,ui),Ft=on,Xt=Kn,pe=ui)},setOp:function(on,Kn,ui){(de!==on||Oe!==Kn||pn!==ui)&&(i.stencilOp(on,Kn,ui),de=on,Oe=Kn,pn=ui)},setLocked:function(on){dt=on},setClear:function(on){Mn!==on&&(i.clearStencil(on),Mn=on)},reset:function(){dt=!1,ae=null,Ft=null,Xt=null,pe=null,de=null,Oe=null,pn=null,Mn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,v=!1,g=null,m=null,b=null,M=null,y=null,I=null,T=null,R=new be(0,0,0),P=0,S=!1,_=null,A=null,$=null,B=null,Z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,J=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(E)[1]),D=J>=1):E.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),D=J>=2);let q=null,Q={},j=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),Pt=new Tn().fromArray(j),ht=new Tn().fromArray(St);function z(dt,ae,Ft,Xt){let pe=new Uint8Array(4),de=i.createTexture();i.bindTexture(dt,de),i.texParameteri(dt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(dt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Ft;Oe++)dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ae+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return de}let at={};at[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(Yr),Rt(!1),Yt($u),G(i.CULL_FACE),U(ts);function G(dt){h[dt]!==!0&&(i.enable(dt),h[dt]=!0)}function ct(dt){h[dt]!==!1&&(i.disable(dt),h[dt]=!1)}function Et(dt,ae){return d[dt]!==ae?(i.bindFramebuffer(dt,ae),d[dt]=ae,dt===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),dt===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function C(dt,ae){let Ft=f,Xt=!1;if(dt){Ft=u.get(ae),Ft===void 0&&(Ft=[],u.set(ae,Ft));let pe=dt.textures;if(Ft.length!==pe.length||Ft[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Oe=pe.length;de<Oe;de++)Ft[de]=i.COLOR_ATTACHMENT0+de;Ft.length=pe.length,Xt=!0}}else Ft[0]!==i.BACK&&(Ft[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(Ft)}function xt(dt){return p!==dt?(i.useProgram(dt),p=dt,!0):!1}let ft={[er]:i.FUNC_ADD,[Bp]:i.FUNC_SUBTRACT,[Op]:i.FUNC_REVERSE_SUBTRACT};ft[kp]=i.MIN,ft[zp]=i.MAX;let pt={[Hp]:i.ZERO,[Vp]:i.ONE,[Gp]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[Zp]:i.SRC_ALPHA_SATURATE,[Yp]:i.DST_COLOR,[Xp]:i.DST_ALPHA,[Wp]:i.ONE_MINUS_SRC_COLOR,[Cc]:i.ONE_MINUS_SRC_ALPHA,[$p]:i.ONE_MINUS_DST_COLOR,[qp]:i.ONE_MINUS_DST_ALPHA,[Jp]:i.CONSTANT_COLOR,[Kp]:i.ONE_MINUS_CONSTANT_COLOR,[jp]:i.CONSTANT_ALPHA,[Qp]:i.ONE_MINUS_CONSTANT_ALPHA};function U(dt,ae,Ft,Xt,pe,de,Oe,pn,Mn,on){if(dt===ts){v===!0&&(ct(i.BLEND),v=!1);return}if(v===!1&&(G(i.BLEND),v=!0),dt!==Fp){if(dt!==g||on!==S){if((m!==er||y!==er)&&(i.blendEquation(i.FUNC_ADD),m=er,y=er),on)switch(dt){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.ONE,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",dt);break}else switch(dt){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",dt);break}b=null,M=null,I=null,T=null,R.set(0,0,0),P=0,g=dt,S=on}return}pe=pe||ae,de=de||Ft,Oe=Oe||Xt,(ae!==m||pe!==y)&&(i.blendEquationSeparate(ft[ae],ft[pe]),m=ae,y=pe),(Ft!==b||Xt!==M||de!==I||Oe!==T)&&(i.blendFuncSeparate(pt[Ft],pt[Xt],pt[de],pt[Oe]),b=Ft,M=Xt,I=de,T=Oe),(pn.equals(R)===!1||Mn!==P)&&(i.blendColor(pn.r,pn.g,pn.b,Mn),R.copy(pn),P=Mn),g=dt,S=!1}function kt(dt,ae){dt.side===dn?ct(i.CULL_FACE):G(i.CULL_FACE);let Ft=dt.side===pi;ae&&(Ft=!Ft),Rt(Ft),dt.blending===Gr&&dt.transparent===!1?U(ts):U(dt.blending,dt.blendEquation,dt.blendSrc,dt.blendDst,dt.blendEquationAlpha,dt.blendSrcAlpha,dt.blendDstAlpha,dt.blendColor,dt.blendAlpha,dt.premultipliedAlpha),o.setFunc(dt.depthFunc),o.setTest(dt.depthTest),o.setMask(dt.depthWrite),r.setMask(dt.colorWrite);let Xt=dt.stencilWrite;a.setTest(Xt),Xt&&(a.setMask(dt.stencilWriteMask),a.setFunc(dt.stencilFunc,dt.stencilRef,dt.stencilFuncMask),a.setOp(dt.stencilFail,dt.stencilZFail,dt.stencilZPass)),le(dt.polygonOffset,dt.polygonOffsetFactor,dt.polygonOffsetUnits),dt.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(dt){_!==dt&&(dt?i.frontFace(i.CW):i.frontFace(i.CCW),_=dt)}function Yt(dt){dt!==Up?(G(i.CULL_FACE),dt!==A&&(dt===$u?i.cullFace(i.BACK):dt===Np?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),A=dt}function Vt(dt){dt!==$&&(D&&i.lineWidth(dt),$=dt)}function le(dt,ae,Ft){dt?(G(i.POLYGON_OFFSET_FILL),(B!==ae||Z!==Ft)&&(i.polygonOffset(ae,Ft),B=ae,Z=Ft)):ct(i.POLYGON_OFFSET_FILL)}function re(dt){dt?G(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function F(dt){dt===void 0&&(dt=i.TEXTURE0+H-1),q!==dt&&(i.activeTexture(dt),q=dt)}function w(dt,ae,Ft){Ft===void 0&&(q===null?Ft=i.TEXTURE0+H-1:Ft=q);let Xt=Q[Ft];Xt===void 0&&(Xt={type:void 0,texture:void 0},Q[Ft]=Xt),(Xt.type!==dt||Xt.texture!==ae)&&(q!==Ft&&(i.activeTexture(Ft),q=Ft),i.bindTexture(dt,ae||at[dt]),Xt.type=dt,Xt.texture=ae)}function mt(){let dt=Q[q];dt!==void 0&&dt.type!==void 0&&(i.bindTexture(dt.type,null),dt.type=void 0,dt.texture=void 0)}function Tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function wt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function Mt(){try{i.texSubImage2D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function te(){try{i.texSubImage3D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function zt(){try{i.texStorage2D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function yt(){try{i.texStorage3D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function Ht(){try{i.texImage2D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function $t(){try{i.texImage3D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function ie(dt){Pt.equals(dt)===!1&&(i.scissor(dt.x,dt.y,dt.z,dt.w),Pt.copy(dt))}function se(dt){ht.equals(dt)===!1&&(i.viewport(dt.x,dt.y,dt.z,dt.w),ht.copy(dt))}function Te(dt,ae){let Ft=c.get(ae);Ft===void 0&&(Ft=new WeakMap,c.set(ae,Ft));let Xt=Ft.get(dt);Xt===void 0&&(Xt=i.getUniformBlockIndex(ae,dt.name),Ft.set(dt,Xt))}function Ee(dt,ae){let Xt=c.get(ae).get(dt);l.get(ae)!==Xt&&(i.uniformBlockBinding(ae,Xt,dt.__bindingPointIndex),l.set(ae,Xt))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,Q={},d={},u=new WeakMap,f=[],p=null,v=!1,g=null,m=null,b=null,M=null,y=null,I=null,T=null,R=new be(0,0,0),P=0,S=!1,_=null,A=null,$=null,B=null,Z=null,Pt.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:ct,bindFramebuffer:Et,drawBuffers:C,useProgram:xt,setBlending:U,setMaterial:kt,setFlipSided:Rt,setCullFace:Yt,setLineWidth:Vt,setPolygonOffset:le,setScissorTest:re,activeTexture:F,bindTexture:w,unbindTexture:mt,compressedTexImage2D:Tt,compressedTexImage3D:wt,texImage2D:Ht,texImage3D:$t,updateUBOMapping:Te,uniformBlockBinding:Ee,texStorage2D:zt,texStorage3D:yt,texSubImage2D:Mt,texSubImage3D:te,compressedTexSubImage2D:rt,compressedTexSubImage3D:vt,scissor:ie,viewport:se,reset:Be}}function Yf(i,t,e,n){let s=gv(n);switch(e){case md:return i*t;case xd:return i*t;case vd:return i*t*2;case ou:return i*t/s.components*s.byteLength;case au:return i*t/s.components*s.byteLength;case yd:return i*t*2/s.components*s.byteLength;case lu:return i*t*2/s.components*s.byteLength;case gd:return i*t*3/s.components*s.byteLength;case Xi:return i*t*4/s.components*s.byteLength;case cu:return i*t*4/s.components*s.byteLength;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:case Vc:return Math.max(i,16)*Math.max(t,8)/4;case kc:case Hc:return Math.max(i,8)*Math.max(t,8)/2;case Gc:case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qa:case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _d:case lh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ch:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gv(i){switch(i){case ys:case fd:return{byteLength:1,components:1};case qo:case dd:case ii:return{byteLength:2,components:1};case su:case ru:return{byteLength:2,components:4};case sr:case iu:case Qi:return{byteLength:4,components:1};case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function xv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,w){return f?new OffscreenCanvas(F,w):$o("canvas")}function v(F,w,mt){let Tt=1,wt=re(F);if((wt.width>mt||wt.height>mt)&&(Tt=mt/Math.max(wt.width,wt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Mt=Math.floor(Tt*wt.width),te=Math.floor(Tt*wt.height);d===void 0&&(d=p(Mt,te));let rt=w?p(Mt,te):d;return rt.width=Mt,rt.height=te,rt.getContext("2d").drawImage(F,0,0,Mt,te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+Mt+"x"+te+")."),rt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function b(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,w,mt,Tt,wt=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Mt=w;if(w===i.RED&&(mt===i.FLOAT&&(Mt=i.R32F),mt===i.HALF_FLOAT&&(Mt=i.R16F),mt===i.UNSIGNED_BYTE&&(Mt=i.R8)),w===i.RED_INTEGER&&(mt===i.UNSIGNED_BYTE&&(Mt=i.R8UI),mt===i.UNSIGNED_SHORT&&(Mt=i.R16UI),mt===i.UNSIGNED_INT&&(Mt=i.R32UI),mt===i.BYTE&&(Mt=i.R8I),mt===i.SHORT&&(Mt=i.R16I),mt===i.INT&&(Mt=i.R32I)),w===i.RG&&(mt===i.FLOAT&&(Mt=i.RG32F),mt===i.HALF_FLOAT&&(Mt=i.RG16F),mt===i.UNSIGNED_BYTE&&(Mt=i.RG8)),w===i.RG_INTEGER&&(mt===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),mt===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),mt===i.UNSIGNED_INT&&(Mt=i.RG32UI),mt===i.BYTE&&(Mt=i.RG8I),mt===i.SHORT&&(Mt=i.RG16I),mt===i.INT&&(Mt=i.RG32I)),w===i.RGB_INTEGER&&(mt===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),mt===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),mt===i.UNSIGNED_INT&&(Mt=i.RGB32UI),mt===i.BYTE&&(Mt=i.RGB8I),mt===i.SHORT&&(Mt=i.RGB16I),mt===i.INT&&(Mt=i.RGB32I)),w===i.RGBA_INTEGER&&(mt===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),mt===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),mt===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),mt===i.BYTE&&(Mt=i.RGBA8I),mt===i.SHORT&&(Mt=i.RGBA16I),mt===i.INT&&(Mt=i.RGBA32I)),w===i.RGB&&mt===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),w===i.RGBA){let te=wt?Tl:en.getTransfer(Tt);mt===i.FLOAT&&(Mt=i.RGBA32F),mt===i.HALF_FLOAT&&(Mt=i.RGBA16F),mt===i.UNSIGNED_BYTE&&(Mt=te===hn?i.SRGB8_ALPHA8:i.RGBA8),mt===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),mt===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function y(F,w){let mt;return F?w===null||w===sr||w===Jr?mt=i.DEPTH24_STENCIL8:w===Qi?mt=i.DEPTH32F_STENCIL8:w===qo&&(mt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===sr||w===Jr?mt=i.DEPTH_COMPONENT24:w===Qi?mt=i.DEPTH_COMPONENT32F:w===qo&&(mt=i.DEPTH_COMPONENT16),mt}function I(F,w){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==bi&&F.minFilter!==Ci?Math.log2(Math.max(w.width,w.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?w.mipmaps.length:1}function T(F){let w=F.target;w.removeEventListener("dispose",T),P(w),w.isVideoTexture&&h.delete(w)}function R(F){let w=F.target;w.removeEventListener("dispose",R),_(w)}function P(F){let w=n.get(F);if(w.__webglInit===void 0)return;let mt=F.source,Tt=u.get(mt);if(Tt){let wt=Tt[w.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&S(F),Object.keys(Tt).length===0&&u.delete(mt)}n.remove(F)}function S(F){let w=n.get(F);i.deleteTexture(w.__webglTexture);let mt=F.source,Tt=u.get(mt);delete Tt[w.__cacheKey],o.memory.textures--}function _(F){let w=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Tt=0;Tt<6;Tt++){if(Array.isArray(w.__webglFramebuffer[Tt]))for(let wt=0;wt<w.__webglFramebuffer[Tt].length;wt++)i.deleteFramebuffer(w.__webglFramebuffer[Tt][wt]);else i.deleteFramebuffer(w.__webglFramebuffer[Tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let Tt=0;Tt<w.__webglFramebuffer.length;Tt++)i.deleteFramebuffer(w.__webglFramebuffer[Tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Tt=0;Tt<w.__webglColorRenderbuffer.length;Tt++)w.__webglColorRenderbuffer[Tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let mt=F.textures;for(let Tt=0,wt=mt.length;Tt<wt;Tt++){let Mt=n.get(mt[Tt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(mt[Tt])}n.remove(F)}let A=0;function $(){A=0}function B(){let F=A;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),A+=1,F}function Z(F){let w=[];return w.push(F.wrapS),w.push(F.wrapT),w.push(F.wrapR||0),w.push(F.magFilter),w.push(F.minFilter),w.push(F.anisotropy),w.push(F.internalFormat),w.push(F.format),w.push(F.type),w.push(F.generateMipmaps),w.push(F.premultiplyAlpha),w.push(F.flipY),w.push(F.unpackAlignment),w.push(F.colorSpace),w.join()}function H(F,w){let mt=n.get(F);if(F.isVideoTexture&&Vt(F),F.isRenderTargetTexture===!1&&F.version>0&&mt.__version!==F.version){let Tt=F.image;if(Tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(mt,F,w);return}}e.bindTexture(i.TEXTURE_2D,mt.__webglTexture,i.TEXTURE0+w)}function D(F,w){let mt=n.get(F);if(F.version>0&&mt.__version!==F.version){ht(mt,F,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,mt.__webglTexture,i.TEXTURE0+w)}function J(F,w){let mt=n.get(F);if(F.version>0&&mt.__version!==F.version){ht(mt,F,w);return}e.bindTexture(i.TEXTURE_3D,mt.__webglTexture,i.TEXTURE0+w)}function E(F,w){let mt=n.get(F);if(F.version>0&&mt.__version!==F.version){z(mt,F,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture,i.TEXTURE0+w)}let q={[Bs]:i.REPEAT,[ir]:i.CLAMP_TO_EDGE,[Oc]:i.MIRRORED_REPEAT},Q={[bi]:i.NEAREST,[i0]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[Ci]:i.LINEAR,[Zl]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},j={[o0]:i.NEVER,[f0]:i.ALWAYS,[a0]:i.LESS,[bd]:i.LEQUAL,[l0]:i.EQUAL,[u0]:i.GEQUAL,[c0]:i.GREATER,[h0]:i.NOTEQUAL};function St(F,w){if(w.type===Qi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ci||w.magFilter===Zl||w.magFilter===ya||w.magFilter===gs||w.minFilter===Ci||w.minFilter===Zl||w.minFilter===ya||w.minFilter===gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,q[w.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,q[w.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,q[w.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Q[w.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Q[w.minFilter]),w.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bi||w.minFilter!==ya&&w.minFilter!==gs||w.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Pt(F,w){let mt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,w.addEventListener("dispose",T));let Tt=w.source,wt=u.get(Tt);wt===void 0&&(wt={},u.set(Tt,wt));let Mt=Z(w);if(Mt!==F.__cacheKey){wt[Mt]===void 0&&(wt[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,mt=!0),wt[Mt].usedTimes++;let te=wt[F.__cacheKey];te!==void 0&&(wt[F.__cacheKey].usedTimes--,te.usedTimes===0&&S(w)),F.__cacheKey=Mt,F.__webglTexture=wt[Mt].texture}return mt}function ht(F,w,mt){let Tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Tt=i.TEXTURE_3D);let wt=Pt(F,w),Mt=w.source;e.bindTexture(Tt,F.__webglTexture,i.TEXTURE0+mt);let te=n.get(Mt);if(Mt.version!==te.__version||wt===!0){e.activeTexture(i.TEXTURE0+mt);let rt=en.getPrimaries(en.workingColorSpace),vt=w.colorSpace===Ds?null:en.getPrimaries(w.colorSpace),zt=w.colorSpace===Ds||rt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let yt=v(w.image,!1,s.maxTextureSize);yt=le(w,yt);let Ht=r.convert(w.format,w.colorSpace),$t=r.convert(w.type),ie=M(w.internalFormat,Ht,$t,w.colorSpace,w.isVideoTexture);St(Tt,w);let se,Te=w.mipmaps,Ee=w.isVideoTexture!==!0,Be=te.__version===void 0||wt===!0,dt=Mt.dataReady,ae=I(w,yt);if(w.isDepthTexture)ie=y(w.format===Kr,w.type),Be&&(Ee?e.texStorage2D(i.TEXTURE_2D,1,ie,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,ie,yt.width,yt.height,0,Ht,$t,null));else if(w.isDataTexture)if(Te.length>0){Ee&&Be&&e.texStorage2D(i.TEXTURE_2D,ae,ie,Te[0].width,Te[0].height);for(let Ft=0,Xt=Te.length;Ft<Xt;Ft++)se=Te[Ft],Ee?dt&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,se.width,se.height,Ht,$t,se.data):e.texImage2D(i.TEXTURE_2D,Ft,ie,se.width,se.height,0,Ht,$t,se.data);w.generateMipmaps=!1}else Ee?(Be&&e.texStorage2D(i.TEXTURE_2D,ae,ie,yt.width,yt.height),dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Ht,$t,yt.data)):e.texImage2D(i.TEXTURE_2D,0,ie,yt.width,yt.height,0,Ht,$t,yt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ee&&Be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,ie,Te[0].width,Te[0].height,yt.depth);for(let Ft=0,Xt=Te.length;Ft<Xt;Ft++)if(se=Te[Ft],w.format!==Xi)if(Ht!==null)if(Ee){if(dt)if(w.layerUpdates.size>0){let pe=Yf(se.width,se.height,w.format,w.type);for(let de of w.layerUpdates){let Oe=se.data.subarray(de*pe/se.data.BYTES_PER_ELEMENT,(de+1)*pe/se.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,de,se.width,se.height,1,Ht,Oe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,se.width,se.height,yt.depth,Ht,se.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ft,ie,se.width,se.height,yt.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,se.width,se.height,yt.depth,Ht,$t,se.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ft,ie,se.width,se.height,yt.depth,0,Ht,$t,se.data)}else{Ee&&Be&&e.texStorage2D(i.TEXTURE_2D,ae,ie,Te[0].width,Te[0].height);for(let Ft=0,Xt=Te.length;Ft<Xt;Ft++)se=Te[Ft],w.format!==Xi?Ht!==null?Ee?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ft,0,0,se.width,se.height,Ht,se.data):e.compressedTexImage2D(i.TEXTURE_2D,Ft,ie,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?dt&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,se.width,se.height,Ht,$t,se.data):e.texImage2D(i.TEXTURE_2D,Ft,ie,se.width,se.height,0,Ht,$t,se.data)}else if(w.isDataArrayTexture)if(Ee){if(Be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,ie,yt.width,yt.height,yt.depth),dt)if(w.layerUpdates.size>0){let Ft=Yf(yt.width,yt.height,w.format,w.type);for(let Xt of w.layerUpdates){let pe=yt.data.subarray(Xt*Ft/yt.data.BYTES_PER_ELEMENT,(Xt+1)*Ft/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,yt.width,yt.height,1,Ht,$t,pe)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Ht,$t,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,yt.width,yt.height,yt.depth,0,Ht,$t,yt.data);else if(w.isData3DTexture)Ee?(Be&&e.texStorage3D(i.TEXTURE_3D,ae,ie,yt.width,yt.height,yt.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Ht,$t,yt.data)):e.texImage3D(i.TEXTURE_3D,0,ie,yt.width,yt.height,yt.depth,0,Ht,$t,yt.data);else if(w.isFramebufferTexture){if(Be)if(Ee)e.texStorage2D(i.TEXTURE_2D,ae,ie,yt.width,yt.height);else{let Ft=yt.width,Xt=yt.height;for(let pe=0;pe<ae;pe++)e.texImage2D(i.TEXTURE_2D,pe,ie,Ft,Xt,0,Ht,$t,null),Ft>>=1,Xt>>=1}}else if(Te.length>0){if(Ee&&Be){let Ft=re(Te[0]);e.texStorage2D(i.TEXTURE_2D,ae,ie,Ft.width,Ft.height)}for(let Ft=0,Xt=Te.length;Ft<Xt;Ft++)se=Te[Ft],Ee?dt&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,Ht,$t,se):e.texImage2D(i.TEXTURE_2D,Ft,ie,Ht,$t,se);w.generateMipmaps=!1}else if(Ee){if(Be){let Ft=re(yt);e.texStorage2D(i.TEXTURE_2D,ae,ie,Ft.width,Ft.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,$t,yt)}else e.texImage2D(i.TEXTURE_2D,0,ie,Ht,$t,yt);g(w)&&m(Tt),te.__version=Mt.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function z(F,w,mt){if(w.image.length!==6)return;let Tt=Pt(F,w),wt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+mt);let Mt=n.get(wt);if(wt.version!==Mt.__version||Tt===!0){e.activeTexture(i.TEXTURE0+mt);let te=en.getPrimaries(en.workingColorSpace),rt=w.colorSpace===Ds?null:en.getPrimaries(w.colorSpace),vt=w.colorSpace===Ds||te===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let zt=w.isCompressedTexture||w.image[0].isCompressedTexture,yt=w.image[0]&&w.image[0].isDataTexture,Ht=[];for(let Xt=0;Xt<6;Xt++)!zt&&!yt?Ht[Xt]=v(w.image[Xt],!0,s.maxCubemapSize):Ht[Xt]=yt?w.image[Xt].image:w.image[Xt],Ht[Xt]=le(w,Ht[Xt]);let $t=Ht[0],ie=r.convert(w.format,w.colorSpace),se=r.convert(w.type),Te=M(w.internalFormat,ie,se,w.colorSpace),Ee=w.isVideoTexture!==!0,Be=Mt.__version===void 0||Tt===!0,dt=wt.dataReady,ae=I(w,$t);St(i.TEXTURE_CUBE_MAP,w);let Ft;if(zt){Ee&&Be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Te,$t.width,$t.height);for(let Xt=0;Xt<6;Xt++){Ft=Ht[Xt].mipmaps;for(let pe=0;pe<Ft.length;pe++){let de=Ft[pe];w.format!==Xi?ie!==null?Ee?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,pe,0,0,de.width,de.height,ie,de.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,pe,Te,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,pe,0,0,de.width,de.height,ie,se,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,pe,Te,de.width,de.height,0,ie,se,de.data)}}}else{if(Ft=w.mipmaps,Ee&&Be){Ft.length>0&&ae++;let Xt=re(Ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Te,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(yt){Ee?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Ht[Xt].width,Ht[Xt].height,ie,se,Ht[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Te,Ht[Xt].width,Ht[Xt].height,0,ie,se,Ht[Xt].data);for(let pe=0;pe<Ft.length;pe++){let Oe=Ft[pe].image[Xt].image;Ee?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,pe+1,0,0,Oe.width,Oe.height,ie,se,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,pe+1,Te,Oe.width,Oe.height,0,ie,se,Oe.data)}}else{Ee?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,ie,se,Ht[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Te,ie,se,Ht[Xt]);for(let pe=0;pe<Ft.length;pe++){let de=Ft[pe];Ee?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,pe+1,0,0,ie,se,de.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,pe+1,Te,ie,se,de.image[Xt])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),Mt.__version=wt.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function at(F,w,mt,Tt,wt,Mt){let te=r.convert(mt.format,mt.colorSpace),rt=r.convert(mt.type),vt=M(mt.internalFormat,te,rt,mt.colorSpace),zt=n.get(w),yt=n.get(mt);if(yt.__renderTarget=w,!zt.__hasExternalTextures){let Ht=Math.max(1,w.width>>Mt),$t=Math.max(1,w.height>>Mt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,Mt,vt,Ht,$t,w.depth,0,te,rt,null):e.texImage2D(wt,Mt,vt,Ht,$t,0,te,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Yt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,wt,yt.__webglTexture,0,Rt(w)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,wt,yt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(F,w,mt){if(i.bindRenderbuffer(i.RENDERBUFFER,F),w.depthBuffer){let Tt=w.depthTexture,wt=Tt&&Tt.isDepthTexture?Tt.type:null,Mt=y(w.stencilBuffer,wt),te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=Rt(w);Yt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,Mt,w.width,w.height):mt?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,F)}else{let Tt=w.textures;for(let wt=0;wt<Tt.length;wt++){let Mt=Tt[wt],te=r.convert(Mt.format,Mt.colorSpace),rt=r.convert(Mt.type),vt=M(Mt.internalFormat,te,rt,Mt.colorSpace),zt=Rt(w);mt&&Yt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,vt,w.width,w.height):Yt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,vt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,vt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(F,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Tt=n.get(w.depthTexture);Tt.__renderTarget=w,(!Tt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);let wt=Tt.__webglTexture,Mt=Rt(w);if(w.depthTexture.format===Wr)Yt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0);else if(w.depthTexture.format===Kr)Yt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function Et(F){let w=n.get(F),mt=F.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==F.depthTexture){let Tt=F.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Tt){let wt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Tt.removeEventListener("dispose",wt)};Tt.addEventListener("dispose",wt),w.__depthDisposeCallback=wt}w.__boundDepthTexture=Tt}if(F.depthTexture&&!w.__autoAllocateDepthBuffer){if(mt)throw new Error("target.depthTexture not supported in Cube render targets");ct(w.__webglFramebuffer,F)}else if(mt){w.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Tt]),w.__webglDepthbuffer[Tt]===void 0)w.__webglDepthbuffer[Tt]=i.createRenderbuffer(),G(w.__webglDepthbuffer[Tt],F,!1);else{let wt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=w.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),G(w.__webglDepthbuffer,F,!1);else{let Tt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function C(F,w,mt){let Tt=n.get(F);w!==void 0&&at(Tt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),mt!==void 0&&Et(F)}function xt(F){let w=F.texture,mt=n.get(F),Tt=n.get(w);F.addEventListener("dispose",R);let wt=F.textures,Mt=F.isWebGLCubeRenderTarget===!0,te=wt.length>1;if(te||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=w.version,o.memory.textures++),Mt){mt.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(w.mipmaps&&w.mipmaps.length>0){mt.__webglFramebuffer[rt]=[];for(let vt=0;vt<w.mipmaps.length;vt++)mt.__webglFramebuffer[rt][vt]=i.createFramebuffer()}else mt.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){mt.__webglFramebuffer=[];for(let rt=0;rt<w.mipmaps.length;rt++)mt.__webglFramebuffer[rt]=i.createFramebuffer()}else mt.__webglFramebuffer=i.createFramebuffer();if(te)for(let rt=0,vt=wt.length;rt<vt;rt++){let zt=n.get(wt[rt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Yt(F)===!1){mt.__webglMultisampledFramebuffer=i.createFramebuffer(),mt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer);for(let rt=0;rt<wt.length;rt++){let vt=wt[rt];mt.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,mt.__webglColorRenderbuffer[rt]);let zt=r.convert(vt.format,vt.colorSpace),yt=r.convert(vt.type),Ht=M(vt.internalFormat,zt,yt,vt.colorSpace,F.isXRRenderTarget===!0),$t=Rt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Ht,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(mt.__webglDepthRenderbuffer=i.createRenderbuffer(),G(mt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),St(i.TEXTURE_CUBE_MAP,w);for(let rt=0;rt<6;rt++)if(w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)at(mt.__webglFramebuffer[rt][vt],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt);else at(mt.__webglFramebuffer[rt],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(te){for(let rt=0,vt=wt.length;rt<vt;rt++){let zt=wt[rt],yt=n.get(zt);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),St(i.TEXTURE_2D,zt),at(mt.__webglFramebuffer,F,zt,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),g(zt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(rt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Tt.__webglTexture),St(rt,w),w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)at(mt.__webglFramebuffer[vt],F,w,i.COLOR_ATTACHMENT0,rt,vt);else at(mt.__webglFramebuffer,F,w,i.COLOR_ATTACHMENT0,rt,0);g(w)&&m(rt),e.unbindTexture()}F.depthBuffer&&Et(F)}function ft(F){let w=F.textures;for(let mt=0,Tt=w.length;mt<Tt;mt++){let wt=w[mt];if(g(wt)){let Mt=b(F),te=n.get(wt).__webglTexture;e.bindTexture(Mt,te),m(Mt),e.unbindTexture()}}}let pt=[],U=[];function kt(F){if(F.samples>0){if(Yt(F)===!1){let w=F.textures,mt=F.width,Tt=F.height,wt=i.COLOR_BUFFER_BIT,Mt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(F),rt=w.length>1;if(rt)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[vt]);let zt=n.get(w[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,mt,Tt,0,0,mt,Tt,wt,i.NEAREST),l===!0&&(pt.length=0,U.length=0,pt.push(i.COLOR_ATTACHMENT0+vt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(pt.push(Mt),U.push(Mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,te.__webglColorRenderbuffer[vt]);let zt=n.get(w[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let w=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Rt(F){return Math.min(s.maxSamples,F.samples)}function Yt(F){let w=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(F){let w=o.render.frame;h.get(F)!==w&&(h.set(F,w),F.update())}function le(F,w){let mt=F.colorSpace,Tt=F.format,wt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||mt!==lo&&mt!==Ds&&(en.getTransfer(mt)===hn?(Tt!==Xi||wt!==ys)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",mt)),w}function re(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=$,this.setTexture2D=H,this.setTexture2DArray=D,this.setTexture3D=J,this.setTextureCube=E,this.rebindTextures=C,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Yt}function vv(i,t){function e(n,s=Ds){let r,o=en.getTransfer(s);if(n===ys)return i.UNSIGNED_BYTE;if(n===su)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ru)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fd)return i.BYTE;if(n===dd)return i.SHORT;if(n===qo)return i.UNSIGNED_SHORT;if(n===iu)return i.INT;if(n===sr)return i.UNSIGNED_INT;if(n===Qi)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===Xi)return i.RGBA;if(n===xd)return i.LUMINANCE;if(n===vd)return i.LUMINANCE_ALPHA;if(n===Wr)return i.DEPTH_COMPONENT;if(n===Kr)return i.DEPTH_STENCIL;if(n===ou)return i.RED;if(n===au)return i.RED_INTEGER;if(n===yd)return i.RG;if(n===lu)return i.RG_INTEGER;if(n===cu)return i.RGBA_INTEGER;if(n===Za||n===Ja||n===Ka||n===ja)if(o===hn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===zc||n===Hc||n===Vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Wc)return o===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qc||n===Yc||n===$c||n===Zc||n===Jc||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===th)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ih)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===oh||n===ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return o===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_d||n===lh||n===ch||n===hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Eh=class extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_n=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},yv={type:"move"},Vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:_v,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Os{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=new Th,g=e.getContextAttributes(),m=null,b=null,M=[],y=[],I=new jt,T=null,R=new ci;R.viewport=new Tn;let P=new ci;P.viewport=new Tn;let S=[R,P],_=new Eh,A=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let z=M[ht];return z===void 0&&(z=new Vo,M[ht]=z),z.getTargetRaySpace()},this.getControllerGrip=function(ht){let z=M[ht];return z===void 0&&(z=new Vo,M[ht]=z),z.getGripSpace()},this.getHand=function(ht){let z=M[ht];return z===void 0&&(z=new Vo,M[ht]=z),z.getHandSpace()};function B(ht){let z=y.indexOf(ht.inputSource);if(z===-1)return;let at=M[z];at!==void 0&&(at.update(ht.inputSource,ht.frame,c||o),at.dispatchEvent({type:ht.type,data:ht.inputSource}))}function Z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",H);for(let ht=0;ht<M.length;ht++){let z=y[ht];z!==null&&(y[ht]=null,M[ht].disconnect(z))}A=null,$=null,v.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,b=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){a=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ht){c=ht},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let z={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new In(f.framebufferWidth,f.framebufferHeight,{format:Xi,type:ys,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let z=null,at=null,G=null;g.depth&&(G=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=g.stencil?Kr:Wr,at=g.stencil?Jr:sr);let ct={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new In(u.textureWidth,u.textureHeight,{format:Xi,type:ys,depthTexture:new al(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(ht){for(let z=0;z<ht.removed.length;z++){let at=ht.removed[z],G=y.indexOf(at);G>=0&&(y[G]=null,M[G].disconnect(at))}for(let z=0;z<ht.added.length;z++){let at=ht.added[z],G=y.indexOf(at);if(G===-1){for(let Et=0;Et<M.length;Et++)if(Et>=y.length){y.push(at),G=Et;break}else if(y[Et]===null){y[Et]=at,G=Et;break}if(G===-1)break}let ct=M[G];ct&&ct.connect(at)}}let D=new ut,J=new ut;function E(ht,z,at){D.setFromMatrixPosition(z.matrixWorld),J.setFromMatrixPosition(at.matrixWorld);let G=D.distanceTo(J),ct=z.projectionMatrix.elements,Et=at.projectionMatrix.elements,C=ct[14]/(ct[10]-1),xt=ct[14]/(ct[10]+1),ft=(ct[9]+1)/ct[5],pt=(ct[9]-1)/ct[5],U=(ct[8]-1)/ct[0],kt=(Et[8]+1)/Et[0],Rt=C*U,Yt=C*kt,Vt=G/(-U+kt),le=Vt*-U;if(z.matrixWorld.decompose(ht.position,ht.quaternion,ht.scale),ht.translateX(le),ht.translateZ(Vt),ht.matrixWorld.compose(ht.position,ht.quaternion,ht.scale),ht.matrixWorldInverse.copy(ht.matrixWorld).invert(),ct[10]===-1)ht.projectionMatrix.copy(z.projectionMatrix),ht.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let re=C+Vt,F=xt+Vt,w=Rt-le,mt=Yt+(G-le),Tt=ft*xt/F*re,wt=pt*xt/F*re;ht.projectionMatrix.makePerspective(w,mt,Tt,wt,re,F),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert()}}function q(ht,z){z===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(z.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let z=ht.near,at=ht.far;v.texture!==null&&(v.depthNear>0&&(z=v.depthNear),v.depthFar>0&&(at=v.depthFar)),_.near=P.near=R.near=z,_.far=P.far=R.far=at,(A!==_.near||$!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,$=_.far),R.layers.mask=ht.layers.mask|2,P.layers.mask=ht.layers.mask|4,_.layers.mask=R.layers.mask|P.layers.mask;let G=ht.parent,ct=_.cameras;q(_,G);for(let Et=0;Et<ct.length;Et++)q(ct[Et],G);ct.length===2?E(_,R,P):_.projectionMatrix.copy(R.projectionMatrix),Q(ht,_,G)};function Q(ht,z,at){at===null?ht.matrix.copy(z.matrixWorld):(ht.matrix.copy(at.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(z.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(z.projectionMatrix),ht.projectionMatrixInverse.copy(z.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Yo*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ht){l=ht,u!==null&&(u.fixedFoveation=ht),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ht)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let j=null;function St(ht,z){if(h=z.getViewerPose(c||o),p=z,h!==null){let at=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let G=!1;at.length!==_.cameras.length&&(_.cameras.length=0,G=!0);for(let Et=0;Et<at.length;Et++){let C=at[Et],xt=null;if(f!==null)xt=f.getViewport(C);else{let pt=d.getViewSubImage(u,C);xt=pt.viewport,Et===0&&(t.setRenderTargetTextures(b,pt.colorTexture,u.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(b))}let ft=S[Et];ft===void 0&&(ft=new ci,ft.layers.enable(Et),ft.viewport=new Tn,S[Et]=ft),ft.matrix.fromArray(C.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(C.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(xt.x,xt.y,xt.width,xt.height),Et===0&&(_.matrix.copy(ft.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),G===!0&&_.cameras.push(ft)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){let Et=d.getDepthInformation(at[0]);Et&&Et.isValid&&Et.texture&&v.init(t,Et,s.renderState)}}for(let at=0;at<M.length;at++){let G=y[at],ct=M[at];G!==null&&ct!==void 0&&ct.update(G,z,c||o)}j&&j(ht,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),p=null}let Pt=new Ad;Pt.setAnimationLoop(St),this.setAnimationLoop=function(ht){j=ht},this.dispose=function(){}}},Qs=new is,bv=new Ze;function wv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Td(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===pi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===pi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),M=b.envMap,y=b.envMapRotation;M&&(g.envMap.value=M,Qs.copy(y),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),g.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(Qs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let y=M.program;n.uniformBlockBinding(b,y)}function c(b,M){let y=s[b.id];y===void 0&&(p(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));let I=M.program;n.updateUBOMapping(b,I);let T=t.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function h(b){let M=d();b.__bindingPointIndex=M;let y=i.createBuffer(),I=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],y=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,R=y.length;T<R;T++){let P=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,_=P.length;S<_;S++){let A=P[S];if(f(A,T,S,I)===!0){let $=A.__offset,B=Array.isArray(A.value)?A.value:[A.value],Z=0;for(let H=0;H<B.length;H++){let D=B[H],J=v(D);typeof D=="number"||typeof D=="boolean"?(A.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,$+Z,A.__data)):D.isMatrix3?(A.__data[0]=D.elements[0],A.__data[1]=D.elements[1],A.__data[2]=D.elements[2],A.__data[3]=0,A.__data[4]=D.elements[3],A.__data[5]=D.elements[4],A.__data[6]=D.elements[5],A.__data[7]=0,A.__data[8]=D.elements[6],A.__data[9]=D.elements[7],A.__data[10]=D.elements[8],A.__data[11]=0):(D.toArray(A.__data,Z),Z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,M,y,I){let T=b.value,R=M+"_"+y;if(I[R]===void 0)return typeof T=="number"||typeof T=="boolean"?I[R]=T:I[R]=T.clone(),!0;{let P=I[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return I[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function p(b){let M=b.uniforms,y=0,I=16;for(let R=0,P=M.length;R<P;R++){let S=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,A=S.length;_<A;_++){let $=S[_],B=Array.isArray($.value)?$.value:[$.value];for(let Z=0,H=B.length;Z<H;Z++){let D=B[Z],J=v(D),E=y%I,q=E%J.boundary,Q=E+q;y+=q,Q!==0&&I-Q<J.storage&&(y+=I-Q),$.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=y,y+=J.storage}}}let T=y%I;return T>0&&(y+=I-T),b.__size=y,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ll=class{constructor(t={}){let{canvas:e=C0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=En,this.toneMapping=Ii,this.toneMappingExposure=1;let y=this,I=!1,T=0,R=0,P=null,S=-1,_=null,A=new Tn,$=new Tn,B=null,Z=new be(0),H=0,D=e.width,J=e.height,E=1,q=null,Q=null,j=new Tn(0,0,D,J),St=new Tn(0,0,D,J),Pt=!1,ht=new rr,z=!1,at=!1,G=new Ze,ct=new Ze,Et=new ut,C=new Tn,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return P===null?E:1}let U=n;function kt(N,bt){return e.getContext(N,bt)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",de,!1),U===null){let bt="webgl2";if(U=kt(bt,N),U===null)throw kt(bt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Rt,Yt,Vt,le,re,F,w,mt,Tt,wt,Mt,te,rt,vt,zt,yt,Ht,$t,ie,se,Te,Ee,Be,dt;function ae(){Rt=new zx(U),Rt.init(),Ee=new vv(U,Rt),Yt=new Ux(U,Rt,t,Ee),Vt=new mv(U,Rt),Yt.reverseDepthBuffer&&u&&Vt.buffers.depth.setReversed(!0),le=new Gx(U),re=new nv,F=new xv(U,Rt,Vt,re,Yt,Ee,le),w=new Fx(y),mt=new kx(y),Tt=new J0(U),Be=new Dx(U,Tt),wt=new Hx(U,Tt,le,Be),Mt=new Xx(U,wt,Tt,le),ie=new Wx(U,Yt,F),yt=new Nx(re),te=new ev(y,w,mt,Rt,Yt,Be,yt),rt=new wv(y,re),vt=new sv,zt=new hv(Rt),$t=new Px(y,w,mt,Vt,Mt,f,l),Ht=new dv(y,Mt,Yt),dt=new Sv(U,le,Yt,Vt),se=new Lx(U,Rt,le),Te=new Vx(U,Rt,le),le.programs=te.programs,y.capabilities=Yt,y.extensions=Rt,y.properties=re,y.renderLists=vt,y.shadowMap=Ht,y.state=Vt,y.info=le}ae();let Ft=new Ah(y,U);this.xr=Ft,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let N=Rt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Rt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(N){N!==void 0&&(E=N,this.setSize(D,J,!1))},this.getSize=function(N){return N.set(D,J)},this.setSize=function(N,bt,Ot=!0){if(Ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=N,J=bt,e.width=Math.floor(N*E),e.height=Math.floor(bt*E),Ot===!0&&(e.style.width=N+"px",e.style.height=bt+"px"),this.setViewport(0,0,N,bt)},this.getDrawingBufferSize=function(N){return N.set(D*E,J*E).floor()},this.setDrawingBufferSize=function(N,bt,Ot){D=N,J=bt,E=Ot,e.width=Math.floor(N*Ot),e.height=Math.floor(bt*Ot),this.setViewport(0,0,N,bt)},this.getCurrentViewport=function(N){return N.copy(A)},this.getViewport=function(N){return N.copy(j)},this.setViewport=function(N,bt,Ot,Lt){N.isVector4?j.set(N.x,N.y,N.z,N.w):j.set(N,bt,Ot,Lt),Vt.viewport(A.copy(j).multiplyScalar(E).round())},this.getScissor=function(N){return N.copy(St)},this.setScissor=function(N,bt,Ot,Lt){N.isVector4?St.set(N.x,N.y,N.z,N.w):St.set(N,bt,Ot,Lt),Vt.scissor($.copy(St).multiplyScalar(E).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(N){Vt.setScissorTest(Pt=N)},this.setOpaqueSort=function(N){q=N},this.setTransparentSort=function(N){Q=N},this.getClearColor=function(N){return N.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(N=!0,bt=!0,Ot=!0){let Lt=0;if(N){let _t=!1;if(P!==null){let oe=P.texture.format;_t=oe===cu||oe===lu||oe===au}if(_t){let oe=P.texture.type,ye=oe===ys||oe===sr||oe===qo||oe===Jr||oe===su||oe===ru,Ae=$t.getClearColor(),Re=$t.getClearAlpha(),ke=Ae.r,Ge=Ae.g,Ce=Ae.b;ye?(p[0]=ke,p[1]=Ge,p[2]=Ce,p[3]=Re,U.clearBufferuiv(U.COLOR,0,p)):(v[0]=ke,v[1]=Ge,v[2]=Ce,v[3]=Re,U.clearBufferiv(U.COLOR,0,v))}else Lt|=U.COLOR_BUFFER_BIT}bt&&(Lt|=U.DEPTH_BUFFER_BIT),Ot&&(Lt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",de,!1),vt.dispose(),zt.dispose(),re.dispose(),w.dispose(),mt.dispose(),Mt.dispose(),Be.dispose(),dt.dispose(),te.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",Eo),Ft.removeEventListener("sessionend",da),Ki.stop()};function Xt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let N=le.autoReset,bt=Ht.enabled,Ot=Ht.autoUpdate,Lt=Ht.needsUpdate,_t=Ht.type;ae(),le.autoReset=N,Ht.enabled=bt,Ht.autoUpdate=Ot,Ht.needsUpdate=Lt,Ht.type=_t}function de(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Oe(N){let bt=N.target;bt.removeEventListener("dispose",Oe),pn(bt)}function pn(N){Mn(N),re.remove(N)}function Mn(N){let bt=re.get(N).programs;bt!==void 0&&(bt.forEach(function(Ot){te.releaseProgram(Ot)}),N.isShaderMaterial&&te.releaseShaderCache(N))}this.renderBufferDirect=function(N,bt,Ot,Lt,_t,oe){bt===null&&(bt=xt);let ye=_t.isMesh&&_t.matrixWorld.determinant()<0,Ae=ga(N,bt,Ot,Lt,_t);Vt.setMaterial(Lt,ye);let Re=Ot.index,ke=1;if(Lt.wireframe===!0){if(Re=wt.getWireframeAttribute(Ot),Re===void 0)return;ke=2}let Ge=Ot.drawRange,Ce=Ot.attributes.position,Qe=Ge.start*ke,an=(Ge.start+Ge.count)*ke;oe!==null&&(Qe=Math.max(Qe,oe.start*ke),an=Math.min(an,(oe.start+oe.count)*ke)),Re!==null?(Qe=Math.max(Qe,0),an=Math.min(an,Re.count)):Ce!=null&&(Qe=Math.max(Qe,0),an=Math.min(an,Ce.count));let gn=an-Qe;if(gn<0||gn===1/0)return;Be.setup(_t,Lt,Ae,Ot,Re);let bn,qe=se;if(Re!==null&&(bn=Tt.get(Re),qe=Te,qe.setIndex(bn)),_t.isMesh)Lt.wireframe===!0?(Vt.setLineWidth(Lt.wireframeLinewidth*pt()),qe.setMode(U.LINES)):qe.setMode(U.TRIANGLES);else if(_t.isLine){let Ie=Lt.linewidth;Ie===void 0&&(Ie=1),Vt.setLineWidth(Ie*pt()),_t.isLineSegments?qe.setMode(U.LINES):_t.isLineLoop?qe.setMode(U.LINE_LOOP):qe.setMode(U.LINE_STRIP)}else _t.isPoints?qe.setMode(U.POINTS):_t.isSprite&&qe.setMode(U.TRIANGLES);if(_t.isBatchedMesh)if(_t._multiDrawInstances!==null)qe.renderMultiDrawInstances(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount,_t._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))qe.renderMultiDraw(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount);else{let Ie=_t._multiDrawStarts,Ei=_t._multiDrawCounts,sn=_t._multiDrawCount,fi=Re?Tt.get(Re).bytesPerElement:1,ls=re.get(Lt).currentProgram.getUniforms();for(let Qn=0;Qn<sn;Qn++)ls.setValue(U,"_gl_DrawID",Qn),qe.render(Ie[Qn]/fi,Ei[Qn])}else if(_t.isInstancedMesh)qe.renderInstances(Qe,gn,_t.count);else if(Ot.isInstancedBufferGeometry){let Ie=Ot._maxInstanceCount!==void 0?Ot._maxInstanceCount:1/0,Ei=Math.min(Ot.instanceCount,Ie);qe.renderInstances(Qe,gn,Ei)}else qe.render(Qe,gn)};function on(N,bt,Ot){N.transparent===!0&&N.side===dn&&N.forceSinglePass===!1?(N.side=pi,N.needsUpdate=!0,vr(N,bt,Ot),N.side=Ns,N.needsUpdate=!0,vr(N,bt,Ot),N.side=dn):vr(N,bt,Ot)}this.compile=function(N,bt,Ot=null){Ot===null&&(Ot=N),m=zt.get(Ot),m.init(bt),M.push(m),Ot.traverseVisible(function(_t){_t.isLight&&_t.layers.test(bt.layers)&&(m.pushLight(_t),_t.castShadow&&m.pushShadow(_t))}),N!==Ot&&N.traverseVisible(function(_t){_t.isLight&&_t.layers.test(bt.layers)&&(m.pushLight(_t),_t.castShadow&&m.pushShadow(_t))}),m.setupLights();let Lt=new Set;return N.traverse(function(_t){if(!(_t.isMesh||_t.isPoints||_t.isLine||_t.isSprite))return;let oe=_t.material;if(oe)if(Array.isArray(oe))for(let ye=0;ye<oe.length;ye++){let Ae=oe[ye];on(Ae,Ot,_t),Lt.add(Ae)}else on(oe,Ot,_t),Lt.add(oe)}),M.pop(),m=null,Lt},this.compileAsync=function(N,bt,Ot=null){let Lt=this.compile(N,bt,Ot);return new Promise(_t=>{function oe(){if(Lt.forEach(function(ye){re.get(ye).currentProgram.isReady()&&Lt.delete(ye)}),Lt.size===0){_t(N);return}setTimeout(oe,10)}Rt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Kn=null;function ui(N){Kn&&Kn(N)}function Eo(){Ki.stop()}function da(){Ki.start()}let Ki=new Ad;Ki.setAnimationLoop(ui),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(N){Kn=N,Ft.setAnimationLoop(N),N===null?Ki.stop():Ki.start()},Ft.addEventListener("sessionstart",Eo),Ft.addEventListener("sessionend",da),this.render=function(N,bt){if(bt!==void 0&&bt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),bt.parent===null&&bt.matrixWorldAutoUpdate===!0&&bt.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(bt),bt=Ft.getCamera()),N.isScene===!0&&N.onBeforeRender(y,N,bt,P),m=zt.get(N,M.length),m.init(bt),M.push(m),ct.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),ht.setFromProjectionMatrix(ct),at=this.localClippingEnabled,z=yt.init(this.clippingPlanes,at),g=vt.get(N,b.length),g.init(),b.push(g),Ft.enabled===!0&&Ft.isPresenting===!0){let oe=y.xr.getDepthSensingMesh();oe!==null&&Ss(oe,bt,-1/0,y.sortObjects)}Ss(N,bt,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(q,Q),ft=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,ft&&$t.addToRenderList(g,N),this.info.render.frame++,z===!0&&yt.beginShadows();let Ot=m.state.shadowsArray;Ht.render(Ot,N,bt),z===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Lt=g.opaque,_t=g.transmissive;if(m.setupLights(),bt.isArrayCamera){let oe=bt.cameras;if(_t.length>0)for(let ye=0,Ae=oe.length;ye<Ae;ye++){let Re=oe[ye];xr(Lt,_t,N,Re)}ft&&$t.render(N);for(let ye=0,Ae=oe.length;ye<Ae;ye++){let Re=oe[ye];pa(g,N,Re,Re.viewport)}}else _t.length>0&&xr(Lt,_t,N,bt),ft&&$t.render(N),pa(g,N,bt);P!==null&&(F.updateMultisampleRenderTarget(P),F.updateRenderTargetMipmap(P)),N.isScene===!0&&N.onAfterRender(y,N,bt),Be.resetDefaultState(),S=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],z===!0&&yt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ss(N,bt,Ot,Lt){if(N.visible===!1)return;if(N.layers.test(bt.layers)){if(N.isGroup)Ot=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(bt);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||ht.intersectsSprite(N)){Lt&&C.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ct);let ye=Mt.update(N),Ae=N.material;Ae.visible&&g.push(N,ye,Ae,Ot,C.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||ht.intersectsObject(N))){let ye=Mt.update(N),Ae=N.material;if(Lt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),C.copy(N.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),C.copy(ye.boundingSphere.center)),C.applyMatrix4(N.matrixWorld).applyMatrix4(ct)),Array.isArray(Ae)){let Re=ye.groups;for(let ke=0,Ge=Re.length;ke<Ge;ke++){let Ce=Re[ke],Qe=Ae[Ce.materialIndex];Qe&&Qe.visible&&g.push(N,ye,Qe,Ot,C.z,Ce)}}else Ae.visible&&g.push(N,ye,Ae,Ot,C.z,null)}}let oe=N.children;for(let ye=0,Ae=oe.length;ye<Ae;ye++)Ss(oe[ye],bt,Ot,Lt)}function pa(N,bt,Ot,Lt){let _t=N.opaque,oe=N.transmissive,ye=N.transparent;m.setupLightsView(Ot),z===!0&&yt.setGlobalState(y.clippingPlanes,Ot),Lt&&Vt.viewport(A.copy(Lt)),_t.length>0&&jn(_t,bt,Ot),oe.length>0&&jn(oe,bt,Ot),ye.length>0&&jn(ye,bt,Ot),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function xr(N,bt,Ot,Lt){if((Ot.isScene===!0?Ot.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Lt.id]===void 0&&(m.state.transmissionRenderTarget[Lt.id]=new In(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?ii:ys,minFilter:gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:en.workingColorSpace}));let oe=m.state.transmissionRenderTarget[Lt.id],ye=Lt.viewport||A;oe.setSize(ye.z,ye.w);let Ae=y.getRenderTarget();y.setRenderTarget(oe),y.getClearColor(Z),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),ft&&$t.render(Ot);let Re=y.toneMapping;y.toneMapping=Ii;let ke=Lt.viewport;if(Lt.viewport!==void 0&&(Lt.viewport=void 0),m.setupLightsView(Lt),z===!0&&yt.setGlobalState(y.clippingPlanes,Lt),jn(N,Ot,Lt),F.updateMultisampleRenderTarget(oe),F.updateRenderTargetMipmap(oe),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ce=0,Qe=bt.length;Ce<Qe;Ce++){let an=bt[Ce],gn=an.object,bn=an.geometry,qe=an.material,Ie=an.group;if(qe.side===dn&&gn.layers.test(Lt.layers)){let Ei=qe.side;qe.side=pi,qe.needsUpdate=!0,To(gn,Ot,Lt,bn,qe,Ie),qe.side=Ei,qe.needsUpdate=!0,Ge=!0}}Ge===!0&&(F.updateMultisampleRenderTarget(oe),F.updateRenderTargetMipmap(oe))}y.setRenderTarget(Ae),y.setClearColor(Z,H),ke!==void 0&&(Lt.viewport=ke),y.toneMapping=Re}function jn(N,bt,Ot){let Lt=bt.isScene===!0?bt.overrideMaterial:null;for(let _t=0,oe=N.length;_t<oe;_t++){let ye=N[_t],Ae=ye.object,Re=ye.geometry,ke=Lt===null?ye.material:Lt,Ge=ye.group;Ae.layers.test(Ot.layers)&&To(Ae,bt,Ot,Re,ke,Ge)}}function To(N,bt,Ot,Lt,_t,oe){N.onBeforeRender(y,bt,Ot,Lt,_t,oe),N.modelViewMatrix.multiplyMatrices(Ot.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),_t.onBeforeRender(y,bt,Ot,Lt,N,oe),_t.transparent===!0&&_t.side===dn&&_t.forceSinglePass===!1?(_t.side=pi,_t.needsUpdate=!0,y.renderBufferDirect(Ot,bt,Lt,_t,N,oe),_t.side=Ns,_t.needsUpdate=!0,y.renderBufferDirect(Ot,bt,Lt,_t,N,oe),_t.side=dn):y.renderBufferDirect(Ot,bt,Lt,_t,N,oe),N.onAfterRender(y,bt,Ot,Lt,_t,oe)}function vr(N,bt,Ot){bt.isScene!==!0&&(bt=xt);let Lt=re.get(N),_t=m.state.lights,oe=m.state.shadowsArray,ye=_t.state.version,Ae=te.getParameters(N,_t.state,oe,bt,Ot),Re=te.getProgramCacheKey(Ae),ke=Lt.programs;Lt.environment=N.isMeshStandardMaterial?bt.environment:null,Lt.fog=bt.fog,Lt.envMap=(N.isMeshStandardMaterial?mt:w).get(N.envMap||Lt.environment),Lt.envMapRotation=Lt.environment!==null&&N.envMap===null?bt.environmentRotation:N.envMapRotation,ke===void 0&&(N.addEventListener("dispose",Oe),ke=new Map,Lt.programs=ke);let Ge=ke.get(Re);if(Ge!==void 0){if(Lt.currentProgram===Ge&&Lt.lightsStateVersion===ye)return Ao(N,Ae),Ge}else Ae.uniforms=te.getUniforms(N),N.onBeforeCompile(Ae,y),Ge=te.acquireProgram(Ae,Re),ke.set(Re,Ge),Lt.uniforms=Ae.uniforms;let Ce=Lt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ce.clippingPlanes=yt.uniform),Ao(N,Ae),Lt.needsLights=va(N),Lt.lightsStateVersion=ye,Lt.needsLights&&(Ce.ambientLightColor.value=_t.state.ambient,Ce.lightProbe.value=_t.state.probe,Ce.directionalLights.value=_t.state.directional,Ce.directionalLightShadows.value=_t.state.directionalShadow,Ce.spotLights.value=_t.state.spot,Ce.spotLightShadows.value=_t.state.spotShadow,Ce.rectAreaLights.value=_t.state.rectArea,Ce.ltc_1.value=_t.state.rectAreaLTC1,Ce.ltc_2.value=_t.state.rectAreaLTC2,Ce.pointLights.value=_t.state.point,Ce.pointLightShadows.value=_t.state.pointShadow,Ce.hemisphereLights.value=_t.state.hemi,Ce.directionalShadowMap.value=_t.state.directionalShadowMap,Ce.directionalShadowMatrix.value=_t.state.directionalShadowMatrix,Ce.spotShadowMap.value=_t.state.spotShadowMap,Ce.spotLightMatrix.value=_t.state.spotLightMatrix,Ce.spotLightMap.value=_t.state.spotLightMap,Ce.pointShadowMap.value=_t.state.pointShadowMap,Ce.pointShadowMatrix.value=_t.state.pointShadowMatrix),Lt.currentProgram=Ge,Lt.uniformsList=null,Ge}function ma(N){if(N.uniformsList===null){let bt=N.currentProgram.getUniforms();N.uniformsList=qr.seqWithValue(bt.seq,N.uniforms)}return N.uniformsList}function Ao(N,bt){let Ot=re.get(N);Ot.outputColorSpace=bt.outputColorSpace,Ot.batching=bt.batching,Ot.batchingColor=bt.batchingColor,Ot.instancing=bt.instancing,Ot.instancingColor=bt.instancingColor,Ot.instancingMorph=bt.instancingMorph,Ot.skinning=bt.skinning,Ot.morphTargets=bt.morphTargets,Ot.morphNormals=bt.morphNormals,Ot.morphColors=bt.morphColors,Ot.morphTargetsCount=bt.morphTargetsCount,Ot.numClippingPlanes=bt.numClippingPlanes,Ot.numIntersection=bt.numClipIntersection,Ot.vertexAlphas=bt.vertexAlphas,Ot.vertexTangents=bt.vertexTangents,Ot.toneMapping=bt.toneMapping}function ga(N,bt,Ot,Lt,_t){bt.isScene!==!0&&(bt=xt),F.resetTextureUnits();let oe=bt.fog,ye=Lt.isMeshStandardMaterial?bt.environment:null,Ae=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:lo,Re=(Lt.isMeshStandardMaterial?mt:w).get(Lt.envMap||ye),ke=Lt.vertexColors===!0&&!!Ot.attributes.color&&Ot.attributes.color.itemSize===4,Ge=!!Ot.attributes.tangent&&(!!Lt.normalMap||Lt.anisotropy>0),Ce=!!Ot.morphAttributes.position,Qe=!!Ot.morphAttributes.normal,an=!!Ot.morphAttributes.color,gn=Ii;Lt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(gn=y.toneMapping);let bn=Ot.morphAttributes.position||Ot.morphAttributes.normal||Ot.morphAttributes.color,qe=bn!==void 0?bn.length:0,Ie=re.get(Lt),Ei=m.state.lights;if(z===!0&&(at===!0||N!==_)){let Pn=N===_&&Lt.id===S;yt.setState(Lt,N,Pn)}let sn=!1;Lt.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Ei.state.version||Ie.outputColorSpace!==Ae||_t.isBatchedMesh&&Ie.batching===!1||!_t.isBatchedMesh&&Ie.batching===!0||_t.isBatchedMesh&&Ie.batchingColor===!0&&_t.colorTexture===null||_t.isBatchedMesh&&Ie.batchingColor===!1&&_t.colorTexture!==null||_t.isInstancedMesh&&Ie.instancing===!1||!_t.isInstancedMesh&&Ie.instancing===!0||_t.isSkinnedMesh&&Ie.skinning===!1||!_t.isSkinnedMesh&&Ie.skinning===!0||_t.isInstancedMesh&&Ie.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&Ie.instancingColor===!1&&_t.instanceColor!==null||_t.isInstancedMesh&&Ie.instancingMorph===!0&&_t.morphTexture===null||_t.isInstancedMesh&&Ie.instancingMorph===!1&&_t.morphTexture!==null||Ie.envMap!==Re||Lt.fog===!0&&Ie.fog!==oe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==yt.numPlanes||Ie.numIntersection!==yt.numIntersection)||Ie.vertexAlphas!==ke||Ie.vertexTangents!==Ge||Ie.morphTargets!==Ce||Ie.morphNormals!==Qe||Ie.morphColors!==an||Ie.toneMapping!==gn||Ie.morphTargetsCount!==qe)&&(sn=!0):(sn=!0,Ie.__version=Lt.version);let fi=Ie.currentProgram;sn===!0&&(fi=vr(Lt,bt,_t));let ls=!1,Qn=!1,Ys=!1,Ke=fi.getUniforms(),Yn=Ie.uniforms;if(Vt.useProgram(fi.program)&&(ls=!0,Qn=!0,Ys=!0),Lt.id!==S&&(S=Lt.id,Qn=!0),ls||_!==N){Vt.buffers.depth.getReversed()?(G.copy(N.projectionMatrix),P0(G),D0(G),Ke.setValue(U,"projectionMatrix",G)):Ke.setValue(U,"projectionMatrix",N.projectionMatrix),Ke.setValue(U,"viewMatrix",N.matrixWorldInverse);let Oi=Ke.map.cameraPosition;Oi!==void 0&&Oi.setValue(U,Et.setFromMatrixPosition(N.matrixWorld)),Yt.logarithmicDepthBuffer&&Ke.setValue(U,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Lt.isMeshPhongMaterial||Lt.isMeshToonMaterial||Lt.isMeshLambertMaterial||Lt.isMeshBasicMaterial||Lt.isMeshStandardMaterial||Lt.isShaderMaterial)&&Ke.setValue(U,"isOrthographic",N.isOrthographicCamera===!0),_!==N&&(_=N,Qn=!0,Ys=!0)}if(_t.isSkinnedMesh){Ke.setOptional(U,_t,"bindMatrix"),Ke.setOptional(U,_t,"bindMatrixInverse");let Pn=_t.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Ke.setValue(U,"boneTexture",Pn.boneTexture,F))}_t.isBatchedMesh&&(Ke.setOptional(U,_t,"batchingTexture"),Ke.setValue(U,"batchingTexture",_t._matricesTexture,F),Ke.setOptional(U,_t,"batchingIdTexture"),Ke.setValue(U,"batchingIdTexture",_t._indirectTexture,F),Ke.setOptional(U,_t,"batchingColorTexture"),_t._colorsTexture!==null&&Ke.setValue(U,"batchingColorTexture",_t._colorsTexture,F));let cs=Ot.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0)&&ie.update(_t,Ot,fi),(Qn||Ie.receiveShadow!==_t.receiveShadow)&&(Ie.receiveShadow=_t.receiveShadow,Ke.setValue(U,"receiveShadow",_t.receiveShadow)),Lt.isMeshGouraudMaterial&&Lt.envMap!==null&&(Yn.envMap.value=Re,Yn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Lt.isMeshStandardMaterial&&Lt.envMap===null&&bt.environment!==null&&(Yn.envMapIntensity.value=bt.environmentIntensity),Qn&&(Ke.setValue(U,"toneMappingExposure",y.toneMappingExposure),Ie.needsLights&&xa(Yn,Ys),oe&&Lt.fog===!0&&rt.refreshFogUniforms(Yn,oe),rt.refreshMaterialUniforms(Yn,Lt,E,J,m.state.transmissionRenderTarget[N.id]),qr.upload(U,ma(Ie),Yn,F)),Lt.isShaderMaterial&&Lt.uniformsNeedUpdate===!0&&(qr.upload(U,ma(Ie),Yn,F),Lt.uniformsNeedUpdate=!1),Lt.isSpriteMaterial&&Ke.setValue(U,"center",_t.center),Ke.setValue(U,"modelViewMatrix",_t.modelViewMatrix),Ke.setValue(U,"normalMatrix",_t.normalMatrix),Ke.setValue(U,"modelMatrix",_t.matrixWorld),Lt.isShaderMaterial||Lt.isRawShaderMaterial){let Pn=Lt.uniformsGroups;for(let Oi=0,wn=Pn.length;Oi<wn;Oi++){let yr=Pn[Oi];dt.update(yr,fi),dt.bind(yr,fi)}}return fi}function xa(N,bt){N.ambientLightColor.needsUpdate=bt,N.lightProbe.needsUpdate=bt,N.directionalLights.needsUpdate=bt,N.directionalLightShadows.needsUpdate=bt,N.pointLights.needsUpdate=bt,N.pointLightShadows.needsUpdate=bt,N.spotLights.needsUpdate=bt,N.spotLightShadows.needsUpdate=bt,N.rectAreaLights.needsUpdate=bt,N.hemisphereLights.needsUpdate=bt}function va(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(N,bt,Ot){re.get(N.texture).__webglTexture=bt,re.get(N.depthTexture).__webglTexture=Ot;let Lt=re.get(N);Lt.__hasExternalTextures=!0,Lt.__autoAllocateDepthBuffer=Ot===void 0,Lt.__autoAllocateDepthBuffer||Rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,bt){let Ot=re.get(N);Ot.__webglFramebuffer=bt,Ot.__useDefaultFramebuffer=bt===void 0},this.setRenderTarget=function(N,bt=0,Ot=0){P=N,T=bt,R=Ot;let Lt=!0,_t=null,oe=!1,ye=!1;if(N){let Re=re.get(N);if(Re.__useDefaultFramebuffer!==void 0)Vt.bindFramebuffer(U.FRAMEBUFFER,null),Lt=!1;else if(Re.__webglFramebuffer===void 0)F.setupRenderTarget(N);else if(Re.__hasExternalTextures)F.rebindTextures(N,re.get(N.texture).__webglTexture,re.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ce=N.depthTexture;if(Re.__boundDepthTexture!==Ce){if(Ce!==null&&re.has(Ce)&&(N.width!==Ce.image.width||N.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(N)}}let ke=N.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ye=!0);let Ge=re.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ge[bt])?_t=Ge[bt][Ot]:_t=Ge[bt],oe=!0):N.samples>0&&F.useMultisampledRTT(N)===!1?_t=re.get(N).__webglMultisampledFramebuffer:Array.isArray(Ge)?_t=Ge[Ot]:_t=Ge,A.copy(N.viewport),$.copy(N.scissor),B=N.scissorTest}else A.copy(j).multiplyScalar(E).floor(),$.copy(St).multiplyScalar(E).floor(),B=Pt;if(Vt.bindFramebuffer(U.FRAMEBUFFER,_t)&&Lt&&Vt.drawBuffers(N,_t),Vt.viewport(A),Vt.scissor($),Vt.setScissorTest(B),oe){let Re=re.get(N.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Re.__webglTexture,Ot)}else if(ye){let Re=re.get(N.texture),ke=bt||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.__webglTexture,Ot||0,ke)}S=-1},this.readRenderTargetPixels=function(N,bt,Ot,Lt,_t,oe,ye){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ye!==void 0&&(Ae=Ae[ye]),Ae){Vt.bindFramebuffer(U.FRAMEBUFFER,Ae);try{let Re=N.texture,ke=Re.format,Ge=Re.type;if(!Yt.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}bt>=0&&bt<=N.width-Lt&&Ot>=0&&Ot<=N.height-_t&&U.readPixels(bt,Ot,Lt,_t,Ee.convert(ke),Ee.convert(Ge),oe)}finally{let Re=P!==null?re.get(P).__webglFramebuffer:null;Vt.bindFramebuffer(U.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(N,bt,Ot,Lt,_t,oe,ye){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ye!==void 0&&(Ae=Ae[ye]),Ae){let Re=N.texture,ke=Re.format,Ge=Re.type;if(!Yt.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(bt>=0&&bt<=N.width-Lt&&Ot>=0&&Ot<=N.height-_t){Vt.bindFramebuffer(U.FRAMEBUFFER,Ae);let Ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),U.readPixels(bt,Ot,Lt,_t,Ee.convert(ke),Ee.convert(Ge),0);let Qe=P!==null?re.get(P).__webglFramebuffer:null;Vt.bindFramebuffer(U.FRAMEBUFFER,Qe);let an=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await I0(U,an,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.deleteBuffer(Ce),U.deleteSync(an),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,bt=null,Ot=0){N.isTexture!==!0&&(Oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),bt=arguments[0]||null,N=arguments[1]);let Lt=Math.pow(2,-Ot),_t=Math.floor(N.image.width*Lt),oe=Math.floor(N.image.height*Lt),ye=bt!==null?bt.x:0,Ae=bt!==null?bt.y:0;F.setTexture2D(N,0),U.copyTexSubImage2D(U.TEXTURE_2D,Ot,0,0,ye,Ae,_t,oe),Vt.unbindTexture()},this.copyTextureToTexture=function(N,bt,Ot=null,Lt=null,_t=0){N.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture function signature has changed."),Lt=arguments[0]||null,N=arguments[1],bt=arguments[2],_t=arguments[3]||0,Ot=null);let oe,ye,Ae,Re,ke,Ge,Ce,Qe,an,gn=N.isCompressedTexture?N.mipmaps[_t]:N.image;Ot!==null?(oe=Ot.max.x-Ot.min.x,ye=Ot.max.y-Ot.min.y,Ae=Ot.isBox3?Ot.max.z-Ot.min.z:1,Re=Ot.min.x,ke=Ot.min.y,Ge=Ot.isBox3?Ot.min.z:0):(oe=gn.width,ye=gn.height,Ae=gn.depth||1,Re=0,ke=0,Ge=0),Lt!==null?(Ce=Lt.x,Qe=Lt.y,an=Lt.z):(Ce=0,Qe=0,an=0);let bn=Ee.convert(bt.format),qe=Ee.convert(bt.type),Ie;bt.isData3DTexture?(F.setTexture3D(bt,0),Ie=U.TEXTURE_3D):bt.isDataArrayTexture||bt.isCompressedArrayTexture?(F.setTexture2DArray(bt,0),Ie=U.TEXTURE_2D_ARRAY):(F.setTexture2D(bt,0),Ie=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,bt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,bt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,bt.unpackAlignment);let Ei=U.getParameter(U.UNPACK_ROW_LENGTH),sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),fi=U.getParameter(U.UNPACK_SKIP_PIXELS),ls=U.getParameter(U.UNPACK_SKIP_ROWS),Qn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,gn.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gn.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Re),U.pixelStorei(U.UNPACK_SKIP_ROWS,ke),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ge);let Ys=N.isDataArrayTexture||N.isData3DTexture,Ke=bt.isDataArrayTexture||bt.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let Yn=re.get(N),cs=re.get(bt),Pn=re.get(Yn.__renderTarget),Oi=re.get(cs.__renderTarget);Vt.bindFramebuffer(U.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let wn=0;wn<Ae;wn++)Ys&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,re.get(N).__webglTexture,_t,Ge+wn),N.isDepthTexture?(Ke&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,re.get(bt).__webglTexture,_t,an+wn),U.blitFramebuffer(Re,ke,oe,ye,Ce,Qe,oe,ye,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ke?U.copyTexSubImage3D(Ie,_t,Ce,Qe,an+wn,Re,ke,oe,ye):U.copyTexSubImage2D(Ie,_t,Ce,Qe,an+wn,Re,ke,oe,ye);Vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ke?N.isDataTexture||N.isData3DTexture?U.texSubImage3D(Ie,_t,Ce,Qe,an,oe,ye,Ae,bn,qe,gn.data):bt.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,_t,Ce,Qe,an,oe,ye,Ae,bn,gn.data):U.texSubImage3D(Ie,_t,Ce,Qe,an,oe,ye,Ae,bn,qe,gn):N.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_t,Ce,Qe,oe,ye,bn,qe,gn.data):N.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_t,Ce,Qe,gn.width,gn.height,bn,gn.data):U.texSubImage2D(U.TEXTURE_2D,_t,Ce,Qe,oe,ye,bn,qe,gn);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ei),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,fi),U.pixelStorei(U.UNPACK_SKIP_ROWS,ls),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qn),_t===0&&bt.generateMipmaps&&U.generateMipmap(Ie),Vt.unbindTexture()},this.copyTextureToTexture3D=function(N,bt,Ot=null,Lt=null,_t=0){return N.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Ot=arguments[0]||null,Lt=arguments[1]||null,N=arguments[2],bt=arguments[3],_t=arguments[4]||0),Oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,bt,Ot,Lt,_t)},this.initRenderTarget=function(N){re.get(N).__webglFramebuffer===void 0&&F.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?F.setTextureCube(N,0):N.isData3DTexture?F.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?F.setTexture2DArray(N,0):F.setTexture2D(N,0),Vt.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,Vt.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=en._getDrawingBufferColorSpace(t),e.unpackColorSpace=en._getUnpackColorSpace()}},no=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zs=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},cl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ai=new ut,Ko=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix4(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyNormalMatrix(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.transformDirection(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},jo=class extends ks{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fr,Lo=new ut,Br=new ut,Or=new ut,kr=new jt,Uo=new jt,Dd=new Ze,za=new ut,No=new ut,Ha=new ut,$f=new jt,wc=new jt,Zf=new jt,hl=class extends An{constructor(t=new jo){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new Je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cl(e,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Ko(n,3,0,!1)),Fr.setAttribute("uv",new Ko(n,2,3,!1))}this.geometry=Fr,this.material=t,this.center=new jt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),Dd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-Or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Va(za.set(-.5,-.5,0),Or,o,Br,s,r),Va(No.set(.5,-.5,0),Or,o,Br,s,r),Va(Ha.set(.5,.5,0),Or,o,Br,s,r),$f.set(0,0),wc.set(1,0),Zf.set(1,1);let a=t.ray.intersectTriangle(za,No,Ha,!1,Lo);if(a===null&&(Va(No.set(-.5,.5,0),Or,o,Br,s,r),wc.set(0,1),a=t.ray.intersectTriangle(za,Ha,No,!1,Lo),a===null))return;let l=t.ray.origin.distanceTo(Lo);l<t.near||l>t.far||e.push({distance:l,point:Lo.clone(),uv:Ls.getInterpolation(Lo,za,No,Ha,$f,wc,Zf,new jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Va(i,t,e,n,s,r){kr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Uo.x=r*kr.x-s*kr.y,Uo.y=s*kr.x+r*kr.y):Uo.copy(kr),i.copy(t),i.x+=Uo.x,i.y+=Uo.y,i.applyMatrix4(Dd)}var Ga=new ut,Jf=new ut,ul=class extends An{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Ga.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Ga);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ga.setFromMatrixPosition(t.matrixWorld),Jf.setFromMatrixPosition(this.matrixWorld);let n=Ga.distanceTo(Jf)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var Rh=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=bi,h=bi,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bs=class extends mn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new Ze,Kf=new Ze,Wa=[],jf=new _s,Ev=new Ze,Fo=new We,Bo=new Ms,ni=class extends We{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ev)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _s),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),jf.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),Bo.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(n),t.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),Kf.multiplyMatrices(n,zr),Fo.matrixWorld=Kf,Fo.raycast(t,Wa);for(let o=0,a=Wa.length;o<a;o++){let l=Wa[o];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rh(new Float32Array(s*this.count),s,this.count,ou,Qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var mi=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new jt:new ut);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new ut,s=[],r=[],o=[],a=new ut,l=new Ze;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new ut)}r[0]=new ut,o[0]=new ut;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Zn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Zn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qo=class extends Pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ch=class extends Qo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xa=new ut,Sc=new du,Ec=new du,Tc=new du,Ih=class extends Pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ut){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xa.subVectors(s[0],s[1]).add(s[0]),c=Xa);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Sc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,g),Ec.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,g),Tc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ec.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Tc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Sc.calc(l),Ec.calc(l),Tc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Tv(i,t){let e=1-i;return e*e*t}function Av(i,t){return 2*(1-i)*i*t}function Rv(i,t){return i*i*t}function Go(i,t,e,n){return Tv(i,t)+Av(i,e)+Rv(i,n)}function Cv(i,t){let e=1-i;return e*e*e*t}function Iv(i,t){let e=1-i;return 3*e*e*i*t}function Pv(i,t){return 3*(1-i)*i*i*t}function Dv(i,t){return i*i*i*t}function Wo(i,t,e,n,s){return Cv(i,t)+Iv(i,e)+Pv(i,n)+Dv(i,s)}var fl=class extends Pi{constructor(t=new jt,e=new jt,n=new jt,s=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(t,s.x,r.x,o.x,a.x),Wo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ph=class extends Pi{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(t,s.x,r.x,o.x,a.x),Wo(t,s.y,r.y,o.y,a.y),Wo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Pi{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dh=class extends Pi{constructor(t=new ut,e=new ut){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Pi{constructor(t=new jt,e=new jt,n=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Go(t,s.x,r.x,o.x),Go(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lh=class extends Pi{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Go(t,s.x,r.x,o.x),Go(t,s.y,r.y,o.y),Go(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Qf(a,l.x,c.x,h.x,d.x),Qf(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new jt().fromArray(s))}return this}},Uh=Object.freeze({__proto__:null,ArcCurve:Ch,CatmullRomCurve3:Ih,CubicBezierCurve:fl,CubicBezierCurve3:Ph,EllipseCurve:Qo,LineCurve:dl,LineCurve3:Dh,QuadraticBezierCurve:pl,QuadraticBezierCurve3:Lh,SplineCurve:ml}),Nh=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Uh[s.type]().fromJSON(s))}return this}},gl=class extends Nh{constructor(t){super(),this.type="Path",this.currentPoint=new jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new dl(this.currentPoint.clone(),new jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pl(this.currentPoint.clone(),new jt(t,e),new jt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new fl(this.currentPoint.clone(),new jt(t,e),new jt(n,s),new jt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ml(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Qo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Hs=class i extends Je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ut,h=new jt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ln=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],g=n/2,m=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(f,2));function b(){let y=new ut,I=new ut,T=0,R=(e-t)/n;for(let P=0;P<=r;P++){let S=[],_=P/r,A=_*(e-t)+t;for(let $=0;$<=s;$++){let B=$/s,Z=B*l+a,H=Math.sin(Z),D=Math.cos(Z);I.x=A*H,I.y=-_*n+g,I.z=A*D,d.push(I.x,I.y,I.z),y.set(H,R,D).normalize(),u.push(y.x,y.y,y.z),f.push(B,1-_),S.push(p++)}v.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let _=v[S][P],A=v[S+1][P],$=v[S+1][P+1],B=v[S][P+1];(t>0||S!==0)&&(h.push(_,A,B),T+=3),(e>0||S!==r-1)&&(h.push(A,$,B),T+=3)}c.addGroup(m,T,0),m+=T}function M(y){let I=p,T=new jt,R=new ut,P=0,S=y===!0?t:e,_=y===!0?1:-1;for(let $=1;$<=s;$++)d.push(0,g*_,0),u.push(0,_,0),f.push(.5,.5),p++;let A=p;for(let $=0;$<=s;$++){let Z=$/s*l+a,H=Math.cos(Z),D=Math.sin(Z);R.x=S*D,R.y=g*_,R.z=S*H,d.push(R.x,R.y,R.z),u.push(0,_,0),T.x=H*.5+.5,T.y=D*.5*_+.5,f.push(T.x,T.y),p++}for(let $=0;$<s;$++){let B=I+$,Z=A+$;y===!0?h.push(Z,Z+1,B):h.push(Z+1,Z,B),P+=3}c.addGroup(m,P,y===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xl=class i extends Je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new ut,y=new ut,I=new ut;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],y),f(e[T+2],I),l(M,y,I,b)}function l(b,M,y,I){let T=I+1,R=[];for(let P=0;P<=T;P++){R[P]=[];let S=b.clone().lerp(y,P/T),_=M.clone().lerp(y,P/T),A=T-P;for(let $=0;$<=A;$++)$===0&&P===T?R[P][$]=S:R[P][$]=S.clone().lerp(_,$/A)}for(let P=0;P<T;P++)for(let S=0;S<2*(T-P)-1;S++){let _=Math.floor(S/2);S%2===0?(u(R[P][_+1]),u(R[P+1][_]),u(R[P][_])):(u(R[P][_+1]),u(R[P+1][_+1]),u(R[P+1][_]))}}function c(b){let M=new ut;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(b),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let b=new ut;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let y=g(b)/2/Math.PI+.5,I=m(b)/Math.PI+.5;o.push(y,1-I)}p(),d()}function d(){for(let b=0;b<o.length;b+=6){let M=o[b+0],y=o[b+2],I=o[b+4],T=Math.max(M,y,I),R=Math.min(M,y,I);T>.9&&R<.1&&(M<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,M){let y=b*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let b=new ut,M=new ut,y=new ut,I=new ut,T=new jt,R=new jt,P=new jt;for(let S=0,_=0;S<r.length;S+=9,_+=6){b.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),T.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),P.set(o[_+4],o[_+5]),I.copy(b).add(M).add(y).divideScalar(3);let A=g(I);v(T,_+0,b,A),v(R,_+2,M,A),v(P,_+4,y,A)}}function v(b,M,y,I){I<0&&b.x===1&&(o[M]=b.x-1),y.x===0&&y.z===0&&(o[M]=I/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},io=class i extends xl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Di=class extends gl{constructor(t){super(t),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gl().fromJSON(s))}return this}},Lv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ld(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=Ov(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)d=i[p],u=i[p+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return ta(r,o,e,a,l,f,0),o}};function Ld(i,t,e,n,s){let r,o;if(s===Zv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=td(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=td(r,i[r],i[r+1],o);return o&&Rl(o,o.next)&&(na(o),o=o.next),o}function or(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rl(e,e.next)||Cn(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Gv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Nv(i,n,s,r):Uv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Fv(or(i),t,e),ta(i,t,e,n,s,r,2)):o===2&&Bv(i,t,e,n,s,r):ta(or(i),t,e,n,s,r,1);break}}}function Uv(i){let t=i.prev,e=i,n=i.next;if(Cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Vr(s,a,r,l,o,c,p.x,p.y)&&Cn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Nv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Cn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<d?h<u?h:u:d<u?d:u,v=a>l?a>c?a:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,m=Fh(f,p,t,e,n),b=Fh(v,g,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=m&&y&&y.z<=b;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Vr(a,h,l,d,c,u,M.x,M.y)&&Cn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Vr(a,h,l,d,c,u,y.x,y.y)&&Cn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Vr(a,h,l,d,c,u,M.x,M.y)&&Cn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Vr(a,h,l,d,c,u,y.x,y.y)&&Cn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Rl(s,r)&&Ud(s,n,n.next,r)&&ea(s,r)&&ea(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),na(n),na(n.next),n=i=r),n=n.next}while(n!==i);return or(n)}function Bv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qv(o,a)){let l=Nd(o,a);o=or(o,o.next),l=or(l,l.next),ta(o,t,e,n,s,r,0),ta(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ov(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ld(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Xv(c));for(s.sort(kv),r=0;r<s.length;r++)e=zv(s[r],e);return e}function kv(i,t){return i.x-t.x}function zv(i,t){let e=Hv(i,t);if(!e)return t;let n=Nd(e,i);return or(n,n.next),or(e,e.next)}function Hv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Vr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),ea(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Vv(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Vv(i,t){return Cn(i.prev,i,t.prev)<0&&Cn(t.next,i,i.next)<0}function Gv(i,t,e,n){let s=i;do s.z===0&&(s.z=Fh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wv(s)}function Wv(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Fh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yv(i,t)&&(ea(i,t)&&ea(t,i)&&$v(i,t)&&(Cn(i.prev,i,t.prev)||Cn(i,t.prev,t))||Rl(i,t)&&Cn(i.prev,i,i.next)>0&&Cn(t.prev,t,t.next)>0)}function Cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rl(i,t){return i.x===t.x&&i.y===t.y}function Ud(i,t,e,n){let s=Ya(Cn(i,t,e)),r=Ya(Cn(i,t,n)),o=Ya(Cn(e,n,i)),a=Ya(Cn(e,n,t));return!!(s!==r&&o!==a||s===0&&qa(i,e,t)||r===0&&qa(i,n,t)||o===0&&qa(e,i,n)||a===0&&qa(e,t,n))}function qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function Yv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ud(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return Cn(i.prev,i,i.next)<0?Cn(i,t,i.next)>=0&&Cn(i,i.prev,t)>=0:Cn(i,t,i.prev)<0||Cn(i,i.next,t)<0}function $v(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nd(i,t){let e=new Bh(i.i,i.x,i.y),n=new Bh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function td(i,t,e,n){let s=new Bh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ed(t),nd(n,t);let o=t.length;e.forEach(ed);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,nd(n,e[l]);let a=Lv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ed(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vl=class i extends Je{constructor(t=new Di([new jt(.5,.5),new jt(-.5,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Jv,M,y=!1,I,T,R,P;m&&(M=m.getSpacedPoints(h),y=!0,u=!1,I=m.computeFrenetFrames(h,!1),T=new ut,R=new ut,P=new ut),u||(g=0,f=0,p=0,v=0);let S=a.extractPoints(c),_=S.shape,A=S.holes;if(!Us.isClockWise(_)){_=_.reverse();for(let ft=0,pt=A.length;ft<pt;ft++){let U=A[ft];Us.isClockWise(U)&&(A[ft]=U.reverse())}}let B=Us.triangulateShape(_,A),Z=_;for(let ft=0,pt=A.length;ft<pt;ft++){let U=A[ft];_=_.concat(U)}function H(ft,pt,U){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(pt,U)}let D=_.length,J=B.length;function E(ft,pt,U){let kt,Rt,Yt,Vt=ft.x-pt.x,le=ft.y-pt.y,re=U.x-ft.x,F=U.y-ft.y,w=Vt*Vt+le*le,mt=Vt*F-le*re;if(Math.abs(mt)>Number.EPSILON){let Tt=Math.sqrt(w),wt=Math.sqrt(re*re+F*F),Mt=pt.x-le/Tt,te=pt.y+Vt/Tt,rt=U.x-F/wt,vt=U.y+re/wt,zt=((rt-Mt)*F-(vt-te)*re)/(Vt*F-le*re);kt=Mt+Vt*zt-ft.x,Rt=te+le*zt-ft.y;let yt=kt*kt+Rt*Rt;if(yt<=2)return new jt(kt,Rt);Yt=Math.sqrt(yt/2)}else{let Tt=!1;Vt>Number.EPSILON?re>Number.EPSILON&&(Tt=!0):Vt<-Number.EPSILON?re<-Number.EPSILON&&(Tt=!0):Math.sign(le)===Math.sign(F)&&(Tt=!0),Tt?(kt=-le,Rt=Vt,Yt=Math.sqrt(w)):(kt=Vt,Rt=le,Yt=Math.sqrt(w/2))}return new jt(kt/Yt,Rt/Yt)}let q=[];for(let ft=0,pt=Z.length,U=pt-1,kt=ft+1;ft<pt;ft++,U++,kt++)U===pt&&(U=0),kt===pt&&(kt=0),q[ft]=E(Z[ft],Z[U],Z[kt]);let Q=[],j,St=q.concat();for(let ft=0,pt=A.length;ft<pt;ft++){let U=A[ft];j=[];for(let kt=0,Rt=U.length,Yt=Rt-1,Vt=kt+1;kt<Rt;kt++,Yt++,Vt++)Yt===Rt&&(Yt=0),Vt===Rt&&(Vt=0),j[kt]=E(U[kt],U[Yt],U[Vt]);Q.push(j),St=St.concat(j)}for(let ft=0;ft<g;ft++){let pt=ft/g,U=f*Math.cos(pt*Math.PI/2),kt=p*Math.sin(pt*Math.PI/2)+v;for(let Rt=0,Yt=Z.length;Rt<Yt;Rt++){let Vt=H(Z[Rt],q[Rt],kt);G(Vt.x,Vt.y,-U)}for(let Rt=0,Yt=A.length;Rt<Yt;Rt++){let Vt=A[Rt];j=Q[Rt];for(let le=0,re=Vt.length;le<re;le++){let F=H(Vt[le],j[le],kt);G(F.x,F.y,-U)}}}let Pt=p+v;for(let ft=0;ft<D;ft++){let pt=u?H(_[ft],St[ft],Pt):_[ft];y?(R.copy(I.normals[0]).multiplyScalar(pt.x),T.copy(I.binormals[0]).multiplyScalar(pt.y),P.copy(M[0]).add(R).add(T),G(P.x,P.y,P.z)):G(pt.x,pt.y,0)}for(let ft=1;ft<=h;ft++)for(let pt=0;pt<D;pt++){let U=u?H(_[pt],St[pt],Pt):_[pt];y?(R.copy(I.normals[ft]).multiplyScalar(U.x),T.copy(I.binormals[ft]).multiplyScalar(U.y),P.copy(M[ft]).add(R).add(T),G(P.x,P.y,P.z)):G(U.x,U.y,d/h*ft)}for(let ft=g-1;ft>=0;ft--){let pt=ft/g,U=f*Math.cos(pt*Math.PI/2),kt=p*Math.sin(pt*Math.PI/2)+v;for(let Rt=0,Yt=Z.length;Rt<Yt;Rt++){let Vt=H(Z[Rt],q[Rt],kt);G(Vt.x,Vt.y,d+U)}for(let Rt=0,Yt=A.length;Rt<Yt;Rt++){let Vt=A[Rt];j=Q[Rt];for(let le=0,re=Vt.length;le<re;le++){let F=H(Vt[le],j[le],kt);y?G(F.x,F.y+M[h-1].y,M[h-1].x+U):G(F.x,F.y,d+U)}}}ht(),z();function ht(){let ft=s.length/3;if(u){let pt=0,U=D*pt;for(let kt=0;kt<J;kt++){let Rt=B[kt];ct(Rt[2]+U,Rt[1]+U,Rt[0]+U)}pt=h+g*2,U=D*pt;for(let kt=0;kt<J;kt++){let Rt=B[kt];ct(Rt[0]+U,Rt[1]+U,Rt[2]+U)}}else{for(let pt=0;pt<J;pt++){let U=B[pt];ct(U[2],U[1],U[0])}for(let pt=0;pt<J;pt++){let U=B[pt];ct(U[0]+D*h,U[1]+D*h,U[2]+D*h)}}n.addGroup(ft,s.length/3-ft,0)}function z(){let ft=s.length/3,pt=0;at(Z,pt),pt+=Z.length;for(let U=0,kt=A.length;U<kt;U++){let Rt=A[U];at(Rt,pt),pt+=Rt.length}n.addGroup(ft,s.length/3-ft,1)}function at(ft,pt){let U=ft.length;for(;--U>=0;){let kt=U,Rt=U-1;Rt<0&&(Rt=ft.length-1);for(let Yt=0,Vt=h+g*2;Yt<Vt;Yt++){let le=D*Yt,re=D*(Yt+1),F=pt+kt+le,w=pt+Rt+le,mt=pt+Rt+re,Tt=pt+kt+re;Et(F,w,mt,Tt)}}}function G(ft,pt,U){l.push(ft),l.push(pt),l.push(U)}function ct(ft,pt,U){C(ft),C(pt),C(U);let kt=s.length/3,Rt=b.generateTopUV(n,s,kt-3,kt-2,kt-1);xt(Rt[0]),xt(Rt[1]),xt(Rt[2])}function Et(ft,pt,U,kt){C(ft),C(pt),C(kt),C(pt),C(U),C(kt);let Rt=s.length/3,Yt=b.generateSideWallUV(n,s,Rt-6,Rt-3,Rt-2,Rt-1);xt(Yt[0]),xt(Yt[1]),xt(Yt[3]),xt(Yt[1]),xt(Yt[2]),xt(Yt[3])}function C(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function xt(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Kv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Uh[s.type]().fromJSON(s)),new i(n,t.options)}},Jv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new jt(r,o),new jt(a,l),new jt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new jt(o,1-l),new jt(c,1-d),new jt(u,1-p),new jt(v,1-m)]:[new jt(a,1-l),new jt(h,1-d),new jt(f,1-p),new jt(g,1-m)]}};function Kv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ar=class i extends xl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var lr=class i extends Je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new ut,p=new jt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let b=m+g,M=b,y=b+n+1,I=b+n+2,T=b+1;a.push(M,y,T),a.push(y,I,T)}}this.setIndex(a),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ws=class i extends Je{constructor(t=new Di([new jt(0,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;Us.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];Us.isClockWise(b)===!0&&(p[g]=b.reverse())}let v=Us.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,m=v.length;g<m;g++){let b=v[g],M=b[0]+d,y=b[1]+d,I=b[2]+d;n.push(M,y,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return jv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function jv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Vs=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new ut,u=new ut,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let T=I/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(T+y,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let M=h[m][b+1],y=h[m][b],I=h[m+1][b],T=h[m+1][b+1];(m!==0||o>0)&&f.push(M,y,T),(m!==n-1||l<Math.PI)&&f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yl=class extends xn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},cn=class extends ks{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Md,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function $a(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var so=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oh=class extends so{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ku,endingEnd:Ku}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ju:r=t,a=2*e-n;break;case Qu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ju:o=t,l=2*n-e;break;case Qu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-f)*g+(1.5+f)*v+.5*p,y=f*g-f*v;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+b*o[c+I]+M*o[l+I]+y*o[d+I];return r}},kh=class extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},zh=class extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$a(e,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$a(t.times,Array),values:$a(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case tl:e=this.InterpolantFactoryMethodDiscrete;break;case uh:e=this.InterpolantFactoryMethodLinear;break;case Jl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tl;case this.InterpolantFactoryMethodLinear:return uh;case this.InterpolantFactoryMethodSmooth:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Qv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=uh;var cr=class extends qi{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=tl;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hh=class extends qi{};Hh.prototype.ValueTypeName="color";var Vh=class extends qi{};Vh.prototype.ValueTypeName="number";var Gh=class extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ns.slerpFlat(r,0,o,c-a,o,c,l);return r}},_l=class extends qi{InterpolantFactoryMethodLinear(t){return new Gh(this.times,this.values,this.getValueSize(),t)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends qi{constructor(t,e,n){super(t,e,n)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=tl;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wh=class extends qi{};Wh.prototype.ValueTypeName="vector";var id={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Xh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},ty=new Xh,ia=class{constructor(t){this.manager=t!==void 0?t:ty,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var qh=class extends ia{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=id.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=$o("img");function l(){h(),id.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ml=class extends ia{constructor(t){super(t)}load(t,e,n,s){let r=new Vn,o=new qh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},bl=class extends An{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new be(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ro=class extends bl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ac=new Ze,sd=new ut,rd=new ut,Yh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(sd),rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rd),e.updateMatrixWorld(),Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $h=class extends Yh{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new $h}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=od(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=od();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function od(){return performance.now()}var pu="\\[\\]\\.:\\/",ey=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",ny="[^"+pu.replace("\\.","")+"]",iy=/((?:WC+[\/:])*)/.source.replace("WC",mu),sy=/(WCOD+)?/.source.replace("WCOD",ny),ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),ay=new RegExp("^"+iy+sy+ry+oy+"$"),ly=["material","materials","bones","map"],Zh=class{constructor(t,e,n){let s=n||Sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Sn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ey,"")}static parseTrackName(t){let e=ay.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ly.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sn.Composite=Zh;Sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Sn.prototype.GetterByBindingType=[Sn.prototype._getValue_direct,Sn.prototype._getValue_array,Sn.prototype._getValue_arrayElement,Sn.prototype._getValue_toArray];Sn.prototype.SetterByBindingTypeAndVersioning=[[Sn.prototype._setValue_direct,Sn.prototype._setValue_direct_setNeedsUpdate,Sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_array,Sn.prototype._setValue_array_setNeedsUpdate,Sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_arrayElement,Sn.prototype._setValue_arrayElement_setNeedsUpdate,Sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_fromArray,Sn.prototype._setValue_fromArray_setNeedsUpdate,Sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W_=new Float32Array(1);var ad=new Ze,Sl=class{constructor(t,e,n=0,s=1/0){this.ray=new sl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ad.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ad),this}intersectObject(t,e=!0,n=[]){return Jh(t,this,n,e),n.sort(ld),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Jh(t[s],this,n,e);return n.sort(ld),n}};function ld(i,t){return i.distance-t.distance}function Jh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Jh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Cl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cy=new ss(-1,1,1,-1,0,1),gu=class extends Je{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}},hy=new gu,Ws=class{constructor(t){this._mesh=new We(hy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var uo=class extends wi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof xn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gs.clone(t.uniforms),this.material=new xn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ws(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var sa=class extends wi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Il=class extends wi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Pl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new jt);this._width=n.width,this._height=n.height,e=new In(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ii}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uo(Cl),this.copyPass.material.blending=ts,this.clock=new wl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sa!==void 0&&(o instanceof sa?n=!0:o instanceof Il&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new jt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dl=class extends wi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new be}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Fd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fo=class i extends wi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new jt(t.x,t.y):new jt(256,256),this.clearColor=new be(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new In(r,o,{type:ii}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new In(r,o,{type:ii});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new In(r,o,{type:ii});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Fd;this.highPassUniforms=Gs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new jt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ut(1,1,1),new ut(1,1,1),new ut(1,1,1),new ut(1,1,1),new ut(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Cl;this.copyUniforms=Gs.clone(h.uniforms),this.blendMaterial=new xn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Fs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new be,this.oldClearAlpha=1,this.basic=new On,this.fsQuad=new Ws(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new jt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new xn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new jt(.5,.5)},direction:{value:new jt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new xn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};fo.BlurDirectionX=new jt(1,0);fo.BlurDirectionY=new jt(0,1);var Bd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ll=class extends wi{constructor(){super();let t=Bd;this.uniforms=Gs.clone(t.uniforms),this.material=new yl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ws(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},en.getTransfer(this._outputColorSpace)===hn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===eu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Xn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Je,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Od(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let p=Od(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Od(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new mn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);a.setComponent(u+d,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ra(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,M=a.length;b<M;b++){let y=a[b],I=i.attributes[y];l[y]=new I.constructor(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let T=i.morphAttributes[y];T&&(c[y]||(c[y]=[]),T.forEach((R,P)=>{let S=new R.array.constructor(R.count*R.itemSize);c[y][P]=new R.constructor(S,R.itemSize,R.normalized)}))}let f=t*.5,p=Math.log10(1/t),v=Math.pow(10,p),g=f*v;for(let b=0;b<r;b++){let M=n?n.getX(b):b,y="";for(let I=0,T=a.length;I<T;I++){let R=a[I],P=i.getAttribute(R),S=P.itemSize;for(let _=0;_<S;_++)y+=`${~~(P[d[_]](M)*v+g)},`}if(y in e)h.push(e[y]);else{for(let I=0,T=a.length;I<T;I++){let R=a[I],P=i.getAttribute(R),S=i.morphAttributes[R],_=P.itemSize,A=l[R],$=c[R];for(let B=0;B<_;B++){let Z=d[B],H=u[B];if(A[H](o,P[Z](M)),S)for(let D=0,J=S.length;D<J;D++)$[D][H](o,S[D][Z](M))}}e[y]=o,h.push(o),o++}}let m=i.clone();for(let b in i.attributes){let M=l[b];if(m.setAttribute(b,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),b in c)for(let y=0;y<c[b].length;y++){let I=c[b][y];m.morphAttributes[b][y]=new I.constructor(I.array.slice(0,o*I.itemSize),I.itemSize,I.normalized)}}return m.setIndex(h),m}function nn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var po=(i,t=2)=>Math.round(i*10**t)/10**t;function qn(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l?Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)):0;return Math.hypot(i-e-o*c,t-n-a*c)}function rs(i,t){let e=[...i].sort((y,I)=>y[0]-I[0]||y[1]-I[1]),n=(y,I,T)=>(I[0]-y[0])*(T[1]-y[1])-(I[1]-y[1])*(T[0]-y[0]),s=[],r=[];for(let y of e){for(;s.length>=2&&n(s[s.length-2],s[s.length-1],y)<=0;)s.pop();s.push(y)}for(let y of e.reverse()){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],y)<=0;)r.pop();r.push(y)}let o=s.slice(0,-1).concat(r.slice(0,-1)),a=null;for(let y=0;y<o.length;y++){let I=o[y],T=o[(y+1)%o.length],R=Math.hypot(T[0]-I[0],T[1]-I[1]);if(R<1e-6)continue;let P=(T[0]-I[0])/R,S=(T[1]-I[1])/R,_=1e9,A=-1e9,$=1e9,B=-1e9;for(let[H,D]of o){let J=H*P+D*S,E=-H*S+D*P;J<_&&(_=J),J>A&&(A=J),E<$&&($=E),E>B&&(B=E)}let Z=(A-_)*(B-$);(!a||Z<a.A)&&(a={A:Z,ux:P,uy:S,s0:_,s1:A,t0:$,t1:B})}if(!a)return null;let{ux:l,uy:c,s0:h,s1:d,t0:u,t1:f}=a,p=d-h,v=f-u,g=(h+d)/2,m=(u+f)/2,b=g*l-m*c,M=g*c+m*l;return p<v&&([l,c]=[-c,l],[p,v]=[v,p]),p<.5||v<.5?null:{c:[po(b),po(M)],u:[po(l,4),po(c,4)],a:po(p/2),b:po(v/2),fill:t/Math.max(1,p*v)}}var si=class{constructor(t){this.half=t,this.n=Math.ceil(2*t),this.d=new Uint8Array(this.n*this.n)}at(t,e){let n=Math.floor(t+this.half),s=Math.floor(e+this.half);return n>=0&&s>=0&&n<this.n&&s<this.n?this.d[s*this.n+n]:0}fill(t){let{n:e,half:n,d:s}=this,r=1e9,o=-1e9;for(let a of t)for(let l of a)l[1]<r&&(r=l[1]),l[1]>o&&(o=l[1]);for(let a=Math.max(0,Math.floor(r+n));a<=Math.min(e-1,Math.floor(o+n));a++){let l=a-n+.5,c=[];for(let h of t)for(let d=0;d<h.length;d++){let u=h[d],f=h[(d+1)%h.length];u[1]>l!=f[1]>l&&c.push(u[0]+(l-u[1])/(f[1]-u[1])*(f[0]-u[0]))}c.sort((h,d)=>h-d);for(let h=0;h+1<c.length;h+=2)for(let d=Math.max(0,Math.round(c[h]+n));d<Math.min(e,Math.round(c[h+1]+n));d++)s[a*e+d]=1}}stroke(t,e,n=!1){let{n:s,half:r,d:o}=this,a=n?t.length:t.length-1;for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%t.length],d=Math.max(1,Math.ceil(Math.hypot(h[0]-c[0],h[1]-c[1])/8));for(let u=0;u<d;u++){let f=c[0]+(h[0]-c[0])*u/d,p=c[1]+(h[1]-c[1])*u/d,v=c[0]+(h[0]-c[0])*(u+1)/d,g=c[1]+(h[1]-c[1])*(u+1)/d,m=Math.max(0,Math.floor(Math.min(f,v)-e+r)),b=Math.min(s-1,Math.floor(Math.max(f,v)+e+r)),M=Math.max(0,Math.floor(Math.min(p,g)-e+r)),y=Math.min(s-1,Math.floor(Math.max(p,g)+e+r));for(let I=M;I<=y;I++)for(let T=m;T<=b;T++)!o[I*s+T]&&qn(T-r+.5,I-r+.5,f,p,v,g)<=e&&(o[I*s+T]=1)}}}};var mo=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Yi=(i,t,e)=>i+(t-i)*e,zd=i=>[i>>16&255,i>>8&255,i&255],kn=(i,t=1)=>`rgba(${zd(i).join(",")},${t})`;function kd(i){let t=nn(i),e=256,n=new Float32Array(e*e);for(let o=0;o<n.length;o++)n[o]=t();let s=(o,a)=>n[(a&255)<<8|o&255],r=(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,d=a-c,u=h*h*(3-2*h),f=d*d*(3-2*d);return Yi(Yi(s(l,c),s(l+1,c),u),Yi(s(l,c+1),s(l+1,c+1),u),f)};return(o,a,l=4)=>{let c=0,h=.5,d=0;for(let u=0;u<l;u++)c+=r(o,a)*h,d+=h,o*=2.03,a*=2.03,h*=.5;return c/d}}var uy={apocalypse:{sun:15786672,sunPower:3.6,sunDir:[-.45,.66,.42],skyLight:11186320,groundLight:3814698,ambient:2.1,fog:9277807,fogDensity:.0012,exposure:1.25,ground:[6051655,8024665,9537636,2762274],woodFloor:3815215,pitch:6772794,play:6112822,trail:5524797,trailEdge:2499357,road:3355442,roadEdge:1776152,main:3815992,mainEdge:1907738,water:4155938,waterRim:10935356,waterGlow:5213978,wall:[9407616,8025964,10130564,7104348,8747626],roof:[3815734,5913900,4473404,3026219,5064248],trunk:2827810,leaf:[5065260,5919282,4144424],accent:[6965802],accentShare:.1,glow:16742954,bloom:.45,detail:{grass:["ash",11],wood:["mud",10],trail:["cracked",7],road:["asphalt",13]}}};function fy(i,t,e,n,s={}){let r=n,o=i.half,a=r/(2*o),l=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=E=>(E+o)*a,d=E=>(o-E)*a,u=kd(11),f=kd(29),p=nn(5),v=e==="apocalypse";{let q=c.createImageData(1024,1024),Q=t.ground.map(zd);for(let St=0;St<1024;St++)for(let Pt=0;Pt<1024;Pt++){let ht=u(Pt/90,St/90,5),z=f(Pt/28,St/28,4),at=f(Pt/260+9,St/260+3,3),G=Math.min(1,Math.max(0,(ht-.3)*2.2)),ct=G<.5?Q[0].map((ft,pt)=>Yi(ft,Q[1][pt],G*2)):Q[1].map((ft,pt)=>Yi(ft,Q[2][pt],(G-.5)*2)),Et=Math.min(1,Math.max(0,(at-(v?.5:.58))*6));ct=ct.map((ft,pt)=>Yi(ft,Q[3][pt],Et*(v?.85:.55)));let C=.86+z*.28,xt=(St*1024+Pt)*4;q.data[xt]=ct[0]*C,q.data[xt+1]=ct[1]*C,q.data[xt+2]=ct[2]*C,q.data[xt+3]=255}let j=document.createElement("canvas");j.width=j.height=1024,j.getContext("2d").putImageData(q,0,0),c.imageSmoothingQuality="high",c.drawImage(j,0,0,r,r)}let g=E=>{c.beginPath();for(let q of E)for(let Q of q)Q.forEach(([j,St],Pt)=>Pt?c.lineTo(h(j),d(St)):c.moveTo(h(j),d(St))),c.closePath()},m=(E,q)=>{let Q=Math.max(2,E),j=Math.ceil(r/Q),St=document.createElement("canvas");St.width=St.height=j;let Pt=St.getContext("2d");Pt.scale(1/Q,1/Q);let ht=[c.beginPath,c.moveTo,c.lineTo,c.closePath];q(Pt),c.imageSmoothingEnabled=!0,c.drawImage(St,0,0,r,r)},b=(E,q)=>{E.beginPath();for(let Q of q)for(let j of Q)j.forEach(([St,Pt],ht)=>ht?E.lineTo(h(St),d(Pt)):E.moveTo(h(St),d(Pt))),E.closePath()};{let E=v?[1841686,8024400,2762272,9077864]:[8824906,3103274,11124060,4091440];for(let Q=0;Q<9e4;Q++){let j=p()*r,St=p()*r,Pt=(.25+p()*.5)*a;c.strokeStyle=kn(E[Math.floor(p()*E.length)],.28+p()*.3),c.lineWidth=.09*a,c.beginPath(),c.moveTo(j,St),c.lineTo(j+(p()-.5)*Pt,St-Pt),c.stroke()}let q=v?[]:[15919824,15254090,11832024,14711402];for(let Q=0;Q<(v?0:420);Q++){let j=p()*r,St=p()*r,Pt=q[Math.floor(p()*q.length)];if(!(u(j/300,St/300,2)<.5))for(let ht=0;ht<26;ht++)c.fillStyle=kn(Pt,.5+p()*.4),c.beginPath(),c.arc(j+(p()-.5)*7*a,St+(p()-.5)*7*a,(.09+p()*.1)*a,0,7),c.fill()}}m(10,E=>{b(E,i.wood),E.fillStyle=kn(t.woodFloor,.78),E.fill("evenodd")});for(let E of i.lawns){let q=E.k==="pitch"?t.pitch:E.k==="play"?t.play:t.ground[2];if(m(4,Q=>{b(Q,[E.p]),Q.fillStyle=kn(q,E.k==="lawn"?.45:.95),Q.fill("evenodd")}),E.k==="pitch"){c.save(),g([E.p]),c.clip("evenodd"),c.fillStyle=kn(v?0:16777215,.05);for(let Q=-r;Q<r*2;Q+=14*a)c.save(),c.translate(Q,0),c.rotate(.5),c.fillRect(0,-r,7*a,r*3),c.restore();c.restore(),c.strokeStyle=kn(v?9077350:15787720,v?.35:.6),c.lineWidth=.5*a,g([E.p]),c.stroke()}}m(8,E=>{E.fillStyle="rgba(0,0,0,0.55)",E.strokeStyle="rgba(0,0,0,0.5)",E.lineWidth=5*a,b(E,i.walls.map(q=>[q.p])),E.fill(),E.stroke()});let M=document.createElement("canvas");M.width=M.height=r;let y=M.getContext("2d");y.lineCap=y.lineJoin=c.lineCap=c.lineJoin="round";let I=(E,q)=>{E.beginPath(),q.p.forEach(([Q,j],St)=>St?E.lineTo(h(Q),d(j)):E.moveTo(h(Q),d(j)))},T=(E,q,Q=0)=>{for(let j of q)E.lineWidth=Math.max(.2,j.w+Q)*a,I(E,j),E.stroke()},R=(E,q)=>{y.globalCompositeOperation="source-over",y.clearRect(0,0,r,r),y.fillStyle=y.strokeStyle="#fff",E(y),y.globalCompositeOperation="source-atop",q(y),y.globalCompositeOperation="source-over",c.drawImage(M,0,0)},P=(E,q,Q,j,St,Pt)=>{for(let ht=0;ht<q;ht++)E.fillStyle=kn(Q[Math.floor(p()*Q.length)],Pt*(.4+p()*.6)),E.beginPath(),E.ellipse(p()*r,p()*r,j+p()*(St-j),j+p()*(St-j),p()*3,0,7),E.fill()},S=E=>i.lines.filter(q=>q.k===E),_=S("trail");m(3,E=>{E.lineCap=E.lineJoin="round",E.strokeStyle=kn(t.trailEdge,.6),T(E,_,1.6)}),R(E=>T(E,_),E=>{E.fillStyle=kn(t.trail,.95),E.fillRect(0,0,r,r),P(E,9e3,[t.trailEdge,t.ground[2]],.15*a,.5*a,.5)});let A=()=>{let E=.85*a,q=Math.max(8,Math.round(60/.85)),Q=Math.round(q*E),j=document.createElement("canvas");j.width=j.height=Q;let St=j.getContext("2d"),Pt=nn(17);for(let ht=0;ht<q;ht++)for(let z=0;z<q;z++){let at=Pt(),G=(z+ht%2*.5)*(Q/q),ct=(ht+.5)*(Q/q);St.fillStyle=at<.5?`rgba(255,244,220,${.05+at*.16})`:`rgba(30,22,12,${(at-.5)*.3})`;for(let Et of[0,-Q])St.beginPath(),St.ellipse(G+Et+(Pt()-.5)*2,ct+(Pt()-.5)*2,E*.36,E*.3,0,0,7),St.fill()}return c.createPattern(j,"repeat")},$=S("main"),B=[];for(let[E,q,Q]of[[S("road"),t.road,t.roadEdge],[$,t.main,t.mainEdge]])E.length&&(m(6,j=>{j.lineCap=j.lineJoin="round",j.strokeStyle=kn(Q,.75),T(j,E,4.5)}),c.strokeStyle=kn(Q,.9),T(c,E,.45),R(j=>T(j,E),j=>{if(j.fillStyle=kn(q),j.fillRect(0,0,r,r),v){P(j,26e3,[1710617,4473664,3814699],.2*a,1.6*a,.55),j.strokeStyle="rgba(8,8,8,0.75)",j.lineWidth=.16*a;for(let St=0;St<5200;St++){let Pt=p()*r,ht=p()*r,z=p()*7;j.beginPath(),j.moveTo(Pt,ht);for(let at=0;at<6;at++)z+=(p()-.5)*1.6,Pt+=Math.cos(z)*a*1.6,ht+=Math.sin(z)*a*1.6,j.lineTo(Pt,ht);j.stroke()}P(j,5e3,[4868650,5920306],.3*a,1.1*a,.5)}else s.cobbles||(j.fillStyle=A(),j.fillRect(0,0,r,r))}));if(v){c.strokeStyle=kn(10130034,.42),c.lineWidth=.18*a,c.lineCap="butt";for(let E of i.lines)E.k==="trail"||E.w<6||(c.setLineDash([3*a,4.5*a+p()*8*a]),c.lineDashOffset=p()*40,I(c,E),c.stroke());c.setLineDash([]),c.lineCap="round"}let Z=[...i.waterLines||[],...B],H=(E,q=0)=>{i.water.length&&(b(E,i.water),E.fill("evenodd"),q&&(E.globalCompositeOperation="destination-out",E.lineWidth=2*q*a,E.stroke(),E.globalCompositeOperation="source-over")),T(E,Z,-2*q)};m(5,E=>{E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle=kn(v?1842962:2306076,.8),b(E,i.water),E.lineWidth=4*a,E.stroke(),T(E,Z,4)}),R(E=>H(E),E=>{E.fillStyle=kn(t.waterRim),E.fillRect(0,0,r,r)}),R(E=>H(E,.55),E=>{E.fillStyle=kn(t.water),E.fillRect(0,0,r,r)}),g(i.pools),c.fillStyle=kn(v?2832924:4165530),c.fill("evenodd");let D=document.createElement("canvas");D.width=D.height=Math.min(r,2048);{let E=D.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,D.width,D.height),E.scale(D.width/r,D.width/r),E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle="#fff",H(E,.2)}let J=document.createElement("canvas");J.width=J.height=1024;{let E=J.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,1024,1024),E.scale(1024/r,1024/r),E.lineCap=E.lineJoin="round",E.fillStyle="#00f",b(E,i.wood),E.fill("evenodd"),E.strokeStyle="#0f0",T(E,_),E.strokeStyle="#f00",T(E,S("road")),T(E,$),E.fillStyle=E.strokeStyle="#fff",H(E)}M.width=M.height=1;for(let[E,q,Q,j]of i.trees){let St=Q*(v?.22:.42)*a,Pt=c.createRadialGradient(h(E),d(q),0,h(E),d(q),St);Pt.addColorStop(0,`rgba(0,0,0,${j?.42:.3})`),Pt.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=Pt,c.fillRect(h(E)-St,d(q)-St,St*2,St*2)}return{canvas:l,X:h,Y:d,k:a,ctx:c,wetMask:D,kinds:J,wet:i.water.length+Z.length>0}}function dy(i,t={}){let s=document.createElement("canvas"),r=document.createElement("canvas");s.width=r.width=512,s.height=r.height=256;let o=s.getContext("2d"),a=r.getContext("2d"),l=nn(3);a.fillStyle="#000",a.fillRect(0,0,512,256);{o.fillStyle="#e8e6de",o.fillRect(0,0,512,256),t.stained&&(o.drawImage(t.stained,0,0,256,256),o.drawImage(t.stained,256,0,256,256),o.fillStyle="rgba(232,230,222,0.3)",o.fillRect(0,0,512,256));for(let h=0;h<256;h+=16)o.fillStyle=`rgba(0,0,0,${.06+l()*.08})`,o.fillRect(0,h,512,2);for(let h=0;h<90;h++){let d=l()*512,u=3+l()*22,f=o.createLinearGradient(0,0,0,120+l()*136);f.addColorStop(0,`rgba(${30+l()*50},${22+l()*25},10,${.25+l()*.3})`),f.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=f,o.fillRect(d,0,u,256)}for(let h=0;h<1800;h++)o.fillStyle=`rgba(0,0,0,${l()*.16})`,o.fillRect(l()*512,l()*256,1+l()*9,1+l()*9);let c=o.createLinearGradient(0,166,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(18,16,12,0.75)"),o.fillStyle=c,o.fillRect(0,166,512,90);for(let[h,d]of[[90,!1],[346,!0]]){if(o.fillStyle="#1b1a18",o.fillRect(h-5,96,86,96),o.fillStyle="#050505",o.fillRect(h,101,76,86),d){o.fillStyle="#5a4a36";for(let f=0;f<4;f++)o.save(),o.translate(h+38,112+f*22),o.rotate((l()-.5)*.25),o.fillRect(-46,-7,92,13),o.restore()}else o.strokeStyle="rgba(190,200,200,0.35)",o.lineWidth=2,o.beginPath(),o.moveTo(h,187),o.lineTo(h+22,150),o.lineTo(h+40,176),o.lineTo(h+60,140),o.lineTo(h+76,187),o.stroke();let u=o.createLinearGradient(0,30,0,100);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=u,o.fillRect(h-12,30,100,70)}}return[s,r]}function py(i,t={}){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=nn(8);{s.fillStyle="#b8b4aa",s.fillRect(0,0,256,256),t.rust&&(s.drawImage(t.rust,0,0,256,256),s.fillStyle="rgba(210,200,185,0.45)",s.fillRect(0,0,256,256));for(let o=0;o<256;o+=32)s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(o,0,3,256),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+3,0,3,256);for(let o=0;o<500;o++)s.fillStyle=`rgba(${90+r()*70},${40+r()*30},${15+r()*15},${r()*.4})`,s.beginPath(),s.ellipse(r()*256,r()*256,2+r()*22,2+r()*12,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";for(let o=0;o<7;o++){let a=r()*256,l=r()*256;s.beginPath();for(let c=0;c<7;c+=.5){let h=10+r()*26;s.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h*.8)}s.closePath(),s.fill()}s.globalCompositeOperation="source-over"}return n}function Ul(i,t=!0){let e=new mi(i);return e.colorSpace=En,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Bs),e}var oa=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(t,e,n,s,r,o,a,l,c=l,h=l){let d=e[0]-t[0],u=e[1]-t[1],f=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2];(u*g-f*v)*s[0]+(f*p-d*g)*s[1]+(d*v-u*p)*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,d=h,u=h,f=h){this.tri(t,e,n,r,o,a,l,h,d,u),this.tri(t,n,s,r,o,l,c,h,u,f)}mesh(t){let e=new Je;e.setAttribute("position",new Se(this.pos,3)),e.setAttribute("normal",new Se(this.nor,3)),e.setAttribute("uv",new Se(this.uv,2)),e.setAttribute("color",new Se(this.col,3));let n=new We(e,t);return n.castShadow=n.receiveShadow=!0,n}},go=(i,t=1)=>{let e=new be(i);return[e.r*t,e.g*t,e.b*t]},xo=(i,t,e)=>[i,e,-t];function Hd(i,t,e={}){let n=uy.apocalypse,s=!0,r=new _n,o=nn(21),a=i.half,l=e.art||{},c=fy(i,n,t,e.groundSize||4096,l),h=[],d=3.2,u=3,[f,p]=dy(t,l),v=new cn({map:Ul(f),vertexColors:!0,roughness:.92,side:dn});s||(v.emissiveMap=Ul(p),v.emissive=new be(16757338),v.emissiveIntensity=2.6);let g=new cn({map:Ul(py(t,l)),vertexColors:!0,roughness:s?.8:.72,metalness:s?.25:0,side:dn,alphaTest:s?.5:0}),m=new oa,b=new oa,M=new oa,y=[],I=G=>s&&mo(G*3.7+1)<.32;for(let G of i.walls){let ct=G.p,Et=ct.length-1,C=0;for(let Rt=0;Rt<Et;Rt++)C+=ct[Rt][0]*ct[Rt+1][1]-ct[Rt+1][0]*ct[Rt][1];let xt=C>0?1:-1,ft=go(n.wall[Math.floor(G.t*n.wall.length)%n.wall.length],G.s?.75:1),pt=ft.map(Rt=>Rt*(s?.5:.62)),U=I(G.g),kt=Math.floor(mo(G.g+.5)*2)*d;for(let Rt=0;Rt<Et;Rt++){let[Yt,Vt]=ct[Rt],[le,re]=ct[Rt+1],F=Math.hypot(le-Yt,re-Vt);if(F<.15)continue;let w=(re-Vt)/F*xt,mt=-(le-Yt)/F*xt,Tt=[w,0,-mt];for(let te=1+o()*3;te<F-.5;te+=2.2+o()*5)o()<(U?.9:.42)&&y.push([Yt+(le-Yt)*te/F+w*(.9+o()*1.4),Vt+(re-Vt)*te/F+mt*(.9+o()*1.4),U]);let wt=U?Math.max(1,Math.round(F/1.3)):1,Mt=U?G.h*(.3+.7*mo(Yt*13.1+Vt*7.3)):G.h;for(let te=0;te<wt;te++){let rt=te/wt,vt=(te+1)/wt,zt=Yi(Yt,le,rt),yt=Yi(Vt,re,rt),Ht=Yi(Yt,le,vt),$t=Yi(Vt,re,vt),ie=U?te===wt-1?G.h*(.3+.7*mo(le*13.1+re*7.3)):G.h*(.25+.75*o()):G.h,se=(kt+F*rt)/d,Te=(kt+F*vt)/d,Ee=Be=>ft.map((dt,ae)=>Yi(pt[ae],dt,Math.min(1,Be/2.2)));m.quad(xo(zt,yt,0),xo(Ht,$t,0),xo(Ht,$t,ie),xo(zt,yt,Mt),Tt,[se,0],[Te,0],[Te,ie/u],[se,Mt/u],pt,pt,Ee(ie),Ee(Mt)),Mt=ie}kt+=F}}for(let G of i.roofs){if(I(G.g))continue;let[ct,Et]=G.c,[C,xt]=G.u,ft=-xt,pt=C,U=.45,kt=(Mt,te,rt)=>xo(ct+C*Mt+ft*te,Et+xt*Mt+pt*te,rt),Rt=s?.82:1,Yt=G.h+G.r*Rt,Vt=G.a+(G.row?.1:U),le=G.b+U,re=G.h-.22,F=go(n.roof[Math.floor(G.t*n.roof.length)%n.roof.length]),w=F.map(Mt=>Mt*.8),mt=Math.hypot(le,Yt-re),Tt=!s&&l.tiles?4.6:2.4;for(let Mt of[1,-1]){let te=Math.hypot(Yt-re,le),rt=[ft*Mt*(Yt-re)/te,le/te,-pt*Mt*(Yt-re)/te];b.quad(kt(-Vt,Mt*le,re),kt(Vt,Mt*le,re),kt(Vt,0,Yt),kt(-Vt,0,Yt),rt,[0,0],[2*Vt/Tt,0],[2*Vt/Tt,mt/Tt],[0,mt/Tt],w,w,F,F)}let wt=go(n.wall[Math.floor(G.t*7.3*n.wall.length)%n.wall.length],.9);for(let Mt of[1,-1]){let te=[C*Mt,0,-xt*Mt];m.tri(kt(Mt*G.a,-G.b,G.h),kt(Mt*G.a,G.b,G.h),kt(Mt*G.a,0,G.h+G.r*Rt),te,[.5-G.b/d+.5,.02],[.5+G.b/d+.5,.02],[1,.02+G.r*Rt/u],wt)}if(!s&&G.a>3&&mo(G.g*9.1)<.7){let Mt=(mo(G.g*2.3)-.5)*G.a*1.2,te=G.b*.35,rt=G.h+G.r*.4,vt=Yt+.9,zt=.42,yt=go(8222316),Ht=go(5920078),$t=[[-zt,-zt],[zt,-zt],[zt,zt],[-zt,zt]];for(let ie=0;ie<4;ie++){let[se,Te]=$t[ie],[Ee,Be]=$t[(ie+1)%4],dt=(se+Ee)/2,ae=(Te+Be)/2,Ft=Math.hypot(dt,ae),Xt=[(C*dt+ft*ae)/Ft,0,-(xt*dt+pt*ae)/Ft];b.quad(kt(Mt+se,te+Te,rt),kt(Mt+Ee,te+Be,rt),kt(Mt+Ee,te+Be,vt),kt(Mt+se,te+Te,vt),Xt,[.5,.5],[.5,.5],[.5,.5],[.5,.5],yt,yt,Ht,Ht)}}}for(let G of i.flats){let ct=new Di(G.p.map(([pt,U])=>new jt(pt,U))),Et=new ws(ct),C=Et.getAttribute("position"),xt=Et.getIndex(),ft=go(s?3486510:7038556);for(let pt=0;pt<xt.count;pt+=3){let U=[0,1,2].map(kt=>{let Rt=xt.getX(pt+kt);return xo(C.getX(Rt),C.getY(Rt),G.h-(s?.4:.15))});M.tri(U[0],U[1],U[2],[0,1,0],[.5,.5],[.5,.5],[.5,.5],ft)}}r.add(m.mesh(v),b.mesh(g)),r.add(M.mesh(new cn({vertexColors:!0,roughness:1,side:dn})));let T=(G,ct,Et=e.treeDetail===1?1:2)=>{let C=nn(G),xt=[];for(let kt=0;kt<ct;kt++){let Rt=new ar(1,Et),Yt=Rt.getAttribute("position");for(let F=0;F<Yt.count;F++){let w=Yt.getX(F),mt=Yt.getY(F),Tt=Yt.getZ(F),wt=1+.16*Math.sin(w*5.1+G+kt)*Math.sin(mt*4.3+kt*2)+.1*Math.sin(Tt*7.3+G*3);Yt.setXYZ(F,w*wt,mt*wt*.85,Tt*wt)}let Vt=kt===0?.5:.28+C()*.16,le=C()*6.3,re=kt===0?0:.2+C()*.22;Rt.scale(Vt,Vt,Vt),Rt.translate(Math.cos(le)*re,.62+(kt===0?0:(C()-.35)*.3),Math.sin(le)*re),xt.push(Rt)}let ft=ra(xu(xt),.001);ft.computeVertexNormals();let pt=ft.getAttribute("position"),U=new Float32Array(pt.count*3);for(let kt=0;kt<pt.count;kt++){let Rt=.5+Math.min(1,Math.max(0,(pt.getY(kt)-.25)/.7))*.62;U[kt*3]=U[kt*3+1]=U[kt*3+2]=Rt}return ft.setAttribute("color",new mn(U,3)),ft},R=new Ln(.035,.06,.5,6);R.translate(0,.25,0);let P=G=>{let ct=nn(G),Et=[],C=new Ln(.018,.06,.8,5);C.translate(0,.4,0),Et.push(C);for(let ft=0;ft<6;ft++){let pt=.2+ct()*.26,U=new Ln(.006,.02,pt,4);U.translate(0,pt/2,0),U.rotateZ(.5+ct()*.7),U.rotateY(ct()*6.3),U.translate(0,.32+ct()*.4,0),Et.push(U)}let xt=xu(Et);return xt.computeVertexNormals(),xt},S=new cn({vertexColors:!0,roughness:.95,flatShading:!1}),_=new cn({color:n.trunk,roughness:1}),A=(G,ct,Et,C={})=>({geo:T(G,ct),far:e.treeDetail==="near"?T(G,ct,1):null,mat:S,share:Et,leafy:!0,...C}),$=s?[{geo:P(1),mat:_,share:.4},{geo:P(2),mat:_,share:.35},A(4,2,.25,{thin:!0})]:[A(1,4,.4),A(2,5,.35),A(3,3,.25)],B=e.chunk||1e6,Z=new Map;for(let G of i.trees){if(s&&o()<.42)continue;let ct=o(),Et=0;for(;Et<$.length-1&&ct>$[Et].share;)ct-=$[Et].share,Et++;let C=`${Et}:${Math.floor(G[0]/B)}:${Math.floor(G[1]/B)}`;Z.has(C)||Z.set(C,{kind:$[Et],list:[],mid:e.chunk?[(Math.floor(G[0]/B)+.5)*B,(Math.floor(G[1]/B)+.5)*B]:[0,0]}),Z.get(C).list.push(G)}let H=new An,D=new be;for(let{kind:G,list:ct,mid:Et}of Z.values()){let C=new ni(G.geo,G.mat,ct.length),xt=G.leafy?new ni(R,_,ct.length):null;ct.forEach(([pt,U,kt],Rt)=>{let Yt=s&&!G.leafy?(o()-.5)*.5:(o()-.5)*.08;H.position.set(pt-Et[0],0,-(U-Et[1])),H.rotation.set(Yt,o()*6.3,Yt*.6);let Vt=kt*(G.thin?.6:1);if(H.scale.set(Vt*(.85+o()*.3),Vt,Vt*(.85+o()*.3)),H.updateMatrix(),C.setMatrixAt(Rt,H.matrix),G.leafy){let le=o()<n.accentShare,re=le?n.accent:n.leaf;D.setHex(re[Math.floor(o()*re.length)]).multiplyScalar(.8+o()*.4),C.setColorAt(Rt,D),xt.setMatrixAt(Rt,H.matrix)}}),C.castShadow=C.receiveShadow=!0;let ft=new _n;if(ft.position.set(Et[0],0,-Et[1]),G.far){let pt=new ni(G.far,G.mat,ct.length);pt.instanceMatrix=C.instanceMatrix,pt.instanceColor=C.instanceColor,pt.castShadow=pt.receiveShadow=!0;let U=new ul;U.addLevel(C,0),U.addLevel(pt,e.nearTrees||300),ft.add(U)}else ft.add(C);xt&&(xt.castShadow=!0,ft.add(xt)),r.add(ft)}{let G=s?new io(.5,0):ra(new ar(.5,1),.001);G.computeVertexNormals();let ct=new ni(G,new cn({roughness:1,flatShading:s}),y.length),Et=s?[4867904,6051660,3749167,6971474]:[2906666,4027444,2377770,5933628,8014442];y.forEach(([C,xt,ft],pt)=>{let U=s?ft?.8+o()*1.8:.4+o()*.7:1.1+o()*1.5;H.position.set(C,s?U*.12:U*.3,-xt),H.rotation.set(o()*6,o()*6,o()*6),H.scale.set(U*(.8+o()*.6),U*(s?.5+o()*.5:.75),U*(.8+o()*.6)),H.updateMatrix(),ct.setMatrixAt(pt,H.matrix),ct.setColorAt(pt,D.setHex(Et[Math.floor(o()*Et.length)]).multiplyScalar(.8+o()*.4))}),ct.castShadow=ct.receiveShadow=!0,r.add(ct)}let J=[];for(let G of i.lines){if(G.k==="trail")continue;let ct=o()*20;for(let Et=0;Et<G.p.length-1;Et++){let[C,xt]=G.p[Et],[ft,pt]=G.p[Et+1],U=Math.hypot(ft-C,pt-xt),kt=(ft-C)/U,Rt=(pt-xt)/U,Yt=30;for(let Vt=ct;Vt<U;Vt+=Yt){let le=o()<.5?1:-1;o()<.55&&J.push([C+kt*Vt-Rt*le*G.w*.22,xt+Rt*Vt+kt*le*G.w*.22,Math.atan2(Rt,kt)+(o()-.5)*.9])}ct=(ct-U)%Yt,ct<0&&(ct+=Yt)}}let E=([G,ct])=>Math.abs(G)<a-4&&Math.abs(ct)<a-4;{let G=J.filter(E),ct=new Dn(4.6,.85,1.95);ct.translate(0,.68,0);let Et=new Dn(2.4,.7,1.75);Et.translate(-.25,1.42,0);let C=xu([ct,Et]);C.computeVertexNormals();let xt=new ni(C,new cn({roughness:.75,metalness:.35}),G.length),ft=[9062956,5591628,10117688,3815477,6715500,10239786,11569738];G.forEach(([kt,Rt,Yt],Vt)=>{H.position.set(kt,-.12,-Rt),H.rotation.set((o()-.5)*.12,Yt,(o()-.5)*.16),H.scale.set(1,1,1),H.updateMatrix(),xt.setMatrixAt(Vt,H.matrix),xt.setColorAt(Vt,D.setHex(ft[Math.floor(o()*ft.length)])),o()<.1&&h.push([kt,Rt,7,.75,!0])}),xt.castShadow=xt.receiveShadow=!0,r.add(xt);let pt=h.filter(kt=>kt[4]),U=new ni(new Vs(.55,8,6),new On({color:new be(n.glow).multiplyScalar(5),toneMapped:!1}),pt.length);pt.forEach(([kt,Rt],Yt)=>{H.rotation.set(0,0,0),H.scale.set(1,1.5,1),H.position.set(kt,1.5,-Rt),H.updateMatrix(),U.setMatrixAt(Yt,H.matrix)}),r.add(U)}{let G=c.ctx,{X:ct,Y:Et,k:C}=c;for(let[xt,ft,pt,U,kt]of h){if(kt){let Yt=G.createRadialGradient(ct(xt),Et(ft),0,ct(xt),Et(ft),6*C);Yt.addColorStop(0,"rgba(0,0,0,0.8)"),Yt.addColorStop(1,"rgba(0,0,0,0)"),G.fillStyle=Yt,G.fillRect(ct(xt)-6*C,Et(ft)-6*C,12*C,12*C)}G.globalCompositeOperation="lighter";let Rt=G.createRadialGradient(ct(xt),Et(ft),0,ct(xt),Et(ft),pt*C);Rt.addColorStop(0,kn(n.glow,U)),Rt.addColorStop(.4,kn(n.glow,U*.3)),Rt.addColorStop(1,kn(n.glow,0)),G.fillStyle=Rt,G.fillRect(ct(xt)-pt*C,Et(ft)-pt*C,2*pt*C,2*pt*C),G.globalCompositeOperation="source-over"}}let q=Ul(c.canvas,!1),Q=new cn({map:q,roughness:1});my(Q,n,l,c.kinds,2*a);let j=new We(new hi(2*a,2*a),Q);j.rotation.x=-Math.PI/2,j.receiveShadow=!0,r.add(j);let St=new We(new hi(9e3,9e3),new cn({color:n.ground[1],roughness:1}));if(St.rotation.x=-Math.PI/2,St.position.y=-.05,St.receiveShadow=!0,r.add(St),c.wet){let G=new mi(c.wetMask),ct=new We(new hi(2*a,2*a),new cn({color:n.water,roughness:.12,metalness:.1,transparent:!0,opacity:.7,alphaMap:G,depthWrite:!1,emissive:n.waterGlow,emissiveIntensity:s?1.6:0}));ct.rotation.x=-Math.PI/2,ct.position.y=.06,ct.receiveShadow=!0,r.add(ct)}let Pt=new oo(n.sun,n.sunPower),ht=new ut(...n.sunDir).normalize();Pt.position.copy(ht.multiplyScalar(900)),Pt.castShadow=!0,Pt.shadow.mapSize.set(e.shadowSize||4096,e.shadowSize||4096);let z=Pt.shadow.camera,at=e.shadowReach||a*1.05;return z.left=-at,z.right=at,z.top=at,z.bottom=-at,z.near=100,z.far=2e3,Pt.shadow.bias=-4e-4,Pt.shadow.normalBias=.35,Pt.shadow.radius=s?6:2.5,r.add(Pt,Pt.target,new ro(n.skyLight,n.groundLight,n.ambient)),{root:r,theme:n,fog:new no(n.fog,n.fogDensity)}}function my(i,t,e,n,s){let r=Object.entries(t.detail||{}).map(([a,[l,c]])=>[a,e[l],c]);if(r.some(([,a])=>!a))return;let o={dKinds:{value:new mi(n)},dSize:{value:s}};for(let[a,l,c]of r){let h=new Vn(l);h.colorSpace=En,h.wrapS=h.wrapT=Bs,h.anisotropy=4,h.needsUpdate=!0;let d=document.createElement("canvas");d.width=d.height=16;let u=d.getContext("2d");u.drawImage(l,0,0,16,16);let f=u.getImageData(0,0,16,16).data,p=g=>Math.pow(g/255,2.2),v=[0,0,0];for(let g=0;g<f.length;g+=4)for(let m=0;m<3;m++)v[m]+=p(f[g+m])/256;o[`d_${a}`]={value:h},o[`m_${a}`]={value:new ut(...v)},o[`s_${a}`]={value:c}}i.userData.detail=o,i.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)}}function aa(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n of Object.values(e))n&&n.isTexture&&n.dispose();e.dispose()}t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}function xu(i){let t=[],e=[],n=0;for(let r of i){let o=r.getAttribute("position"),a=r.getIndex();for(let l=0;l<o.count;l++)t.push(o.getX(l),o.getY(l),o.getZ(l));if(a)for(let l=0;l<a.count;l++)e.push(n+a.getX(l));else for(let l=0;l<o.count;l++)e.push(n+l);n+=o.count}let s=new Je;return s.setAttribute("position",new Se(t,3)),s.setIndex(e),s}var vo=(i,t,e)=>Math.max(t,Math.min(e,i)),Vd=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function gy(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=nn(17),r=(a,l,c,h,d,u)=>{e.save(),e.translate(a,l),e.rotate(d),e.fillStyle=`hsl(${86+s()*30}, ${22+s()*18}%, ${u*.82}%)`,e.beginPath(),e.moveTo(-c/2,0),e.quadraticCurveTo(0,-h,c/2,0),e.quadraticCurveTo(0,h,-c/2,0),e.fill(),e.strokeStyle="rgba(30,40,10,0.35)",e.lineWidth=Math.max(1,h*.12),e.beginPath(),e.moveTo(-c/2,0),e.lineTo(c/2,0),e.stroke(),e.restore()},o=(a,l,c,h,d)=>{let u=a+n/2,f=l+n/2;e.save(),e.beginPath(),e.rect(a+2,l+2,n-4,n-4),e.clip(),e.strokeStyle="#3a2a1c",e.lineWidth=i/300;for(let p=0;p<7;p++){let v=s()*6.28;e.beginPath(),e.moveTo(u,f+n*.25),e.lineTo(u+Math.cos(v)*n*.38,f+Math.sin(v)*n*.38),e.stroke()}for(let p=0;p<c;p++){let v=s()*6.28,g=Math.sqrt(s())*n*.43,m=u+Math.cos(v)*g,b=f+Math.sin(v)*g*.9,M=30+g/(n*.43)*26-(b-f)/n*22+s()*12;r(m,b,h*(.7+s()*.6),d*(.7+s()*.5),v+(s()-.5)*1.4,vo(M,18,64))}e.restore()};e.clearRect(0,0,i,i),o(0,0,650,i*.034,i*.015),o(n,0,1e3,i*.021,i*.01);{let l=n,c=0+n/2,h=l+n/2;e.save(),e.beginPath(),e.rect(2,l+2,n-4,n-4),e.clip();for(let d=0;d<40;d++){let u=s()*6.28,f=n*(.2+s()*.22),p=c+Math.cos(u)*f,v=h+Math.sin(u)*f*.7;e.strokeStyle="#2a2016",e.lineWidth=i/400,e.beginPath(),e.moveTo(c,h),e.lineTo(p,v),e.stroke();for(let g=0;g<40;g++){let m=s(),b=c+(p-c)*m,M=h+(v-h)*m,y=u+(s()<.5?1:-1)*(.5+s()*.6),I=n*.05*(1-m*.5);e.strokeStyle=`hsl(${120+s()*30}, ${22+s()*15}%, ${16+s()*22}%)`,e.lineWidth=i/500,e.beginPath(),e.moveTo(b,M),e.lineTo(b+Math.cos(y)*I,M+Math.sin(y)*I),e.stroke()}}e.restore()}{let a=n,l=n;e.fillStyle="#6e6458",e.fillRect(a,l,n,n);for(let c=0;c<900;c++){let h=a+s()*n,d=l+s()*n,u=8+s()*60,f=50+s()*80;e.fillStyle=`rgba(${f},${f*.9},${f*.78},${.25+s()*.4})`,e.fillRect(h,d,1+s()*4,u)}for(let c=0;c<160;c++)e.fillStyle=`rgba(20,16,12,${.3+s()*.4})`,e.fillRect(a+s()*n,l+s()*n,1+s()*2,20+s()*90)}return t}var Gd={broad:[0,.5],small:[.5,.5],needle:[0,0],bark:[.5,0]},vu={oak:{cell:"broad",cards:120,far:16,bark:[.24,.2,.17],tint:[.29,.33,.14],spread:.62,base:.34,top:.98,lumps:6},beech:{cell:"broad",cards:100,far:14,bark:[.4,.39,.37],tint:[.34,.37,.14],spread:.42,base:.3,top:1,lumps:5},birch:{cell:"small",cards:44,far:10,bark:[.85,.83,.78],tint:[.42,.45,.2],spread:.3,base:.42,top:1,lumps:4},pine:{cell:"needle",cards:54,far:12,bark:[.3,.21,.16],tint:[.15,.2,.14],spread:.3,base:.22,top:1,lumps:0},willow:{cell:"small",cards:100,far:14,bark:[.26,.23,.19],tint:[.37,.41,.21],spread:.6,base:.3,top:.85,lumps:6},dead:{cell:"broad",cards:8,far:4,bark:[.36,.33,.29],tint:[.42,.4,.22],spread:.55,base:.3,top:.95,lumps:5},bush:{cell:"broad",cards:26,far:8,bark:[.3,.26,.22],tint:[.25,.29,.12],spread:1,base:0,top:1,lumps:3}},IM=Object.keys(vu);function Wd(i,t,e,n){let s=vu[i],r=nn(t*7+(e?1:0)*0+3),o=[],a=[],l=[],c=[],h=[],d=[],u=(S,_,A,$,B,Z)=>{o.push(...S),a.push(..._),l.push(...A),c.push(...$),h.push(B),d.push(Z)},f=(S,_,A,$,B,Z,H,D,J,E,q,Q,j,St,Pt,ht)=>{u(S,$,H,E,j,ht),u(_,B,D,q,St,ht),u(A,Z,J,Q,Pt,ht)},[p,v]=Gd.bark,g=(S,_,A,$,B,Z,H)=>{let D=[_[0]-S[0],_[1]-S[1],_[2]-S[2]],J=Math.hypot(...D)||1,E=D.map(z=>z/J),q=Math.abs(E[1])<.9?[0,1,0]:[1,0,0],Q=[E[1]*q[2]-E[2]*q[1],E[2]*q[0]-E[0]*q[2],E[0]*q[1]-E[1]*q[0]],j=Math.hypot(...Q);for(let z=0;z<3;z++)Q[z]/=j;let St=[E[1]*Q[2]-E[2]*Q[1],E[2]*Q[0]-E[0]*Q[2],E[0]*Q[1]-E[1]*Q[0]],Pt=(z,at,G)=>{let ct=G/B*Math.PI*2,Et=Math.cos(ct),C=Math.sin(ct),xt=[Q[0]*Et+St[0]*C,Q[1]*Et+St[1]*C,Q[2]*Et+St[2]*C];return[[z[0]+xt[0]*at,z[1]+xt[1]*at,z[2]+xt[2]*at],xt]},ht=s.bark;for(let z=0;z<B;z++){let[at,G]=Pt(S,A,z),[ct,Et]=Pt(S,A,z+1),[C,xt]=Pt(_,$,z+1),[ft,pt]=Pt(_,$,z),U=p+.02+z/B*.46,kt=p+.02+(z+1)/B*.46,Rt=ht.map(Vt=>Vt*.55),Yt=ht;f(at,ct,C,G,Et,xt,[U,v+.02],[kt,v+.02],[kt,v+.48],Rt,Rt,Yt,Z,Z,H,0),f(at,C,ft,G,xt,pt,[U,v+.02],[kt,v+.48],[U,v+.48],Rt,Yt,Yt,Z,H,H,0)}},[m,b]=Gd[s.cell],M=[0,(s.base+s.top)/2+.02,0],y=(S,_,A,$=1,B=0)=>{let Z=Math.abs(_[1])<.85?[0,1,0]:[1,0,0],H=[_[1]*Z[2]-_[2]*Z[1],_[2]*Z[0]-_[0]*Z[2],_[0]*Z[1]-_[1]*Z[0]],D=Math.hypot(...H);H=H.map(xt=>xt/D);let J=[_[1]*H[2]-_[2]*H[1],_[2]*H[0]-_[0]*H[2],_[0]*H[1]-_[1]*H[0]],E=r()*6.28,q=Math.cos(E),Q=Math.sin(E),j=[H[0]*q+J[0]*Q,H[1]*q+J[1]*Q,H[2]*q+J[2]*Q],St=[J[0]*q-H[0]*Q,J[1]*q-H[1]*Q,J[2]*q-H[2]*Q];if(B){J=[0,-1,0],H=[_[2],0,-_[0]];let xt=Math.hypot(...H)||1;H=H.map(ft=>ft/xt),j.splice(0,3,...H),St.splice(0,3,...J)}let Pt=A/2,ht=A*$/2,z=(xt,ft)=>[S[0]+j[0]*Pt*xt+St[0]*ht*ft,S[1]+j[1]*Pt*xt+St[1]*ht*ft,S[2]+j[2]*Pt*xt+St[2]*ht*ft],at=[z(-1,-1),z(1,-1),z(1,1),z(-1,1)],G=at.map(xt=>{let ft=[xt[0]-M[0],(xt[1]-M[1])*1.3,xt[2]-M[2]],pt=Math.hypot(...ft)||1,U=[ft[0]/pt*.75+_[0]*.25,ft[1]/pt*.75+_[1]*.25,ft[2]/pt*.75+_[2]*.25],kt=Math.hypot(...U);return U.map(Rt=>Rt/kt)}),ct=at.map(xt=>{let ft=Math.hypot(xt[0]-M[0],(xt[1]-M[1])*1.2,xt[2]-M[2])/(s.spread+.05),pt=vo((xt[1]-s.base)/(s.top-s.base),0,1),U=vo(.14+.86*Math.pow(.55*vo(ft,0,1)+.45*pt,1.35),.12,1)*(.62+.38*(_[1]*.5+.5));return[U,U*.98,U*.94]}),Et=[[m+.01,b+.01],[m+.49,b+.01],[m+.49,b+.49],[m+.01,b+.49]],C=at.map(xt=>vo(xt[1],.2,1));f(at[0],at[1],at[2],G[0],G[1],G[2],Et[0],Et[1],Et[2],ct[0],ct[1],ct[2],C[0],C[1],C[2],1),f(at[0],at[2],at[3],G[0],G[2],G[3],Et[0],Et[2],Et[3],ct[0],ct[2],ct[3],C[0],C[2],C[3],1)},I=Math.max(4,Math.round((e?s.far:s.cards)*(n&&!e?.62:1))),T=e?4:6,R=[(r()-.5)*.06,0,(r()-.5)*.06];if(i==="pine"){g([0,0,0],[R[0],1,R[2]],.016,.003,T,0,.6);for(let S=0;S<I;S++){let _=S/I,A=s.base+(s.top-s.base)*(1-Math.pow(1-_,1.2))*.95,$=(1-(A-s.base)/(s.top-s.base))*.27+.03,B=S*2.4+r()*.6,Z=$*(.5+r()*.5),H=[Math.cos(B)*Z+R[0]*A,A,Math.sin(B)*Z+R[2]*A];y(H,[Math.cos(B)*.5,.85,Math.sin(B)*.5],(e?.3:.17)*(.8+$*2),1)}}else if(i==="bush")for(let S=0;S<I;S++){let _=r()*6.28,A=r()*1.3,$=.35+r()*.2,B=[Math.cos(_)*Math.cos(A),Math.sin(A),Math.sin(_)*Math.cos(A)];y([B[0]*$,.35+B[1]*$*.7,B[2]*$],B,e?.75:.5,1)}else{let S=s.base+.04+r()*.06,_=[R[0],S,R[2]],A=i==="birch"?.011:i==="dead"?.026:.02;g([0,-.05,0],_,A*1.35,A,T,0,.15);let $=[],B=s.lumps+Math.floor(r()*2);for(let Z=0;Z<B;Z++){let H=Z/B*6.28+r()*.8,D=r(),J=s.spread*(.45+r()*.4)*(i==="beech"||i==="birch"?.75:1),E=s.base+.12+(s.top-s.base-.2)*(i==="beech"?D:.25+D*.6);$.push([Math.cos(H)*J*.7+R[0],E,Math.sin(H)*J*.7+R[2],s.spread*(.3+r()*.16)])}$.push([R[0],s.top-s.spread*.3,R[2],s.spread*.38]);for(let[Z,H,D]of $){let J=[_[0]+(Z-_[0])*.5+(r()-.5)*.05,_[1]+(H-_[1])*.55,_[2]+(D-_[2])*.5+(r()-.5)*.05];g(_,J,A*.75,A*.5,Math.max(4,T-2),.15,.4),e||g(J,[Z*.92,H-.02,D*.92],A*.5,A*.22,4,.4,.7),i==="dead"&&g([Z*.92,H-.02,D*.92],[Z*1.25+(r()-.5)*.1,H+.1,D*1.25],A*.22,.003,4,.7,.9)}for(let Z=0;Z<I;Z++){let H=$[Z%$.length],D=r()*6.28,J=(r()-.3)*1.6,E=H[3]*(.45+.55*Math.sqrt(r())),q=[Math.cos(D)*Math.cos(J),Math.sin(J),Math.sin(D)*Math.cos(J)],Q=[H[0]+q[0]*E,H[1]+q[1]*E*.8,H[2]+q[2]*E],j=(e?.42:.19)*(i==="birch"?.8:1)*(.85+r()*.3);i==="willow"?y([Q[0]*1.08,Q[1]-.06,Q[2]*1.08],q,j*.7,2.4,1):y(Q,q,j,1)}}let P=new Je;return P.setAttribute("position",new Se(o,3)),P.setAttribute("normal",new Se(a,3)),P.setAttribute("uv",new Se(l,2)),P.setAttribute("color",new Se(c,3)),P.setAttribute("wind",new Se(h,1)),P.setAttribute("leaf",new Se(d,1)),P.computeBoundingSphere(),P}function xy(i,t,e){let n=new cn({map:i,vertexColors:!0,roughness:.62,side:dn,alphaTest:.42,envMapIntensity:.5});return n.alphaToCoverage=!0,n.customProgramCacheKey=()=>"forest",n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{uSunView:e,uSun:{value:new be(16767144)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}var yu=["oak","beech","birch","pine","willow","dead","bush"],yo=4,qd=2,vy=(i,t)=>{let e=i*2-1,n=t*2-1,s=(e+n)/2,r=(e-n)/2;return new ut(s,Math.max(0,1-Math.abs(s)-Math.abs(r)),r).normalize()},yy=`
  vec2 hemiEnc(vec3 d) {
    d.y = max(d.y, 0.0);
    d /= abs(d.x) + abs(d.y) + abs(d.z);
    return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
  }
  vec3 impRight(vec3 v) { vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;function Xd(i,t,e,n,s,r){let o={tImpA:{value:i},tImpN:{value:t},uBox:{value:n},uN:{value:e},uTime:s.uTime,uWind:s.uWind},a=r?new Jo({depthPacking:hu}):new cn({roughness:.8,envMapIntensity:.45,alphaTest:.5,side:dn});return r||(a.alphaToCoverage=!0),a.customProgramCacheKey=()=>r?"imp-depth":"imp",a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 tint; attribute float fam; attribute float fade;
      uniform vec4 uBox[${yu.length}]; uniform float uN, uTime, uWind;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      ${yy}`).replace("#include <begin_vertex>",`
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
      vCell = vec2(mod(float(fi), ${yo}.0), floor(float(fi) / ${yo}.0));
      vTint = tint; vFade = fade;
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uN;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      vec2 impUV(vec2 f) { return (vCell * uN + f + clamp(vQ, 0.01, 0.99)) / vec2(${yo}.0 * uN, ${qd}.0 * uN); }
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
            normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>")},a}function _y(i,t,{N:e,F:n}){let s=yo*e*n,r=qd*e*n,o={generateMipmaps:!0,minFilter:gs,magFilter:Ci,depthBuffer:!0},a=new In(s,r,{...o,colorSpace:En}),l=new In(s,r,o),c=`attribute float leaf; varying vec2 vUv; varying vec3 vCol; varying vec3 vN; varying float vLeaf;
    void main() { vUv = uv; vCol = color; vN = normal; vLeaf = leaf; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,h=(M,y)=>new xn({uniforms:{map:{value:y}},vertexColors:!0,side:dn,vertexShader:c,fragmentShader:M}),d=t[0].map,u=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vCol; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(t.rgb * vCol * mix(1.0, 0.85, vLeaf), 1.0); }`,d),f=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vLeaf); }`,d),p=new zs,v=new ss(-1,1,1,-1,.01,10),g=[],m={rt:i.getRenderTarget(),color:i.getClearColor(new be),alpha:i.getClearAlpha(),auto:i.autoClear,tone:i.toneMapping};i.autoClear=!1,i.toneMapping=Ii;let b=performance.now();for(let[M,y,I]of[[a,u,[0,0,0]],[l,f,[.5,1,.5]]])i.setRenderTarget(M),i.setClearColor(new be(...I),0),i.clear(),yu.forEach((T,R)=>{let S=t.find(D=>D.fam===T).hi;S.computeBoundingSphere();let _=S.boundingSphere,A=_.radius*1.02,$=_.center;g[R]=new Tn($.x,$.y,$.z,A);let B=new We(S,y);p.add(B),v.left=-A,v.right=A,v.top=A,v.bottom=-A,v.near=.01,v.far=A*6,v.updateProjectionMatrix();let Z=R%yo,H=Math.floor(R/yo);for(let D=0;D<e;D++)for(let J=0;J<e;J++){let E=vy(J/(e-1),D/(e-1)),q=new ut(E.z,0,-E.x);q.length()<1e-4&&q.set(1,0,0),q.normalize(),v.up.copy(new ut().crossVectors(E,q)),v.position.copy($).addScaledVector(E,A*3),v.lookAt($),M.viewport.set((Z*e+J)*n,(H*e+D)*n,n,n),M.scissor.copy(M.viewport),M.scissorTest=!0,i.setRenderTarget(M),i.render(p,v)}p.remove(B)}),M.scissorTest=!1,M.viewport.set(0,0,s,r),M.scissor.set(0,0,s,r);return i.setRenderTarget(m.rt),i.setClearColor(m.color,m.alpha),i.autoClear=m.auto,i.toneMapping=m.tone,u.dispose(),f.dispose(),{atlasA:a.texture,atlasN:l.texture,boxes:g,ms:performance.now()-b,bytes:s*r*4*2*4/3,size:[s,r]}}function Yd(i,{phone:t,sunDir:e,bushes:n=[],hAt:s,U:r,nearWater:o,wild:a=null,impostors:l=!0}){let c=new mi(gy(t?512:1024));c.colorSpace=En,c.anisotropy=4;let h={value:new ut},d=xy(c,r,h),u=new _n,f=[],p=["oak","beech","birch","pine","willow","dead","bush"];for(let z of p)for(let at=0;at<(z==="dead"||z==="bush"?2:3);at++){let G=p.indexOf(z)*10+at;f.push({fam:z,map:c,hi:Wd(z,G,!1,t),lo:Wd(z,G,!0,t)})}let v=z=>f.map((at,G)=>at.fam===z?G:-1).filter(at=>at>=0),g=[],m=new An,b=nn(29),M=(z,at)=>{let G=(U,kt)=>{let Rt=Math.sin(U*127.1+kt*311.7)*43758.5453;return Rt-Math.floor(Rt)},ct=Math.floor(z),Et=Math.floor(at),C=z-ct,xt=at-Et,ft=C*C*(3-2*C),pt=xt*xt*(3-2*xt);return(G(ct,Et)*(1-ft)+G(ct+1,Et)*ft)*(1-pt)+(G(ct,Et+1)*(1-ft)+G(ct+1,Et+1)*ft)*pt},y=(z,at=0,G=0)=>{let ct=M(at/130+4.2,G/130-2.6),Et=M(at/210-1.3,G/210+5.1)-.5,C=vu[z].tint,xt=(.78+b()*.42)*(.66+.5*ct),ft=(b()-.5)*.18+Et*.22,pt=b()<.06?1:0;return[C[0]*xt*(1+ft+pt*.6),C[1]*xt*(1-pt*.15),C[2]*xt*(1-ft)]};function I(z,at,G,ct,Et,C=s){let xt=v(z),ft=xt[Math.floor(b()*xt.length)],pt=z==="bush"?ct:vo(ct*1.55+2.5,5,19)*(z==="pine"?1.25:z==="birch"?1.1:1)*(.85+b()*.3),U=C(at,G);m.position.set(at,U-.05,-G),m.rotation.set((b()-.5)*.08,b()*6.3,(b()-.5)*.08);let kt=z==="bush"?1.6+b()*.8:.9+b()*.3;return m.scale.set(pt*kt,pt*(z==="bush"?.8:1),pt*kt*(.9+b()*.2)),m.updateMatrix(),{id:Et,type:"tree",fam:z,kind:ft,x:at,y:G,size:ct,H:pt,z:U,matrix:m.matrix.clone(),tint:y(z,at,G),r:pt*.35,blot:0}}i.forEach(([z,at,G,ct],Et)=>{let C=Vd(z*.37+at*1.13),xt;o(z,at)&&C<.55?xt="willow":C<.03?xt="dead":ct?xt=C<.42?"oak":C<.64?"beech":C<.84?"birch":"pine":xt=C<.45?"oak":C<.75?"beech":C<.9?"pine":"birch",g.push(I(xt,z,at,G,`t${Et}`))}),n.forEach(([z,at,G],ct)=>g.push(I("bush",z,at,G*1.6,`b${ct}`)));let T=[];a&&a.list.forEach(([z,at,G],ct)=>{let Et=Vd(z*.11+at*.7);T.push(I(Et<.4?"pine":Et<.75?"oak":"beech",z,at,G,`w${ct}`,a.at))});let R=(z,at)=>(z.geometry.setAttribute("tint",new bs(new Float32Array(at*3),3)),z.geometry.setAttribute("fade",new bs(new Float32Array(at).fill(1),1)),z.count=0,z.frustumCulled=!1,z.userData.items=[],u.add(z),z),P=z=>g.filter(at=>at.kind===z).length+64,S=f.map((z,at)=>{let G=ct=>{let Et=P(at),C=R(new ni(ct,d,Et),Et);return C.castShadow=!0,C.receiveShadow=!0,C};return{hi:G(z.hi.clone()),lo:G(z.lo.clone())}}),_=null,A=null,$=t?150:230,B=t?260:420,Z=30,H=new rr,D=new Ze,J=new Ms,E={p:new ut(1e9,0,0),q:new ns},q=!0,Q=l,j=(z,at,G)=>{let ct=z.count++;z.instanceMatrix.array.set(at.matrix.elements,ct*16),z.geometry.attributes.tint.array.set(at.tint,ct*3),z.geometry.attributes.fade.array[ct]=G,z.geometry.attributes.fam&&(z.geometry.attributes.fam.array[ct]=yu.indexOf(at.fam)),z.userData.items.push(at)};function St(z){D.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),H.setFromProjectionMatrix(D);let at=[...S.flatMap(C=>[C.hi,C.lo]),..._?[_]:[]];for(let C of at)C.count=0,C.userData.items.length=0;let G=z.position,ct=_&&Q,Et=(C,xt)=>{if(C.edit?.del)return;let ft=C.matrix.elements;if(J.center.set(ft[12],ft[13]+C.H*.5,ft[14]),J.radius=C.H*.7+10,!H.intersectsSphere(J))return;let pt=G.distanceTo(J.center);if(xt){ct&&j(_,C,1);return}pt<$?j(S[C.kind].hi,C,1):(!ct||pt<B)&&j(S[C.kind].lo,C,ct&&pt>B-Z?(B-pt)/Z:1),ct&&pt>B-Z&&j(_,C,pt<B?1-(B-pt)/Z:1)};for(let C of g)Et(C,!1);for(let C of T)Et(C,!0);for(let C of at){C.instanceMatrix.needsUpdate=!0;for(let xt of["tint","fade","fam"])C.geometry.attributes[xt]&&(C.geometry.attributes[xt].needsUpdate=!0);C.visible=C.count>0}E.p.copy(G),E.q.copy(z.quaternion),q=!1}let Pt=0,ht={impostorMs:0,impostorBytes:0,atlas:null};return{group:u,count:g.length,items:g,material:d,stats:ht,lod(z){h.value.copy(e).transformDirection(z.matrixWorldInverse);let at=z.position.distanceTo(E.p)>Math.max(4,z.position.y*.04)||1-Math.abs(z.quaternion.dot(E.q))>4e-4;(q||at)&&St(z)},bake(z){if(A||!l)return;A=_y(z,f,t?{N:8,F:64}:{N:8,F:96});let at=g.length+T.length+64;_=R(new ni(new hi(1,1),Xd(A.atlasA,A.atlasN,8,A.boxes,r,!1),at),at),_.geometry.setAttribute("fam",new bs(new Float32Array(at),1)),_.customDepthMaterial=Xd(A.atlasA,A.atlasN,8,A.boxes,r,!0),_.castShadow=!0,_.receiveShadow=!0,ht.impostorMs=Math.round(A.ms),ht.impostorBytes=Math.round(A.bytes),ht.atlas=A.size,q=!0},setImpostors(z){Q=z,q=!0},get baked(){return!!A},dirty(){q=!0},pickables(){return S.flatMap(z=>[z.hi,z.lo]).filter(z=>z.count>0)},add(z,at,G,ct){let Et=ct?ct.fam:z.startsWith("tree:")?z.slice(5):z==="bush"?"bush":["oak","beech","birch","pine"][Math.floor(b()*4)],C=I(Et,at,G,ct?ct.size:Et==="bush"?2:6,`ta${Pt++}`);return ct&&(C.kind=ct.kind,C.tint=ct.tint.slice()),g.filter(xt=>xt.kind===C.kind).length+1>=S[C.kind].hi.instanceMatrix.count?null:(g.push(C),q=!0,C)}}}var _u=i=>i*i*(3-2*i),My=(i,t,e)=>_u(Math.min(1,Math.max(0,(e-i)/(t-i))));function by(i,t,e=0){let n=(l,c)=>{let h=Math.sin(l*127.1+c*311.7+e*74.7)*43758.5453;return h-Math.floor(h)},s=Math.floor(i),r=Math.floor(t),o=_u(i-s),a=_u(t-r);return(n(s,r)*(1-o)+n(s+1,r)*o)*(1-a)+(n(s,r+1)*(1-o)+n(s+1,r+1)*o)*a}var Nl=(i,t,e=5)=>{let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*by(i*r,t*r,o),r*=2.03,s*=.5;return n};function $d({half:i,phone:t,noiseTex:e,U:n,floor:s=-150}){let r=new _n,o=i*.92,a=9e3,l=t?56:96,c=t?112:192,h=R=>o*2.1+Math.sin(R*3)*160+Math.sin(R*7+1.3)*70,d=(R,P)=>{let S=Math.hypot(R,P),_=Nl(R/900,P/900)*150+Nl(R/230+7,P/230)*40,A=Math.max(0,(S-1500)/6e3)*380,$=Math.abs(S-h(Math.atan2(P,R))),B=Math.exp(-(($/260)**2))*70,Z=Math.min(1,Math.max(0,(S-o)/300));return s-30+(_-60-B)*(.35+.65*Z)+A},u=(R,P)=>{let S=Math.hypot(R,P),_=Math.abs(S-h(Math.atan2(P,R))),A=6,$=Math.hypot(d(R+A,P)-d(R-A,P),d(R,P+A)-d(R,P-A))/(2*A),B=Nl(R/1300+3.1,P/1300-1.7,4)*.9+Nl(R/330,P/330,3)*.35+$*1.6;return B+=(d(R,P)-s)/900,B-=Math.exp(-((_/650)**2))*.32,B+=Math.exp(-(((S-o)/220)**2))*.5,My(.55,.63,B)},f=[],p=[],v=[];for(let R=0;R<=l;R++){let P=R/l,S=o*.35,_=S*Math.pow(a/S,P*P*.4+P*.6);for(let A=0;A<=c;A++){let $=A/c*Math.PI*2,B=Math.cos($)*_,Z=Math.sin($)*_;f.push(B,d(B,Z),-Z),v.push(_<o?1:u(B,Z))}}for(let R=0;R<l;R++)for(let P=0;P<c;P++){let S=R*(c+1)+P,_=S+c+1;p.push(S,_,S+1,S+1,_,_+1)}let g=new Je;g.setAttribute("position",new Se(f,3)),g.setAttribute("wood",new Se(v,1)),g.setIndex(p),g.computeVertexNormals();let m={tNoise:{value:e},uR0:{value:o},...n},b=new cn({roughness:1,color:16777215});b.customProgramCacheKey=()=>"wild2",b.onBeforeCompile=R=>{Object.assign(R.uniforms,m),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute float wood; varying vec3 vW; varying vec3 vN; varying float vWood;`).replace("#include <project_vertex>",`#include <project_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = normal; vWood = wood;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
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
      }`)};let M=new We(g,b);M.receiveShadow=!1,r.add(M);let y=[];{let R=nn(55),P=t?3e3:9e3;for(let S=0;S<P*4&&y.length<P;S++){let _=R()*Math.PI*2,A=o+20+Math.pow(R(),1.8)*950,$=Math.cos(_)*A,B=Math.sin(_)*A;u($,B)<.55+R()*.3||y.push([$,B,7+R()*7])}for(let S=0;S<(t?120:360);S++){let _=R()*Math.PI*2,A=o+200+R()*900,$=Math.cos(_)*A,B=Math.sin(_)*A;u($,B)>.3||y.push([$,B,8+R()*6])}}{let R=[];for(let B=0;B<=360;B++){let Z=B/360*Math.PI*2,H=h(Z);R.push([Math.cos(Z)*H,Math.sin(Z)*H])}let S=[];for(let B=0;B<R.length-1;B++){let[Z,H]=R[B],[D,J]=R[B+1],E=Math.hypot(D-Z,J-H),q=-(J-H)/E,Q=(D-Z)/E,j=14*(.8+.4*Math.sin(B*.37)),St=14*(.8+.4*Math.sin((B+1)*.37)),Pt=d(Z,H)+3,ht=d(D,J)+3,z=[[Z-q*j,H-Q*j,Pt],[Z+q*j,H+Q*j,Pt],[D+q*St,J+Q*St,ht],[D-q*St,J-Q*St,ht]];for(let at of[0,2,1,0,3,2])S.push(z[at][0],z[at][2],-z[at][1])}let _=new Je;_.setAttribute("position",new Se(S,3));let A=new Float32Array(S.length);for(let B=1;B<A.length;B+=3)A[B]=1;_.setAttribute("normal",new mn(A,3));let $=new cn({color:1713190,roughness:.06,metalness:0,envMapIntensity:2.2,side:dn});r.add(new We(_,$))}let I={tNoise:{value:e},uTime:n.uTime,uColor:{value:new be(14208962)},uFog:{value:1},uR0:{value:o}},T=new xn({uniforms:I,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1900.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 700.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w), ang = atan(-w.y, w.x);
        float riv = uR0 * 2.1 + sin(ang * 3.0) * 160.0 + sin(ang * 7.0 + 1.3) * 70.0;
        float valley = exp(-pow((r - riv) / 520.0, 2.0));
        float a = smoothstep(0.32, 0.8, n) * (0.25 + 0.75 * valley) * smoothstep(uR0 * 1.02, uR0 * 1.4, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.18 * uFog);
      }`});for(let R of[s-55,s-25]){let P=new We(new lr(o,a*.95,96,1),T);P.rotation.x=-Math.PI/2,P.position.y=R,P.renderOrder=2,r.add(P)}return{group:r,height:d,trees:y,mist:I}}var Wt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},ri=(i,t,e)=>Math.max(t,Math.min(e,i)),dr=(i,t,e)=>i+(t-i)*e,Si=i=>i*Math.PI/180,gi=0,Kt=(i,t,e)=>[i,e+gi,-t],ee=(i,t=1)=>{let e=new be(i);return[e.r*t,e.g*t,e.b*t]},wy=(i,t,e)=>[dr(i[0],t[0],e),dr(i[1],t[1],e),dr(i[2],t[2],e)],fe=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],xi=i=>{let t=0;for(let e=0;e<i.length-1;e++)t+=i[e][0]*i[e+1][1]-i[e+1][0]*i[e][1];return t/2},_o=i=>{let t=0,e=0,n=i.length-1;for(let s=0;s<n;s++)t+=i[s][0],e+=i[s][1];return[t/n,e/n]},Sy={clay:"town-clay.jpg",clayN:"town-clay-n.jpg",slate:"town-slate.jpg",slateN:"town-slate-n.jpg",road:"town-road.jpg",yard:"town-yard.jpg",grass:"town-grass.jpg",meadow:"town-meadow.jpg",stone:"town-stone.jpg",wood:"town-wood.jpg",plaster:"plaster.jpg"};function jd(i=""){let t={};return Promise.all(Object.entries(Sy).map(([e,n])=>new Promise(s=>{let r=new Image;r.onload=()=>{t[e]=r,s()},r.onerror=()=>s(),r.src=i+n}))).then(()=>t)}var Li={sun:16765858,sunPower:3.6,elevation:22,sky:11056320,horizon:15912856,below:6114102,envPower:.62,fog:13217416,fogDensity:.0011};function Ey(i,t=[0,0]){if(Number.isInteger(i.landmark)&&i.walls[i.landmark])return Math.floor(i.walls[i.landmark].g/64);let e=new Map,n=new Set;for(let o of i.walls){let a=Math.floor(o.g/64);e.has(a)||e.set(a,{pts:[],A:0});let l=e.get(a);l.pts.push(...o.p.slice(0,-1)),l.A+=Math.abs(xi(o.p));for(let c=0;c<o.p.length-1;c++)qn(t[0],t[1],...o.p[c],...o.p[c+1])<10&&n.add(a)}let s=-1,r=-1;for(let[o,a]of e){if(a.A<180||n.has(o))continue;let l=rs(a.pts,a.A);if(!l||l.fill<.6||l.a>32||l.b<4)continue;let c=Math.hypot(l.c[0]-t[0],l.c[1]-t[1]),h=Math.min(a.A,600)*Math.exp(-c/70)*(.8+.4*Wt(o*1.37+.2));h>r&&(r=h,s=o)}return s}function Zd(i,t){let e=[],n=0;for(let s of i.walls)Math.floor(s.g/64)===t&&(e.push(...s.p.slice(0,-1)),n+=Math.abs(xi(s.p)));return e.length?rs(e,n):null}function Ty(i,{exaggerate:t=1,area:e=null}={}){let n=i.height,s=i.half,r=2,o=Math.ceil(2*s/r)+1,a=new Float32Array(o*o),l=(p,v,g,m)=>{g=ri(g,0,v-1.001),m=ri(m,0,v-1.001);let b=Math.floor(g),M=Math.floor(m),y=g-b,I=m-M,T=M*v+b;return(p[T]*(1-y)+p[T+1]*y)*(1-I)+(p[T+v]*(1-y)+p[T+v+1]*y)*I},c=()=>0;if(n){let p=n.n,v=n.step,g=new Float32Array(p*p),m=new Float32Array(p*p);for(let M=0;M<p*p;M++)g[M]=n.min+n.d[M]*n.q;for(let M=0;M<2;M++){for(let y=0;y<p;y++)for(let I=0;I<p;I++){let T=0,R=0;for(let P=-1;P<=1;P++)for(let S=-1;S<=1;S++){let _=I+S,A=y+P;_>=0&&A>=0&&_<p&&A<p&&(T+=g[A*p+_],R++)}m[y*p+I]=T/R}[g,m]=[m,g]}let b=l(g,p,(p-1)/2,(p-1)/2);c=(M,y)=>(l(g,p,(M+s)/v,(y+s)/v)-b)*t}let h=(p,v,g,m)=>{for(let b=0;b<p.length-1;b++){let[M,y]=p[b],[I,T]=p[b+1],R=v/2+m,P=Math.max(0,Math.floor((Math.min(M,I)-R+s)/r)),S=Math.min(o-1,Math.ceil((Math.max(M,I)+R+s)/r)),_=Math.max(0,Math.floor((Math.min(y,T)-R+s)/r)),A=Math.min(o-1,Math.ceil((Math.max(y,T)+R+s)/r));for(let $=_;$<=A;$++)for(let B=P;B<=S;B++){let Z=qn(-s+B*r,-s+$*r,M,y,I,T);if(Z>=R)continue;let H=Z<v/2?1:1-(Z-v/2)/m,D=H*H*(3-2*H),J=$*o+B;g*D>a[J]&&(a[J]=g*D)}}};for(let p of i.waterLines||[])h(p.p,p.w+1,1.5,6);for(let p of[...i.water||[],...i.pools||[]])for(let v of p){h(v,1,.9,3);let g=1e9,m=1e9,b=-1e9,M=-1e9;for(let[y,I]of v)g=Math.min(g,y),b=Math.max(b,y),m=Math.min(m,I),M=Math.max(M,I);for(let y=m;y<=M;y+=r)for(let I=g;I<=b;I+=r)if(la(v,I,y)){let T=Math.round((y+s)/r)*o+Math.round((I+s)/r);T>=0&&T<a.length&&(a[T]=Math.max(a[T],1.2))}}for(let p of i.lines)p.k!=="trail"&&h(p.p,p.w,.12,1.5);let d=(p,v)=>c(p,v)-l(a,o,(p+s)/r,(v+s)/r);if(!e)return{at:d,flat:!n};let u=1e9;for(let p=0;p<e.length;p++)u=Math.min(u,qn(0,0,...e[p],...e[(p+1)%e.length]));return{at:(p,v)=>{let g=d(p,v);if(Math.hypot(p,v)<u-8)return g;let m=bu(e,p,v);if(m>-5)return g;let b=Math.sin(p*.031+v*.017)*Math.sin(v*.027-p*.013),M=(fr(p*.06+1,v*.055+2)-.5)*2,y=Math.max(0,-m-5+b*10+M*4),I=Math.min(1,y/60),T=Math.sin(p*.0041+v*.0027)*.9+Math.sin(v*.011-p*.007)*.35,R=Fl(.55,.85,Math.sin(p*.057+v*.021+b*2)*Math.sin(v*.049-p*.033)*.5+.5),P=I*5+T+M*.3,S=P-Math.floor(P),_=(Math.floor(P)-T+dr(Fl(.5,1,S),S,R))/5,A=ri(_*.7+I*.3,0,1),$=Fl(0,.08,I)*A,B=((fr(p*.045+v*.012,v*.05-p*.01)-.5)*1.6+(fr(p*.17+3.1,v*.15-p*.06)-.5)*.9+(fr(p*.43-v*.2,v*.39+5.7)-.5)*.4)*6;return g-$*(150+B*2)-Math.min(y,4)*.6+B*$-Math.min(140,Math.max(0,y-58)*1.5)},flat:!n,floor:-150}}function fr(i,t){let e=(c,h)=>{let d=Math.sin(c*127.1+h*311.7)*43758.5453;return d-Math.floor(d)},n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o);return(e(n,s)*(1-a)+e(n+1,s)*a)*(1-l)+(e(n,s+1)*(1-a)+e(n+1,s+1)*a)*l}var Fl=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function os(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function as(i,{repeat:t=!0,srgb:e=!0,aniso:n=8}={}){let s=i instanceof HTMLCanvasElement?new mi(i):new Vn(i);return e&&(s.colorSpace=En),t&&(s.wrapS=s.wrapT=Bs),s.anisotropy=n,s.needsUpdate=!0,s}function Ay(i=256,t=9){let e=os(i),n=e.getContext("2d"),s=n.createImageData(i,i),r=nn(t),o=l=>{let c=new Float32Array(l*l);for(let h=0;h<c.length;h++)c[h]=r();return(h,d)=>{let u=h/i*l,f=d/i*l,p=Math.floor(u),v=Math.floor(f),g=u-p,m=f-v,b=(I,T)=>c[(T%l+l)%l*l+(I%l+l)%l],M=g*g*(3-2*g),y=m*m*(3-2*m);return dr(dr(b(p,v),b(p+1,v),M),dr(b(p,v+1),b(p+1,v+1),M),y)}},a=[[o(4),o(8),o(16)],[o(8),o(16),o(32)],[o(16),o(32),o(64)]];for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(l*i+c)*4;for(let d=0;d<3;d++){let[u,f,p]=a[d];s.data[h+d]=ri((u(c,l)*.55+f(c,l)*.3+p(c,l)*.15)*255,0,255)}s.data[h+3]=255}return n.putImageData(s,0,0),e}var Ry=(()=>{let t=(n,s,r,o,a={})=>({x:n/512,y:1-s/512,w:r/512,h:o/512,...a}),e=(n,s,r)=>({x:n/512,y:r/2/512,w:s/512,h:r/512,door:!0});return{timber:[t(66,88,48,56),t(320,88,48,56),t(192,214,44,46),t(448,214,44,46),t(66,344,48,56),t(448,344,48,56),e(260,46,150)],stone:[t(128,110,34,64,{arch:!0}),t(384,110,34,64,{arch:!0}),t(100,370,34,64,{arch:!0}),e(330,52,150)],plank:[t(150,100,40,40),t(400,110,40,40),t(120,360,40,40),e(330,60,160)]}})();function Cy(i,t){let s=os(512,512),r=s.getContext("2d"),o=nn(i.length*7+3),a=(u,f,p,v=1)=>{if(u){r.globalAlpha=v;for(let g=0;g<512;g+=p)for(let m=0;m<512;m+=f)r.drawImage(u,m,g,f,p);r.globalAlpha=1}},l=[],c=(u,f,p,v,g=!1)=>{if(r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-p/2-4,f-v/2-4,p+8,v+8),r.fillStyle="#0e0c0b",r.beginPath(),g?(r.moveTo(u-p/2,f+v/2),r.lineTo(u-p/2,f-v/2+p/2),r.arc(u,f-v/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,f+v/2)):r.rect(u-p/2,f-v/2,p,v),r.fill(),r.fillStyle="rgba(70,52,36,0.9)",r.fillRect(u-1.5,f-v/2,3,v),r.fillRect(u-p/2,f-1.5,p,3),r.fillStyle="rgba(150,140,120,0.55)",r.fillRect(u-p/2-6,f+v/2+2,p+12,5),!g&&o()<.7){let m=["#3f5a4a","#5a3f30","#44505e","#6a5a3a","#4a3a2a"][Math.floor(o()*5)];r.fillStyle=m,r.fillRect(u-p/2-4-p*.48,f-v/2-2,p*.46,v+4),r.fillRect(u+p/2+4,f-v/2-2,p*.46,v+4),r.fillStyle="rgba(0,0,0,0.25)";for(let b of[u-p/2-4-p*.48,u+p/2+4])for(let M=1;M<4;M++)r.fillRect(b,f-v/2+M*v/4,p*.46,2)}l.push([u,f,p,v,g])},h=(u,f,p)=>{r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-f/2-4,512-p-4,f+8,p+4),r.fillStyle="#4a3424",r.fillRect(u-f/2,512-p,f,p),r.fillStyle="rgba(0,0,0,0.3)";for(let v=1;v<4;v++)r.fillRect(u-f/2+v*f/4,512-p,2,p);r.fillStyle="#1c1814",r.fillRect(u+f/4,512-p/2,4,4)};if(i==="timber"){r.fillStyle="#e9e2d2",r.fillRect(0,0,512,512),a(t.plaster,256,256,.75);for(let f=0;f<1800;f++)r.fillStyle=`rgba(${80+o()*50},${62+o()*40},${40+o()*30},${o()*.08})`,r.fillRect(o()*512,o()*512,3+o()*30,2+o()*12);let u=(f,p,v,g,m)=>{r.strokeStyle="#2e2219",r.lineWidth=m,r.beginPath(),r.moveTo(f,p),r.lineTo(v,g),r.stroke()};for(let f of[0,256]){for(let v of[5,128,256,384,507])u(v,f,v,f+256,10);u(0,f+5,512,f+5,11),u(0,f+168,512,f+168,9),u(0,f+251,512,f+251,11);let p=f?1:-1;for(let[v,g]of[[5,128],[256,384]])u(p>0?v:g,f+168,p>0?g:v,f+8,7);for(let[v,g]of[[128,256],[507,384]])u(v,f+168,g,f+8,7)}t.wood&&(r.save(),r.globalCompositeOperation="multiply",r.globalAlpha=.35,a(t.wood,128,128),r.restore()),c(66,88,48,56),c(320,88,48,56),c(192,214,44,46),c(448,214,44,46),c(66,344,48,56),c(448,344,48,56),h(260,46,150)}else if(i==="stone")r.fillStyle="#b8ab98",r.fillRect(0,0,512,512),a(t.stone,256,256),c(128,110,34,64,!0),c(384,110,34,64,!0),c(100,370,34,64,!0),h(330,52,150);else{if(r.fillStyle="#7a6650",r.fillRect(0,0,512,512),t.wood){r.save(),r.translate(512,0),r.rotate(Math.PI/2);for(let u=0;u<512;u+=256)for(let f=0;f<768;f+=256)r.drawImage(t.wood,f-128,u,256,256);r.restore()}r.fillStyle="rgba(255,235,200,0.16)",r.fillRect(0,0,512,512),c(150,100,40,40),c(400,110,40,40),c(120,360,40,40),h(330,60,160)}for(let u=0;u<120;u++){let f=o()*512,p=4+o()*26,v=o()<.5?0:256,g=r.createLinearGradient(0,v,0,v+60+o()*120);g.addColorStop(0,`rgba(40,30,20,${.08+o()*.15})`),g.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=g,r.fillRect(f,v,p,200)}let d=r.createLinearGradient(0,422,0,512);d.addColorStop(0,"rgba(40,32,22,0)"),d.addColorStop(1,"rgba(40,32,22,0.35)"),r.fillStyle=d,r.fillRect(0,422,512,90),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="rgba(0,0,0,0.55)";for(let[u,f,p,v,g]of l)r.beginPath(),g?(r.moveTo(u-p/2,f+v/2),r.lineTo(u-p/2,f-v/2+p/2),r.arc(u,f-v/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,f+v/2)):r.rect(u-p/2+2,f-v/2+2,p-4,v-4),r.fill();return r.restore(),s}function Iy(i){let t=os(256),e=t.getContext("2d");return e.fillStyle="#6a5440",e.fillRect(0,0,256,256),i.wood&&e.drawImage(i.wood,0,0,256,256),t}function Py(i,t){let s=os(256,128),r=s.getContext("2d"),o=h=>`#${new be(h).getHexString()}`,a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,o(Li.sky)),a.addColorStop(.42,o(14206632)),a.addColorStop(.5,o(Li.horizon)),a.addColorStop(.52,o(9074008)),a.addColorStop(1,o(Li.below)),r.fillStyle=a,r.fillRect(0,0,256,128);let l=((-i+90)/360%1+1)%1,c=.5-t/180;for(let h of[-256,0,256]){let d=r.createRadialGradient(l*256+h,c*128,0,l*256+h,c*128,56.32);d.addColorStop(0,"rgba(255,236,190,1)"),d.addColorStop(.08,"rgba(255,214,150,0.85)"),d.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=d,r.fillRect(0,0,256,128)}return s}var Bl=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}get count(){return this.pos.length/9}tri(t,e,n,s,r,o,a,l,c=l,h=l){let d=e[0]-t[0],u=e[1]-t[1],f=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2],m=u*g-f*v,b=f*p-d*g,M=d*v-u*p;if(!s){let y=Math.hypot(m,b,M)||1;s=[m/y,b/y,M/y],s[1]<-.01&&(s=s.map(I=>-I))}m*s[0]+b*s[1]+M*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,d=h,u=h,f=h){this.tri(t,e,n,r,o,a,l,h,d,u),this.tri(t,n,s,r,o,l,c,h,u,f)}box(t,e,n,s,r,o,a,l,c=l,h=1){let d=Math.cos(a),u=Math.sin(a),f=-u,p=d,v=(m,b,M)=>Kt(t+d*m+f*b,e+u*m+p*b,M),g=[[-r,-o],[r,-o],[r,o],[-r,o]];for(let m=0;m<4;m++){let[b,M]=g[m],[y,I]=g[(m+1)%4],T=(b+y)/2,R=(M+I)/2,P=Math.hypot(T,R),S=[(d*T+f*R)/P,0,-(u*T+p*R)/P],_=Math.hypot(y-b,I-M)/h,A=(s-n)/h;this.quad(v(b,M,n),v(y,I,n),v(y,I,s),v(b,M,s),S,[0,0],[_,0],[_,A],[0,A],fe(l,.8),fe(l,.8),l,l)}this.quad(v(-r,-o,s),v(r,-o,s),v(r,o,s),v(-r,o,s),[0,1,0],[0,0],[2*r/h,0],[2*r/h,2*o/h],[0,2*o/h],c)}geometry(){let t=new Je;return t.setAttribute("position",new Se(this.pos,3)),t.setAttribute("normal",new Se(this.nor,3)),t.setAttribute("uv",new Se(this.uv,2)),t.setAttribute("color",new Se(this.col,3)),t}mesh(t){let e=new We(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},Dy=["#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;`],Mu=["#include <project_vertex>",`#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
    vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
    vWorld = (modelMatrix * wp).xyz; vWorldN = normalize(mat3(modelMatrix) * wn); }`];function Mo(i,t,e,n){return i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace(...Dy).replace(Mu[0],i.isMeshBasicMaterial?Mu[1].replace("objectNormal","vec3(0.0, 1.0, 0.0)"):Mu[1]),e.vhead&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+e.vhead)),e.vertex&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.vertex)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;
`+(e.head||""));for(let[r,o]of Object.entries(e))r==="head"||r==="vhead"||r==="vertex"||(r[0]==="="?s.fragmentShader=s.fragmentShader.replace(`#include <${r.slice(1)}>`,o):s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,`#include <${r}>
${o}`))},i}var Qd=`
  vec4 noTile(sampler2D t, vec2 uv, vec2 w, float scale) {
    float k = texture2D(tNoise, w / scale).r * 8.0;
    float i = floor(k), f = fract(k);
    vec2 oa = sin(vec2(3.0, 7.0) * i), ob = sin(vec2(3.0, 7.0) * (i + 1.0));
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec4 a = textureGrad(t, uv + oa, dx, dy), b = textureGrad(t, uv + ob, dx, dy);
    return mix(a, b, smoothstep(0.2, 0.8, f - 0.1 * dot(a.rgb - b.rgb, vec3(1.0))));
  }`;function ur(i,t,{roof:e=!1,tiles:n=8,key:s,windows:r=!1,U:o={},noTile:a=!1}){return Mo(i,{tNoise:{value:t},...o},{head:"uniform sampler2D tNoise; uniform float uNight, uWet; float gWin; float gThatch = 0.0;"+Qd,[a?"=map_fragment":"map_fragment"]:(a?`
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
    }`:""},s+(a?"-nt":"")+(r?"-w":""))}function Ly(i,t){let e=t||i.boundary;if(e&&e.length>2)return xi([...e,e[0]])<0?[...e].reverse():e.slice();let n=i.half-58,s=4.2,r=[];for(let o=0;o<112;o++){let a=o/112*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=n/Math.pow(Math.abs(l)**s+Math.abs(c)**s,1/s);r.push([Math.round(l*h*10)/10,Math.round(c*h*10)/10])}return r}function bu(i,t,e){let n=1e9,s=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[r],[c,h]=i[o];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s),n=Math.min(n,qn(t,e,a,l,c,h))}return s?n:-n}function Uy(i,t={},e=[]){let n=[],s=(i.waterLines||[]).map(u=>({...u})),r=[...i.water||[]],o=(u,f)=>{let p=t[f];if(!p?.del){if(p?.k==="water"){s.push({p:u.p,w:Math.max(2.5,(p.w??u.w)*.7),i:f});return}n.push({...u,w:p?.w??u.w,i:f})}};i.lines.forEach(o),e.forEach((u,f)=>{!u?.p||u.p.length<2||(u.k==="road"?o({k:"road",w:u.w||5,p:u.p,drawn:f},`d${f}`):u.k==="river"?s.push({p:u.p,w:u.w||6,i:`d${f}`,drawn:f}):u.k==="lake"&&u.p.length>2&&r.push([[...u.p,u.p[0]]]))});let a=n.filter(u=>u.k!=="trail").map(u=>{let f=1e9,p=1e9,v=-1e9,g=-1e9;for(let[m,b]of u.p)f=Math.min(f,m),v=Math.max(v,m),p=Math.min(p,b),g=Math.max(g,b);return{l:u,x0:f,y0:p,x1:v,y1:g,m:u.w/2+8}}),l=u=>{let f=0,p=0;for(let v=1;v<u.p.length;v++){let[g,m]=u.p[v-1],[b,M]=u.p[v],y=Math.max(1,Math.ceil(Math.hypot(b-g,M-m)/3));for(let I=0;I<y;I++){let T=g+(b-g)*I/y,R=m+(M-m)*I/y;f++,a.some(P=>T>P.x0-P.m&&T<P.x1+P.m&&R>P.y0-P.m&&R<P.y1+P.m&&P.l.p.some((S,_)=>_>0&&qn(T,R,...P.l.p[_-1],...S)<P.m))&&p++}}return f>0&&p/f>.7},c=n.filter(u=>u.k!=="trail"||u.drawn!==void 0||!l(u)),h=u=>{let f=u.slice(0,-1);for(let p=0;p<2;p++){let v=[];for(let g=0;g<f.length;g++){let m=f[g],b=f[(g+1)%f.length];v.push([m[0]*.75+b[0]*.25,m[1]*.75+b[1]*.25],[m[0]*.25+b[0]*.75,m[1]*.25+b[1]*.75])}f=v}return[...f,f[0]]},d=(i.pools||[]).map(u=>[h(u[0]),...u.slice(1)]);return{...i,lines:c,waterLines:s,water:r,pools:d}}function tp(i,t={}){let e=t.art||{},n=t.tier==="phone",s=!n,r=t.edits||{},o=Uy(i,r.roads,r.drawn),a=o.half,l=new _n,c=nn(21),h=Ly(o,t.boundary),d=Ty(o,{exaggerate:t.exaggerate??1,area:h}),u=d.at,f=(x,L,k=0)=>bu(h,x,L)>k,p=t.landmark??Ey(o,t.centre||[0,0]),v=t.sunAzimuth??235,g=t.sunElevation??Li.elevation,m=new ut(Math.sin(Si(v))*Math.cos(Si(g)),Math.sin(Si(g)),-Math.cos(Si(v))*Math.cos(Si(g))).normalize(),b={buildings:0,trees:0,clutter:0,infill:0,types:{}},M=as(Ay(),{srgb:!1,aniso:1}),y=new si(a),I=new si(a),T=[],R=[],P=[],S=[],_=[],A=[],$=new si(a);for(let x of o.wood)$.fill(x);{let x=new si(a);x.fill([h]);for(let L=0;L<y.d.length;L++)x.d[L]||(y.d[L]=1);y.stroke(h,11,!0)}let B=(x,L=!0)=>e[x]?as(e[x],{repeat:L}):null,Z=x=>e[x]?as(e[x],{srgb:!1}):null,H={uNight:{value:0},uWet:{value:0},uRain:{value:0},uTime:{value:0},uWind:{value:1},uSkyC:{value:new be(9414082)},uCloudSh:{value:1}},D={};for(let x of["timber","stone","plank"])D[x]=ur(new cn({map:as(Cy(x,e)),vertexColors:!0,roughness:.93}),M,{key:"wall",windows:!0,U:H});let J={clay:ur(new cn({map:B("clay"),normalMap:Z("clayN"),normalScale:new jt(2.4,2.4),vertexColors:!0,roughness:.78}),M,{roof:!0,tiles:8,key:"clay",U:H,noTile:!0}),slate:ur(new cn({map:B("slate"),normalMap:Z("slateN"),normalScale:new jt(1.3,1.3),vertexColors:!0,roughness:.7}),M,{roof:!0,tiles:24,key:"slate",U:H,noTile:!0})},E=ur(new cn({map:as(Iy(e)),vertexColors:!0,roughness:.9}),M,{key:"trim",U:H}),q=ur(new cn({map:B("stone"),vertexColors:!0,roughness:.95}),M,{key:"stone",U:H,noTile:!0}),Q=Mo(new On({vertexColors:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),H,{head:"uniform float uNight;",color_fragment:"diffuseColor.rgb = mix(vec3(0.03, 0.026, 0.022), diffuseColor.rgb * 2.2, uNight) + diffuseColor.rgb * 0.06;"},"glow"),j=["timber","stone","plank","clay","slate","trim","masonry","glow","detail"],St=x=>x in D?D[x]:x in J?J[x]:x==="trim"||x==="detail"?E:x==="glow"?Q:q,Pt=128,ht=new Map,z=[],at=new Map,G=[.035,.03,.026],ct=()=>{let x=Object.fromEntries(j.map(k=>[k,new Bl])),L=x.glow.tri.bind(x.glow);return x.glow.tri=(k,O,ot,tt,it,X,At,V,et,K)=>{L(k,O,ot,tt,it,X,At,V,et,K),x.trim.tri(k,O,ot,tt,it,X,At,G)},x},Et=(x,L)=>{let k=`${Math.floor(x/Pt)}:${Math.floor(L/Pt)}`;return ht.has(k)||ht.set(k,ct()),ht.get(k)},C=null,xt=null;function ft(x,L,k,O,ot,tt,it){C=it||Et(k,O);let X=u(k,O),At=X;for(let[V,et]of tt||[]){let K=u(V,et);X=Math.max(X,K),At=Math.min(At,K)}return gi=X,xt={id:x,type:L,x:k,y:O,r:ot,z:X,drop:At-X,T:C,start:j.map(V=>C[V].pos.length/3)},b.types[L]=(b.types[L]||0)+1,xt}function pt(x={}){let L=Object.assign(xt,x);return L.end=j.map(k=>L.T[k].pos.length/3),z.push(L),at.set(L.id,L),xt=null,gi=0,L}let U=6.4,kt=6.4,Rt=[15853263,15259316,15722972,14468768,15127232,14077368,13615784].map(x=>ee(x,1)),Yt=[16777215,15260875,13682876,15786184,13156532].map(x=>ee(x)),Vt=[16777215,14206124,12101780,10128508].map(x=>ee(x)),le=[[1.35,1,.82],[1.2,1.02,.9],[1.05,.86,.74],[1.4,1,.74],[.9,.8,.7],[1.25,.92,.78],[.8,.72,.64],[1.15,.78,.6]],re=[[.56,.6,.68],[.46,.5,.57],[.52,.52,.55],[.62,.58,.56],[.4,.44,.5]],F=(x,L)=>x[Math.floor(L*x.length)%x.length],w=ee(13486271),mt=ee(1183500),Tt=ee(13616046);function wt(x,L,k,O,ot=0,tt={}){let it=x.length-1,X=xi(x)>0?1:-1,At=C[k],V=tt.jetty?Math.min(3,L-1.4):0,et=V?Jd(x,.42):x,K=gt=>gt/Math.max(kt,L+.1),Y=Math.min(0,tt.drop??xt?.drop??0)-.25,lt=(gt,Ct,Gt,Dt,It,Bt)=>{let Ut=ot;for(let ne=0;ne<it;ne++){let[me,Jt]=gt[ne],[Nt,ue]=gt[ne+1],Zt=Math.hypot(Nt-me,ue-Jt);if(Zt<.1)continue;let qt=(ue-Jt)/Zt*X,he=-(Nt-me)/Zt*X,_e=Ut/U,Ne=(Ut+Zt)/U;if(At.quad(Kt(me,Jt,Ct),Kt(Nt,ue,Ct),Kt(Nt,ue,Gt),Kt(me,Jt,Gt),[qt,0,-he],[_e,K(Ct)],[Ne,K(Ct)],[Ne,K(Gt)],[_e,K(Gt)],Dt,Dt,It,It),Bt){let ce=k==="stone"?.02:.07,Qt=k==="stone"?.25:.6;C.masonry.quad(Kt(me+qt*ce,Jt+he*ce,Y),Kt(Nt+qt*ce,ue+he*ce,Y),Kt(Nt+qt*ce,ue+he*ce,Qt),Kt(me+qt*ce,Jt+he*ce,Qt),[qt,0,-he],[Ut/2,Y/2],[(Ut+Zt)/2,Y/2],[(Ut+Zt)/2,Qt/2],[Ut/2,Qt/2],ee(6971476),ee(6971476),ee(10523780),ee(10523780))}Ut+=Zt}},nt=fe(O,.5),W=fe(O,.97),st=fe(O,.78);if(V){lt(x,0,1,nt,W,!0),lt(x,1,V,W,fe(O,.8)),lt(et,V,L,fe(O,.95),st);for(let gt=0;gt<it;gt++){let Ct=x[gt],Gt=x[gt+1],Dt=et[gt],It=et[gt+1],Bt=Math.hypot(Gt[0]-Ct[0],Gt[1]-Ct[1]);if(Bt<.1)continue;let Ut=(Gt[1]-Ct[1])/Bt*X,ne=-(Gt[0]-Ct[0])/Bt*X;C.trim.quad(Kt(Ct[0],Ct[1],V),Kt(Gt[0],Gt[1],V),Kt(It[0],It[1],V),Kt(Dt[0],Dt[1],V),[0,-1,0],[0,0],[Bt/1.5,0],[Bt/1.5,.2],[0,.2],ee(2760728)),C.trim.quad(Kt(Dt[0]+Ut*.03,Dt[1]+ne*.03,V-.02),Kt(It[0]+Ut*.03,It[1]+ne*.03,V-.02),Kt(It[0]+Ut*.03,It[1]+ne*.03,V+.3),Kt(Dt[0]+Ut*.03,Dt[1]+ne*.03,V+.3),[Ut,0,-ne],[0,0],[Bt/1.5,0],[Bt/1.5,.15],[0,.15],ee(4864040))}}else lt(x,0,1,nt,W,!0),lt(x,1,L,W,st);tt.quoins&&te(x,L,X),(s||tt.detail)&&Mt(V?[[x,0,V],[et,V,L]]:[[x,0,L]],k,ot,X,L)}function Mt(x,L,k,O,ot){let tt=Ry[L];if(!tt)return;let it=Math.max(kt,ot+.1),X=C.detail,At=Math.abs(k*13.7+ot*3.1),V=[ee(11024938),ee(14200896),ee(9067168),ee(15261904),ee(12081770)],et=[ee(3820092),ee(5913130),ee(4081232),ee(5917748),ee(4864554),ee(6960166)];for(let[K,Y,lt]of x){let nt=k;for(let W=0;W<K.length-1;W++){let[st,gt]=K[W],[Ct,Gt]=K[W+1],Dt=Math.hypot(Ct-st,Gt-gt);if(Dt<.1)continue;let It=(Ct-st)/Dt,Bt=(Gt-gt)/Dt,Ut=Bt*O,ne=-It*O;for(let me of tt){let Jt=me.y*it,Nt=Jt+me.h*it/2,ue=Jt-me.h*it/2;if(!(ue<Y+.2||Nt>lt-.15))for(let Zt=Math.floor((nt-k)/U)-1;Zt*U+k<nt+Dt+U;Zt++){let qt=(Zt+me.x)*U+k-nt,he=me.w*U/2;if(qt-he<.45||qt+he>Dt-.45)continue;let _e=Wt(At+Zt*7.1+me.x*31+W*3.3),Ne=st+It*qt,ce=gt+Bt*qt,Qt=(Ue,ze,ln)=>Kt(Ne+It*Ue+Ut*ze,ce+Bt*Ue+ne*ze,ln),Pe=[Ut,0,-ne];if(me.door){let Ue=he+.25,ze=Nt+.12,ln=.65;X.quad(Qt(-Ue,.02,ze+.35),Qt(Ue,.02,ze+.35),Qt(Ue,ln,ze),Qt(-Ue,ln,ze),[Ut*.5,.86,-ne*.5],[0,0],[1,0],[1,.3],[0,.3],ee(6961704));for(let $e of[-1,1])X.tri(Qt($e*Ue,.02,ze+.35),Qt($e*Ue,ln,ze),Qt($e*Ue,.02,ze-.3),[It*$e,0,-Bt*$e],[0,0],[.2,0],[0,.2],ee(3811870));continue}{let Ue=L==="stone",ze=ee(Ue?11576462:4863526),ln=Math.atan2(Bt,It),$e=he+.14,tn=.13;X.quad(Qt(-$e,tn,ue-.16),Qt($e,tn,ue-.16),Qt($e,tn,ue-.02),Qt(-$e,tn,ue-.02),Pe,[0,0],[.2,0],[.2,.05],[0,.05],fe(ze,.75)),Ue&&X.quad(Qt(-$e-.06,.05,Nt+.02),Qt($e+.06,.05,Nt+.02),Qt($e+.06,.05,Nt+.2),Qt(-$e-.06,.05,Nt+.2),Pe,[0,0],[.2,0],[.2,.05],[0,.05],fe(ze,.95))}if(!me.arch){if(_e<.8){let Ue=he*.95,ze=1.2+Wt(_e*9.1)*.9,ln=et[Math.floor(Wt(_e*3.7)*6)];for(let $e of[-1,1]){let tn=$e*(he+.04),Ai=Math.cos(ze),ve=Math.sin(ze),Ve=tn+$e*Ue*Ai,De=.04+Ue*ve,Fe=[It*$e*ve-Ut*Ai,0,-(Bt*$e*ve-ne*Ai)];for(let we=0;we<2;we++){let Me=we/2+.015,He=(we+1)/2-.015,ge=tn+(Ve-tn)*Me,Le=tn+(Ve-tn)*He,yn=.04+(De-.04)*Me+.005,un=.04+(De-.04)*He+.005;X.quad(Qt(ge,yn,ue-.02),Qt(Le,un,ue-.02),Qt(Le,un,Nt+.02),Qt(ge,yn,Nt+.02),Fe,[0,0],[.25,0],[.25,.5],[0,.5],fe(ln,.62+.22*Wt(_e*11.3+we+$e)))}X.quad(Qt(Ve,De,ue-.02),Qt(tn,.04,ue-.02),Qt(tn,.04,Nt+.02),Qt(Ve,De,Nt+.02),[-It*$e*ve,0,Bt*$e*ve],[0,0],[.25,0],[.25,.5],[0,.5],fe(ln,.7))}}if(_e>.45&&ue>1.6){let Ue=he+.05,ze=ue-.05;X.box(Ne+Ut*.14,ce+ne*.14,ze-.2,ze,Ue,.12,Math.atan2(Bt,It),ee(4863012),ee(3811868),.5);let ln=V[Math.floor(Wt(_e*5.3)*5)];X.box(Ne+Ut*.16,ce+ne*.16,ze,ze+.16,Ue*.92,.13,Math.atan2(Bt,It),fe(ee(3824170),.9),ln,.5)}}}}nt+=Dt}}}function te(x,L,k){let O=x.length-1;for(let ot=0;ot<O;ot++){let tt=x[ot],it=x[(ot-1+O)%O],X=x[ot+1],At=[it[0]-tt[0],it[1]-tt[1]],V=[X[0]-tt[0],X[1]-tt[1]],et=Math.hypot(...At),K=Math.hypot(...V);if(!(et<1.5||K<1.5||Math.abs((At[0]*V[0]+At[1]*V[1])/(et*K))>.5))for(let[Y,lt,nt,W]of[[At,et,it,tt],[V,K,tt,X]]){let st=(W[1]-nt[1])/lt*k,gt=-(W[0]-nt[0])/lt*k,Ct=Y[0]/lt,Gt=Y[1]/lt,Dt=0;for(let It=.6;It<L-.3;It+=.34,Dt++){let Bt=(Dt%2?.32:.6)*(.9+Wt(ot+It)*.2),Ut=tt[0]+st*.035,ne=tt[1]+gt*.035,me=fe(ee(14866112),.85+Wt(It*7+ot)*.25);C.masonry.quad(Kt(Ut,ne,It),Kt(Ut+Ct*Bt,ne+Gt*Bt,It),Kt(Ut+Ct*Bt,ne+Gt*Bt,It+.3),Kt(Ut,ne,It+.3),[st,0,-gt],[0,It/2],[Bt/2,It/2],[Bt/2,(It+.3)/2],[0,(It+.3)/2],me)}}}}function rt(x){let[L,k]=x.c,[O,ot]=x.u,tt=-ot,it=O,X=(Jt,Nt,ue)=>Kt(L+O*Jt+tt*Nt,k+ot*Jt+it*Nt,ue),At=C[x.mat],V=x.mat==="clay"?2.6:2.2,et=x.seed??0,K=x.eave+x.rise,Y=x.oe??.5,lt=x.og??.3,nt=x.eave-x.rise*Y/x.b,W=x.b+Y,st=x.a+lt,gt=Math.hypot(W,K-nt),Ct=fe(x.tint,.8),Gt=x.tint,Dt=x.hip?Math.max(0,st-W):st,It=Math.max(1,Math.min(6,Math.round(st/2.2))),Bt=x.sag??0,Ut=Jt=>K-Bt*Math.sin(Math.PI*Jt),ne=Jt=>nt-Bt*.35*Math.sin(Math.PI*Jt);for(let Jt of[1,-1]){for(let Nt=0;Nt<It;Nt++){let ue=Nt/It,Zt=(Nt+1)/It,qt=-st+2*st*ue,he=-st+2*st*Zt,_e=qt*Dt/st,Ne=he*Dt/st,ce=.86+.28*Wt(et*3.7+Nt*5.1+Jt),Qt=.94+.12*Wt(et+Nt*1.9-Jt),Pe=[Ct[0]*ce*Qt,Ct[1]*ce,Ct[2]*ce/Qt],Ue=[Gt[0]*ce*Qt,Gt[1]*ce,Gt[2]*ce/Qt];At.quad(X(qt,Jt*W,ne(ue)),X(he,Jt*W,ne(Zt)),X(Ne,0,Ut(Zt)),X(_e,0,Ut(ue)),null,[qt/V,0],[he/V,0],[Ne/V,gt/V],[_e/V,gt/V],Pe,Pe,Ue,Ue)}C.trim.quad(X(-st,Jt*W,nt),X(st,Jt*W,nt),X(st,Jt*W,nt-.22),X(-st,Jt*W,nt-.22),[tt*Jt,0,-it*Jt],[0,0],[2*st/1.5,0],[2*st/1.5,.15],[0,.15],ee(4864556))}if(x.tint[0]>5){let Jt=fe(x.tint,1),Nt=[x.tint[0],x.tint[1]*.85,x.tint[2]*.85],ue=(Zt,qt)=>[[Zt-.55,qt+(K-nt)*(.55/W)+.04],[Zt+.12,qt+.26],[Zt+.3,qt-.02],[Zt+.12,qt-.32],[Zt-.25,qt-.36]];for(let Zt of[1,-1])for(let qt=0;qt<It;qt++){let he=qt/It,_e=(qt+1)/It,Ne=-st+2*st*he,ce=-st+2*st*_e,Qt=ue(W,ne(he)),Pe=ue(W,ne(_e));for(let Ue=0;Ue<Qt.length-1;Ue++){let ze=[X(Ne,Zt*Qt[Ue][0],Qt[Ue][1]),X(ce,Zt*Pe[Ue][0],Pe[Ue][1]),X(ce,Zt*Pe[Ue+1][0],Pe[Ue+1][1]),X(Ne,Zt*Qt[Ue+1][0],Qt[Ue+1][1])],ln=Qt[Ue+1][0]-Qt[Ue][0],$e=Qt[Ue+1][1]-Qt[Ue][1],tn=Math.hypot(ln,$e)||1,Ai=-$e/tn,ve=ln/tn;At.quad(...ze,[tt*Zt*Ai,ve,-it*Zt*Ai],[Ne/V,0],[ce/V,0],[ce/V,.05],[Ne/V,.05],Jt)}}if(x.hip)for(let Zt of[1,-1]){let qt=ue(st,nt);for(let he=0;he<qt.length-1;he++){let _e=qt[he+1][0]-qt[he][0],Ne=qt[he+1][1]-qt[he][1],ce=Math.hypot(_e,Ne)||1,Qt=-Ne/ce,Pe=_e/ce;At.quad(X(Zt*qt[he][0],-W,qt[he][1]),X(Zt*qt[he][0],W,qt[he][1]),X(Zt*qt[he+1][0],W,qt[he+1][1]),X(Zt*qt[he+1][0],-W,qt[he+1][1]),[O*Zt*Qt,Pe,-ot*Zt*Qt],[-W/V,0],[W/V,0],[W/V,.05],[-W/V,.05],Jt)}}if(Dt>.3){let Zt=[[-.6,-.28],[-.36,.14],[0,.3],[.36,.14],[.6,-.28]];for(let qt=0;qt<It;qt++){let he=qt/It,_e=(qt+1)/It,Ne=(-st+2*st*he)*Dt/st,ce=(-st+2*st*_e)*Dt/st;for(let Qt=0;Qt<Zt.length-1;Qt++){let Pe=Zt[Qt+1][0]-Zt[Qt][0],Ue=Zt[Qt+1][1]-Zt[Qt][1],ze=Math.hypot(Pe,Ue),ln=-Ue/ze,$e=Pe/ze;At.quad(X(Ne,Zt[Qt+1][0],Ut(he)+Zt[Qt+1][1]),X(ce,Zt[Qt+1][0],Ut(_e)+Zt[Qt+1][1]),X(ce,Zt[Qt][0],Ut(_e)+Zt[Qt][1]),X(Ne,Zt[Qt][0],Ut(he)+Zt[Qt][1]),[tt*ln,$e,-it*ln],[Ne/V,1.2],[ce/V,1.2],[ce/V,1.3],[Ne/V,1.3],Nt)}}}}if(x.hip){let Jt=Math.hypot(st-Dt,K-nt);for(let ue of[1,-1])At.tri(X(ue*st,-W,nt),X(ue*st,W,nt),X(ue*Dt,0,K),null,[-W/V,0],[W/V,0],[0,Jt/V],Ct,Ct,Gt);let Nt=fe(x.tint,.62);if(x.tint[0]<5)for(let ue of[1,-1])for(let Zt of[1,-1]){let qt=X(ue*Dt,0,K+.08),he=X(ue*st,Zt*W,nt+.06),_e=[tt*.12,0,-it*.12];At.quad([qt[0]-_e[0],qt[1],qt[2]-_e[2]],[qt[0]+_e[0],qt[1],qt[2]+_e[2]],[he[0]+_e[0],he[1],he[2]+_e[2]],[he[0]-_e[0],he[1],he[2]-_e[2]],null,[0,.1],[.1,.1],[.1,.2],[0,.2],Nt)}}else for(let Jt of[1,-1]){let Nt=C[x.wall],ue=Jt*x.a,Zt=.56;Nt.tri(X(ue,-x.b,x.eave),X(ue,x.b,x.eave),X(ue,0,K-.05),[O*Jt,0,-ot*Jt],[0,Zt],[2*x.b/U,Zt],[x.b/U,Math.min(.98,Zt+(K-x.eave)/kt)],x.gable,x.gable,fe(x.gable,1.05));for(let qt of[1,-1])C.trim.quad(X(Jt*st,qt*W,nt),X(Jt*st,0,K),X(Jt*st,0,K-.25),X(Jt*st,qt*W,nt-.25),[O*Jt,0,-ot*Jt],[0,0],[1,0],[1,.1],[0,.1],ee(4075556))}if(Dt>.3){let Jt=fe(x.tint,.62);for(let Nt=0;Nt<It;Nt++){let ue=Nt/It,Zt=(Nt+1)/It,qt=(-st+2*st*ue)*Dt/st,he=(-st+2*st*Zt)*Dt/st;for(let _e of[1,-1])At.quad(X(qt,0,Ut(ue)+.12),X(he,0,Ut(Zt)+.12),X(he,_e*.22,Ut(Zt)-.06),X(qt,_e*.22,Ut(ue)-.06),null,[0,.1],[(he-qt)/V,.1],[(he-qt)/V,.18],[0,.18],Jt)}}let me=Jt=>K-(K-x.eave)*Jt/x.b;for(let Jt of x.dormers||[]){let{s:Nt,side:ue}=Jt,Zt=.75,qt=x.b*.72,he=me(qt)-.1,_e=he+1.15,Ne=_e+.62;if(Ne>K-.3)continue;let ce=(K-Ne)*x.b/(K-x.eave),Qt=(K-_e)*x.b/(K-x.eave),Pe=(ze,ln,$e)=>X(Nt+ze,ue*ln,$e),Ue=wy(x.gable,[.3,.25,.2],.25);C.trim.quad(Pe(-Zt,qt,he),Pe(Zt,qt,he),Pe(Zt,qt,_e),Pe(-Zt,qt,_e),[tt*ue,0,-it*ue],[0,0],[1,0],[1,.7],[0,.7],Ue),C.trim.tri(Pe(-Zt,qt,_e),Pe(Zt,qt,_e),Pe(0,qt,Ne),[tt*ue,0,-it*ue],[0,0],[1,0],[.5,.4],Ue),C.glow.quad(Pe(-Zt*.55,qt+.02,he+.2),Pe(Zt*.55,qt+.02,he+.2),Pe(Zt*.55,qt+.02,_e-.15),Pe(-Zt*.55,qt+.02,_e-.15),[tt*ue,0,-it*ue],[0,0],[.1,0],[.1,.1],[0,.1],[.9,.55,.22]);for(let ze of[1,-1])C.trim.tri(Pe(ze*Zt,qt,he),Pe(ze*Zt,qt,_e),Pe(ze*Zt,Qt,_e),[O*ze,0,-ot*ze],[0,0],[0,.5],[.8,.5],fe(Ue,.8));for(let ze of[1,-1])At.quad(Pe(ze*(Zt+.18),qt+.18,_e-.1),Pe(0,qt+.18,Ne+.04),Pe(0,ce,Ne+.04),Pe(ze*(Zt+.18),ce,_e-.1),null,[0,0],[.4,0],[.4,.6],[0,.6],fe(x.tint,.92))}for(let Jt of x.chimneys||[]){let Nt=Jt.t,ue=me(Math.abs(Nt))-.6,Zt=K+.9+Jt.up,qt=Jt.big?.7:.42,he=L+O*Jt.s+tt*Nt,_e=k+ot*Jt.s+it*Nt;C.masonry.box(he,_e,ue,Zt,qt,qt*.8,Math.atan2(ot,O),ee(11839638),ee(3814448),1.6),C.masonry.box(he,_e,Zt,Zt+.14,qt+.08,qt*.8+.08,Math.atan2(ot,O),ee(9076848),ee(2499102),1.6),S.push({x:he,y:_e,z:Zt+.2+gi,owner:xt?.id,dark:!!Jt.big})}}function vt(x,L,k,O,ot={}){let tt=ot.sides||14,it=C.masonry,X=Math.min(0,xt?.drop??0)-.5,At=ot.tint||w;for(let V=0;V<tt;V++){let et=V/tt*Math.PI*2,K=(V+1)/tt*Math.PI*2,Y=(et+K)/2,lt=(W,st,gt=1)=>Kt(x+Math.cos(W)*k*gt,L+Math.sin(W)*k*gt,st),nt=k*2*Math.PI/tt/3;if(it.quad(lt(et,X),lt(K,X),lt(K,O),lt(et,O),[Math.cos(Y),0,-Math.sin(Y)],[V*nt,X/3],[(V+1)*nt,X/3],[(V+1)*nt,O/3],[V*nt,O/3],fe(At,.55),fe(At,.55),At,At),ot.slits&&V%3===0)for(let W of ot.slits)C.glow.quad(lt(Y-.04,W,1.01),lt(Y+.04,W,1.01),lt(Y+.04,W+1.1,1.01),lt(Y-.04,W+1.1,1.01),[Math.cos(Y),0,-Math.sin(Y)],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}if(ot.cone){let V=ot.cone,et=1.18,K=ot.coneMat||"slate",Y=ot.coneTint||[.6,.6,.66];for(let lt=0;lt<tt;lt++){let nt=lt/tt*Math.PI*2,W=(lt+1)/tt*Math.PI*2;C[K].tri(Kt(x+Math.cos(nt)*k*et,L+Math.sin(nt)*k*et,O-.3),Kt(x+Math.cos(W)*k*et,L+Math.sin(W)*k*et,O-.3),Kt(x,L,O+V),null,[lt*.6,0],[(lt+1)*.6,0],[(lt+.5)*.6,V/2],fe(Y,.8),fe(Y,.8),Y)}C.trim.box(x,L,O+V,O+V+1.2,.05,.05,0,ee(2762274))}else{it.box(x,L,O,O+.3,k+.35,k+.35,0,ee(11576464),ee(9076848),1.6);let V=Math.max(8,Math.round(k*2*Math.PI/1.9));for(let et=0;et<V;et+=2){let K=et/V*Math.PI*2;it.box(x+Math.cos(K)*(k+.05),L+Math.sin(K)*(k+.05),O+.3,O+1.5,.45,.35,K+Math.PI/2,fe(At,.95),fe(At,.8),1.6)}}}let zt=(x,L,k,O,ot,tt="lamp")=>_.push({x,y:L,z:k+gi,c:O,s:ot,kind:tt,owner:xt?.id});function yt(x,L,k,O){let[ot,tt]=L.u,it=-tt,X=ot,At=(et,K)=>[L.c[0]+ot*et+it*K,L.c[1]+tt*et+X*K],V=Wt(O*2.2)<.5?1:-1;if(x==="tavern"){let[et,K]=At(L.a*.6,V*(L.b+.1)),[Y,lt]=At(L.a*.6,V*(L.b+1.4));C.trim.quad(Kt(et,K,3.25),Kt(Y,lt,3.25),Kt(Y,lt,3.33),Kt(et,K,3.33),[ot,0,-tt],[0,0],[.5,0],[.5,.05],[0,.05],ee(1709844));let[nt,W]=At(L.a*.6,V*(L.b+1));C.trim.box(nt,W,2.25,3.2,.04,.45,Math.atan2(tt,ot),ee(6965802),ee(6965802),.5),C.glow.box(nt,W,2.4,2.75,.06,.2,Math.atan2(tt,ot),[.8,.6,.15]);let[st,gt]=At(-L.a*.3,V*(L.b+.35));C.glow.box(st,gt,2.4,2.75,.13,.13,0,[1.4,.9,.4]),zt(st,gt,2.6,[1,.62,.3],4.5);let[Ct,Gt]=At(-L.a*.1,V*(L.b+.8));C.trim.box(Ct,Gt,0,.45,1.2,.2,Math.atan2(tt,ot),ee(5914672),ee(8018496),.6)}else if(x==="smithy"){let[et,K]=At(L.a*.2,V*(L.b+.05)),Y=(W,st,gt)=>{let[Ct,Gt]=At(L.a*.2+W,V*(L.b+st));return Kt(Ct,Gt,gt)};C.glow.quad(Y(-1.1,.06,.2),Y(1.1,.06,.2),Y(1.1,.06,1.9),Y(-1.1,.06,1.9),[it*V,0,-X*V],[0,0],[0,0],[0,0],[0,0],[1.6,.55,.12],[1.6,.55,.12],[.5,.15,.03],[.5,.15,.03]),C.clay.quad(Y(-2,-.1,2.9),Y(2,-.1,2.9),Y(2,2.2,2.2),Y(-2,2.2,2.2),null,[0,1],[1.5,1],[1.5,0],[0,0],[.9,.75,.62]);for(let W of[-1.9,1.9]){let[st,gt]=At(L.a*.2+W,V*(L.b+2.1));C.trim.box(st,gt,0,2.25,.09,.09,0,ee(4864040))}let[lt,nt]=At(L.a*.2+1.2,V*(L.b+1.4));C.masonry.box(lt,nt,0,.55,.3,.2,.3,ee(3814964)),zt(et,K,1,[1,.45,.12],6,"forge")}else if(x==="mill"){let et=null,K=1e9;for(let Ct of o.waterLines||[])for(let Gt=0;Gt<Ct.p.length-1;Gt++){let Dt=qn(L.c[0],L.c[1],...Ct.p[Gt],...Ct.p[Gt+1]);Dt<K&&(K=Dt,et=[...Ct.p[Gt],...Ct.p[Gt+1]])}let Y=et&&Math.sign(((et[0]+et[2])/2-L.c[0])*it+((et[1]+et[3])/2-L.c[1])*X)||1,[lt,nt]=At(0,Y*(L.b+.7)),W=2.6,st=Math.atan2(tt,ot),gt=Math.max(1.2,W-.6+Math.min(0,xt.drop));if(K<30){A.push({x:lt,y:nt,z:gt+gi,ang:st,R:W,owner:xt?.id}),C.trim.box(lt,nt,gt-.3,gt+.3,.3,.6,st,ee(3812384));return}if(K>=30)return;for(let Ct=0;Ct<12;Ct++){let Gt=Ct/12*Math.PI*2,Dt=Math.cos(Gt),It=Math.sin(Gt);C.trim.box(lt+ot*Dt*W,nt+tt*Dt*W,gt+It*W-.08,gt+It*W+.5,.55,.06,st+Math.PI/2,ee(5915696)),C.trim.box(lt+ot*Dt*W*.5,nt+tt*Dt*W*.5,gt+It*W*.5-.05,gt+It*W*.5+.05,W*.5,.05,st,ee(4864040))}C.trim.box(lt,nt,gt-.3,gt+.3,.3,.6,st,ee(3812384))}else if(x==="manor"){let[et,K]=At(L.a,V*L.b);vt(et,K,2.2,k+3.5,{cone:5.5,sides:12,coneTint:[.55,.56,.62],slits:[3,6]})}else if(x==="hall"||x==="barn"){let et=(K,Y,lt)=>{let[nt,W]=At(K,V*(L.b+Y));return Kt(nt,W,lt)};C.trim.quad(et(-1.4,.05,0),et(1.4,.05,0),et(1.4,.05,Math.min(3.2,k-.4)),et(-1.4,.05,Math.min(3.2,k-.4)),[it*V,0,-X*V],[0,0],[1.5,0],[1.5,1.5],[0,1.5],ee(3812384))}}let Ht=(x,L)=>x==="timber"?F(Rt,Wt(L*2.2)):x==="stone"?F(Yt,Wt(L)):F(Vt,Wt(L*3.1)),$t=x=>L=>Wt(L*x),ie={cottage:{kind:x=>$t(1)(x)<.62?"timber":$t(1.9)(x)<.6?"stone":"plank",mat:x=>$t(4.4)(x)<.3?"slate":"clay",eave:x=>3.4+$t(5.1)(x)*1.6,pitch:50,hip:x=>$t(7.3)(x)<.2,dormers:!0,chimney:!0},townhouse:{kind:x=>$t(1)(x)<.8?"timber":"stone",mat:x=>$t(4.4)(x)<.35?"slate":"clay",eave:x=>6.2+$t(5.1)(x)*1.2,pitch:56,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},hall:{kind:x=>$t(1)(x)<.5?"plank":"stone",mat:x=>$t(4.4)(x)<.4?"slate":"clay",eave:x=>3.8+$t(5.1)(x)*.8,pitch:54,hip:x=>$t(7.3)(x)<.5},barn:{kind:()=>"plank",mat:x=>$t(4.4)(x)<.3?"slate":"clay",eave:x=>3.2+$t(5.1)(x)*.8,pitch:52,hip:x=>$t(7.3)(x)<.6},manor:{kind:()=>"stone",mat:x=>$t(4.4)(x)<.6?"slate":"clay",eave:x=>6.4+$t(5.1)(x),pitch:52,hip:x=>$t(7.3)(x)<.6,dormers:!0,chimney:!0},tavern:{kind:()=>"timber",mat:()=>"clay",eave:x=>5.8+$t(5.1)(x)*.8,pitch:54,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},smithy:{kind:()=>"stone",mat:x=>$t(4.4)(x)<.5?"slate":"clay",eave:()=>3,pitch:44,hip:()=>!1},mill:{kind:x=>$t(1)(x)<.6?"stone":"timber",mat:()=>"clay",eave:x=>5+$t(5.1)(x),pitch:52,hip:()=>!1},shed:{kind:x=>$t(1)(x)<.6?"plank":$t(1.9)(x)<.6?"timber":"stone",mat:x=>$t(4.4)(x)<.25?"slate":"clay",eave:x=>2.3+$t(5.1)(x),pitch:42,hip:()=>!1}},se={market(x,L){let[k,O]=x.u,ot=-O,tt=k,it=(V,et)=>[x.c[0]+k*V+ot*et,x.c[1]+O*V+tt*et];C.masonry.box(x.c[0],x.c[1],-.3,.35,x.a+.4,x.b+.4,Math.atan2(O,k),ee(11576464),ee(12629152),2);let X=2*x.a/Math.max(2,Math.round(x.a/2));for(let V=-x.a;V<=x.a+.01;V+=X)for(let et of[-x.b,x.b]){let[K,Y]=it(V,et);C.trim.box(K,Y,.35,3.6,.17,.17,Math.atan2(O,k),ee(4864040))}rt({c:x.c,u:x.u,a:x.a,b:x.b,eave:3.6,rise:Math.min(x.b*1.3,6),hip:!0,mat:"clay",tint:F(le,Wt(L)),wall:"timber",gable:w,oe:.7,og:.6,seed:L,sag:.1});let At=[[1.2,.5,.35],[.4,.5,.75],[.9,.8,.45],[.4,.6,.4]];for(let V=0;V<4;V++){let[et,K]=it((V-1.5)*x.a*.45,(Wt(L+V)-.5)*x.b);C.trim.box(et,K,.35,1.2,.8,.45,Math.atan2(O,k),ee(6966324),fe(At[V],.6))}},windmill(x,L){let[k,O]=x.c,ot=3.2,tt=11;vt(k,O,ot,tt,{cone:3.2,sides:10,coneTint:[.62,.5,.42],coneMat:"clay",slits:[3,7]});let it=Wt(L)*6.28,X=Math.cos(it),At=Math.sin(it),V=k+X*(ot+.6),et=O+At*(ot+.6),K=tt+.9;C.trim.box(V,et,K-.35,K+.35,.4,.35,it,ee(3812384));for(let Y=0;Y<4;Y++){let lt=Y*Math.PI/2+.4,nt=Math.cos(lt),W=Math.sin(lt);for(let st=.6;st<8.5;st+=.5)C.trim.box(V-At*nt*st,et+X*nt*st,K+W*st-.06,K+W*st+.06,.06,st>2?.8:.08,it,ee(5916726))}},watchtower(x){let[L,k]=x.c,O=Math.atan2(x.u[1],x.u[0]),ot=15;C.masonry.box(L,k,Math.min(0,xt.drop)-.5,ot,2.4,2.4,O,w,ee(9076848),3),C.masonry.box(L,k,ot,ot+.4,2.8,2.8,O,ee(11576464),ee(9076848),3);for(let[tt,it]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]])C.masonry.box(L+Math.cos(O)*tt*2.5-Math.sin(O)*it*2.5,k+Math.sin(O)*tt*2.5+Math.cos(O)*it*2.5,ot+.4,ot+1.6,.4,.4,O,fe(w,.95),fe(w,.8),3);zt(L,k,ot+1,[1,.6,.3],5)},wizard(x){let[L,k]=x.c;vt(L,k,3.4,20,{cone:11,sides:16,coneTint:[.42,.42,.55],slits:[4,9,14,18],tint:ee(13616824)}),vt(L+3.2,k+1.2,1.4,14,{cone:5,sides:10,coneTint:[.42,.42,.55]}),zt(L,k,18.5,[.55,.7,1.4],6,"magic")},well(x){let[L,k]=x.c;for(let O=0;O<10;O++){let ot=O/10*Math.PI*2;C.masonry.box(L+Math.cos(ot)*.95,k+Math.sin(ot)*.95,-.2,.85,.32,.2,ot+Math.PI/2,fe(w,.8+Wt(O)*.3),ee(10129020),1)}for(let O of[-1,1])C.trim.box(L+O*1,k,0,2.3,.08,.08,0,ee(4864040));C.trim.box(L,k,2,2.1,1.1,.05,0,ee(3812384));for(let O of[-1,1])C.clay.quad(Kt(L-1.3,k+O*.9,2.1),Kt(L+1.3,k+O*.9,2.1),Kt(L+1.3,k,2.7),Kt(L-1.3,k,2.7),null,[0,0],[1,0],[1,.5],[0,.5],[1.1,.85,.7]);C.trim.quad(Kt(L-.75,k-.75,.6),Kt(L+.75,k-.75,.6),Kt(L+.75,k+.75,.6),Kt(L-.75,k+.75,.6),[0,1,0],[0,0],[0,0],[0,0],[0,0],ee(658444))},stones(x,L){let[k,O]=x.c,ot=9,tt=6.5;for(let it=0;it<ot;it++){let X=it/ot*Math.PI*2+Wt(L+it)*.2,At=2.2+Wt(L*3+it)*1.6,V=k+Math.cos(X)*tt,et=O+Math.sin(X)*tt;C.masonry.box(V,et,-.4,At,.55,.32,X+Math.PI/2+(Wt(it)-.5)*.3,fe(ee(10131084),.8+Wt(it*7)*.3),ee(6973022),1.5),C.glow.box(V-Math.cos(X)*.34,et-Math.sin(X)*.34,At*.4,At*.7,.12,.02,X+Math.PI/2,[.15,.3,.6])}C.masonry.box(k,O,-.3,.9,1.4,.7,Wt(L)*3,ee(9078396),ee(6973022),1.5),zt(k,O,1.2,[.45,.65,1.3],7,"magic")},lantern(x){let[L,k]=x.c;C.trim.box(L,k,0,3.1,.07,.07,0,ee(1973274)),C.trim.box(L+.35,k,3,3.06,.38,.03,0,ee(1973274)),C.glow.box(L+.62,k,2.55,2.9,.11,.11,0,[1.5,1,.45]),zt(L+.62,k,2.7,[1,.66,.32],5)}},Te={shed:[1.6,2.6,1.4,1.3],cottage:[2.8,2.4,2.4,1.2],townhouse:[3.2,1.4,3,1],barn:[5.5,3,4,1.5],hall:[7,4,3.6,1],manor:[7,3,5,1.5],tavern:[5,2,3.4,.8],smithy:[3,1,2.6,.6],mill:[4,1.5,3.2,.8],market:[6,2,3.5,1],windmill:[3.4,0,3.4,0],watchtower:[2.8,0,2.8,0],wizard:[4.5,0,4.5,0],well:[1.3,0,1.3,0],stones:[7.5,0,7.5,0],lantern:[.8,0,.8,0]},Ee=(x,L,k)=>{let[O,ot,tt,it]=Te[x];return[O+L*ot,tt+k*it]};function Be(x,L,k,O,ot,tt,it,X){let At=Math.cos(ot),V=Math.sin(ot),et=Math.abs(k*3.7+O*1.3)+1,K=[[-tt,-it],[tt,-it],[tt,it],[-tt,it],[-tt,-it]].map(([me,Jt])=>[k+At*me-V*Jt,O+V*me+At*Jt]),Y={c:[k,O],u:[At,V],a:tt,b:it};if(ft(x,L,k,O,Math.hypot(tt,it)+(L==="windmill"?7:0),K,X),se[L])return se[L](Y,et),pt({rings:[K]});let lt=ie[L]||ie.cottage,nt=lt.kind(et),W=Ht(nt,et),st=lt.mat(et),gt=lt.eave(et),Ct=Ki(L,k,O,et,st,F(st==="clay"?le:re,Wt(et*6.6))),Gt=Ct.mat,Dt=Ct.rtint;wt(K,gt,nt,W,Wt(et)*U,{jetty:lt.jetty&&nt==="timber"&&gt>5,quoins:s&&nt==="stone"&&L!=="shed"});let It=Si(lt.pitch+Wt(et*6.2)*8+(Ct.thatch?6:0)),Bt=Math.min(it*Math.tan(It),7.5),Ut=lt.dormers&&tt>3&&Wt(et*2.1)<.5?[{s:(Wt(et*4.4)-.5)*tt*.6,side:Wt(et*3.3)<.5?1:-1}]:[],ne=L==="smithy"?[{s:-tt+.8,t:0,up:1.2,big:!0}]:lt.chimney&&Wt(et*8.1)<.8?[{s:(Wt(et*9.1)<.5?1:-1)*(tt-.4),t:0,up:Wt(et)*.5}]:[];return rt({c:[k,O],u:[At,V],a:tt,b:it,eave:gt,rise:Bt,hip:lt.hip(et)||Ct.thatch&&Wt(et*4.1)<.4,mat:Gt,tint:Dt,wall:nt,gable:W,oe:Ct.thatch?.7:L==="shed"?.3:.45,og:.28,seed:et,sag:s?.05+Wt(et*8.8)*.15:.05,dormers:Ut,chimneys:ne}),yt(L,Y,gt,et),pt({rings:[K]})}function dt(x,L,k,O,ot,tt,it,X,At){let V=Wt(At*6.3)<.5?1:-1,et=ri(x.a*.3,1.5,2.6),K=ri((Wt(At*7.9)-.5)*2*(x.a-et),-(x.a-et-.3),x.a-et-.3),[Y,lt]=x.u,nt=-lt,W=Y,st=(It,Bt)=>[x.c[0]+Y*It+nt*Bt,x.c[1]+lt*It+W*Bt],gt=1.3+Wt(At*8.3)*1.9;for(let It=K-et-.5;It<=K+et+.5&&gt;It+=1)for(let Bt=x.b+.6;Bt<=x.b+gt+.8;Bt+=1){let[Ut,ne]=st(It,V*Bt);if(y.at(Ut,ne)){gt=0;break}}let Ct=null;gt&&(Ct=[st(K-et,V*(x.b-.3)),st(K+et,V*(x.b-.3)),st(K+et,V*(x.b+gt)),st(K-et,V*(x.b+gt)),st(K-et,V*(x.b-.3))],wt(Ct,L,ot,tt,0,{quoins:s&&ot==="stone"}),y.fill([Ct.slice(0,-1)]),I.fill([Ct.slice(0,-1)]));let Gt=Math.min(et*Math.tan(O),k*.82),Dt=(x.b+gt)/2;return rt({c:st(K,V*Dt),u:[nt*V,W*V],a:Dt,b:et,eave:L,rise:Gt,hip:!1,mat:it,tint:fe(X,.96),wall:ot,gable:fe(tt,.95),oe:.35,og:gt?.3:.12,seed:At+5,sag:0}),Ct}function ae(x,L,k,O,ot,tt,it){let X=Wt(it*2.7)<.5?1:-1,At=1.9+Wt(it*3.9)*.9,V=x.a*(.4+Wt(it*4.7)*.4),[et,K]=x.u,Y=-K,lt=et,nt=(Wt(it*5.3)-.5)*(x.a-V),W=(Bt,Ut)=>[x.c[0]+et*Bt+Y*Ut,x.c[1]+K*Bt+lt*Ut];for(let Bt=nt-V;Bt<=nt+V;Bt+=1)for(let Ut=x.b+.6;Ut<=x.b+At+.6;Ut+=1){let[ne,me]=W(Bt,X*Ut);if(y.at(ne,me))return null}let st=Math.min(L-.35,3.3),gt=Math.max(1.9,st-At*.6),Ct=[W(nt-V,X*x.b),W(nt+V,X*x.b),W(nt+V,X*(x.b+At)),W(nt-V,X*(x.b+At)),W(nt-V,X*x.b)];wt(Ct,gt,k,O,0);for(let Bt of[-1,1]){let[Ut,ne]=W(nt+Bt*V,X*x.b),[me,Jt]=W(nt+Bt*V,X*(x.b+At));C[k].tri(Kt(Ut,ne,gt),Kt(me,Jt,gt),Kt(Ut,ne,st),[et*Bt,0,-K*Bt],[0,.3],[At/U,.3],[0,.3+(st-gt)/kt],fe(O,.8))}let Gt=ot==="clay"?2.6:2.2,Dt=Math.hypot(At+.4,st-gt),It=(Bt,Ut,ne)=>{let[me,Jt]=W(Bt,X*Ut);return Kt(me,Jt,ne)};return C[ot].quad(It(nt-V-.2,x.b-.05,st+.12),It(nt+V+.2,x.b-.05,st+.12),It(nt+V+.2,x.b+At+.35,gt-.12),It(nt-V-.2,x.b+At+.35,gt-.12),null,[0,Dt/Gt],[2*V/Gt,Dt/Gt],[2*V/Gt,0],[0,0],fe(tt,.95),fe(tt,.95),fe(tt,.78),fe(tt,.78)),y.fill([Ct.slice(0,-1)]),I.fill([Ct.slice(0,-1)]),Ct}function Ft(x,L,k){let O=new Di(x.slice(0,-1).map(([X,At])=>new jt(X,At))),ot=new ws(O),tt=ot.getAttribute("position"),it=ot.getIndex();for(let X=0;X<it.count;X+=3){let At=[0,1,2].map(V=>{let et=it.getX(X+V);return Kt(tt.getX(et),tt.getY(et),L)});C.trim.tri(At[0],At[1],At[2],[0,1,0],[0,0],[.3,0],[0,.3],k)}ot.dispose()}for(let x of o.lines)y.stroke(x.p,x.k==="trail"?x.w/2+.3:x.w/2+.8);for(let x of o.waterLines||[])y.stroke(x.p,x.w/2+1.2);let Xt=(r.drawn||[]).filter(x=>x?.k==="wall"&&x.p?.length>1);for(let x of Xt)y.stroke(x.p,2.6);let pe=(r.drawn||[]).filter(x=>x?.p?.length>1),de=x=>pe.some(L=>{let k=L.k==="wall"?2.2:L.k==="lake"?0:(L.w||5)/2+.6;return L.k==="lake"?x.some(([O,ot])=>la([...L.p,L.p[0]],O,ot)):x.some(([O,ot])=>L.p.some((tt,it)=>it&&qn(O,ot,...L.p[it-1],...tt)<k))||L.p.some(([O,ot])=>la(x,O,ot))});for(let x of[...o.water,...o.pools])y.fill(x);let Oe=null;{let x=p>=0?Zd(o,p):null;if(x&&f(x.c[0],x.c[1],25)){let L=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,O])=>[x.c[0]+x.u[0]*k*x.a-x.u[1]*O*x.b,x.c[1]+x.u[1]*k*x.a+x.u[0]*O*x.b]);ft("church","church",x.c[0],x.c[1],Math.hypot(x.a,x.b)+4,L),Oe=Ae(x),pt({rings:[Oe.yard.concat([Oe.yard[0]])]}),y.fill([Oe.yard])}}let pn=x=>x.s?2.7:ri(.5+(x.h>=9?2.4:x.h>=6.4?1.9:1.5)*2.75+(Wt(x.g*3.1)-.5)*.7+x.h%1*.3,3.4,7.6),Mn=new Map;for(let x of o.roofs)Mn.has(x.g)||Mn.set(x.g,[]),Mn.get(x.g).push(x);let on=(x,L)=>Si((L==="slate"?54:50)+Wt(x*5.3)*8),Kn=(()=>{let x=p>=0?Zd(o,p):null;return x?x.c:[0,0]})(),ui=0;for(let[x,L]of h)ui=Math.max(ui,Math.hypot(x-Kn[0],L-Kn[1]));let Eo=(x,L)=>1-Fl(ui*.12,ui*.8,Math.hypot(x-Kn[0],L-Kn[1])),da={cottage:1,shed:1,barn:1,smithy:.8,mill:.7,hall:.4,townhouse:.3};function Ki(x,L,k,O,ot,tt){let it=da[x]||0,X=it*Math.pow(1-Eo(L,k),1.6)*.6;if(Wt(O*13.7+.21)<X){b.thatch=(b.thatch||0)+1;let At=.8+Wt(O*3.1)*.35;return{mat:"slate",rtint:[10,At,At],thatch:!0}}return ot==="clay"&&Wt(O*5.9)<Eo(L,k)*.2?{mat:"slate",rtint:F(re,Wt(O*2.2))}:{mat:ot,rtint:tt}}let Ss=o.walls.map(x=>{let[L,k]=_o(x.p);return f(L,k,14)});o.walls.forEach((x,L)=>{Ss[L]&&(y.fill([x.p.slice(0,-1)]),I.fill([x.p.slice(0,-1)]))});let pa=(x,L,k,O)=>o.lines.some(ot=>k(ot)&&ot.p.some((tt,it)=>it&&qn(x,L,...ot.p[it-1],...tt)<O+ot.w/2)),xr=(x,L,k)=>(o.waterLines||[]).some(O=>O.p.some((ot,tt)=>tt&&qn(x,L,...O.p[tt-1],...ot)<k)),jn=0,To=-1,vr=["timber","stone","plank"],ma=420,Ao=1700,ga=new Set;{let x=o.walls.map((O,ot)=>[ot,Math.abs(xi(O.p)),_o(O.p)]).filter(([,O])=>O>=Ao).sort((O,ot)=>ot[1]-O[1]),L=[],k=Math.max(1,Math.round(a*a/8e4));for(let[O,,ot]of x)L.length<k&&L.every(tt=>Math.hypot(tt[0]-ot[0],tt[1]-ot[1])>320)&&(L.push(ot),ga.add(O))}let xa=[ee(10103328),ee(2768778),ee(11569712),ee(2779706)];function va(x,L,k,O,ot=!0){let tt=x.length,it=w;for(let X=0;X<(ot?tt:tt-1);X++){let[At,V]=x[X],[et,K]=x[(X+1)%tt],Y=Math.hypot(et-At,K-V);if(Y<.5)continue;let lt=(At+et)/2,nt=(V+K)/2,W=Math.atan2(K-V,et-At),st=(K-V)/Y*O,gt=-(et-At)/Y*O;C.masonry.box(lt,nt,Math.min(0,xt.drop)-.5,L,Y/2+.05,k/2,W,it,ee(10129020),3);for(let Ct=-Y/2+.6;Ct<Y/2-.3;Ct+=1.9)C.masonry.box(lt+Math.cos(W)*Ct+st*(k/2-.3),nt+Math.sin(W)*Ct+gt*(k/2-.3),L,L+1.1,.5,.3,W,fe(it,.92+Wt(Ct+lt)*.12),fe(it,.75),1.6)}}function N(x,L){let k=[];for(let O=0;O<x.length-1;O++){let ot=x[O];(!k.length||Math.hypot(ot[0]-k[k.length-1][0],ot[1]-k[k.length-1][1])>L)&&k.push(ot)}return k}function bt(x,L,k,O,ot,tt,it){ft(x,"castle",k,O,ot,L);let X=xi(L)>0?1:-1,At=Jd(L,-1.6),V=N(At,2.5),et=9+Wt(it)*3;va(V,et,2.6,X);let K=[];for(let Dt=0;Dt<V.length;Dt++){let It=V[(Dt-1+V.length)%V.length],Bt=V[Dt],Ut=V[(Dt+1)%V.length],ne=Math.atan2(Bt[1]-It[1],Bt[0]-It[0]),me=Math.atan2(Ut[1]-Bt[1],Ut[0]-Bt[0]),Jt=Math.abs(me-ne);Jt>Math.PI&&(Jt=2*Math.PI-Jt),Jt>.5&&K.every(Nt=>Math.hypot(Nt[0]-Bt[0],Nt[1]-Bt[1])>14)&&K.push(Bt)}for(let Dt=0;Dt<V.length&&K.length<16;Dt++){let It=V[Dt];K.every(Bt=>Math.hypot(Bt[0]-It[0],Bt[1]-It[1])>34)&&K.push(It)}K.slice(0,16).forEach(([Dt,It],Bt)=>{let Ut=Wt(it+Bt*1.7)<.5;if(vt(Dt,It,3.4,et+4.5,Ut?{cone:6,coneTint:[.5,.52,.58],slits:[4,8,11]}:{slits:[4,8,11]}),Bt%2===0){let ne=xa[Math.floor(Wt(it)*4)];C.trim.box(Dt,It,et+5.5,et+(Ut?12.5:9),.04,.04,0,ee(2762274)),C.trim.quad(Kt(Dt,It,et+(Ut?12:8.5)),Kt(Dt+1.6,It,et+(Ut?12:8.5)),Kt(Dt+1.6,It,et+(Ut?11:7.5)),Kt(Dt,It,et+(Ut?11:7.5)),[0,0,1],[0,0],[0,0],[0,0],[0,0],ne)}});let Y=0,lt=1e9;for(let Dt=0;Dt<V.length;Dt++){let It=V[Dt],Bt=V[(Dt+1)%V.length],Ut=(It[0]+Bt[0])/2,ne=(It[1]+Bt[1])/2;for(let me of o.lines)for(let Jt=1;Jt<me.p.length;Jt++){let Nt=qn(Ut,ne,...me.p[Jt-1],...me.p[Jt]);Nt<lt&&(lt=Nt,Y=Dt)}}{let Dt=V[Y],It=V[(Y+1)%V.length],Bt=(Dt[0]+It[0])/2,Ut=(Dt[1]+It[1])/2,ne=Math.hypot(It[0]-Dt[0],It[1]-Dt[1])||1,me=(It[0]-Dt[0])/ne,Jt=(It[1]-Dt[1])/ne,Nt=Math.atan2(Jt,me);for(let qt of[-1,1])vt(Bt+me*qt*4.6,Ut+Jt*qt*4.6,2.9,et+6,{slits:[5,9,12],sides:12});C.masonry.box(Bt,Ut,et-3,et+3,4.2,2.2,Nt,w,ee(10129020),3);let ue=Jt*X,Zt=-me*X;C.trim.quad(Kt(Bt-me*1.9+ue*2.25,Ut-Jt*1.9+Zt*2.25,0),Kt(Bt+me*1.9+ue*2.25,Ut+Jt*1.9+Zt*2.25,0),Kt(Bt+me*1.9+ue*2.25,Ut+Jt*1.9+Zt*2.25,5),Kt(Bt-me*1.9+ue*2.25,Ut-Jt*1.9+Zt*2.25,5),[ue,0,-Zt],[0,0],[0,0],[0,0],[0,0],ee(920586));for(let qt of[-1,1])zt(Bt+me*qt*2.4+ue*2.6,Ut+Jt*qt*2.4+Zt*2.6,4.5,[1,.6,.28],5,"torch")}let nt=k,W=O;la(L,nt,W)||(nt=(L[0][0]+L[Math.floor(L.length/2)][0])/2,W=(L[0][1]+L[Math.floor(L.length/2)][1])/2);let st=1e9;for(let Dt=0;Dt<V.length;Dt++)st=Math.min(st,qn(nt,W,...V[Dt],...V[(Dt+1)%V.length]));let gt=ri(Math.min(st-6,Math.sqrt(tt)*.18),5,11),Ct=et+12+Wt(it*3)*6,Gt=Math.atan2(V[1][1]-V[0][1],V[1][0]-V[0][0]);if(st>9){C.masonry.box(nt,W,Math.min(0,xt.drop)-.5,Ct,gt,gt,Gt,w,ee(10129020),3);for(let It=0;It<4;It++){let Bt=Gt+It*Math.PI/2;for(let Ut=-gt+.6;Ut<gt-.3;Ut+=1.9)C.masonry.box(nt+Math.cos(Bt)*Ut-Math.sin(Bt)*(gt-.3),W+Math.sin(Bt)*Ut+Math.cos(Bt)*(gt-.3),Ct,Ct+1.2,.5,.3,Bt,w,fe(w,.8),1.6)}for(let[It,Bt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Ut=nt+Math.cos(Gt)*It*gt-Math.sin(Gt)*Bt*gt,ne=W+Math.sin(Gt)*It*gt+Math.cos(Gt)*Bt*gt;gi+=Ct-3,vt(Ut,ne,1.8,6,{cone:4,coneTint:[.5,.52,.58],sides:10}),gi-=Ct-3}for(let It=0;It<4;It++){let Bt=Gt+It*Math.PI/2,Ut=Math.cos(Bt),ne=Math.sin(Bt);for(let me of[Ct*.45,Ct*.7]){let Jt=nt+Ut*(gt+.02),Nt=W+ne*(gt+.02);C.glow.quad(Kt(Jt-ne*.35,Nt+Ut*.35,me),Kt(Jt+ne*.35,Nt-Ut*.35,me),Kt(Jt+ne*.35,Nt-Ut*.35,me+1.6),Kt(Jt-ne*.35,Nt+Ut*.35,me+1.6),[Ut,0,-ne],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}}let Dt=xa[Math.floor(Wt(it*7)*4)];C.trim.box(nt,W,Ct,Ct+7,.06,.06,0,ee(2762274)),C.trim.quad(Kt(nt,W,Ct+6.8),Kt(nt+2.6,W,Ct+6.5),Kt(nt+2.6,W,Ct+5),Kt(nt,W,Ct+5.2),[0,0,1],[0,0],[0,0],[0,0],[0,0],Dt),S.push({x:nt+gt*.5,y:W,z:Ct+1+gi,owner:x})}return b.castles=(b.castles||0)+1,pt({rings:[L]})}function Ot(x,L,k,O,ot,tt,it,X){let At=it.a/Math.max(it.b,.5),V=Wt(X*1.91),K=At>1.7?V<.4?"chapel":V<.7?"greathall":"tithebarn":V<.45?"courtyard":V<.72?"covered":"guildhall";if(ft(x,K,k,O,ot,L),K==="chapel"){let st=Ae({...it,a:Math.min(it.a,17),b:ri(it.b,5.5,7)},!0);return b.big=(b.big||0)+1,pt({rings:[L,st.yard.concat([st.yard[0]])]})}if(K==="covered")return se.market({c:it.c,u:it.u,a:it.a*.92,b:it.b*.92},X),b.big=(b.big||0)+1,pt({rings:[L]});let Y=K==="guildhall"||K==="courtyard"?"stone":"timber",lt=Ht(Y,X),nt=K==="tithebarn"?"clay":Wt(X*2.2)<.5?"slate":"clay",W=F(nt==="clay"?le:re,Wt(X*3.3));if(K==="courtyard"){let st=N(L,4),gt=xi(L)>0?1:-1,Ct=3.6,Gt=6+Wt(X)*1.5;for(let Dt=0;Dt<st.length;Dt++){let[It,Bt]=st[Dt],[Ut,ne]=st[(Dt+1)%st.length],me=Math.hypot(Ut-It,ne-Bt);if(me<6)continue;let Jt=(Ut-It)/me,Nt=(ne-Bt)/me,ue=-Nt*gt,Zt=Jt*gt,qt=[(It+Ut)/2+ue*Ct,(Bt+ne)/2+Zt*Ct],he=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([_e,Ne])=>[qt[0]+Jt*_e*me/2-Nt*Ne*Ct,qt[1]+Nt*_e*me/2+Jt*Ne*Ct]);wt(he,Gt,Dt%3?Y:"timber",lt,Dt*2.1,{quoins:s}),rt({c:qt,u:[Jt,Nt],a:me/2+.3,b:Ct,eave:Gt,rise:Ct*1.1,hip:!1,mat:nt,tint:W,wall:Y,gable:lt,oe:.4,og:.25,seed:X+Dt,sag:.08,dormers:me>14?[{s:0,side:1}]:[],chimneys:Wt(X+Dt)<.5?[{s:me/2-1,t:0,up:.6}]:[]})}se.well({c:it.c,u:it.u,a:1.3,b:1.3},X)}else{let st=K==="guildhall"?8.5:K==="greathall"?7.5:5.5;wt(L,st,Y,lt,Wt(X)*U,{quoins:s&&Y==="stone"});for(let gt of Kd(L)){let Ct=Math.min(gt.b*1.25,11),Gt=K!=="tithebarn"&&Wt(X+gt.a)<.5,Dt={b:gt.b,mat:nt,wall:Y,gable:lt,oe:.5,og:.3,dormers:[]};if(gt.a>7){let[It,Bt]=gt.u,Ut=.2+Wt(X*4.1)*.35,ne=-gt.a+2*gt.a*Ut,me=(ne+gt.a)/2,Jt=(gt.a-ne)/2,Nt=[gt.c[0]+It*(ne-me),gt.c[1]+Bt*(ne-me)],ue=[gt.c[0]+It*(ne+Jt),gt.c[1]+Bt*(ne+Jt)],Zt=Wt(X*5.7)<.5,qt=.7+Wt(X*6.1)*.9;rt({...Dt,c:Nt,u:gt.u,a:me+.15,eave:st-(Zt?qt:0),rise:Ct*(Zt?.86:1),hip:Gt&&Wt(X*2.9)<.5,tint:fe(W,.9+Wt(X*7.3)*.2),seed:X+gt.a,sag:K==="tithebarn"?.3:.14,chimneys:[]}),rt({...Dt,c:ue,u:gt.u,a:Jt+.15,eave:st-(Zt?0:qt),rise:Ct*(Zt?1:.86),hip:Gt,tint:fe(W,.92+Wt(X*8.9)*.18),seed:X+gt.a+3,sag:K==="tithebarn"?.2:.08,chimneys:K==="tithebarn"?[]:[{s:Jt*.5,t:0,up:1}]}),dt({...gt,c:gt.c},st-.4,Ct,Si(52),Y,lt,nt,W,X*1.7),Wt(X*9.1)<.75&&ae(gt,st,Y,lt,nt,fe(W,.95),X*2.3)}else rt({...Dt,c:gt.c,u:gt.u,a:gt.a,eave:st,rise:Ct,hip:Gt,tint:W,seed:X+gt.a,sag:K==="tithebarn"?.25:.1,chimneys:K==="tithebarn"?[]:[{s:gt.a*.6,t:0,up:1}]})}if(K==="guildhall"){let[gt,Ct]=it.u,Gt=it.c[0]+gt*(it.a+.5)-Ct*(it.b*.5),Dt=it.c[1]+Ct*(it.a+.5)+gt*(it.b*.5);vt(Gt,Dt,2.6,st+9,{cone:6,coneTint:[.5,.52,.58],slits:[4,8,12]})}if(K==="tithebarn"){let[gt,Ct]=it.u;for(let Gt of[-1,1]){let Dt=it.c[0]-Ct*Gt*(it.b+.05),It=it.c[1]+gt*Gt*(it.b+.05);C.trim.quad(Kt(Dt-gt*2,It-Ct*2,0),Kt(Dt+gt*2,It+Ct*2,0),Kt(Dt+gt*2,It+Ct*2,4.5),Kt(Dt-gt*2,It-Ct*2,4.5),[-Ct*Gt,0,-gt*Gt],[0,0],[0,0],[0,0],[0,0],ee(2760728))}}}return b.big=(b.big||0)+1,pt({rings:[L]})}o.walls.forEach((x,L)=>{let k=x.p,O=Math.floor(x.g/64);if(O===p||!Ss[L]||pe.length&&de(k))return;{let Nt=Math.abs(xi(k)),ue=t.home&&Math.hypot(k[0][0]-t.home[0],k[0][1]-t.home[1])<70;if(Nt>=ma&&!x.s&&!ue){let[Zt,qt]=_o(k),he=0;for(let[Ne,ce]of k)he=Math.max(he,Math.hypot(Ne-Zt,ce-qt));let _e=rs(k.slice(0,-1),Nt);if(Nt>=Ao&&ga.has(L)){bt(`w${L}`,k,Zt,qt,he,Nt,x.g*1.37+3);return}if(_e){Ot(`w${L}`,k,Zt,qt,he,Nt,_e,x.g*1.37+3);return}}}O!==To?(jn=0,To=O):jn++,b.buildings++;let[ot,tt]=_o(k),it=Math.abs(xi(k)),X=rs(k.slice(0,-1),it),At=0;for(let[Nt,ue]of k)At=Math.max(At,Math.hypot(Nt-ot,ue-tt));let V=Mn.get(x.g),et=!!(V&&V.some(Nt=>Nt.row)),K=X?X.a/Math.max(X.b,.5):1,Y=Wt(x.g*2.71+.13),lt="house";x.s||it<32?lt="shed":!et&&it<320&&xr(ot,tt,18)?lt="mill":!et&&it>230&&K<2.2&&Y<.55?lt="manor":!et&&K>2.5&&it>100?lt=Y<.5?"hall":"barn":it>60&&it<260&&Y<.14&&pa(ot,tt,Nt=>Nt.k!=="trail"&&Nt.w>=5,9)?lt="tavern":!et&&it<110&&Y>.93&&(lt="smithy"),ft(`w${L}`,lt==="house"?et?"townhouse":"cottage":lt,ot,tt,At,k);let nt=lt==="house"?null:ie[lt],W=lt==="shed"?2.7:nt?Math.min(nt.eave(x.g),pn(x)+1.5):pn(x),st=nt&&lt!=="shed"?nt.kind(x.g):x.s?"plank":et?vr[(Math.floor(Wt(O*1.7)*3)+jn)%3]:Wt(O*1.7+.3)<.62?"timber":Wt(O*2.9)<.6?"stone":"plank",gt=Ht(st,x.g*.37+O+jn),Ct=nt?nt.mat(x.g):Wt(O*4.1+.7)<.3!=(jn%3===2)?"slate":"clay",Gt=Ki(lt==="house"?et?"townhouse":"cottage":lt,ot,tt,x.g*1.7+jn,Ct,Ct==="clay"?F(le,Wt(x.g*2.3+.1)+jn*.37):F(re,Wt(x.g*2.3+.1)+jn*.41)),Dt=Gt.mat,It=Gt.rtint,Bt=[],Ut=[],ne=0;if(V&&V.length)for(let Nt of V)Nt.row&&Nt.a>1.8&&Nt.a<4.6&&Wt(x.g*6.1+.4)<.38?(Bt.push({c:Nt.c,u:[-Nt.u[1],Nt.u[0]],a:Nt.b,b:Nt.a,row:!0,front:!0}),ne=.9):Bt.push({c:Nt.c,u:Nt.u,a:Nt.a,b:Nt.b,row:!!Nt.row});else for(let Nt of Kd(k))Bt.push(Nt);W+=ne+(et?(Wt(x.g*1.3+jn)-.5)*1.2:0);let me=(lt==="house"||lt==="tavern")&&st==="timber"&&W>5&&Wt(O*3.3+jn*.7)<.75;wt(k,W,st,gt,Wt(x.g)*U,{jetty:me,quoins:s&&st==="stone"});let Jt=0;for(let Nt of Bt){Jt+=4*Nt.a*Nt.b;let ue=Nt.b>10?Math.min(3,Math.ceil(Nt.b/7)):1;for(let Zt=0;Zt<ue;Zt++){let qt=Nt.b/ue,he=-Nt.b+qt*(2*Zt+1),_e=[Nt.c[0]-Nt.u[1]*he,Nt.c[1]+Nt.u[0]*he],Ne=(nt?Si(nt.pitch+Wt(x.g+Zt)*6):on(x.g+Zt+jn,Dt))+(Gt.thatch?Si(5):0),ce=Math.min(qt*Math.tan(Ne),7.5),Qt=x.g*7.7+Zt,Pe=Nt.a*qt>120,Ue=nt?nt.hip(Qt):!Nt.row&&ue===1&&(Pe||Wt(Qt*1.3)<.32&&Nt.a<qt*2.4),ze=[];if((!nt||nt.dormers||Nt.a>12)&&Nt.a>3.2&&qt>2.6&&(Nt.a>12||Wt(Qt*2.1)<(Nt.row?.42:.55))){let tn=Nt.a>12?Math.min(6,Math.floor(Nt.a/4.5)):Nt.a>7?2:1,Ai=Wt(Qt*3.3)<.5?1:-1;for(let ve=0;ve<tn;ve++)ze.push({s:tn===1?(Wt(Qt*4.4)-.5)*Nt.a*.6:tn===2?(ve?1:-1)*Nt.a*.45:-Nt.a*.75+1.5*Nt.a*ve/(tn-1)+(Wt(Qt+ve)-.5)*1.2,side:tn>2&&Wt(Qt*7.7+ve)<.35?-Ai:Ai});Wt(Qt*5.5)<.3&&ze.push({s:(Wt(Qt*6.6)-.5)*Nt.a*.5,side:-Ai})}let ln=[];lt==="smithy"?ln.push({s:-Nt.a+.8,t:0,up:1.2,big:!0}):nt&&!nt.chimney||(Nt.row?Wt(Qt*8.8)<.65&&ln.push({s:(Wt(Qt*9.1)<.5?1:-1)*(Nt.a-.35),t:0,up:Wt(Qt)*.6}):Wt(Qt*8.8)<.7&&Nt.a>2.5&&ln.push({s:(Wt(Qt*9.1)-.5)*Nt.a*1.2,t:(Wt(Qt*9.9)-.5)*qt*.7,up:Wt(Qt)*.8}));let $e=s?(.04+Wt(Qt*7.1)*.2)*Math.min(2.2,Nt.a/6):.06;if(rt({c:_e,u:Nt.u,a:Nt.a,b:qt,eave:W,rise:ce,hip:Ue,mat:Dt,tint:It,wall:st,gable:fe(gt,.95),oe:Nt.front?.05:me?.8:Gt.thatch?.7:.5,og:Nt.front?.45:Nt.row?.04:.32,dormers:Nt.front?[]:ze,chimneys:ln,seed:Qt,sag:$e}),lt==="house"&&!Nt.row&&ue===1&&!Pe&&Bt.length===1){if(Nt.a>3.8&&qt>2.4&&Wt(Qt*4.9)<.5){let tn=dt({...Nt,b:qt},W,ce,Ne,st,gt,Dt,It,Qt);tn&&Ut.push(tn)}else if(Nt.a>2.8&&Wt(Qt*5.9)<.45){let tn=ae({...Nt,b:qt},W,st,gt,Dt,It,Qt);tn&&Ut.push(tn)}}}}lt!=="house"&&lt!=="shed"&&Bt[0]&&yt(lt,Bt[0],W,x.g),(!V||Jt<it*.98)&&Ft(k,W+.05,ee(Dt==="clay"?6964784:4868684)),pt({rings:[k,...Ut]})});let Lt=(x,L,k,O,ot,tt,it)=>{for(let X=-ot-it;X<=ot+it;X+=1)for(let At=-tt-it;At<=tt+it;At+=1){let V=x+k*X-O*At,et=L+O*X+k*At;if(y.at(V,et)||$.at(V,et))return!1}return!0},_t=x=>{for(let L of x.rings)y.fill([L.slice(0,-1)]),I.fill([L.slice(0,-1)])},oe=new si(a);o.walls.forEach((x,L)=>{Ss[L]&&oe.stroke(x.p,40,!0)});{let x=nn(303),L=(K,Y)=>{for(let lt=0;lt<K;lt++){let nt=(x()-.5)*2*a,W=(x()-.5)*2*a;if(Y(nt,W))return[nt,W]}return null},k=(K,Y,lt=x()*Math.PI)=>{if(!Y)return;let[nt,W]=Ee(K,.5,.5),st=Math.cos(lt),gt=Math.sin(lt);Lt(Y[0],Y[1],st,gt,nt,W,1)&&_t(Be(`k${K}${z.length}`,K,Y[0],Y[1],lt,nt,W))},O=null,ot=-1e9;for(let K=0;K<1500;K++){let Y=(x()-.5)*2*a,lt=(x()-.5)*2*a;if(!f(Y,lt,30)||y.at(Y,lt)||$.at(Y,lt))continue;let nt=u(Y,lt);nt>ot&&Lt(Y,lt,1,0,4,4,2)&&(ot=nt,O=[Y,lt])}k("windmill",O);let tt=new si(a);for(let K of o.wood)tt.stroke(K[0],12,!0);k("wizard",L(4e3,(K,Y)=>f(K,Y,40)&&tt.at(K,Y)&&!$.at(K,Y)&&Lt(K,Y,1,0,5,5,2))),k("stones",L(4e3,(K,Y)=>f(K,Y,40)&&!oe.at(K,Y)&&Lt(K,Y,1,0,8,8,1))||L(4e3,(K,Y)=>f(K,Y,40)&&Lt(K,Y,1,0,8,8,1)));let it=null,X=0;for(let K of o.lawns){if(K.k==="play")continue;let[Y,lt]=_o(K.p[0]),nt=Math.abs(xi(K.p[0])),W=nt*Math.exp(-Math.hypot(Y,lt)/250);nt>150&&W>X&&f(Y,lt,30)&&(X=W,it=[Y,lt])}k("market",it||L(4e3,(K,Y)=>f(K,Y,30)&&oe.at(K,Y)&&Lt(K,Y,1,0,7,4.5,1.5)),.3);for(let K=0;K<2;K++)k("watchtower",L(4e3,(Y,lt)=>f(Y,lt,20)&&bu(h,Y,lt)<90&&oe.at(Y,lt)&&Lt(Y,lt,1,0,3,3,1)));let At=new Map;for(let K of o.lines)for(let Y of[K.p[0],K.p[K.p.length-1]]){let lt=`${Math.round(Y[0]/4)}:${Math.round(Y[1]/4)}`;At.set(lt,(At.get(lt)||[]).concat([Y]))}let V=0;for(let K of At.values()){if(K.length<3||V>=(n?5:9))continue;let[Y,lt]=K[0];for(let nt of[.8,2.4,4,5.5]){let W=Y+Math.cos(nt)*7,st=lt+Math.sin(nt)*7;if(oe.at(W,st)&&Lt(W,st,1,0,1.4,1.4,.5)){_t(Be(`well${V++}`,"well",W,st,0,1.3,1.3));break}}}let et=0;for(let K of o.lines){if(K.k==="trail"||K.w<5)continue;let Y=x()*20;for(let lt=0;lt<K.p.length-1;lt++){let[nt,W]=K.p[lt],[st,gt]=K.p[lt+1],Ct=Math.hypot(st-nt,gt-W),Gt=(st-nt)/Ct,Dt=(gt-W)/Ct;for(let It=Y;It<Ct&&et<(n?50:120);It+=32){let Bt=et%2*2-1,Ut=nt+Gt*It-Dt*Bt*(K.w/2+1.2),ne=W+Dt*It+Gt*Bt*(K.w/2+1.2);oe.at(Ut,ne)&&!y.at(Ut,ne)&&(Be(`lamp${et++}`,"lantern",Ut,ne,Math.atan2(Dt,Gt)+(Bt>0?Math.PI/2:-Math.PI/2),.4,.4),y.stroke([[Ut,ne],[Ut,ne]],1))}Y=0}}}{let x=nn(77),L=n?420:900,k=0,O=["cottage","cottage","townhouse","cottage","smithy","cottage","townhouse","tavern","cottage","hall"];for(let ot of o.lines)if(!(ot.k==="trail"||k>=L))for(let tt of[1,-1]){let it=x()*6;for(let X=0;X<ot.p.length-1&&k<L;X++){let[At,V]=ot.p[X],[et,K]=ot.p[X+1],Y=Math.hypot(et-At,K-V);if(Y<4)continue;let lt=(et-At)/Y,nt=(K-V)/Y,W=Math.atan2(nt,lt),st=it;for(;st<Y-2;){let gt=x()<.9?O[Math.floor(x()*7)]:O[7+Math.floor(x()*3)],[Ct,Gt]=Ee(gt,x(),x()),Dt=ot.w/2+1.8+Gt+x()*1.2,It=At+lt*(st+Ct)-nt*tt*Dt,Bt=V+nt*(st+Ct)+lt*tt*Dt;oe.at(It,Bt)&&Lt(It,Bt,lt,nt,Ct,Gt,.6)?(_t(Be(`f${k}`,gt,It,Bt,W+(tt<0?Math.PI:0),Ct,Gt)),k++,st+=2*Ct+.15+(x()<.25?2+x()*7:0)):st+=2.5}it=Math.max(0,st-Y)}}b.infill=k}{let x=new Map,L=12;for(let V of o.roofs)x.set(`${Math.floor(V.c[0]/L)}:${Math.floor(V.c[1]/L)}`,Math.atan2(V.u[1],V.u[0]));let k=(V,et)=>{let K=Math.floor(V/L),Y=Math.floor(et/L);for(let lt=0;lt<3;lt++)for(let nt=-lt;nt<=lt;nt++)for(let W=-lt;W<=lt;W++){let st=x.get(`${K+nt}:${Y+W}`);if(st!==void 0)return st}return null},O=new si(a);o.walls.forEach((V,et)=>{Ss[et]&&O.stroke(V.p,20,!0)});let ot=n?420:1e3,tt=5,it=nn(55),X=[];for(let V=-a+8;V<a-8;V+=tt)for(let et=-a+8;et<a-8;et+=tt)X.push([V+(it()-.5)*3,et+(it()-.5)*3,it()]);X.sort((V,et)=>V[2]-et[2]);let At=0;for(let[V,et]of X){if(At>=ot)break;let K=it();if(!O.at(V,et)||$.at(V,et)||y.at(V,et))continue;let Y=k(V,et)??it()*Math.PI,lt=Math.cos(Y),nt=Math.sin(Y);if(K>.55){K>.86&&!y.at(V+2,et)&&!y.at(V-2,et)?T.push([V,et,4.5+it()*3.5,1]):K>.7&&R.push([V,et,.9+it()*1.4]);continue}if(K<.08){let Ct=3+it()*3,Gt=2.4+it()*1.8;if(Lt(V,et,lt,nt,Ct,Gt,.8)){P.push({c:[V,et],u:[lt,nt],a:Ct,b:Gt});let Dt=[[-Ct,-Gt],[Ct,-Gt],[Ct,Gt],[-Ct,Gt]].map(([It,Bt])=>[V+lt*It-nt*Bt,et+nt*It+lt*Bt]);y.fill([Dt])}continue}let W=K<.11?"barn":K<.14?"hall":K<.2?"cottage":"shed",[st,gt]=Ee(W,it(),it());Lt(V,et,lt,nt,st,gt,W==="shed"?.7:1)&&(_t(Be(`s${At}`,W,V,et,Y,st,gt)),At++)}b.sheds=At}{let x=(O,ot,tt,it)=>{let X=[ot[0]-O[0],ot[1]-O[1]],At=[it[0]-tt[0],it[1]-tt[1]],V=X[0]*At[1]-X[1]*At[0];if(Math.abs(V)<1e-9)return null;let et=((tt[0]-O[0])*At[1]-(tt[1]-O[1])*At[0])/V,K=((tt[0]-O[0])*X[1]-(tt[1]-O[1])*X[0])/V;return et>=0&&et<=1&&K>=0&&K<=1?[O[0]+X[0]*et,O[1]+X[1]*et]:null},L=0,k=[];for(let O of o.lines)for(let ot=1;ot<O.p.length;ot++)for(let tt of o.waterLines||[])for(let it=1;it<tt.p.length;it++){let X=x(O.p[ot-1],O.p[ot],tt.p[it-1],tt.p[it]);if(!X||!f(X[0],X[1],4)||k.some(Ut=>Math.hypot(Ut[0]-X[0],Ut[1]-X[1])<8))continue;k.push(X);let At=O.p[ot][0]-O.p[ot-1][0],V=O.p[ot][1]-O.p[ot-1][1],et=Math.hypot(At,V)||1,K=At/et,Y=V/et,lt=tt.w+5,nt=O.w/2+.4,W=Math.atan2(Y,K),st=O.k==="main",gt=u(X[0]-K*lt/2,X[1]-Y*lt/2),Ct=u(X[0]+K*lt/2,X[1]+Y*lt/2),Gt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([Ut,ne])=>[X[0]+K*Ut*lt/2-Y*ne*nt,X[1]+Y*Ut*lt/2+K*ne*nt]);ft(`br${L++}`,"bridge",X[0],X[1],lt/2+2,Gt);let Dt=Math.max(gt,Ct)-xt.z+.45,It=st?C.masonry:C.trim,Bt=st?w:ee(9071178);It.box(X[0],X[1],Dt-(st?1.4:.35),Dt,lt/2,nt,W,Bt,fe(Bt,.9),st?3:1.2);for(let Ut of[-1,1]){let ne=X[0]-Y*Ut*(nt-.15),me=X[1]+K*Ut*(nt-.15);if(st)It.box(ne,me,Dt,Dt+.9,lt/2,.22,W,Bt,fe(Bt,.85),3);else{C.trim.box(ne,me,Dt+.85,Dt+.95,lt/2,.06,W,ee(5915696));for(let Jt=-lt/2;Jt<=lt/2+.01;Jt+=1.6)C.trim.box(ne+K*Jt,me+Y*Jt,Dt-.3,Dt+.95,.07,.07,W,ee(4864040))}}if(st)for(let Ut of[-lt/4,lt/4])C.masonry.box(X[0]+K*Ut,X[1]+Y*Ut,Math.min(0,xt.drop)-1.5,Dt-1.4,.7,nt-.2,W,fe(w,.8),w,3);else for(let Ut of[-lt/3,0,lt/3])for(let ne of[-1,1])C.trim.box(X[0]+K*Ut-Y*ne*(nt-.5),X[1]+Y*Ut+K*ne*(nt-.5),Math.min(0,xt.drop)-1.5,Dt-.3,.12,.12,W,ee(3812384));pt({rings:[Gt]})}b.bridges=L}(r.drawn||[]).forEach((x,L)=>{if(x?.k!=="wall"||!x.p||x.p.length<2)return;let k=[],O=[];for(let W=1;W<x.p.length;W++){let[st,gt]=x.p[W-1],[Ct,Gt]=x.p[W],Dt=Math.hypot(Ct-st,Gt-gt),It=Math.max(1,Math.ceil(Dt/2));for(let Bt=W===1?0:1;Bt<=It;Bt++)k.push([st+(Ct-st)*Bt/It,gt+(Gt-gt)*Bt/It])}let ot=(W,st)=>o.lines.some(gt=>gt.p.some((Ct,Gt)=>Gt&&qn(W,st,...gt.p[Gt-1],...Ct)<gt.w/2+1.2)),tt=0,it=0;for(let[W,st]of k)tt+=W,it+=st;tt/=k.length,it/=k.length;let X=0;for(let[W,st]of k)X=Math.max(X,Math.hypot(W-tt,st-it));ft(`dw${L}`,"wall",tt,it,X+4,k);let At=x.h||8,V=2.2,et=[],K=()=>{et.length>1&&va(et,At,V,1,!1),et=[]},Y=!1;for(let W of k){let st=ot(...W);st&&!Y&&(et.length&&O.push(et[et.length-1]),K(),Y=!0),!st&&Y&&(O.push(W),Y=!1),st||et.push(W)}K();let lt=[k[0],k[k.length-1],...O],nt=0;for(let W=1;W<k.length-1;W++){nt+=Math.hypot(k[W][0]-k[W-1][0],k[W][1]-k[W-1][1]);let st=Math.atan2(k[W][1]-k[W-1][1],k[W][0]-k[W-1][0]),gt=Math.atan2(k[W+1][1]-k[W][1],k[W+1][0]-k[W][0]),Ct=Math.abs(gt-st);Ct>Math.PI&&(Ct=2*Math.PI-Ct),(Ct>.6||nt>34)&&lt.every(Gt=>Math.hypot(Gt[0]-k[W][0],Gt[1]-k[W][1])>10)&&(lt.push(k[W]),nt=0)}lt.forEach(([W,st],gt)=>vt(W,st,2.8,At+4,Wt(W+st+gt)<.4?{cone:5,coneTint:[.5,.52,.58],slits:[3,7]}:{slits:[3,7]}));for(let W of O)zt(W[0],W[1],4.5,[1,.6,.28],5,"torch");pt({rings:[]})});let ye=(()=>{let x=ct();C=x,gi=0;let L=h.length,k=12,O=4.4,ot=C.masonry,tt=w,it=[];for(let Y of o.lines)if(Y.k!=="trail")for(let lt=0;lt<Y.p.length-1;lt++){let[nt,W]=Y.p[lt],[st,gt]=Y.p[lt+1];if(f(nt,W)===f(st,gt))continue;let Ct=0,Gt=1;for(let Bt=0;Bt<20;Bt++){let Ut=(Ct+Gt)/2;f(nt+(st-nt)*Ut,W+(gt-W)*Ut)===f(nt,W)?Ct=Ut:Gt=Ut}let Dt=nt+(st-nt)*Ct,It=W+(gt-W)*Ct;it.every(Bt=>Math.hypot(Bt.x-Dt,Bt.y-It)>140)&&it.push({x:Dt,y:It,w:Y.w,score:Y.w+(Y.k==="main"?10:0)})}it.sort((Y,lt)=>lt.score-Y.score),it.length=Math.min(it.length,4);let X=[];for(let Y=0;Y<L;Y++){let lt=h[Y],nt=h[(Y+1)%L],W=Math.hypot(nt[0]-lt[0],nt[1]-lt[1]),st=Math.max(1,Math.round(W/6));for(let gt=0;gt<st;gt++)X.push([lt[0]+(nt[0]-lt[0])*gt/st,lt[1]+(nt[1]-lt[1])*gt/st])}let At=(Y,lt)=>it.find(nt=>Math.hypot(nt.x-Y,nt.y-lt)<nt.w/2+4.5),V=0,et=30,K=[];for(let Y=0;Y<X.length;Y++){let[lt,nt]=X[Y],[W,st]=X[(Y+1)%X.length],gt=Math.hypot(W-lt,st-nt),Ct=(st-nt)/gt,Gt=-(W-lt)/gt,Dt=(lt+W)/2,It=(nt+st)/2;if(V+=gt,et+=gt,At(Dt,It))continue;let Bt=Math.min(u(lt,nt),u(W,st)),Ut=Math.max(u(lt,nt),u(W,st))+k,ne=(Pe,Ue,ze)=>[Pe+Ct*ze,Ue+Gt*ze],[me,Jt]=ne(lt,nt,O/2),[Nt,ue]=ne(W,st,O/2),[Zt,qt]=ne(lt,nt,-O/2),[he,_e]=ne(W,st,-O/2),Ne=V/4.5,ce=(V+gt)/4.5,Qt=Bt-7;ot.quad(Kt(me,Jt,Qt),Kt(Nt,ue,Qt),Kt(Nt,ue,Ut+1.5),Kt(me,Jt,Ut+1.5),[Ct,0,-Gt],[Ne,Qt/4.5],[ce,Qt/4.5],[ce,(Ut+1.5)/4.5],[Ne,(Ut+1.5)/4.5],fe(tt,.4),fe(tt,.4),tt,tt),ot.quad(Kt(he,_e,Bt-1),Kt(Zt,qt,Bt-1),Kt(Zt,qt,Ut),Kt(he,_e,Ut),[-Ct,0,Gt],[ce,0],[Ne,0],[Ne,k/3.1],[ce,k/3.1],fe(tt,.5),fe(tt,.5),fe(tt,.92),fe(tt,.92)),ot.quad(Kt(Zt,qt,Ut),Kt(me,Jt,Ut),Kt(Nt,ue,Ut),Kt(he,_e,Ut),[0,1,0],[Ne,0],[Ne,1.4],[ce,1.4],[ce,0],ee(10129020)),ot.box(...ne(Dt,It,-O/2+.2),Ut,Ut+.7,gt/2,.2,Math.atan2(st-nt,W-lt),fe(tt,.85),fe(tt,.7),1.6);for(let Pe=-gt/2+.7;Pe<gt/2-.4;Pe+=2.2){let Ue=Dt+(W-lt)/gt*Pe,ze=It+(st-nt)/gt*Pe,[ln,$e]=ne(Ue,ze,O/2-.35);ot.box(ln,$e,Ut+1.5,Ut+2.7,.6,.35,Math.atan2(st-nt,W-lt),fe(tt,.9+Wt(Ue)*.15),fe(tt,.75),1.6)}et>72&&(K.push([Dt,It,Ct,Gt]),et=0)}for(let[Y,lt,nt,W]of K)gi=u(Y,lt),xt={drop:-8},vt(Y+nt*2,lt+W*2,5.4,18+Wt(Y)*4,Wt(lt)<.35?{cone:9,coneTint:[.5,.52,.58],slits:[5,10,15]}:{slits:[5,10,15]}),xt=null;for(let Y of it){gi=u(Y.x,Y.y);let lt=1e9,nt=[1,0];for(let gt=0;gt<L;gt++){let Ct=h[gt],Gt=h[(gt+1)%L],Dt=qn(Y.x,Y.y,...Ct,...Gt);if(Dt<lt){lt=Dt;let It=Math.hypot(Gt[0]-Ct[0],Gt[1]-Ct[1]);nt=[(Gt[0]-Ct[0])/It,(Gt[1]-Ct[1])/It]}}let W=Y.w/2+4.5,st=Math.atan2(nt[1],nt[0]);xt={drop:-8};for(let gt of[-1,1])vt(Y.x+nt[0]*gt*(W+2),Y.y+nt[1]*gt*(W+2),4.6,20,{sides:12,slits:[6,12,16]});C.masonry.box(Y.x,Y.y,6.5,17,W+1,O/2+1,st,tt,ee(10129020),3);for(let gt=-W;gt<=W;gt+=2.2)C.masonry.box(Y.x+nt[0]*gt-nt[1]*(O/2+.7),Y.y+nt[1]*gt+nt[0]*(O/2+.7),17,18.2,.6,.35,st,fe(tt,.9),fe(tt,.75),1.6);for(let gt of[-1,1]){let Ct=-nt[1]*gt,Gt=nt[0]*gt,Dt=(It,Bt)=>Kt(Y.x+nt[0]*It+Ct*(O/2+1.02),Y.y+nt[1]*It+Gt*(O/2+1.02),Bt);C.trim.quad(Dt(-Y.w/2-.6,0),Dt(Y.w/2+.6,0),Dt(Y.w/2+.6,6.5),Dt(-Y.w/2-.6,6.5),[Ct,0,-Gt],[0,0],[0,0],[0,0],[0,0],ee(920586));for(let It=-Y.w/2;It<=Y.w/2;It+=.5)C.trim.box(Y.x+nt[0]*It+Ct*(O/2+1.1),Y.y+nt[1]*It+Gt*(O/2+1.1),5,6.4,.04,.04,st,ee(1841688))}for(let gt of[-1,1])zt(Y.x-nt[1]*gt*(O/2+2),Y.y+nt[0]*gt*(O/2+2),5.5,[1,.6,.28],6,"torch");xt=null}gi=0;for(let Y of j)if(x[Y].count){let lt=x[Y].mesh(St(Y));Y==="glow"&&(lt.castShadow=!1),l.add(lt)}return{gates:it,towers:K}})();function Ae(x,L=!1){let[k,O]=x.u,ot=-O,tt=k,it=Math.min(x.a,L?17:24),X=ri(x.b,5.5,8),At=ri(X*1.45,7.5,10.5),V=it-At/2,et=(2*it-At)/2-.5,K=-it+et,Y=(ve,Ve)=>[x.c[0]+k*ve+ot*Ve,x.c[1]+O*ve+tt*Ve],lt=Math.min(0,xt?.drop??0)-.3,nt=(ve,Ve,De,Fe,we,Me,He=C.masonry,ge=ee(14208960))=>{let Le=[Y(ve,De),Y(Ve,De),Y(Ve,Fe),Y(ve,Fe),Y(ve,De)],yn=xi(Le)>0?1:-1,un=we===0?lt:we;for(let zn=0;zn<4;zn++){let[Fn,oi]=Le[zn],[Hn,di]=Le[zn+1],ki=Math.hypot(Hn-Fn,di-oi),Es=(di-oi)/ki*yn,Mr=-(Hn-Fn)/ki*yn;He.quad(Kt(Fn,oi,un),Kt(Hn,di,un),Kt(Hn,di,Me),Kt(Fn,oi,Me),[Es,0,-Mr],[0,un/4.5],[ki/4.5,un/4.5],[ki/4.5,Me/4.5],[0,Me/4.5],fe(ge,.55),fe(ge,.55),ge,ge)}He.quad(Kt(...Le[0],Me),Kt(...Le[1],Me),Kt(...Le[2],Me),Kt(...Le[3],Me),[0,1,0],[0,0],[1,0],[1,1],[0,1],fe(ge,.7))},W=ee(15789284),st=(ve,Ve,De,Fe,we,Me,He=!0)=>{let ge=(yn,un,zn)=>{let[Fn,oi]=He?Y(ve+yn,Ve+De*zn):Y(ve+De*zn,Ve+yn);return Kt(Fn,oi,un)},Le=He?[ot*De,0,-tt*De]:[k*De,0,-O*De];C.masonry.quad(ge(-Me-.22,Fe-.25,.06),ge(Me+.22,Fe-.25,.06),ge(Me+.22,we,.06),ge(-Me-.22,we,.06),Le,[0,0],[.3,0],[.3,1],[0,1],Tt),C.masonry.tri(ge(-Me-.22,we,.06),ge(Me+.22,we,.06),ge(0,we+Me*1.6+.3,.06),Le,[0,0],[.3,0],[.15,.4],Tt),C.masonry.quad(ge(-Me-.3,Fe-.3,.2),ge(Me+.3,Fe-.3,.2),ge(Me+.3,Fe-.15,.2),ge(-Me-.3,Fe-.15,.2),Le,[0,0],[.3,0],[.3,.05],[0,.05],fe(Tt,1.1)),C.glow.quad(ge(-Me,Fe,.1),ge(Me,Fe,.1),ge(Me,we,.1),ge(-Me,we,.1),Le,[0,0],[0,0],[0,0],[0,0],[.8,.5,.25]),C.glow.tri(ge(-Me,we,.1),ge(Me,we,.1),ge(0,we+Me*1.5,.1),Le,[0,0],[0,0],[0,0],[.8,.5,.25])},gt=10.5,Ct=L?0:3.2,Gt=Ct>0,Dt=5,It=8,Bt=X+(Gt?Ct:0);nt(K-et,K+et,-X,X,0,gt,C.masonry,W),nt(K-et-.12,K+et+.12,-X-.12,X+.12,gt-.7,gt-.4,C.masonry,ee(12102808));let Ut=K+et*(.12+Wt(x.c[0]*.37)*.2),ne=2.4+(L?0:.6);if(Gt)for(let ve of[-1,1]){nt(K-et+.4,K+et-.4,ve>0?X:-X-Ct,ve>0?X+Ct:-X,0,Dt,C.masonry,fe(W,.96));let Ve=[.47,.49,.53],De=2.2;for(let[Fe,we,Me]of[[K-et+.1,Ut,0],[Ut,K+et-.1,.25]]){let He=Dt-.25-Me*.4,ge=It+Me,Le=ve*(X+Ct+.45),yn=ve*X,un=(Hn,di,ki)=>{let[Es,Mr]=Y(Hn,di);return Kt(Es,Mr,ki)},zn=Math.hypot(Ct+.45,ge-He),Fn=.9+.2*Wt(Fe*1.3+ve),oi=ve>0?[un(Fe,Le,He),un(we,Le,He),un(we,yn,ge),un(Fe,yn,ge)]:[un(we,Le,He),un(Fe,Le,He),un(Fe,yn,ge),un(we,yn,ge)];C.slate.quad(...oi,null,[0,0],[(we-Fe)/De,0],[(we-Fe)/De,zn/De],[0,zn/De],fe(Ve,.8*Fn),fe(Ve,.8*Fn),fe(Ve,Fn),fe(Ve,Fn));for(let Hn of[Fe,we])if(Hn===K-et+.1||Hn===K+et-.1){let[di,ki]=Y(Hn,Le),[Es,Mr]=Y(Hn,yn),Yu=Hn<Ut?-1:1;C.masonry.tri(Kt(di,ki,He),Kt(Es,Mr,He),Kt(Es,Mr,ge),[k*Yu,0,-O*Yu],[0,0],[.5,0],[.5,.5],fe(W,.9))}}for(let Fe=K-et+3.2;Fe<K+et-2;Fe+=4.4+Wt(Fe*3.1)*1.4)Math.abs(Fe-Ut)>ne+1.4&&(st(Fe,ve*(X+Ct),ve,1.7,3.6,.5),st(Fe+.4,ve*X,ve,It+.7,gt-1.3,.38))}else for(let ve=K-et+4.8;ve<K+et-2;ve+=4.6)for(let Ve of[-1,1])Math.abs(ve-Ut)>ne+1.2&&st(ve,Ve*X,Ve,3,7.6,.62);let me=Ut,Jt=(me-(K-et))/2,Nt=(K+et-me)/2,ue=Math.min(X*Math.tan(Si(56)),11);rt({c:Y(K-et+Jt,0),u:x.u,a:Jt,b:X,eave:gt,rise:ue,hip:!1,mat:"slate",tint:[.47,.49,.53],wall:"stone",gable:W,oe:.4,og:.1,seed:3,sag:.35,dormers:Jt>6?[{s:-Jt*.5,side:1},{s:-Jt*.05,side:-1},{s:Jt*.45,side:1}]:[]}),rt({c:Y(me+Nt,0),u:x.u,a:Nt,b:X,eave:gt,rise:ue-.35,hip:!1,mat:"slate",tint:[.58,.56,.55],wall:"stone",gable:W,oe:.4,og:.3,seed:7,sag:.18,dormers:Nt>6?[{s:-Nt*.3,side:1},{s:Nt*.3,side:-1}]:[]});{let ve=Bt+2.2,Ve=gt-1.2,De=Math.min(ne*Math.tan(Si(58)),ue-.8);nt(Ut-ne,Ut+ne,-ve,ve,0,Ve,C.masonry,fe(W,.97)),rt({c:Y(Ut,0),u:[ot,tt],a:ve,b:ne,eave:Ve,rise:De,hip:!1,mat:"slate",tint:[.5,.51,.55],wall:"stone",gable:W,oe:.35,og:.3,seed:11,sag:.1});for(let Fe of[-1,1])st(Ut,Fe*ve,Fe,2.4,Ve-1.6,.9)}{let ve=Bt+.45,Ve=Gt?Dt-.4:7.4;for(let De=K-et+1.6+Wt(x.c[1])*1.2,Fe=0;De<K+et-1.2;De+=3.6+Wt(De*7.7+Fe)*2.6,Fe++)if(!(Math.abs(De-Ut)<ne+.9))for(let we of[-1,1]){if(Wt(De*1.7+we*3.3)<.18)continue;let Me=we*ve,He=.36+Wt(De+we)*.14,ge=.42+Wt(De*2.3+we)*.2,Le=Ve-Wt(De*5.1+we)*.9;nt(De-He,De+He,Me-ge,Me+ge,0,Le*.55,C.masonry,fe(W,.88+Wt(De)*.08)),nt(De-He*.8,De+He*.8,Me-ge*.55-we*.15,Me+ge*.55-we*.15,Le*.55,Le,C.masonry,fe(W,.86));let[yn,un]=Y(De-He*.8,Me+we*ge*.4),[zn,Fn]=Y(De+He*.8,Me+we*ge*.4),[oi,Hn]=Y(De+He*.8,Me-we*ge*.7),[di,ki]=Y(De-He*.8,Me-we*ge*.7),Es=we>0?[Kt(yn,un,Le),Kt(zn,Fn,Le),Kt(oi,Hn,Le+.7),Kt(di,ki,Le+.7)]:[Kt(zn,Fn,Le),Kt(yn,un,Le),Kt(di,ki,Le+.7),Kt(oi,Hn,Le+.7)];C.masonry.quad(...Es,null,[0,0],[.2,0],[.2,.2],[0,.2],fe(W,.8))}}let Zt=3.2,qt=X*.72,he=K-et-Zt+.2;nt(he-Zt,he+Zt,-qt,qt,0,7.5,C.masonry,W),st(he-Zt,0,-1,2.6,5.6,.75,!1),rt({c:Y(he,0),u:x.u,a:Zt,b:qt,eave:7.5,rise:qt*Math.tan(Si(54)),hip:!0,mat:"slate",tint:[.48,.5,.53],wall:"stone",gable:W,oe:.35,og:.2,seed:4});let _e=ri(Ut+(Ut<K?1:-1)*(ne+3.2),K-et+2.2,K+et-2.2),Ne=Bt;nt(_e-1.8,_e+1.8,Ne,Ne+3.6,0,3.6,C.masonry,W),rt({c:Y(_e,Ne+1.9),u:[ot,tt],a:1.9,b:1.8,eave:3.6,rise:2.4,hip:!1,mat:"slate",tint:[.52,.54,.58],wall:"stone",gable:W,oe:.3,og:.3,seed:5});{let ve=(De,Fe,we)=>{let[Me,He]=Y(_e+De,Fe);return Kt(Me,He,we)},Ve=[ot,0,-tt];C.trim.quad(ve(-.7,Ne+3.62,0),ve(.7,Ne+3.62,0),ve(.7,Ne+3.62,2.6),ve(-.7,Ne+3.62,2.6),Ve,[0,0],[.1,0],[.1,.1],[0,.1],mt),nt(_e-1.4,_e+1.4,Ne+3.6,Ne+4.4,0,.18,C.masonry,ee(11576464)),nt(_e-1.2,_e+1.2,Ne+3.6,Ne+4,.18,.36,C.masonry,ee(12102808))}let ce=At/2,Qt=L?12:21,Pe=L?17:31;nt(V-ce,V+ce,-ce,ce,0,Qt,C.masonry,W),nt(V-ce*.92,V+ce*.92,-ce*.92,ce*.92,Qt,Pe,C.masonry,fe(W,.95));for(let ve of[7,14])nt(V-ce-.12,V+ce+.12,-ce-.12,ce+.12,ve,ve+.3,C.masonry,ee(12102808));nt(V-ce-.25,V+ce+.25,-ce-.25,ce+.25,Qt-.6,Qt,C.masonry,ee(11576464)),nt(V-ce*.92-.3,V+ce*.92+.3,-ce*.92-.3,ce*.92+.3,Pe,Pe+.7,C.masonry,ee(11576464));for(let ve of[-1,1])for(let Ve of[-1,1])nt(V+ve*ce-.65,V+ve*ce+.65,Ve*ce-.65,Ve*ce+.65,0,9,C.masonry,fe(W,.9)),nt(V+ve*ce-.5,V+ve*ce+.5,Ve*ce-.5,Ve*ce+.5,9,Qt-2,C.masonry,fe(W,.88));let Ue=ce*.92;for(let ve=0;ve<4;ve++){let Ve=ve*Math.PI/2,De=Math.cos(Ve),Fe=Math.sin(Ve),we=[k*De-ot*Fe,0,-(O*De-tt*Fe)];for(let He of[-.42,.42]){let ge=(Le,yn,un)=>{let zn=V+De*(Ue+un)-Fe*(He*Ue+Le),Fn=Fe*(Ue+un)+De*(He*Ue+Le),[oi,Hn]=Y(zn,Fn);return Kt(oi,Hn,yn)};C.masonry.quad(ge(-.8,Qt+2.7,.04),ge(.8,Qt+2.7,.04),ge(.8,Qt+7.6,.04),ge(-.8,Qt+7.6,.04),we,[0,0],[.4,0],[.4,1],[0,1],Tt),C.masonry.tri(ge(-.8,Qt+7.6,.04),ge(.8,Qt+7.6,.04),ge(0,Qt+8.6,.04),we,[0,0],[.4,0],[.2,.3],Tt),C.trim.quad(ge(-.55,Qt+3,.08),ge(.55,Qt+3,.08),ge(.55,Qt+7.4,.08),ge(-.55,Qt+7.4,.08),we,[0,0],[.1,0],[.1,.1],[0,.1],mt),C.trim.tri(ge(-.55,Qt+7.4,.08),ge(.55,Qt+7.4,.08),ge(0,Qt+8.1,.08),we,[0,0],[.1,0],[0,.1],mt);for(let Le=Qt+3.4;Le<Qt+7.2;Le+=.55)C.trim.quad(ge(-.5,Le,.14),ge(.5,Le,.14),ge(.5,Le+.12,.1),ge(-.5,Le+.12,.1),[we[0],.5,we[2]],[0,0],[.2,0],[.2,.05],[0,.05],ee(3812900))}let Me=(He,ge,Le)=>{let yn=V+De*(ce+Le)-Fe*He,un=Fe*(ce+Le)+De*He,[zn,Fn]=Y(yn,un);return Kt(zn,Fn,ge)};C.masonry.quad(Me(-.7,8.7,.04),Me(.7,8.7,.04),Me(.7,13.2,.04),Me(-.7,13.2,.04),we,[0,0],[.3,0],[.3,1],[0,1],Tt),C.trim.quad(Me(-.45,9,.08),Me(.45,9,.08),Me(.45,13,.08),Me(-.45,13,.08),we,[0,0],[.1,0],[.1,.1],[0,.1],mt);for(let He=0;He<12;He++){let ge=He/12*Math.PI*2,Le=(He+1)/12*Math.PI*2;C.masonry.tri(Me(0,17,.05),Me(Math.cos(ge),17+Math.sin(ge),.05),Me(Math.cos(Le),17+Math.sin(Le),.05),we,[0,0],[.1,0],[0,.1],ee(15722192))}}let ze=(ve,Ve,De,Fe,we,Me,He,ge)=>{for(let Le=0;Le<Me;Le++){let yn=Le/Me*Math.PI*2+Math.PI/Me,un=(Le+1)/Me*Math.PI*2+Math.PI/Me,zn=Kt(ve+Math.cos(yn)*we,Ve+Math.sin(yn)*we,De),Fn=Kt(ve+Math.cos(un)*we,Ve+Math.sin(un)*we,De),oi=Kt(ve,Ve,Fe),Hn=Math.hypot(we,Fe-De),di=2*we*Math.sin(Math.PI/Me);C[He].tri(zn,Fn,oi,null,[0,0],[di/2.4,0],[di/4.8,Hn/2.4],fe(ge,.85),fe(ge,.85),ge)}};for(let ve of[-1,1])for(let Ve of[-1,1]){let[De,Fe]=Y(V+ve*(ce*.92+.05),Ve*(ce*.92+.05));C.masonry.box(De,Fe,Pe,Pe+1.6,.45,.45,Math.atan2(O,k),ee(13155238),ee(13155238),1.6),ze(De,Fe,Pe+1.6,Pe+5.2,.5,4,"masonry",ee(12628636))}let[ln,$e]=Y(V,0),tn=At*(L?1:2.35);ze(ln,$e,Pe+.6,Pe+.6+tn,ce,8,"slate",[.5,.52,.56]);for(let ve=0;ve<4;ve++){let Ve=ve*Math.PI/2+Math.atan2(O,k),De=Math.cos(Ve),Fe=Math.sin(Ve),we=ce*.62,Me=Pe+.6+tn*.28,He=(ge,Le,yn)=>Kt(ln+De*ge-Fe*Le,$e+Fe*ge+De*Le,yn);C.trim.quad(He(we,-.5,Me),He(we,.5,Me),He(we,.5,Me+1.3),He(we,-.5,Me+1.3),[De,0,-Fe],[0,0],[.1,0],[.1,.1],[0,.1],ee(1380622));for(let ge of[1,-1])C.slate.quad(He(we+.3,ge*.7,Me+1.2),He(we+.3,0,Me+1.9),He(we-.9,0,Me+1.9),He(we-.9,ge*.7,Me+1.2),null,[0,0],[.3,0],[.3,.4],[0,.4],[.55,.56,.6])}C.trim.box(ln,$e,Pe+.6+tn,Pe+2.4+tn,.06,.06,0,ee(2762274)),C.trim.box(ln,$e,Pe+1.6+tn,Pe+1.75+tn,.5,.05,Math.atan2(O,k),ee(2762274));let Ai=[Y(-it-6,-X-6),Y(it+4,-X-6),Y(it+4,X+6),Y(-it-6,X+6)];return{centre:Y(V,0),top:Pe+.6+tn+gi,yard:Ai,ring:[Y(-it-7,-Bt-2.5),Y(it,-Bt-2.5),Y(it,Bt+4),Y(-it-7,Bt+4)]}}let Re=new _n,ke=[];l.add(Re);function Ge(x,L){let k={};for(let O of j){let ot=x[O];if(!ot.count)continue;let tt=ot.mesh(St(O));if(O==="glow"&&(tt.castShadow=!1,Qe.push(tt),tt.visible=H.uNight.value>.02),tt.userData.ranges=[],L.add(tt),ke.push(tt),k[O]=tt,O==="detail"){tt.castShadow=!0,tt.geometry.computeBoundingSphere();let it=tt.geometry.boundingSphere.center;tt.userData.centre=[it.x,it.y,it.z],Ce.push(tt)}}for(let O of z)O.T===x&&(O.ranges=[],j.forEach((ot,tt)=>{let it=O.end[tt]-O.start[tt];if(it>0){let X={mesh:k[ot],start:O.start[tt],count:it};O.ranges.push(X),k[ot].userData.ranges.push([X.start,X.start+it,O])}}),delete O.T,delete O.start,delete O.end);for(let O of j)x[O]=null;return k}let Ce=[],Qe=[];for(let x of ht.values())Ge(x,Re);b.buildings+=b.infill+(b.sheds||0);let an=$d({half:a,phone:n,noiseTex:M,U:H,floor:d.floor??-150});l.add(an.group);let gn=z.filter(x=>x.rings).flatMap(x=>x.rings),bn=5,qe=Math.ceil(2*a/bn),Ie=new Float32Array(qe*qe).fill(1e9);for(let x of z)if(x.rings&&x.r){let L=Math.max(0,Math.floor((x.x-x.r-45+a)/bn)),k=Math.min(qe-1,Math.floor((x.x+x.r+45+a)/bn)),O=Math.max(0,Math.floor((x.y-x.r-45+a)/bn)),ot=Math.min(qe-1,Math.floor((x.y+x.r+45+a)/bn));for(let tt=O;tt<=ot;tt++)for(let it=L;it<=k;it++){let X=Math.hypot(it*bn-a+2.5-x.x,tt*bn-a+2.5-x.y)-x.r;X<Ie[tt*qe+it]&&(Ie[tt*qe+it]=X)}}let Ei=(x,L)=>{let k=Math.floor((x+a)/bn),O=Math.floor((L+a)/bn);return k>=0&&O>=0&&k<qe&&O<qe?Ie[O*qe+k]:1e9},sn={at:(x,L)=>Ei(x,L)<20},fi={at:(x,L)=>Ei(x,L)<45},ls=(x,L)=>fr(x/85+3.1,L/85-1.7)*.75+fr(x/31-7.3,L/31+2.2)*.25,Qn=o.trees.filter(([x,L,,k])=>{if(I.at(x,L)||!f(x,L,8))return!1;if(k)return!0;let O=Wt(x*.71+L*1.37),ot=ls(x,L);return ot<.4?O<.06:sn.at(x,L)?O<.5+(ot-.4)*.8:fi.at(x,L)?O<.8:!0});if(s||n)for(let x=-a;x<a;x+=7)for(let L=-a;L<a;L+=7){let k=L+(Wt(x*.13)-.5)*2,O=x+(Wt(L*.17)-.5)*1.2;ls(k,O)>.34||!fi.at(k,O)||sn.at(k,O)&&Wt(k+O)<.5||fr(k/60+9.1,O/60)<.45||!f(k,O,10)||y.at(k,O)||I.at(k,O)||xr(k,O,6)||Qn.push([k,O,1.6+Wt(k*3.1+O)*.8,1])}let Ys=Qn.concat(T),Ke=Yd(Ys,{phone:n,sunDir:m,bushes:R.filter(([x,L])=>f(x,L,8)),hAt:u,U:H,nearWater:(x,L)=>xr(x,L,14),wild:{list:an.trees,at:an.height},impostors:t.impostors!==!1});l.add(Ke.group),b.trees=Ke.count;let Yn=s_(o,{occ:y,houses:I,r:c,art:e,noiseTex:M,church:Oe,phone:n,plots:P,hAt:u,U:H,inside:f,rings:gn,markets:z.filter(x=>x.type==="market"||x.type==="covered"),gates:ye?.gates||[]});l.add(Yn.group),b.clutter=Yn.count;for(let x of[...Ke.items,...Yn.items])z.push(x),at.set(x.id,x);ke.push(...Yn.pickables);let cs=()=>({rings:z.filter(x=>x.rings&&!x.edit?.del).flatMap(x=>x.edit?x.rings.map(L=>L.map(k=>_r(x,k))):x.rings),trees:z.filter(x=>x.type==="tree"&&!x.edit?.del).map(x=>{let[L,k]=x.edit?_r(x,[x.x,x.y]):[x.x,x.y];return[L,k,x.H*.6*(x.edit?.s??1)]}),blots:z.filter(x=>x.blot&&!x.edit?.del).map(x=>{let[L,k]=x.edit?_r(x,[x.x,x.y]):[x.x,x.y];return[L,k,x.blot*(x.edit?.s??1)]})}),Pn=o_(o,{art:e,size:t.groundSize||(n?2048:4096),noiseTex:M,church:Oe,half:a,plots:P,hAt:u,phone:n,U:H,...cs()});l.add(Pn.mesh),Pn.water&&l.add(Pn.water);let Oi=r_({ground:Pn,hAt:u,half:a,phone:n,onBuilding:(x,L)=>I.at(x,L)===1,inside:f,mats:Yn.mats});l.add(Oi.group);let wn=new oo(Li.sun,Li.sunPower);wn.castShadow=!0;let yr=t.shadowSize||(n?2048:4096);wn.shadow.mapSize.set(yr,yr),wn.shadow.bias=-3e-4,wn.shadow.normalBias=.25,wn.shadow.camera.near=1,wn.shadow.camera.far=1800;let Hu=new ro(9345248,6968384,.5);l.add(wn,wn.target,Hu);let Vu=as(Py(v,g),{repeat:!1,aniso:1});Vu.mapping=Xo;let Ti=null,Ro=new Sl,Ep=new Gi(new ut(0,1,0),0),Gu=new ut;function Tp(x,L){x.updateMatrixWorld();let k=1e9,O=1e9,ot=-1e9,tt=-1e9;for(let[Y,lt]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){Ro.setFromCamera(new jt(Y,lt),x);let nt=Ro.ray.direction,W;nt.y<-.05&&Ro.ray.intersectPlane(Ep,Gu)?W=Gu.clone():W=Ro.ray.origin.clone().addScaledVector(new ut(nt.x,0,nt.z).normalize(),900);let st=Ro.ray.origin;W.distanceTo(st)>1100&&(W=st.clone().add(W.sub(st).setLength(1100))),k=Math.min(k,W.x),ot=Math.max(ot,W.x),O=Math.min(O,W.z),tt=Math.max(tt,W.z)}let it=(k+ot)/2,X=(O+tt)/2,At=Math.max(40,Math.hypot(ot-k,tt-O)/2)*1.1+30;if(At=Math.min(At,n?380:520),!L&&Ti&&Math.hypot(Ti.x-it,Ti.z-X)<Ti.R*.22&&At<Ti.R*1&&At>Ti.R*.6)return!1;At=Math.ceil(At/20)*20;let V=2*At/yr,et=Y=>Math.round(Y/V)*V;Ti={x:et(it),z:et(X),R:At};let K=wn.shadow.camera;return K.left=-At,K.right=At,K.top=At,K.bottom=-At,K.updateProjectionMatrix(),wn.target.position.set(Ti.x,u(Ti.x,-Ti.z),Ti.z),wn.position.copy(wn.target.position).addScaledVector(m,800),wn.target.updateMatrixWorld(),wn.updateMatrixWorld(),!0}let Ap=new Ze,Rp=new Ze,Cp=new Ze,Ip=new Ze,Pp=new Ze;function _r(x,[L,k]){let O=x.edit||{},ot=Math.cos(O.rot||0),tt=Math.sin(O.rot||0),it=O.s??1,X=L-x.x,At=k-x.y;return[x.x+(O.dx||0)+it*(ot*X-tt*At),x.y+(O.dy||0)+it*(tt*X+ot*At)]}function Dp(x,L,k){let O=L.del?1e-4:L.s??1,ot=x.x+(L.dx||0),tt=x.y+(L.dy||0),it=u(ot,tt)-u(x.x,x.y)+(L.lift||0);return k.makeTranslation(ot,x.z0+it,-tt),k.multiply(Rp.makeRotationY(L.rot||0)).multiply(Cp.makeScale(O,O,O)).multiply(Ip.makeTranslation(-x.x,-x.z0,x.y)),k}function Wu(x){x.z0===void 0&&(x.z0=x.z??u(x.x,x.y));let L=x.edit||{},k=Dp(x,L,Ap),O=k.elements,ot=Math.cos(L.rot||0),tt=Math.sin(L.rot||0);for(let it of x.ranges||[]){let X=it.mesh.geometry,At=X.attributes.position,V=X.attributes.normal,et=it.start*3,K=(it.start+it.count)*3;it.base||(it.base={p:At.array.slice(et,K),n:V.array.slice(et,K)});let Y=it.base.p,lt=it.base.n,nt=At.array,W=V.array;for(let st=0;st<Y.length;st+=3){let gt=Y[st],Ct=Y[st+1],Gt=Y[st+2];nt[et+st]=O[0]*gt+O[4]*Ct+O[8]*Gt+O[12],nt[et+st+1]=O[1]*gt+O[5]*Ct+O[9]*Gt+O[13],nt[et+st+2]=O[2]*gt+O[6]*Ct+O[10]*Gt+O[14];let Dt=lt[st],It=lt[st+2];W[et+st]=ot*Dt+tt*It,W[et+st+1]=lt[st+1],W[et+st+2]=-tt*Dt+ot*It}At.addUpdateRange(et,K-et),At.needsUpdate=!0,V.addUpdateRange(et,K-et),V.needsUpdate=!0,it.mesh.userData.dirty=!0}if(x.inst){let[it,X]=x.inst;x.baseM||(x.baseM=new Ze,it.getMatrixAt(X,x.baseM)),it.setMatrixAt(X,Pp.multiplyMatrices(k,x.baseM)),it.instanceMatrix.needsUpdate=!0,it.userData.dirty=!0}x.matrix&&(x.baseM||(x.baseM=x.matrix.clone()),x.matrix.multiplyMatrices(k,x.baseM),Ke.dirty())}let $l=new _n;l.add($l);function Xu(x){let{id:L,x:k,y:O}=x;if(at.has(L))return at.get(L);let ot=null;if(x.from){let tt=at.get(x.from);if(!tt)return null;if(tt.ranges){ot={id:L,type:tt.type,x:k,y:O,r:tt.r,z:u(k,O),ranges:[],rings:tt.rings&&tt.rings.map(V=>V.map(([et,K])=>[et+k-tt.x,K+O-tt.y]))};let it=ot.z-(tt.z0??tt.z),X=k-tt.x,At=O-tt.y;for(let V of tt.ranges){let et=V.mesh.geometry,K=V.start*3,Y=(V.start+V.count)*3,lt=new Je,nt=(V.base?V.base.p:et.attributes.position.array.slice(K,Y)).slice();for(let st=0;st<nt.length;st+=3)nt[st]+=X,nt[st+1]+=it,nt[st+2]-=At;lt.setAttribute("position",new mn(nt,3)),lt.setAttribute("normal",new mn((V.base?V.base.n:et.attributes.normal.array.slice(K,Y)).slice(),3)),lt.setAttribute("uv",new mn(et.attributes.uv.array.slice(V.start*2,(V.start+V.count)*2),2)),lt.setAttribute("color",new mn(et.attributes.color.array.slice(K,Y),3));let W=new We(lt,V.mesh.material);W.castShadow=V.mesh.castShadow,W.receiveShadow=!0,W.userData.ranges=[[0,V.count,ot]],$l.add(W),ke.push(W),ot.ranges.push({mesh:W,start:0,count:V.count})}}else tt.type==="tree"?ot=Ke.add(tt.kind,k,O,tt):tt.inst&&(ot=Yn.add(tt.kind,k,O,tt))}else if(Te[x.type]||x.type==="church"){let tt=ct(),it=x.rot0??0;if(x.type==="church"){let At={c:[k,O],u:[Math.cos(it),Math.sin(it)],a:17,b:6.5,fill:1},V=[[-17,-6.5],[17,-6.5],[17,6.5],[-17,6.5]].map(([K,Y])=>[k+At.u[0]*K-At.u[1]*Y,O+At.u[1]*K+At.u[0]*Y]);ft(L,"church",k,O,22,V,tt);let et=Ae(At);ot=pt({rings:[et.yard.concat([et.yard[0]])]})}else{let[At,V]=Ee(x.type,.5,.5);ot=Be(L,x.type,k,O,it,At,V,tt)}z.pop(),at.delete(L),ot.T=tt;let X=z.length;z.push(ot),Ge(tt,$l),z.length=X}else x.type==="tree"||x.type==="bush"||x.type.startsWith("tree:")?ot=Ke.add(x.type,k,O,null):ot=Yn.add(x.type,k,O,null);return ot?(ot.id=L,ot.added=!0,z.push(ot),at.set(L,ot),ot):null}for(let x of r.added||[])Xu(x);for(let[x,L]of Object.entries(r.objects||{})){let k=at.get(x);k&&(k.edit=L,Wu(k))}let qu=()=>{for(let x of ke)x.userData.dirty&&(x.geometry.computeBoundingSphere(),x.isInstancedMesh&&x.computeBoundingSphere(),x.userData.dirty=!1)};(Object.keys(r.objects||{}).length||(r.added||[]).length)&&(qu(),Pn.repaint(cs()));let Lp=(x,L)=>{let k=x.userData.ranges,O=0,ot=k.length-1;for(;O<=ot;){let tt=O+ot>>1;if(L<k[tt][0])ot=tt-1;else if(L>=k[tt][1])O=tt+1;else return k[tt][2]}return null};return{root:l,sun:wn,fill:Hu,sunDir:m,sky:Vu,stats:b,church:Oe,scene:o,objects:z,plots:P,byId:at,hAt:u,ground:Pn,U:H,smoke:S,glows:_,area:h,wall:ye,inside:f,trees:Ke,wild:an,land:d,fog:new no(Li.fog,Li.fogDensity),background:new be(Li.fog),update(x,L=!1){Ke.lod(x),Oi.update(x);let k=n?80:100,O=H.uNight.value>.02;for(let ot of Qe)ot.visible=O;for(let ot of Ce){let tt=ot.userData.centre;ot.visible=Math.hypot(x.position.x-tt[0],x.position.y-tt[1],x.position.z-tt[2])<k+Pt*.71}return Tp(x,L)},setSun(x){m.copy(x),Ti=null},materials:[Ke.material],pick(x){let L=x.intersectObjects([...ke,...Ke.pickables()],!1);for(let X of L){let At=X.object.userData.ranges?Lp(X.object,X.faceIndex*3):X.object.userData.items?.[X.instanceId];if(At&&!At.edit?.del)return{object:At,point:X.point}}let k=x.intersectObject(Pn.mesh,!1)[0];if(!k)return null;let O=k.point.x,ot=-k.point.z,tt=null,it=1e9;for(let X of[...o.lines,...o.waterLines||[]])if(X.i!==void 0)for(let At=0;At<X.p.length-1;At++){let V=qn(O,ot,...X.p[At],...X.p[At+1])-X.w/2;V<it&&(it=V,tt=X)}return{point:k.point,line:it<1.5?tt:null}},groundAt(x){let L=x.intersectObject(Pn.mesh,!1)[0];return L?L.point:null},onBuilding(x,L){return I.at(x,L)===1},edit(x,L){x.edit=L,Wu(x)},add:Xu,commit({ground:x=!0}={}){qu(),x&&Pn.repaint(cs())},smokeNow(){return S.map(x=>{let L=x.owner&&at.get(x.owner);if(!L||!L.edit)return x;if(L.edit.del)return null;let[k,O]=_r(L,[x.x,x.y]);return{...x,x:k,y:O,z:x.z+u(k,O)-u(x.x,x.y)}}).filter(Boolean)},wheelsNow(){return A.map(x=>{let L=x.owner&&at.get(x.owner);if(!L||!L.edit)return x;if(L.edit.del)return null;let[k,O]=_r(L,[x.x,x.y]);return{...x,x:k,y:O,z:x.z+u(k,O)-u(x.x,x.y),ang:x.ang+(L.edit.rot||0),R:x.R*(L.edit.s??1)}}).filter(Boolean)},glowsNow(){return _.map(x=>{let L=x.owner&&at.get(x.owner);if(!L||!L.edit)return x;if(L.edit.del)return null;let[k,O]=_r(L,[x.x,x.y]);return{...x,x:k,y:O,z:x.z+u(k,O)-u(x.x,x.y)}}).filter(Boolean)}}}function Jd(i,t){let e=i.length-1,n=xi(i)>0?1:-1,s=[],r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[1]-o[1])/l*n,-(a[0]-o[0])/l*n]};for(let o=0;o<e;o++){let a=i[(o-1+e)%e],l=i[o],c=i[o+1],h=r(a,l),d=r(l,c),u=1+h[0]*d[0]+h[1]*d[1],f=t/Math.max(u,.3);s.push([l[0]+(h[0]+d[0])*f,l[1]+(h[1]+d[1])*f])}return s.push(s[0]),s}function la(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function Kd(i){let t=i.slice(0,-1),e=Math.abs(xi(i)),n=rs(t,e);if(!n)return[];if(n.fill>.9||e<40)return[{c:n.c,u:n.u,a:n.a,b:n.b}];let[s,r]=n.u,o=-r,a=s,l=.5,c=Math.ceil(2*n.a/l),h=Math.ceil(2*n.b/l),d=t.map(([v,g])=>[(v-n.c[0])*s+(g-n.c[1])*r,(v-n.c[0])*o+(g-n.c[1])*a]),u=new Uint8Array(c*h);for(let v=0;v<h;v++){let g=-n.b+(v+.5)*l,m=[];for(let b=0;b<d.length;b++){let M=d[b],y=d[(b+1)%d.length];M[1]>g!=y[1]>g&&m.push(M[0]+(g-M[1])/(y[1]-M[1])*(y[0]-M[0]))}m.sort((b,M)=>b-M);for(let b=0;b+1<m.length;b+=2)for(let M=Math.max(0,Math.ceil((m[b]+n.a)/l-.5));M<Math.min(c,Math.floor((m[b+1]+n.a)/l+.5));M++)u[v*c+M]=1}let f=[],p=new Int32Array(c);for(let v=0;v<5;v++){let g=null;p.fill(0);for(let T=0;T<h;T++){for(let P=0;P<c;P++)p[P]=u[T*c+P]?p[P]+1:0;let R=[];for(let P=0;P<=c;P++){let S=P<c?p[P]:0,_=P;for(;R.length&&R[R.length-1][1]>=S;){let[A,$]=R.pop(),B=$*(P-A);$>0&&(!g||B>g.area)&&(g={area:B,i0:A,i1:P,j0:T-$+1,j1:T+1}),_=A}R.push([_,S])}}if(!g)break;let m=(g.i1-g.i0)*l,b=(g.j1-g.j0)*l;if(Math.min(m,b)<2.6||m*b<14)break;for(let T=g.j0;T<g.j1;T++)for(let R=g.i0;R<g.i1;R++)u[T*c+R]=0;let M=-n.a+(g.i0+g.i1)/2*l,y=-n.b+(g.j0+g.j1)/2*l,I=[n.c[0]+s*M+o*y,n.c[1]+r*M+a*y];f.push(m>=b?{c:I,u:[s,r],a:m/2,b:b/2}:{c:I,u:[o,a],a:b/2,b:m/2})}return f}function rn(i,t){let e=i.getAttribute("position").count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t[0],n[s*3+1]=t[1],n[s*3+2]=t[2];return i.setAttribute("color",new mn(n,3)),i.index?i.toNonIndexed():i}function Ny(){let i=new Ln(.32,.32,.92,9,3),t=i.getAttribute("position"),e=t.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){let r=t.getY(s),o=1+.12*Math.cos(r/.46*Math.PI*.5);t.setX(s,t.getX(s)*o),t.setZ(s,t.getZ(s)*o);let a=Math.abs(Math.abs(r)-.3)<.05||Math.abs(r)>.44?.45:1;n[s*3]=n[s*3+1]=n[s*3+2]=a}return i.translate(0,.46,0),i.computeVertexNormals(),i.setAttribute("color",new mn(n,3)),i.toNonIndexed()}function Fy(){let i=[],t=new Dn(2.3,.18,1.25);t.translate(0,.72,0),i.push(rn(t,[1,1,1]));for(let s of[-.6,.6]){let r=new Dn(2.3,.4,.07);r.translate(0,.98,s),i.push(rn(r,[.9,.9,.9]))}for(let s of[-1.12,1.12]){let r=new Dn(.07,.4,1.25);r.translate(s,.98,0),i.push(rn(r,[.9,.9,.9]))}for(let s of[-.72,.72]){let r=new Ln(.55,.55,.09,14);r.rotateX(Math.PI/2),r.translate(.15,.55,s),i.push(rn(r,[.5,.45,.4]))}for(let s of[-.35,.35]){let r=new Dn(1.9,.08,.08);r.rotateZ(.28),r.translate(2,.42,s),i.push(rn(r,[.8,.8,.8]))}let e=new Dn(1.4,.4,.9);e.translate(-.2,1,0),i.push(rn(e,[1.3,1.15,.8]));let n=Xn(i);return n.computeVertexNormals(),n}function By(){let i=[],t=[[4,0],[3,1],[2,2]];for(let[e,n]of t)for(let s=0;s<e;s++){let r=new Ln(.13,.13,1.6,7);r.rotateX(Math.PI/2),r.translate((s-(e-1)/2)*.27,.13+n*.23,0),i.push(rn(r,[.85+s%2*.15,.8,.72]))}return Xn(i)}function wu(i){let t=new ar(.5,0),e=t.getAttribute("position"),n=nn(i);for(let r=0;r<e.count;r++){let o=.75+n()*.4;e.setXYZ(r,e.getX(r)*o,e.getY(r)*o*.6,e.getZ(r)*o)}let s=ra(t,.001);return s.computeVertexNormals(),rn(s.toNonIndexed(),[1,1,1])}function Oy(){return rn(new Dn(.8,.7,.8).translate(0,.35,0),[1,1,1])}function ky(){let i=new Vs(.32,8,6);return i.scale(1,.75,.8),i.translate(0,.22,0),rn(i,[1.5,1.35,1.05])}function ep(i){let t=nn(i),e=[],n=[];for(let o=0;o<9;o++){let a=t()*6.28,l=t()*.12,c=Math.cos(a)*l,h=Math.sin(a)*l,d=.25+t()*.35,u=.025+t()*.02,f=.1+t()*.18,p=a+(t()-.5),v=c+Math.cos(p)*f,g=h+Math.sin(p)*f,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,v,d,g);let M=.75+t()*.5;n.push(.35,.35,.3,.35,.35,.3,M,M,M*.9)}let s=new Je;s.setAttribute("position",new Se(e,3)),s.setAttribute("color",new Se(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function zy(){let i=[],t=new Dn(.11,1.05,.11);t.translate(-1.25,.52,0),i.push(rn(t,[.8,.8,.8]));for(let[e,n]of[[.42,.02],[.82,-.03]]){let s=new Dn(2.55,.07,.05);s.rotateZ(n),s.translate(0,e,0),i.push(rn(s,[1,1,1]))}return Xn(i)}function Hy(){let i=[];for(let t=0;t<5;t++){let e=new Ln(.03,.035,.9,4);e.translate(-1+t*.5,.45,0),i.push(rn(e.toNonIndexed(),[.7,.7,.7]))}for(let t=0;t<6;t++){let e=new Dn(2,.09,.07);e.translate(0,.12+t*.13,t%2?.02:-.02),i.push(rn(e,[.95-t%2*.12,.92,.85]))}return Xn(i)}function Vy(){let i=new Vs(1.3,10,7,0,Math.PI*2,0,Math.PI*.62);i.scale(1,1.25,1);let t=i.attributes.position;for(let n=0;n<t.count;n++){let s=1+Math.sin(t.getX(n)*7+t.getY(n)*5)*.04;t.setXYZ(n,t.getX(n)*s,t.getY(n),t.getZ(n)*s)}i.translate(0,-.35,0),i.computeVertexNormals();let e=[];for(let n=0;n<t.count;n++){let s=t.getY(n),r=.55+.45*Math.min(1,Math.max(0,(s+.35)/1.6)),o=.9+.2*Math.sin(t.getX(n)*13+t.getZ(n)*11);e.push(.95*r*o,.8*r*o,.52*r*o)}return i.setAttribute("color",new Se(e,3)),i.index?i.toNonIndexed():i}function Gy(){let i=[],t=new Dn(2,.5,.7);t.translate(0,.35,0),i.push(rn(t,[.9,.9,.9]));let e=new Dn(1.85,.05,.55);return e.translate(0,.58,0),i.push(rn(e,[.18,.2,.2])),Xn(i)}function vn(i,t,e,n,s,r,o,a=0,l=0){let c=new Dn(i,t,e);return a&&c.rotateX(a),l&&c.rotateZ(l),c.translate(n,s,r),rn(c,o)}function Wy(){let i=[],t=Math.atan2(.9,3.8);for(let e of[-.22,.22])i.push(vn(.06,3.9,.06,e,1.95,.5,[.9,.85,.75],t));for(let e=0;e<11;e++){let n=.3+e*.33;i.push(vn(.5,.04,.04,0,n,.95-n/3.9*.9,[.8,.75,.66]))}return Xn(i)}function Xy(){return Xn([vn(1.6,.07,.34,0,.45,.35,[1,.95,.85]),vn(.08,.45,.3,-.65,.22,.35,[.8,.75,.68]),vn(.08,.45,.3,.65,.22,.35,[.8,.75,.68])])}function qy(i){let t=nn(i),e=[],n=[],s=[];for(let o=0;o<52;o++){let a=Math.pow(t(),1.3)*4.4,l=(t()-.5)*(2.4-a*.35),c=.16+t()*.2,h=.05+t()*.12,d=t()*6.3,u=.4+t()*.45;for(let f=0;f<3;f++){let p=d+f*2.09+(t()-.5)*.9,v=c*(.6+t()*.7);n.push(l+Math.cos(p)*v,a+.15+Math.sin(p)*v,h+(t()-.5)*.08),s.push(.06*u,.095*u,.035*u)}}let r=new Je;return r.setAttribute("position",new Se(n,3)),r.setAttribute("color",new Se(s,3)),r.setAttribute("uv",new Se(new Array(n.length/3*2).fill(.5),2)),r.computeVertexNormals(),r}function Yy(i){let t=nn(i),e=[],n=[];for(let o=0;o<16;o++){let a=t()*6.28,l=t()*.35,c=Math.cos(a)*l,h=Math.sin(a)*l,d=.9+t()*.9,u=.02+t()*.015,f=a+(t()-.5),p=.08+t()*.25,v=c+Math.cos(f)*p,g=h+Math.sin(f)*p,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,v,d,g);let M=.7+t()*.4,y=t()<.3;if(n.push(.3,.32,.22,.3,.32,.22,y?.9*M:.55*M,y?.75*M:.62*M,y?.45*M:.32*M),o%5===0){let I=d*.82,T=d*.97,R=.035;for(let[P,S]of[[R,0],[0,R]])e.push(v*.85-P,I,g*.85-S,v*.85+P,I,g*.85+S,v*.9,T,g*.9),n.push(.22,.14,.08,.22,.14,.08,.26,.17,.1)}}let s=new Je;s.setAttribute("position",new Se(e,3)),s.setAttribute("color",new Se(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function $y(){let i=new Dn(2.4,1.6,1.2);i.translate(0,.8,0);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.getY(r)>1&&s.getZ(r)>0&&s.setZ(r,s.getZ(r)-.7)}i.computeVertexNormals();let t=new Ln(.55,.55,.3,12);t.rotateX(Math.PI/2-.35),t.translate(0,.95,.42);let e=new Hs(.2,10);e.rotateX(-.35),e.translate(0,.98,.6);let n=new Hs(.07,8);return n.rotateX(-.35),n.translate(0,.98,.61),Xn([rn(i.toNonIndexed(),[.32,.36,.18]),rn(t.toNonIndexed(),[.9,.75,.45]),rn(e.toNonIndexed(),[1.3,1.3,1.25]),rn(n.toNonIndexed(),[.08,.06,.05])])}function Zy(){let i=[vn(1.3,.8,1,0,.75,0,[1,.92,.8]),vn(1.5,.06,1.25,0,1.25,0,[.7,.6,.5],.25),vn(.3,.04,1,.55,.2,.75,[.85,.8,.7],-.45)];for(let[t,e]of[[-.55,-.4],[.55,-.4],[-.55,.4],[.55,.4]])i.push(vn(.07,.4,.07,t,.18,e,[.7,.65,.58]));return Xn(i)}function Jy(){let i=[];for(let t=0;t<5;t++){i.push(vn(3.4,.12,.42,0,.06,-1.1+t*.55,[.42,.3,.2]));for(let e=0;e<8;e++){let n=new Vs(.17,5,3);n.scale(1,.7,1),n.translate(-1.5+e*.43,.2,-1.1+t*.55),i.push(rn(n,t%2?[.38,.55,.2]:[.3,.46,.22]))}}return Xn(i)}function Ky(){let i=[vn(.08,2.2,.08,-2.4,1.1,0,[.7,.62,.52]),vn(.08,2.2,.08,2.4,1.1,0,[.7,.62,.52]),vn(4.8,.015,.015,0,2.05,0,[.5,.48,.45])],t=[[.44,.41,.36],[.4,.36,.3],[.36,.15,.1],[.38,.37,.36],[.17,.2,.3]];for(let e=0;e<5;e++){let n=.5+e%3*.2,s=.6+e%2*.35,r=new hi(n,s);r.translate(-1.8+e*.9,2.04-s/2,0),i.push(rn(r,t[e]))}return Xn(i)}function jy(){let i=[];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,n=new io(.17,0);n.scale(1.2,.7,1),n.translate(Math.cos(e)*.62,.08,Math.sin(e)*.62),i.push(rn(n,[.26+t%3*.04,.24,.22]))}for(let t=0;t<3;t++){let e=new Ln(.06,.07,.9,5);e.rotateZ(Math.PI/2-.25),e.rotateY(t/3*Math.PI*2),e.translate(0,.16,0),i.push(rn(e,[.12,.09,.07]))}i.push(rn(new Ln(.4,.45,.05,8).translate(0,.03,0),[.08,.06,.05]));for(let t=0;t<3;t++){let e=t/3*Math.PI*2+.5,n=new Ln(.025,.03,1.5,4);n.rotateX(.32),n.translate(0,.72,.24),n.rotateY(e),i.push(rn(n,[.42,.34,.26]))}return i.push(rn(new Ln(.2,.15,.24,8).translate(0,.6,0),[.16,.15,.15])),Xn(i.map(t=>t.index?t.toNonIndexed():t).map(t=>(t.deleteAttribute("uv"),t)))}function Qy(){let i=[];for(let e=0;e<3;e++){let n=e/3*Math.PI*2,s=new Ln(.025,.03,.95,4);s.rotateZ(.18),s.translate(.18,.47,0),s.rotateY(n),i.push(rn(s,[.14,.13,.13]))}let t=new Ln(.36,.2,.26,10,1,!0);return t.translate(0,1,0),i.push(rn(t,[.16,.14,.13])),i.push(rn(new Ln(.33,.33,.04,10).translate(0,1.08,0),[.35,.12,.05])),Xn(i.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute("uv"),e)))}function t_(){let i=[];for(let[n,s]of[[-1.2,-.8],[1.2,-.8],[-1.2,.8],[1.2,.8]])i.push(vn(.08,s<0?2.5:2.1,.08,n,(s<0?2.5:2.1)/2,s,[.5,.42,.34]));let t=[[.5,.46,.38],[.5,.2,.13]];for(let n=0;n<6;n++){let s=new hi(.44,1.9);s.rotateX(-Math.PI/2+.21),s.translate(-1.1+n*.44,2.33,0),i.push(rn(s,t[n%2]))}i.push(vn(2.4,.06,1,0,.85,.25,[.75,.62,.48]));for(let n of[-1,1])i.push(vn(.06,.85,.9,n,.42,.25,[.45,.38,.3]));let e=[[.9,.55,.25],[.55,.62,.3],[.95,.85,.6],[.7,.32,.22],[.6,.5,.35]];for(let n=0;n<7;n++){let s=new Ln(.15,.12,.14+n%3*.05,6);s.translate(-.95+n*.32,.95,.15+n%2*.25),i.push(rn(s,e[n%5]))}return i.push(vn(.5,.35,.4,-.6,.17,.9,[.85,.75,.58]),vn(.4,.3,.4,.7,.15,.95,[.8,.72,.55])),Xn(i.map(n=>n.index?n.toNonIndexed():n).map(n=>(n.getAttribute("uv")&&n.deleteAttribute("uv"),n)))}function e_(){return Xn([vn(.06,.06,1,0,3.3,.5,[.35,.3,.26]),vn(.04,.5,.04,0,3.05,.95,[.35,.3,.26]),vn(.05,.55,.75,0,2.6,.75,[1.1,.9,.6])])}function n_(){return Xn([vn(.12,1.1,.12,-.9,.55,0,[.8,.72,.62]),vn(.12,1.1,.12,.9,.55,0,[.8,.72,.62]),vn(2,.09,.09,0,1,0,[.9,.82,.7])])}function i_(){let i=[];for(let t=0;t<3;t++)i.push(vn(3.2,.06,.28,(t-1)*.05,.05,(t-1)*.31,[.95-t*.07,.85,.72]));return i.push(vn(.2,.08,1,-1.3,.02,0,[.6,.55,.48]),vn(.2,.08,1,1.3,.02,0,[.6,.55,.48])),Xn(i)}function s_(i,{occ:t,houses:e,r:n,art:s,noiseTex:r,church:o,phone:a,plots:l=[],hAt:c,U:h,inside:d,rings:u,markets:f=[],gates:p=[]}){let v=s.wood?as(s.wood):null,g=ur(new cn({map:v,vertexColors:!0,roughness:.9,color:new be(2.3,2.15,2)}),r,{key:"prop",U:h}),m=ur(new cn({vertexColors:!0,roughness:.95}),r,{key:"rock",U:h}),b=Mo(new cn({vertexColors:!0,roughness:1,side:dn,color:9083472}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); transformed.xz += vec2(sin(uTime * 1.7 + ip.x * 0.3), cos(uTime * 1.3 + ip.z * 0.3)) * 0.05 * uWind * position.y; }"},"tuft"),M={barrel:{geo:Ny(),mat:g,list:[],pal:[10516560,9071176,11569760],blot:.7},crate:{geo:Oy(),mat:g,list:[],pal:[13149304,11045476,14203018],blot:.7},cart:{geo:Fy(),mat:g,list:[],pal:[10123864,8808522],blot:1.8},woodpile:{geo:By(),mat:g,list:[],pal:[12095592,10517076],blot:1.1},fence:{geo:zy(),mat:g,list:[],pal:[9075300,10126440,8022614],blot:.8},wattle:{geo:Hy(),mat:g,list:[],pal:[10126432,9074262],blot:.6},sack:{geo:ky(),mat:m,list:[],pal:[12101768,11049080,13154456],blot:.5},rock:{geo:wu(3),mat:m,list:[],pal:[9077880,10261640,7104094,11577496],blot:.6},haystack:{geo:Vy(),mat:m,list:[],pal:[10521184,9337944,8154188],blot:1.6},trough:{geo:Gy(),mat:g,list:[],pal:[9075300,8022614],blot:1},pebble:{geo:wu(7),mat:m,list:[],pal:[5919816,5130302,6445644,4538426],small:!0},ladder:{geo:Wy(),mat:g,list:[],pal:[10123864,9071176],blot:.5},bench:{geo:Xy(),mat:g,list:[],pal:[10123864,9071176,10518624],blot:.6},coop:{geo:Zy(),mat:g,list:[],pal:[10520680,9073752],blot:.9},veg:{geo:Jy(),mat:m,list:[],pal:[16777215,15790304],blot:0},washing:{geo:Ky(),mat:m,list:[],pal:[16777215,16052198],blot:.3},hitch:{geo:n_(),mat:g,list:[],pal:[9075300,8022614],blot:.5},walkway:{geo:i_(),mat:g,list:[],pal:[11049608,10128506,11576464],blot:0},ivy:{geo:qy(3),mat:m,list:[],pal:[16777215,15266016,14213320],small:!0,noShadow:!0},sign:{geo:e_(),mat:g,list:[],pal:[11567168,9067066,6978186,10107434],small:!0},tuft:{geo:ep(5),mat:b,list:[],pal:[8029256,6978112,9079376,5925432,8419912],small:!0,noShadow:!0},reed:{geo:Yy(9),mat:b,list:[],pal:[10132080,9079392,11051128],small:!0,noShadow:!0},butts:{geo:$y(),mat:m,list:[],pal:[16777215,15789280],blot:1.4},fire:{geo:jy(),mat:m,list:[],pal:[16777215,15261912],blot:.9},brazier:{geo:Qy(),mat:m,list:[],pal:[16777215],blot:.4},stall:{geo:t_(),mat:m,list:[],pal:[16777215,15266047,16773336,14745568],blot:1.8}};M.washing.mat=Mo(new cn({vertexColors:!0,roughness:.95,side:dn}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); float hang = abs(position.x) < 2.2 ? max(0.0, 2.04 - position.y) : 0.0; float w = sin(uTime * 2.3 + ip.x * 0.7 + position.x * 1.7) * 0.6 + sin(uTime * 4.1 + position.x * 3.1) * 0.25 + 0.5; transformed.z += hang * w * 0.32 * min(uWind, 2.5); transformed.y += hang * abs(w) * 0.06 * min(uWind, 2.5); }"},"wash");let y=(D,J,E=.6)=>d(D,J,6)&&!t.at(D,J)&&!t.at(D+E,J)&&!t.at(D-E,J)&&!t.at(D,J+E)&&!t.at(D,J-E),I=new si(i.half);for(let D of u)I.stroke(D,9,!0);let T=(D,J,E,q,Q=1,j=0)=>{M[D].list.push([J,E,q,Q,j])},R=a?.65:1;for(let D of i.lines){if(D.k==="trail"&&n()<.5)continue;let J=n()*8;for(let E=0;E<D.p.length-1;E++){let[q,Q]=D.p[E],[j,St]=D.p[E+1],Pt=Math.hypot(j-q,St-Q),ht=(j-q)/Pt,z=(St-Q)/Pt,at=Math.atan2(z,ht);for(let G=J;G<Pt;G+=5+n()*9){if(n()>R)continue;let ct=n()<.5?1:-1,Et=D.w/2+1.2+n()*2.2,C=q+ht*G-z*ct*Et,xt=Q+z*G+ht*ct*Et;if(!y(C,xt,.9))continue;let ft=I.at(C,xt),pt=n();if(!ft){pt<.25?T("rock",C,xt,n()*6.3,.5+n()*.7):pt<.36?T("fence",C,xt,at+(n()-.5)*.2):pt<.42&&T("haystack",C,xt,n()*6.3,.8+n()*.4);continue}if(pt<.06&&D.k!=="trail")T("cart",C,xt,at+(n()<.5?0:Math.PI)+(n()-.5)*.4);else if(pt<.3){let U=1+Math.floor(n()*4);for(let kt=0;kt<U;kt++)T("barrel",C+(n()-.5)*1.6,xt+(n()-.5)*1.6,n()*6.3,.9+n()*.25)}else if(pt<.5){let U=1+Math.floor(n()*3);for(let kt=0;kt<U;kt++){let Rt=C+(n()-.5)*1.8,Yt=xt+(n()-.5)*1.8,Vt=at+(n()-.5)*.6;T("crate",Rt,Yt,Vt,.85+n()*.35),n()<.35&&T("crate",Rt,Yt,Vt+(n()-.5)*.5,.75,.7)}}else if(pt<.62)T("woodpile",C,xt,at+(n()-.5)*.3,.9+n()*.3);else if(pt<.72){let U=2+Math.floor(n()*4);for(let kt=0;kt<U;kt++)T("sack",C+(n()-.5)*1.4,xt+(n()-.5)*1.4,n()*6.3,.9+n()*.3)}else pt<.78?T("trough",C,xt,at+(n()-.5)*.2):pt<.92?T("fence",C,xt,at+(n()-.5)*.15):T("rock",C,xt,n()*6.3,.6+n()*.6)}J=0}}for(let{c:[D,J],u:[E,q],a:Q,b:j}of l){let St=Math.atan2(q,E),Pt=Math.floor(n()*4);[[Q,j,0],[j,Q,Math.PI/2],[Q,j,Math.PI],[j,Q,-Math.PI/2]].forEach(([ht,z,at],G)=>{let ct=Math.cos(St+at),Et=Math.sin(St+at),C=-Et,xt=ct;for(let ft=-ht+1;ft<=ht-1+.001;ft+=2)G===Pt&&Math.abs(ft)<1.1||T("wattle",D+ct*ft-C*z,J+Et*ft-xt*z,St+at+(n()-.5)*.05)})}{let D=nn(91);for(let J of[...i.pools||[],...i.water||[]]){let E=J[0];for(let q=0;q<E.length-1;q++){let[Q,j]=E[q],[St,Pt]=E[q+1],ht=Math.hypot(St-Q,Pt-j);for(let z=D()*1.5;z<ht;z+=.9+D()*1.6){if(D()<.25)continue;let at=z/ht,G=(D()-.3)*1.2,ct=-(Pt-j)/ht,Et=(St-Q)/ht,C=Q+(St-Q)*at+ct*G,xt=j+(Pt-j)*at+Et*G;d(C,xt,6)&&!e.at(C,xt)&&T("reed",C,xt,D()*6.3,.8+D()*.6)}}}for(let J of i.lawns){if(J.k!=="pitch")continue;let E=J.p[0].slice(0,-1),q=Math.abs(xi(J.p[0])),Q=q>300?rs(E,q):null;if(!Q||!d(Q.c[0],Q.c[1],10))continue;let[j,St]=Q.u,Pt=ri(Math.floor(Q.b/6),1,4);for(let ht=0;ht<Pt;ht++){let z=(ht-(Pt-1)/2)*6,at=Q.c[0]+j*(Q.a-3)-St*z,G=Q.c[1]+St*(Q.a-3)+j*z;e.at(at,G)||T("butts",at,G,Math.atan2(-St,-j)+Math.PI/2,1)}}}{let D=nn(77),J=new si(i.half);for(let E of i.lines)(E.k==="main"||E.k==="road")&&J.stroke(E.p,E.w/2+6);for(let E of u){let q=E.length-1;if(q<3)continue;let Q=0;for(let Pt=0;Pt<q;Pt++)Q+=E[Pt][0]*E[Pt+1][1]-E[Pt+1][0]*E[Pt][1];if(Math.abs(Q/2)>700||Math.abs(Q/2)<25)continue;let j=Q>0?1:-1,St=D()<.3;for(let Pt=0;Pt<q;Pt++){let[ht,z]=E[Pt],[at,G]=E[Pt+1],ct=Math.hypot(at-ht,G-z);if(ct<3)continue;let Et=(at-ht)/ct,C=(G-z)/ct,xt=C*j,ft=-Et*j,pt=Math.atan2(ft,xt)+Math.PI/2;for(let U=.9+D()*1.5;U<ct-.8;U+=2.2+D()*2.5){let kt=ht+Et*U+xt*.05,Rt=z+C*U+ft*.05,Yt=kt+xt*.8,Vt=Rt+ft*.8;if(e.at(Yt,Vt)||!d(Yt,Vt,4))continue;let le=D();St&&le<.4?T("ivy",kt,Rt,pt,.8+D()*.6):le<.07?T("ladder",kt,Rt,pt,1):le<.17?T("bench",kt,Rt,pt,1):le<.27?T("barrel",kt+xt*.4,Rt+ft*.4,D()*6.3,.95):le<.36&&J.at(Yt,Vt)&&T("sign",kt,Rt,pt,1)}}}for(let E=0;E<(a?900:2200);E++){let q=(D()-.5)*2*i.half,Q=(D()-.5)*2*i.half;if(!I.at(q,Q)||!y(q,Q,2.2))continue;let j=D(),St=D()*6.3;j<.035&&y(q,Q,3)?T("fire",q,Q,St,.9+D()*.2):j<.25?T("coop",q,Q,St,.9+D()*.2):j<.6?T("veg",q,Q,St,.8+D()*.4):j<.85?T("washing",q,Q,St,.9+D()*.2):T("hitch",q,Q,St,1)}for(let E of i.lines)if(E.k!=="trail")for(let q=1;q<E.p.length;q++){let[Q,j]=E.p[q-1],[St,Pt]=E.p[q],ht=Math.hypot(St-Q,Pt-j),z=(St-Q)/ht,at=(Pt-j)/ht;for(let G=D()*20;G<ht;G+=18+D()*30){let ct=D()<.5?1:-1,Et=E.w/2-.6,C=Q+z*G-at*ct*Et,xt=j+at*G+z*ct*Et;I.at(C,xt)&&!e.at(C,xt)&&T("walkway",C,xt,Math.atan2(at,z)+(D()-.5)*.15,1)}}}for(let D of i.lines)for(let J=0;J<D.p.length-1;J++){let[E,q]=D.p[J],[Q,j]=D.p[J+1],St=Math.hypot(Q-E,j-q),Pt=(Q-E)/St,ht=(j-q)/St;for(let z=n()*2;z<St;z+=(a?2.6:1.5)+n()*2){let at=(n()-.5)*(D.w+4),G=E+Pt*z-ht*at,ct=q+ht*z+Pt*at;e.at(G,ct)||!d(G,ct,6)||o&&la(o.yard,G,ct)||T("pebble",G,ct,n()*6.3,.22+n()*.4)}for(let z=n()*3;z<St;z+=(a?2.2:1.1)+n()*1.5){let at=n()<.5?1:-1,G=D.w/2+.2+n()*1.8,ct=E+Pt*z-ht*at*G,Et=q+ht*z+Pt*at*G;if(t.at(ct,Et)||!d(ct,Et,6))continue;let C=1+Math.floor(n()*3);for(let xt=0;xt<C;xt++)T("tuft",ct+(n()-.5)*.8,Et+(n()-.5)*.8,n()*6.3,.7+n()*.8)}}{let D=nn(91),J=a?3500:9e3;for(let E=0;E<J;E++){let q=(D()-.5)*2*i.half,Q=(D()-.5)*2*i.half;if(!I.at(q,Q)||t.at(q,Q)||!d(q,Q,6))continue;let j=D();j<.4?T("pebble",q,Q,D()*6.3,.25+D()*.45):j<.75?T("tuft",q,Q,D()*6.3,.7+D()*.9):j<.84?T("rock",q,Q,D()*6.3,.4+D()*.5):j<.9?T("barrel",q,Q,D()*6.3,.9+D()*.2):j<.95?T("crate",q,Q,D()*6.3,.8+D()*.3):j<.98?T("sack",q,Q,D()*6.3,1):T("haystack",q,Q,D()*6.3,.7+D()*.3)}}let P=new _n,S=new An,_=new be,A=[],$=[],B=0;for(let D of f){let[J,E]=[D.x,D.y],q=(D.r||8)+2.5,Q=0;for(let j=0;j<40&&Q<(a?4:7);j++){let St=j*2.399%(Math.PI*2),Pt=q+j%3*2.2,ht=J+Math.cos(St)*Pt,z=E+Math.sin(St)*Pt;if(y(ht,z,1.9)&&(T("stall",ht,z,Math.atan2(E-z,J-ht)+Math.PI/2,1),t.fill([[[ht-1.6,z-1.6],[ht+1.6,z-1.6],[ht+1.6,z+1.6],[ht-1.6,z+1.6]]]),Q++,Q%3===1)){let at=ht+Math.cos(St+.5)*2.4,G=z+Math.sin(St+.5)*2.4;y(at,G,.6)&&T("brazier",at,G,0,1)}}}for(let D of p)for(let J of[-1,1]){let E=D.x+J*(D.w/2+2.2),q=D.y+3;y(E,q,.5)&&T("brazier",E,q,0,1)}let Z={};for(let[D,J]of Object.entries(M)){let E=J.small?0:48;if(!J.list.length&&!E)continue;let q=new ni(J.geo,J.mat,J.list.length+E);q.userData.items=[],J.list.forEach(([Q,j,St,Pt,ht],z)=>{let at=c(Q,j);if(S.position.set(Q,at+ht-.03,-j),S.rotation.set(D==="rock"||D==="pebble"?n()*.5:0,St,0),S.scale.setScalar(Pt),S.updateMatrix(),q.setMatrixAt(z,S.matrix),q.setColorAt(z,_.setHex(J.pal[Math.floor(n()*J.pal.length)]).multiplyScalar(.85+n()*.3)),!J.small){let G={id:`p${D}${z}`,type:"prop",kind:D,x:Q,y:j,z:at,r:(J.blot||.6)*Pt*1.3,blot:ht?0:J.blot*Pt,inst:[q,z]};A.push(G),q.userData.items[z]=G}}),q.count=J.list.length,q.instanceColor||q.setColorAt(0,_.set(1,1,1)),q.castShadow=!J.noShadow&&D!=="pebble",q.receiveShadow=!0,q.computeBoundingSphere(),P.add(q),Z[D]=q,J.small||$.push(q),B+=J.list.length}let H=0;return{group:P,count:B,items:A,pickables:$,mats:{rock:m,grass:b},add(D,J,E,q){let Q=q?q.kind:D,j=Z[Q];if(!j||j.count>=j.instanceMatrix.count)return null;let St=j.count++,Pt=c(J,E);if(q){let z=new Ze;q.inst[0].getMatrixAt(q.inst[1],z),z.elements[12]=J,z.elements[13]=Pt-.03,z.elements[14]=-E,j.setMatrixAt(St,z),q.inst[0].getColorAt(q.inst[1],_)}else S.position.set(J,Pt-.03,-E),S.rotation.set(0,n()*6.3,0),S.scale.setScalar(1),S.updateMatrix(),j.setMatrixAt(St,S.matrix),_.setHex(M[Q].pal[0]);j.setColorAt(St,_),j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0,j.userData.dirty=!0;let ht={id:`pa${H++}`,type:"prop",kind:Q,x:J,y:E,z:Pt,r:M[Q].blot*1.3,blot:M[Q].blot,inst:[j,St]};return j.userData.items[St]=ht,A.push(ht),ht}}}function r_({ground:i,hAt:t,half:e,phone:n,onBuilding:s,inside:r,mats:o}){let a=new _n,l=2,c=n?18:26,h=n?700:1600,d=n?900:2200,u=Xn([0,1,2].map(I=>{let T=wu(11+I),R=[.22,.15,.11][I];return T.scale(R,R,R),T.translate((I-1)*.13,0,I%2*.1-.04),T})),f=new ni(u,o.rock,h),p=new ni(ep(23),o.grass,d);for(let I of[f,p])I.count=0,I.frustumCulled=!1,I.receiveShadow=!0,I.castShadow=!1,I.visible=!1,I.setColorAt(0,new be(1,1,1)),a.add(I);let v=new An,g=new be,m=new ut,b=null,M=(I,T,R)=>{let P=Math.sin(I*127.1+T*311.7+R*74.7)*43758.5453;return P-Math.floor(P)};function y(I){let T=t(I.position.x,-I.position.z),R=I.position.y-T,P=R<(n?30:42);if(f.visible=p.visible=P,!P)return;I.getWorldDirection(m);let S=Math.hypot(m.x,m.z)||1,_=Math.min(c*.7,R*Math.hypot(m.x,m.z)/Math.max(.2,-m.y)),A=I.position.x+m.x/S*_,$=-(I.position.z+m.z/S*_);if(b&&Math.hypot(b[0]-A,b[1]-$)<3)return;b=[A,$];let B=0,Z=0;for(let H=Math.floor((A-c)/l);H<=Math.floor((A+c)/l);H++)for(let D=Math.floor(($-c)/l);D<=Math.floor(($+c)/l);D++){let J=H*l,E=D*l;if(Math.hypot(J+1-A,E+1-$)>c||Math.abs(J)>e||Math.abs(E)>e)continue;let[q,Q,j,St]=i.sample(J+1,E+1);if(j>.55||!r(J+1,E+1,4))continue;let Pt=Math.floor((q*(1-Q)*(q>.7?1.2:2.6)+St*3)*M(H,D,1)*2.2);for(let at=0;at<Pt&&B<h;at++){let G=J+M(H,D,10+at)*l,ct=E+M(H,D,20+at)*l;if(s(G,ct))continue;let Et=.25+M(H,D,30+at)**2*.9;v.position.set(G,t(G,ct)-.02*Et,-ct),v.rotation.set(M(H,D,40+at)*.6,M(H,D,50+at)*6.3,0),v.scale.set(Et,Et*(.6+M(H,D,60+at)*.5),Et),v.updateMatrix(),f.setMatrixAt(B,v.matrix);let C=.06+M(H,D,70+at)*.08;f.setColorAt(B,g.setRGB(C*1.08,C,C*.86)),B++}let ht=Q*(1-Q)*4,z=Math.floor((ht*4+St*2.5+Q*.6)*(1-Math.max(0,q-.6)*2)*M(H,D,2)*2.4);for(let at=0;at<z&&Z<d;at++){let G=J+M(H,D,80+at)*l,ct=E+M(H,D,90+at)*l;if(s(G,ct))continue;let Et=.5+M(H,D,100+at)*.9;v.position.set(G,t(G,ct)-.03,-ct),v.rotation.set(0,M(H,D,110+at)*6.3,0),v.scale.set(Et,Et*(.7+M(H,D,120+at)*.8),Et),v.updateMatrix(),p.setMatrixAt(Z,v.matrix);let C=M(H,D,130+at);p.setColorAt(Z,g.setHex(C<.3?6975544:C<.6?5924400:C<.85?8025152:9075272)),Z++}}f.count=B,p.count=Z;for(let H of[f,p])H.instanceMatrix.needsUpdate=!0,H.instanceColor.needsUpdate=!0}return{group:a,update:y}}function o_(i,{art:t,size:e,noiseTex:n,church:s,half:r,plots:o=[],hAt:a,phone:l,U:c,rings:h,trees:d,blots:u}){let f=e,p=f/(2*r),v=w=>(w+r)*p,g=w=>(r-w)*p,m=os(f),b=m.getContext("2d"),M=os(f),y=M.getContext("2d"),I=Math.min(f,2048),T=I/(2*r),R=os(I),P=R.getContext("2d"),S=w=>(w+r)*T,_=w=>(r-w)*T,A=(w,mt,Tt=v,wt=g)=>{w.beginPath();for(let Mt of mt)for(let te of Mt)te.forEach(([rt,vt],zt)=>zt?w.lineTo(Tt(rt),wt(vt)):w.moveTo(Tt(rt),wt(vt))),w.closePath()},$=(w,mt)=>{w.beginPath(),mt.forEach(([Tt,wt],Mt)=>Mt?w.lineTo(v(Tt),g(wt)):w.moveTo(v(Tt),g(wt)))},B=(w,mt)=>{let Tt=Math.ceil(f/w),wt=os(Tt),Mt=wt.getContext("2d");Mt.lineCap=Mt.lineJoin="round",Mt.scale(1/w,1/w),mt(Mt),y.imageSmoothingEnabled=!0,y.drawImage(wt,0,0,f,f)},Z=w=>{y.globalCompositeOperation="multiply",y.fillStyle=w,y.fillRect(0,0,f,f),y.globalCompositeOperation="source-over",b.globalCompositeOperation="lighter",b.drawImage(M,0,0),b.globalCompositeOperation="source-over",y.fillStyle="#000",y.fillRect(0,0,f,f)},H=i.lines.filter(w=>w.k!=="trail"),D=i.lines.filter(w=>w.k==="trail"),J=i.waterLines||[],E=(w,mt,Tt,wt)=>{let Mt=nn(wt),te=[],rt=0;for(let vt=0;vt<w.length;vt++){let zt=w[Math.max(0,vt-1)],yt=w[Math.min(w.length-1,vt+1)],Ht=Math.hypot(yt[0]-zt[0],yt[1]-zt[1])||1,$t=-(yt[1]-zt[1])/Ht,ie=(yt[0]-zt[0])/Ht;vt&&(rt+=Math.hypot(w[vt][0]-w[vt-1][0],w[vt][1]-w[vt-1][1]));let se=mt+Math.sin(rt/9+wt)*Tt+(Mt()-.5)*Tt*.5;te.push([w[vt][0]+$t*se,w[vt][1]+ie*se])}return te},q=(w,mt=2.5)=>{let Tt=[w[0]];for(let wt=1;wt<w.length;wt++){let[Mt,te]=w[wt-1],[rt,vt]=w[wt],zt=Math.max(1,Math.ceil(Math.hypot(rt-Mt,vt-te)/mt));for(let yt=1;yt<=zt;yt++)Tt.push([Mt+(rt-Mt)*yt/zt,te+(vt-te)*yt/zt])}return Tt},Q=(w,mt,Tt,wt,Mt)=>{let te=q(mt.p,3),rt=nn(wt);w.strokeStyle=`rgba(255,255,255,${Mt})`;for(let vt=0;vt<te.length-1;vt++){let zt=(mt.w+Tt)*(.8+.5*rt())*(1+.3*Math.sin(vt*.7+wt));w.lineWidth=Math.max(1,zt*p),w.beginPath(),w.moveTo(v(te[vt][0]),g(te[vt][1])),w.lineTo(v(te[vt+1][0]),g(te[vt+1][1])),w.stroke()}},j=(w,mt=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Tt,wt])=>[w.c[0]+w.u[0]*Tt*(w.a-mt)-w.u[1]*wt*(w.b-mt),w.c[1]+w.u[1]*Tt*(w.a-mt)+w.u[0]*wt*(w.b-mt)]),St=null,Pt=null;function ht({rings:w,trees:mt,blots:Tt}){let wt=nn(77);b.globalCompositeOperation="source-over",b.fillStyle="#000",b.fillRect(0,0,f,f),y.lineCap=y.lineJoin="round",y.fillStyle="rgb(165,165,165)",y.fillRect(0,0,f,f),y.fillStyle="#fff",A(y,i.wood),y.fill("evenodd");for(let rt of i.lawns)y.fillStyle=rt.k==="play"?"rgb(120,120,120)":rt.k==="pitch"?"rgb(200,200,200)":"rgb(175,175,175)",A(y,[rt.p]),y.fill("evenodd");B(6,rt=>{rt.strokeStyle="rgba(0,0,0,0.9)";for(let vt of H)rt.lineWidth=(vt.w+4)*p,$(rt,vt.p),rt.stroke();for(let vt of D)rt.lineWidth=(vt.w+1.5)*p,$(rt,vt.p),rt.stroke();rt.lineWidth=3*p,rt.fillStyle="rgba(0,0,0,0.85)",A(rt,w.map(vt=>[vt])),rt.stroke(),rt.fill();for(let vt of o)A(rt,[[j(vt)]]),rt.fill();s&&(rt.fillStyle="#000",A(rt,[[s.yard]]),rt.fill())}),Z("#00ff00"),B(4,rt=>{rt.strokeStyle="rgba(255,255,255,0.35)";for(let vt of H)rt.lineWidth=(vt.w+6)*p,$(rt,vt.p),rt.stroke();rt.strokeStyle="rgba(255,255,255,0.4)",rt.lineWidth=5*p,A(rt,w.map(vt=>[vt])),rt.stroke(),s&&(rt.fillStyle="rgba(255,255,255,0.55)",A(rt,[[s.yard]]),rt.fill());for(let vt of H)for(let zt of[vt.p[0],vt.p[vt.p.length-1]]){let yt=(vt.w+4)*p,Ht=rt.createRadialGradient(v(zt[0]),g(zt[1]),0,v(zt[0]),g(zt[1]),yt);Ht.addColorStop(0,"rgba(255,255,255,0.7)"),Ht.addColorStop(1,"rgba(255,255,255,0)"),rt.fillStyle=Ht,rt.fillRect(v(zt[0])-yt,g(zt[1])-yt,2*yt,2*yt)}}),H.forEach((rt,vt)=>Q(y,rt,.8,vt*13+1,1)),B(2,rt=>{rt.strokeStyle="rgba(255,255,255,0.55)",rt.lineWidth=1.5*p;for(let vt of w){let[zt,yt]=_o(vt),Ht=null;for(let se of H)for(let Te=1;Te<se.p.length;Te++){let[Ee,Be]=se.p[Te-1],[dt,ae]=se.p[Te],Ft=dt-Ee,Xt=ae-Be,pe=Ft*Ft+Xt*Xt||1,de=ri(((zt-Ee)*Ft+(yt-Be)*Xt)/pe,0,1),Oe=Ee+Ft*de,pn=Be+Xt*de,Mn=Math.hypot(Oe-zt,pn-yt);Mn<30&&(!Ht||Mn<Ht.d)&&(Ht={d:Mn,px:Oe,py:pn})}if(!Ht)continue;let $t=(zt+Ht.px)/2+(Wt(zt)-.5)*2,ie=(yt+Ht.py)/2+(Wt(yt)-.5)*2;rt.beginPath(),rt.moveTo(v(zt),g(yt)),rt.quadraticCurveTo(v($t),g(ie),v(Ht.px),g(Ht.py)),rt.stroke()}}),D.forEach((rt,vt)=>Q(y,rt,.2,vt*7+3,.75)),y.fillStyle="rgba(255,255,255,0.9)";for(let rt of o)A(y,[[j(rt,.3)]]),y.fill();Z("#ff0000");let Mt=[],te=[];i.lines.forEach((rt,vt)=>{let zt=q(rt.p),yt=rt.k==="trail"?.45:Math.min(rt.w/2-.3,.9);if((rt.k==="trail"?[-yt,yt]:[-yt,yt,(wt()-.5)*2.4,(wt()-.5)*1.6]).forEach(($t,ie)=>{te.push({a:(rt.k==="trail"?.3:.5)*(ie<2?1:.6),w:ie<2?.8:.55,dash:ie>=2?[(6+wt()*14)*p,(1+wt()*6)*p,wt()*50*p]:null,pts:E(zt,$t,ie<2?.22:.8,vt*7+ie)})}),rt.k!=="trail")for(let $t=0;$t<zt.length;$t++){if(wt()>.14)continue;let ie=zt[Math.max(0,$t-1)],se=zt[Math.min(zt.length-1,$t+1)],Te=Math.hypot(se[0]-ie[0],se[1]-ie[1])||1;if(a(zt[$t][0],zt[$t][1])-(a(ie[0],ie[1])+a(se[0],se[1]))/2>.05&&wt()<.6)continue;let Be=Math.atan2(se[1]-ie[1],se[0]-ie[0]),dt=-(se[1]-ie[1])/Te,ae=(se[0]-ie[0])/Te,Ft=wt()<.6?wt()<.5?-yt:yt:(wt()-.5)*rt.w*.8;Mt.push([zt[$t][0]+dt*Ft,zt[$t][1]+ae*Ft,.8+wt()*2.8,.4+wt()*.8,Be])}}),B(2,rt=>{for(let vt of te)rt.strokeStyle=`rgba(255,255,255,${vt.a})`,rt.lineWidth=vt.w*p,vt.dash&&(rt.setLineDash([vt.dash[0],vt.dash[1]]),rt.lineDashOffset=vt.dash[2]),$(rt,vt.pts),rt.stroke(),rt.setLineDash([])});for(let[rt,vt,zt,yt,Ht]of Mt){y.save(),y.translate(v(rt),g(vt)),y.rotate(-Ht);let $t=3+Math.floor(wt()*5),ie=-zt*.8*p;for(let se=0;se<$t;se++){ie+=(.25+wt()*.5)*zt*.55*p;let Te=(wt()-.5)*yt*.5*p,Ee=(.3+wt()*.6)*p*Math.min(1.4,zt*.5),Be=(.18+wt()*.3)*p*Math.min(1.3,yt*1.1),dt=y.createRadialGradient(ie,Te,0,ie,Te,Ee);dt.addColorStop(0,"rgba(255,255,255,1)"),dt.addColorStop(.7,"rgba(255,255,255,0.9)"),dt.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=dt,y.save(),y.translate(ie,Te),y.scale(1,Be/Ee),y.translate(-ie,-Te),y.beginPath(),y.arc(ie,Te,Ee,0,7),y.fill(),y.restore()}y.restore()}y.strokeStyle="rgba(255,255,255,0.35)",y.lineWidth=.25*p;for(let rt of o)for(let vt=-rt.b+.6;vt<rt.b-.4;vt+=.7){let zt=rt.a-.5;$(y,[[rt.c[0]-rt.u[0]*zt-rt.u[1]*vt,rt.c[1]-rt.u[1]*zt+rt.u[0]*vt],[rt.c[0]+rt.u[0]*zt-rt.u[1]*vt,rt.c[1]+rt.u[1]*zt+rt.u[0]*vt]]),y.stroke()}B(4,rt=>{rt.strokeStyle="rgba(255,255,255,0.5)";for(let vt of J)rt.lineWidth=(vt.w+6)*p,$(rt,vt.p),rt.stroke()}),y.strokeStyle="#fff";for(let rt of J)y.lineWidth=(rt.w+.6)*p,$(y,rt.p),y.stroke();y.fillStyle="#fff",A(y,i.water),y.fill("evenodd"),A(y,i.pools),y.fill("evenodd"),Z("#0000ff"),P.fillStyle="#fff",P.fillRect(0,0,I,I);{let vt=Math.ceil(I/3),zt=os(vt),yt=zt.getContext("2d");yt.fillStyle="#fff",yt.fillRect(0,0,vt,vt),yt.scale(1/3,1/3),yt.strokeStyle="rgba(40,30,255,0.6)",yt.fillStyle="rgba(40,30,255,0.85)",yt.lineWidth=2.4*T,yt.lineJoin="round",A(yt,w.map(Ht=>[Ht]),S,_),yt.stroke(),yt.fill(),yt.globalCompositeOperation="multiply",yt.strokeStyle="rgba(255,255,0,0.85)",yt.lineWidth=2.6*T,A(yt,w.map(Ht=>[Ht]),S,_),yt.stroke(),yt.globalCompositeOperation="source-over",P.drawImage(zt,0,0,I,I)}for(let[rt,vt,zt]of mt){let yt=Math.max(2,zt*.55*T),Ht=P.createRadialGradient(S(rt),_(vt),0,S(rt),_(vt),yt);Ht.addColorStop(0,"rgba(30,26,255,0.5)"),Ht.addColorStop(1,"rgba(30,26,255,0)"),P.fillStyle=Ht,P.fillRect(S(rt)-yt,_(vt)-yt,2*yt,2*yt)}for(let[rt,vt,zt]of Tt){let yt=Math.max(1.2,zt*1.7*T),Ht=P.createRadialGradient(S(rt),_(vt),0,S(rt),_(vt),yt);Ht.addColorStop(0,"rgba(30,22,255,0.6)"),Ht.addColorStop(1,"rgba(30,22,255,0)"),P.fillStyle=Ht,P.fillRect(S(rt)-yt,_(vt)-yt,2*yt,2*yt)}St&&(St.needsUpdate=!0,Pt.needsUpdate=!0)}ht({rings:h,trees:d,blots:u}),St=as(m,{repeat:!1,srgb:!1,aniso:4}),Pt=as(R,{repeat:!1,srgb:!1,aniso:4});let z=w=>t[w]?as(t[w]):null,at={tMask:{value:St},tAO:{value:Pt},tNoise:{value:n},uHalf:{value:r},tRoad:{value:z("road")},tYard:{value:z("yard")},tGrass:{value:z("grass")},tMeadow:{value:z("meadow")},tRock:{value:z("stone")},uRoad:{value:new be(11573888)},uYard:{value:new be(8745056)},uSky:{value:new be(13157564)},...c},G=Mo(new cn({roughness:.95,color:16777215}),at,{head:"uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow, tRock; uniform float uHalf, uWet, uRain, uTime; uniform vec3 uRoad, uYard, uSky, uSkyC; uniform float uNight; float gWet, gPud, gRut = 0.0, gDH = 0.0; vec3 gh3(vec2 p) { return fract(sin(vec3(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)))) * 43758.5453); }"+Qd,map_fragment:`{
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
    }`},"ground"),ct=l?4:2.5,Et=Math.round(2*r/ct),C=140,xt=10,ft=[];for(let w=0;w<xt;w++)ft.push(-r-C+C*w/xt);for(let w=0;w<=Et;w++)ft.push(-r+2*r*w/Et);for(let w=1;w<=xt;w++)ft.push(r+C*w/xt);let pt=ft.length,U=new Float32Array(pt*pt*3),kt=[];for(let w=0;w<pt;w++)for(let mt=0;mt<pt;mt++){let Tt=(w*pt+mt)*3,wt=ft[mt],Mt=-ft[w];U[Tt]=wt,U[Tt+1]=a(wt,Mt),U[Tt+2]=-Mt}for(let w=0;w<pt-1;w++)for(let mt=0;mt<pt-1;mt++){let Tt=w*pt+mt,wt=Tt+pt;kt.push(Tt,wt,Tt+1,Tt+1,wt,wt+1)}let Rt=new Je;Rt.setAttribute("position",new mn(U,3)),Rt.setIndex(pt*pt>65535?new Qr(kt,1):new jr(kt,1)),Rt.computeVertexNormals(),Rt.computeBoundingSphere(),Rt.computeBoundingBox();let Yt=new We(Rt,G);Yt.receiveShadow=!0;let Vt=null;if(J.length||i.water.length||i.pools.length){let w=new Bl,mt=[1,1,1];for(let wt of J){let Mt=q(wt.p,3),te=wt.w*.45,rt=Mt.map(([zt,yt])=>a(zt,yt)),vt=rt.map((zt,yt)=>{let Ht=1e9;for(let $t=Math.max(0,yt-4);$t<=Math.min(rt.length-1,yt+4);$t++)Ht=Math.min(Ht,rt[$t]);return Ht+.35});for(let zt=0;zt<Mt.length-1;zt++){let[yt,Ht]=Mt[zt],[$t,ie]=Mt[zt+1],se=Math.hypot($t-yt,ie-Ht)||1,Te=-(ie-Ht)/se,Ee=($t-yt)/se;if(rt[zt]<-40||rt[zt+1]<-40)continue;let Be=te*(.85+.3*Wt(zt+yt)),dt=te*(.85+.3*Wt(zt+1+$t)),ae=vt[zt],Ft=vt[zt+1];w.quad(Kt(yt-Te*Be,Ht-Ee*Be,ae),Kt(yt+Te*Be,Ht+Ee*Be,ae),Kt($t+Te*dt,ie+Ee*dt,Ft),Kt($t-Te*dt,ie-Ee*dt,Ft),[0,1,0],[0,0],[1,0],[1,1],[0,1],mt);for(let Xt=0;Xt<6;Xt++){let pe=Xt/6*Math.PI*2,de=(Xt+1)/6*Math.PI*2;w.tri(Kt($t,ie,Ft),Kt($t+Math.cos(pe)*dt,ie+Math.sin(pe)*dt,Ft),Kt($t+Math.cos(de)*dt,ie+Math.sin(de)*dt,Ft),[0,1,0],[0,0],[0,0],[0,0],mt)}}}for(let wt of[...i.water,...i.pools]){let Mt=1e9;for(let[yt,Ht]of wt[0]){let $t=a(yt,Ht);$t>-40&&(Mt=Math.min(Mt,$t))}if(Mt>1e8)continue;let te=new Di(wt[0].map(([yt,Ht])=>new jt(yt,Ht))),rt=new ws(te),vt=rt.getAttribute("position"),zt=rt.getIndex();for(let yt=0;yt<zt.count;yt+=3){let Ht=[0,1,2].map($t=>{let ie=zt.getX(yt+$t);return Kt(vt.getX(ie),vt.getY(ie),Mt-.15)});w.tri(Ht[0],Ht[1],Ht[2],[0,1,0],[0,0],[0,0],[0,0],mt)}}let Tt=Mo(new cn({color:1844768,roughness:.04,metalness:0,envMapIntensity:1.7}),c,{head:"uniform float uTime, uRain;",normal_fragment_maps:"{ vec2 w = vWorld.xz; vec2 rip = vec2(sin(w.x * 1.7 + w.y * 0.6 + uTime * 1.9) + sin(w.x * 4.1 - uTime * 2.7), cos(w.y * 1.9 - w.x * 0.4 + uTime * 1.6) + cos(w.y * 4.7 + uTime * 3.1)) * (0.03 + uRain * 0.06); normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz); }"},"water");Vt=new We(w.geometry(),Tt),Vt.receiveShadow=!0}let le=null,re=w=>{le=null,ht(w)};function F(w,mt){if(!le){let zt=Math.min(1024,f),yt=os(zt),Ht=yt.getContext("2d",{willReadFrequently:!0});Ht.drawImage(m,0,0,zt,zt);let $t=Ht.getImageData(0,0,zt,zt).data;Ht.drawImage(R,0,0,zt,zt);let ie=Ht.getImageData(0,0,zt,zt).data;le={MS:zt,m:$t,a:ie}}let{MS:Tt,m:wt,a:Mt}=le,te=ri(Math.floor((w+r)/(2*r)*Tt),0,Tt-1),rt=ri(Math.floor((r-mt)/(2*r)*Tt),0,Tt-1),vt=(rt*Tt+te)*4;return[wt[vt]/255,wt[vt+1]/255,wt[vt+2]/255,1-Mt[vt+2]/255,Mt[vt]/255]}return{mesh:Yt,water:Vt,repaint:re,material:G,sample:F}}var Su="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ol=class{constructor(t,{samples:e=4,rays:n=!0}={}){this.renderer=t,this.rays=n,this.target=new In(4,4,{type:ii,samples:e,depthBuffer:!0}),this.small=[0,1].map(()=>new In(4,4,{type:ii,depthBuffer:!1})),this.quad=new We(new hi(2,2)),this.quad.frustumCulled=!1,this.flat=new zs,this.flat.add(this.quad),this.cam=new ss(-1,1,1,-1,0,1),this.sunUV=new jt(.2,1.4),this.bright=new xn({uniforms:{tScene:{value:null}},vertexShader:Su,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.3, 1.2, l) * (0.35 + 0.65 * vUv.y) + c * smoothstep(1.6, 4.0, l), 1.0); }`}),this.smear=new xn({uniforms:{tSrc:{value:null},uSun:{value:this.sunUV},uAspect:{value:1}},vertexShader:Su,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = (uSun - vUv); float L = length(d * vec2(uAspect, 1.0)); d *= min(1.0, 0.55 / max(L, 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 24; i++) { s += texture2D(tSrc, p).rgb * w; tot += w; w *= 0.93; p += d / 24.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`}),this.final=new xn({uniforms:{tScene:{value:null},tRays:{value:null},uRays:{value:n?1:0},uSun:{value:this.sunUV},uAspect:{value:1},uExposure:{value:1.45},uTop:{value:1},uGrain:{value:.012},uHaze:{value:new be(1,.78,.5)},uRaysK:{value:1},uRain:{value:0},uTime:{value:0},uNight:{value:0},uDim:{value:0},tBright:{value:null},uPx:{value:new jt(1,1)}},vertexShader:Su,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene, tRays, tBright; uniform float uRays, uAspect, uExposure, uTop, uGrain, uRaysK, uRain, uTime, uNight, uDim; uniform vec2 uSun, uPx; uniform vec3 uHaze; varying vec2 vUv;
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
        }`})}setSize(t,e){this.target.setSize(t,e);for(let n of this.small)n.setSize(Math.max(4,Math.round(t/4)),Math.max(4,Math.round(e/4)));this.final.uniforms.uAspect.value=this.smear.uniforms.uAspect.value=t/e,this.final.uniforms.uPx.value.set(4/t,4/e)}aim(t,e){let n=t.position.clone().addScaledVector(e,5e3).project(t),s=t.getWorldDirection(new ut).dot(e)<-.2;this.sunUV.set(n.x*.5+.5,n.y*.5+.5),(s||!isFinite(n.x))&&this.sunUV.set(.5,3),this.final.uniforms.uTop.value=wd.clamp((t.getWorldDirection(new ut).y+.98)*6,0,1)}mood({exposure:t,haze:e,rays:n,rain:s,night:r}){let o=this.final.uniforms;o.uExposure.value=t,o.uHaze.value.copy(e),o.uRaysK.value=n,o.uRain.value=s,o.uNight.value=r}render(t,e,n=0){let s=this.renderer;this.final.uniforms.uTime.value=n,s.setRenderTarget(this.target),s.render(t,e),this.quad.material=this.bright,this.bright.uniforms.tScene.value=this.target.texture,s.setRenderTarget(this.small[0]),s.render(this.flat,this.cam),this.rays&&(this.quad.material=this.smear,this.smear.uniforms.tSrc.value=this.small[0].texture,s.setRenderTarget(this.small[1]),s.render(this.flat,this.cam)),this.quad.material=this.final,this.final.uniforms.tScene.value=this.target.texture,this.final.uniforms.tRays.value=this.small[1].texture,this.final.uniforms.tBright.value=this.small[0].texture,s.setRenderTarget(null),s.render(this.flat,this.cam)}dispose(){this.target.dispose();for(let t of this.small)t.dispose();this.quad.geometry.dispose();for(let t of[this.bright,this.smear,this.final])t.dispose()}};var a_=12,l_=32,ip=new TextDecoder,c_=0,h_=1,np=2,u_=5,kl=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,f_(s,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?a_:l_)?ip.decode(this.buf.subarray(e,t)):d_(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd(),s=this.buf,r=this.pos;for(;r<n;){let o=s[r];if(o<128){t.push(o),r++;continue}let a=s[r+1];if(a<128){t.push(o&127|a<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===np?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===c_)for(;this.buf[this.pos++]>127;);else if(e===np)this.pos=this.readVarint()+this.pos;else if(e===u_)this.pos+=4;else if(e===h_)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function f_(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return bo(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function bo(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function d_(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){let o=i[s+1]^128,a=i[s+2]^128;if(r>=194&&r<224&&o<64&&s+1<e)r=(r&31)<<6|o,s++;else if((r&240)===224&&o<64&&a<64&&s+2<e&&(r=(r&15)<<12|o<<6|a)>=2048&&(r<55296||r>57343))s+=2;else return ip.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}function $i(i,t){this.x=i,this.y=t}$i.prototype={clone(){return new $i(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:$i};$i.convert=function(i){if(i instanceof $i)return i;if(Array.isArray(i))return new $i(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new $i(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var zl=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new $i(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new $i(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let d=t.readVarint();if(n=d&7,s=d>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(u){return[(u.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(u.y+o)*2/s)*Math.PI))-90]}function c(u){return u.map(l)}let h;if(this.type===1){let u=[];for(let p of a)u.push(p[0]);let f=c(u);h=u.length===1?{type:"Point",coordinates:f[0]}:{type:"MultiPoint",coordinates:f}}else if(this.type===2){let u=a.map(c);h=u.length===1?{type:"LineString",coordinates:u[0]}:{type:"MultiLineString",coordinates:u}}else if(this.type===3){let u=p_(a),f=[];for(let p of u)f.push(p.map(c));h=f.length===1?{type:"Polygon",coordinates:f[0]}:{type:"MultiPolygon",coordinates:f}}else throw new Error("unknown feature type");let d={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(d.id=this.id),d}};zl.types=["Unknown","Point","LineString","Polygon"];function p_(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=m_(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function m_(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var Eu=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(g_(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new zl(this._pbf,e,this.extent,this._keys,this._values)}};function g_(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var Hl=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new Eu(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var x_="https://tiles.openfreemap.org/planet",op="\xA9 OpenStreetMap contributors \xB7 OpenMapTiles \xB7 OpenFreeMap",Vl=14,wo=6371e3,Ui=Math.PI/180,Tu=["building","transportation","water","waterway","landcover","landuse","park"],sp=i=>(i+180)/360*2**Vl,rp=i=>(1-Math.log(Math.tan(i*Ui)+1/Math.cos(i*Ui))/Math.PI)/2*2**Vl;function v_(i,t,e){let n=e/wo/Ui,s=e/(wo*Math.cos(t*Ui))/Ui,r=Math.floor(sp(i-s)),o=Math.floor(sp(i+s)),a=Math.floor(rp(t+n)),l=Math.floor(rp(t-n)),c=[];for(let h=r;h<=o;h++)for(let d=a;d<=l;d++)c.push({z:Vl,x:h,y:d});return c}function y_(i,t,e){let n=i;for(let[s,r,o]of[[0,t,!1],[0,e,!0],[1,t,!1],[1,e,!0]]){let a=[],l=c=>o?c[s]<=r:c[s]>=r;for(let c=0;c<n.length;c++){let h=n[c],d=n[(c+1)%n.length],u=l(h),f=l(d);if(u&&a.push(h),u!==f){let p=(r-h[s])/(d[s]-h[s]);a.push([h[0]+(d[0]-h[0])*p,h[1]+(d[1]-h[1])*p])}}if(n=a,n.length<3)return[]}return n}function Gl(i,t,e,n,s){let r=[],o=null;for(let a=0;a<i.length-1;a++){let l=i[a],c=i[a+1],h=c[0]-l[0],d=c[1]-l[1],u=0,f=1,p=!0;for(let[m,b]of[[-h,l[0]-t],[h,n-l[0]],[-d,l[1]-e],[d,s-l[1]]])if(m===0)b<0&&(p=!1);else{let M=b/m;m<0?M>f?p=!1:M>u&&(u=M):M<u?p=!1:M<f&&(f=M)}if(!p||u>=f){o=null;continue}let v=[l[0]+h*u,l[1]+d*u],g=[l[0]+h*f,l[1]+d*f];o&&u===0?o.push(g):(o=[v,g],r.push(o)),f<1&&(o=null)}return r}var __=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2};function M_(i,{x:t,y:e},n,s=[0,0]){let r=new Hl(new kl(new Uint8Array(i))),o=wo*Ui*Math.cos(n.lat*Ui),a=wo*Ui,l=2**Vl,c={};for(let h of Tu){let d=r.layers[h],u=c[h]=[];if(!d)continue;let f=d.extent,p=([v,g])=>{let m=(t+v/f)/l*360-180,b=Math.atan(Math.sinh(Math.PI*(1-2*(e+g/f)/l)))/Ui;return[(m-n.lng)*o-s[0],(b-n.lat)*a-s[1]]};for(let v=0;v<d.length;v++){let g=d.feature(v),m=g.loadGeometry().map(b=>b.map(M=>[M.x,M.y]));if(g.type===2)for(let b of m)for(let M of Gl(b,0,0,f,f))u.push({line:M.map(p),props:g.properties});else if(g.type===3){let b=0,M=null;for(let y of m){y.length>1&&y[0][0]===y[y.length-1][0]&&y[0][1]===y[y.length-1][1]&&y.pop();let I=__(y);b||(b=Math.sign(I));let T=y_(y,0,f).map(p);Math.sign(I)===b?(M=T.length?[T]:null,M&&u.push({poly:M,props:g.properties})):M&&T.length&&M.push(T)}}}}return c}async function Au(i,t,e=fetch,n=[0,0]){let s={lat:i.lat+n[1]/wo/Ui,lng:i.lng+n[0]/(wo*Math.cos(i.lat*Ui))/Ui},o=(await(await e(x_)).json()).tiles[0],a=v_(s.lng,s.lat,t),l=await Promise.all(a.map(async h=>{let d=await e(o.replace("{z}",h.z).replace("{x}",h.x).replace("{y}",h.y));if(d.status===204||d.status===404)return null;if(!d.ok)throw new Error(`map data: ${d.status}`);return M_(await d.arrayBuffer(),h,i,n)})),c=Object.fromEntries(Tu.map(h=>[h,[]]));for(let h of l)if(h)for(let d of Tu)c[d].push(...h[d]);return c}var Rn=(i,t=2)=>Math.round(i*10**t)/10**t,b_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},ca=i=>{let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i)r<t&&(t=r),r>n&&(n=r),o<e&&(e=o),o>s&&(s=o);return[t,e,n,s]};function w_(i){let t=[];for(let e=0;e<i.length;e++){let n=t.length?t[t.length-1]:i[(e+i.length-1)%i.length],s=i[e],r=i[(e+1)%i.length];Math.hypot(s[0]-n[0],s[1]-n[1])<.12||qn(s[0],s[1],n[0],n[1],r[0],r[1])<.12&&(s[0]-n[0])*(r[0]-s[0])+(s[1]-n[1])*(r[1]-s[1])>0||t.push(s)}return t}var S_={motorway:["main",16],trunk:["main",14],primary:["main",13],secondary:["main",10],tertiary:["main",8.5],minor:["road",6.5],busway:["road",6.5],raceway:["road",6.5],service:["road",3.8],track:["trail",2.6],path:["trail",1.7]};function Ru(i,t=400,{canopy:e=null}={}){let n=nn(7),s=(_,A=0)=>_[2]>-t-A&&_[0]<t+A&&_[3]>-t-A&&_[1]<t+A,r=_=>_.map(([A,$])=>[Rn(A),Rn($)]),o=[];for(let _ of i.transportation){if(!_.line||_.props.brunnel==="tunnel")continue;let A=S_[_.props.class];if(!A)continue;let[$,B]=A;_.props.class==="path"&&_.props.subclass==="pedestrian"&&(B=3),_.props.class==="path"&&_.props.subclass==="cycleway"&&(B=2.2);for(let Z of Gl(_.line,-t,-t,t,t)){let H=0;for(let D=1;D<Z.length;D++)H+=Math.hypot(Z[D][0]-Z[D-1][0],Z[D][1]-Z[D-1][1]);H>4&&o.push({k:$,w:B,p:r(Z)})}}let a=[],l=[],c=[];for(let _ of i.water)!_.poly||_.props.brunnel==="tunnel"||!s(ca(_.poly[0]))||(_.props.class==="swimming_pool"?l:a).push(_.poly.map(r));for(let _ of i.waterway)if(!(!_.line||_.props.brunnel==="tunnel"))for(let A of Gl(_.line,-t,-t,t,t))c.push({w:_.props.class==="river"?6.4:4.4,p:r(A)});let h=[];for(let _ of i.building){if(!_.poly||_.props.hide_3d)continue;let A=w_(_.poly[0]),$=Math.abs(b_(A));if(A.length<3||$<6)continue;let B=ca(A);if(!s([(B[0]+B[2])/2,(B[1]+B[3])/2,(B[0]+B[2])/2,(B[1]+B[3])/2]))continue;let Z=+_.props.render_height;h.push({ring:A,A:$,b:B,h:Z&&Z!==5?Z:0})}let d=h.map((_,A)=>A),u=_=>{for(;d[_]!==_;)d[_]=d[d[_]],_=d[_];return _};{let A=new Map;h.forEach((B,Z)=>{for(let H=Math.floor((B.b[0]-1)/40);H<=Math.floor((B.b[2]+1)/40);H++)for(let D=Math.floor((B.b[1]-1)/40);D<=Math.floor((B.b[3]+1)/40);D++){let J=H*100003+D;A.has(J)||A.set(J,[]),A.get(J).push(Z)}});let $=(B,Z)=>{if(B.b[0]>Z.b[2]+.45||Z.b[0]>B.b[2]+.45||B.b[1]>Z.b[3]+.45||Z.b[1]>B.b[3]+.45)return!1;for(let[H,D]of[[B.ring,Z.ring],[Z.ring,B.ring]])for(let[J,E]of H)for(let q=0;q<D.length;q++){let Q=D[q],j=D[(q+1)%D.length];if(qn(J,E,Q[0],Q[1],j[0],j[1])<.45)return!0}return!1};for(let B of A.values())for(let Z=0;Z<B.length;Z++)for(let H=Z+1;H<B.length;H++){let D=u(B[Z]),J=u(B[H]);D!==J&&$(h[B[Z]],h[B[H]])&&(d[Math.max(D,J)]=Math.min(D,J))}}let f=new Map;h.forEach((_,A)=>{let $=u(A);f.has($)||f.set($,[]),f.get($).push(_)});let p=[],v=[],g=[],m=0;for(let _ of f.values()){let A=_.map(j=>j.h).filter(Boolean).sort((j,St)=>j-St),$=_.reduce((j,St)=>j+St.A,0),B=_.every(j=>j.A<28),Z=$>900||A.length&&A[A.length>>1]>13,H=Math.max(2.4,A.length?A[A.length>>1]:B?2.6:Z?9.5:6.4+n()*1.6),D=n(),J=Z?null:rs(_.flatMap(j=>j.ring),$),E=!!J&&J.fill>.72&&J.b<9,q=0,Q=0;E&&(q=Math.min(4.2,Math.max(1.2,J.b*.62)),Q=Math.max(2.2,H-q*.55)),_.forEach((j,St)=>{let Pt=E||Z?null:rs(j.ring,j.A),ht=!!Pt&&Pt.fill>.7&&Pt.b<9,z=E?Q:H,at=m*64+St%64;if(E){let ct=1e9,Et=-1e9;for(let[C,xt]of j.ring){let ft=(C-J.c[0])*J.u[0]+(xt-J.c[1])*J.u[1];ft<ct&&(ct=ft),ft>Et&&(Et=ft)}if(ct=Math.max(-J.a,ct),Et=Math.min(J.a,Et),Et-ct>1){let C=(ct+Et)/2;z=Q+(n()-.5)*1.1;let xt=n()<.8?D:n();v.push({c:[Rn(J.c[0]+J.u[0]*C),Rn(J.c[1]+J.u[1]*C)],u:J.u,a:Rn((Et-ct)/2),b:J.b,h:Rn(z),r:Rn(q*(.9+n()*.25)),t:Rn(xt,3),g:at,row:1})}}if(ht){let ct=Math.min(4.2,Math.max(1,Pt.b*.62));z=Math.max(2.2,H-ct*.55),v.push({c:Pt.c,u:Pt.u,a:Pt.a,b:Pt.b,h:Rn(z),r:Rn(ct),t:Rn(D,3),g:at})}let G=r([...j.ring,j.ring[0]]);p.push({p:G,h:Rn(z),t:Rn((D+n()*.25)%1,3),s:B?1:0,g:at}),!E&&!ht&&g.push({p:G,h:Rn(z),t:Rn(D,3),g:m})}),m++}let b=[],M=[];for(let _ of i.landcover)!_.poly||!s(ca(_.poly[0]))||(_.props.class==="wood"?b.push(_.poly.map(r)):_.props.class==="grass"&&M.push({k:"lawn",p:_.poly.map(r)}));for(let _ of i.landuse){if(!_.poly||!s(ca(_.poly[0])))continue;let A=_.props.class==="pitch"||_.props.class==="stadium"?"pitch":_.props.class==="playground"?"play":_.props.class==="cemetery"?"lawn":null;A&&M.push({k:A,p:_.poly.map(r)})}for(let _ of i.park)_.poly&&s(ca(_.poly[0]))&&M.push({k:"lawn",p:_.poly.map(r)});let y=new si(t),I=new si(t),T=new si(t);for(let _ of o)y.stroke(_.p,_.w/2+(_.k==="trail"?.6:2));for(let _ of p)y.fill([_.p]),y.stroke(_.p,3.2),T.stroke(_.p,18);for(let _ of a)y.fill(_),y.stroke(_[0],.8,!0);for(let _ of c)y.stroke(_.p,_.w/2+.8);for(let _ of l)y.fill(_);for(let _ of M)_.k!=="lawn"&&y.fill(_.p);for(let _ of b)I.fill(_);let R=[],P=6.5,S=Math.floor(2*t/P);for(let _=0;_<S;_++)for(let A=0;A<S;A++){let $=-t+(_+.5+(n()-.5)*.9)*P,B=-t+(A+.5+(n()-.5)*.9)*P,Z=n(),H=n();if(y.at($,B))continue;let D=I.at($,B);e?e($,B)&&Z<.9&&R.push([Rn($,1),Rn(B,1),Rn((D?5.5:4.5)+H*4.5,1),D?0:1]):D?Z<.86&&R.push([Rn($,1),Rn(B,1),Rn(5.5+H*4.5,1),0]):Z<(T.at($,B)?.17:.06)&&R.push([Rn($,1),Rn(B,1),Rn(4+H*3.5,1),1])}return{half:t,walls:p,roofs:v,flats:g,lines:o,water:a,waterLines:c,pools:l,wood:b,lawns:M,trees:R}}var E_="https://nominatim.openstreetmap.org/search",cp="Search \xA9 OpenStreetMap contributors (Nominatim)",T_="https://s3.amazonaws.com/elevation-tiles-prod/terrarium",ap=6371e3,ha=Math.PI/180;function A_(i){let t=String(i).trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(!t)return null;let e=+t[1],n=+t[2];return Math.abs(e)<=85&&Math.abs(n)<=180?{lat:e,lng:n,name:`${e.toFixed(4)}, ${n.toFixed(4)}`}:null}var lp=0;async function hp(i,t=fetch){let e=A_(i);if(e)return e;let n=lp+1100-Date.now();n>0&&await new Promise(l=>setTimeout(l,n)),lp=Date.now();let s=`${E_}?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,r=await t(s,{headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`search: ${r.status}`);let o=await r.json();if(!o.length)return null;let a=o.find(l=>l.category==="place")||o.find(l=>l.category!=="boundary")||o[0];return{lat:+a.lat,lng:+a.lon,name:R_(a.display_name||i)}}var R_=i=>i.split(",").slice(0,3).map(t=>t.trim()).join(", ");async function up(i,t,e=fetch,n=8){let o=ap*ha*Math.cos(i.lat*ha),a=ap*ha,l=H=>(H+180)/360*8388608,c=H=>(1-Math.log(Math.tan(H*ha)+1/Math.cos(H*ha))/Math.PI)/2*8388608,h=l(i.lng-t/o),d=l(i.lng+t/o),u=c(i.lat+t/a),f=c(i.lat-t/a),p=Math.floor(h/256),v=Math.floor(d/256),g=Math.floor(u/256),m=Math.floor(f/256),b=(v-p+1)*256,M=(m-g+1)*256,I=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(b,M):Object.assign(document.createElement("canvas"),{width:b,height:M})).getContext("2d",{willReadFrequently:!0}),T=[];for(let H=p;H<=v;H++)for(let D=g;D<=m;D++)T.push((async()=>{let J=await e(`${T_}/15/${H}/${D}.png`,{mode:"cors"});if(!J.ok)throw new Error(`heights: ${J.status}`);let E=await createImageBitmap(await J.blob());I.drawImage(E,(H-p)*256,(D-g)*256)})());try{await Promise.all(T)}catch{return null}let R;try{R=I.getImageData(0,0,b,M).data}catch{return null}let P=(H,D)=>{let J=(Math.min(M-1,Math.max(0,D))*b+Math.min(b-1,Math.max(0,H)))*4;return R[J]*256+R[J+1]+R[J+2]/256-32768},S=Math.floor(2*t/n)+1,_=new Array(S*S);for(let H=0;H<S;H++)for(let D=0;D<S;D++){let J=-t+D*n,E=-t+H*n,q=l(i.lng+J/o)-p*256,Q=c(i.lat+E/a)-g*256,j=Math.floor(q),St=Math.floor(Q),Pt=q-j,ht=Q-St;_[H*S+D]=(P(j,St)*(1-Pt)+P(j+1,St)*Pt)*(1-ht)+(P(j,St+1)*(1-Pt)+P(j+1,St+1)*Pt)*ht}let A=_.filter(H=>H>-100);if(!A.length)return null;let $=Math.min(...A);for(let H=0;H<_.length;H++)_[H]<$&&(_[H]=$);let B=$,Z=.1;return{n:S,step:n,min:Math.round(B*10)/10,q:Z,d:_.map(H=>Math.round((H-B)/Z))}}var Lu=400,C_=230,Uu=i=>i!=="waste",fa={high:{ground:4096,shadow:4096,ratio:2,bloom:!0,trees:"near",rays:!0},mid:{ground:2048,shadow:2048,ratio:1.5,bloom:!0,trees:1,rays:!0},low:{ground:2048,shadow:2048,ratio:1.25,bloom:!1,trees:1,rays:!1}},I_=[{dist:150,pitch:62,ahead:16},{dist:330,pitch:52,ahead:40}],Nu=38,Yl=i=>{try{window.webkit.messageHandlers.layr.postMessage(i)}catch{(window.__said||=[]).push(i)}},ua=i=>i*Math.PI/180,qs=(i,t=1)=>new be(i).multiplyScalar(t),Nn,Ji,ql,vi,Fi,mr,Wl,Xs=null,Jn=null,Un=null,Fu=[0,0],Bu=!1,Ou=!1,pr=null,fp="",gr=0,ku=!1,je={x:0,y:0,h:0,dist:150,pitch:62,ahead:16,top:0,set:!1},yi={pins:new Map,rings:new Map,lines:new Map},So=new Map,Bi,Ni,Zi;function xp(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,Wl.ratio);if(Nn.setPixelRatio(e),Nn.setSize(i,t),Ji&&(Ji.setPixelRatio(e),Ji.setSize(i,t)),Xs){let n=Nn.getDrawingBufferSize(new jt);Xs.setSize(n.x,n.y)}Fi.aspect=i/t,Fi.updateProjectionMatrix(),gr=performance.now()+500}function zu(i){mr=i,Wl=fa[i],Ji=null,Xs&&(Xs.dispose(),Xs=null),Jn&&Uu(Jn.theme)?Xs=new Ol(Nn,{samples:i==="low"?0:2,rays:Wl.rays}):Wl.bloom&&(Ji=new Pl(Nn,new In(4,4,{type:ii,samples:4})),Ji.addPass(new Dl(vi,Fi)),ql=new fo(new jt(256,256),Un?Un.theme.bloom:.5,.7,.9),Ji.addPass(ql),Ji.addPass(new Ll),Ji.addPass(new uo({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.9, 0.3, length(d * vec2(0.9, 1.0)));
          c.rgb *= mix(0.8, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.02; gl_FragColor = c; }`}))),xp(),Yl({t:"tier",tier:i})}function P_(){Nn||(Nn=new ll({canvas:document.getElementById("world"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__keep}),Nn.info.autoReset=!1,Nn.shadowMap.enabled=!0,Nn.shadowMap.type=Kh,Nn.shadowMap.autoUpdate=!1,Nn.toneMapping=ao,vi=new zs,Fi=new ci(Nu,1,2,6e3),Bi=new _n,vi.add(Bi),Nn.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),vp("The graphics were taken away.")}),addEventListener("resize",xp),requestAnimationFrame(Sp))}function vp(i){Ou||(Ou=!0,Yl({t:"failed",why:String(i)}))}var D_=["ash","mud","cracked","asphalt","stained","rust"],dp=null,pp=null,yp=!1;function L_(){let i={};return Promise.all(D_.map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{i[t]=n,e()},n.onerror=()=>e(),n.src=`${t}.jpg`}))).then(()=>i)}function U_(i,t){let n=Math.PI/180,s={lat:i.lat+t[1]/6371e3/n,lng:i.lng+t[0]/(6371e3*Math.cos(i.lat*n))/n};return up(s,Lu).catch(()=>null)}async function Cu(i){Bu=!0;let t=performance.now();try{let e=Jn.scene;if(!e){let[o,a]=await Promise.all([Au(Jn.origin,Lu,fetch,i),Uu(Jn.theme)?U_(Jn.origin,i):null]);e=Ru(o,Lu),a&&(e.height=a)}let n=Uu(Jn.theme);n?pp||=await jd():dp||=await L_();let s=performance.now(),r=null;for(let o of Object.keys(fa).slice(Object.keys(fa).indexOf(mr)))try{let a=fa[o];if(n){let l=tp(e,{art:pp,tier:"phone",groundSize:a.ground,shadowSize:a.shadow,sunAzimuth:235,centre:[0,0]});r={root:l.root,fog:l.fog,town:l,theme:{fog:Li.fog,exposure:1,bloom:0}}}else r=Hd(e,"apocalypse",{groundSize:a.ground,shadowSize:a.shadow,treeDetail:a.trees,chunk:130,art:dp});o!==mr&&zu(o);break}catch(a){if(o==="low")throw a}if(Un&&(vi.remove(Un.root),aa(Un.root)),Un=r,Fu=i,Un.root.position.set(i[0],0,-i[1]),vi.add(Un.root),vi.fog=Un.fog,vi.background=new be(Un.theme.fog),Nn.toneMappingExposure=Un.theme.exposure,Nn.toneMapping=n?Ii:ao,n){let o=new eo(Nn);vi.environment&&vi.environment.dispose(),vi.environment=o.fromEquirectangular(Un.town.sky).texture,vi.environmentIntensity=Li.envPower,o.dispose(),Un.town.trees.bake(Nn)}else vi.environment=null;ql&&(ql.strength=Un.theme.bloom),Nn.shadowMap.needsUpdate=!0,gr=performance.now()+1500,Yl({t:"ready",fetch:Math.round(s-t),build:Math.round(performance.now()-s),houses:e.walls.length,trees:e.trees.length,tier:mr,credit:`${op} \xB7 Heights: Mapzen / USGS${yp?` \xB7 ${cp}`:""}`})}catch(e){Un||vp(e&&e.message?e.message:e)}Bu=!1}function _p(){let i=document.createElement("canvas");i.width=4,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,128,0,0);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.12,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,4,128);let n=new mi(i);return n.colorSpace=En,n}var Mp;function bp(i,t,e,n,s=1){let r=[],o=[],a=[],l=n?i.length:i.length-1;for(let h=0;h<l;h++){let d=i[h],u=i[(h+1)%i.length],f=r.length/3;r.push(d[0],0,-d[1],u[0],0,-u[1],u[0],t,-u[1],d[0],t,-d[1]),o.push(0,0,1,0,1,1,0,1),a.push(f,f+1,f+2,f,f+2,f+3)}let c=new Je;return c.setAttribute("position",new Se(r,3)),c.setAttribute("uv",new Se(o,2)),c.setIndex(a),new We(c,new On({map:Mp||=_p(),color:qs(e,1.6*s),transparent:!0,blending:Fs,side:dn,depthWrite:!1,toneMapped:!1,fog:!1}))}function Xl(i,t,e,n,s=1){let r=[],o=[],a=n?i.length:i.length-1;for(let h=0;h<a;h++){let d=i[h],u=i[(h+1)%i.length],f=Math.hypot(u[0]-d[0],u[1]-d[1])||1,p=-(u[1]-d[1])/f*t/2,v=(u[0]-d[0])/f*t/2,g=r.length/3;r.push(d[0]-p,0,-(d[1]-v),d[0]+p,0,-(d[1]+v),u[0]+p,0,-(u[1]+v),u[0]-p,0,-(u[1]-v)),o.push(g,g+1,g+2,g,g+2,g+3)}let l=new Je;l.setAttribute("position",new Se(r,3)),l.setIndex(o);let c=new We(l,new On({color:qs(e,1.5),transparent:!0,opacity:s,side:dn,depthWrite:!1,toneMapped:!1}));return c.position.y=.3,c}function N_(){Zi&&(Bi.remove(Zi),aa(Zi)),Zi=new _n;let i=Jn.field;if(i&&i.boundary&&i.boundary.length>2){(i.lands||[]).forEach((e,n)=>{let s=new Di(e.map(([a,l])=>new jt(a,l))),r=new ws(s);r.rotateX(-Math.PI/2);let o=new We(r,new On({color:qs(i.colors[n]??16777215,.7),transparent:!0,opacity:.045,depthWrite:!1}));o.position.y=.14,Zi.add(o,Xl(e,.45,i.colors[n]??16777215,!0,.4))});let t=Xl(i.boundary,4,i.edge??15779434,!0);Zi.userData.wide=t,Zi.add(bp(i.boundary,9,i.edge??15779434,!0),Xl(i.boundary,.7,i.edge??15779434,!0),t)}Bi.add(Zi)}function F_(){let i=new _n,t=new Di;t.moveTo(0,1.25),t.lineTo(.85,-.9),t.lineTo(0,-.42),t.lineTo(-.85,-.9),t.closePath();let e=new We(new vl(t,{depth:.28,bevelEnabled:!1}),new On({color:16777215,toneMapped:!1,transparent:!0}));e.rotation.x=-Math.PI/2,e.position.y=1.4;let n=new We(new lr(2.05,2.3,64),new On({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:dn}));n.rotation.x=-Math.PI/2,n.position.y=.35;let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,0.55)"),o.addColorStop(.5,"rgba(255,255,255,0.16)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new We(new Hs(5,48),new On({map:new mi(s),transparent:!0,depthWrite:!1,toneMapped:!1,blending:Fs}));return a.rotation.x=-Math.PI/2,a.position.y=.3,i.add(a,n,e),i.userData={arrow:e,halo:n,pool:a},i.visible=!1,i}function B_(i,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),s="#"+new be(i).getHexString();if(t==="ping"){let o=n.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,s),o.addColorStop(.25,s),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,96,96)}else n.translate(48,48),n.rotate(Math.PI/4),n.fillStyle="rgba(10,9,8,0.85)",n.fillRect(-30,-30,60,60),n.strokeStyle=s,n.lineWidth=5,n.strokeRect(-30,-30,60,60),n.fillStyle=s,n.fillRect(-9,-9,18,18);let r=new mi(e);return r.colorSpace=En,r}function O_(){let i=new Ln(.1,.32,1,10,1,!0);return i.translate(0,.5,0),i}var k_;function mp(i){let t=new Set;for(let e of i){t.add(e.id);let n=yi.pins.get(e.id);if(!n){let r=new hl(new jo({depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1,transparent:!0}));r.renderOrder=10;let o=new We(k_||=O_(),new On({map:Mp||=_p(),transparent:!0,blending:Fs,depthWrite:!1,toneMapped:!1,side:dn,fog:!1}));n={group:new _n,sprite:r,beam:o,art:null},n.group.add(o,r),Bi.add(n.group),yi.pins.set(e.id,n)}n.group.position.set(e.x,0,-e.y);let s=So.has(e.art)?e.art:`plain:${e.kind}:${e.tint}`;n.art!==s&&(So.has(s)||So.set(s,{tex:B_(e.tint,e.kind),w:e.kind==="ping"?26:e.size,h:e.kind==="ping"?26:e.size,plain:!0}),n.art=s,n.sprite.material.map=So.get(s).tex,n.sprite.material.needsUpdate=!0),n.pin=e,n.sprite.material.opacity=e.faded?.45:1,n.beam.material.color.copy(qs(e.tint,e.faded?.5:1.3)),n.beam.visible=e.kind!=="ping",n.sprite.center.set(.5,e.kind==="ping"?.5:0)}for(let[e,n]of yi.pins)t.has(e)||(Bi.remove(n.group),n.sprite.material.dispose(),n.beam.material.dispose(),yi.pins.delete(e))}var z_,H_;function V_(i){let t=new Set;for(let e of i){t.add(e.id);let n=yi.rings.get(e.id);if(!n){let s=new We(z_||=new Hs(1,64),new On({transparent:!0,depthWrite:!1,toneMapped:!1,side:dn})),r=new We(H_||=new lr(.955,1,96),new On({transparent:!0,depthWrite:!1,toneMapped:!1,side:dn}));n=new _n,n.add(s,r),n.rotation.x=-Math.PI/2,n.userData={disc:s,rim:r},Bi.add(n),yi.rings.set(e.id,n)}n.position.set(e.x,.22,-e.y),n.scale.setScalar(e.r),n.userData.disc.material.color.copy(qs(e.tint)),n.userData.disc.material.opacity=e.fill,n.userData.rim.material.color.copy(qs(e.tint,1.5)),n.userData.rim.material.opacity=.9}for(let[e,n]of yi.rings)t.has(e)||(Bi.remove(n),n.userData.disc.material.dispose(),n.userData.rim.material.dispose(),yi.rings.delete(e))}function G_(i){let t=new Set;for(let e of i){let n=e.id+JSON.stringify(e.pts)+e.tint;t.add(e.id);let s=yi.lines.get(e.id);if(s&&s.key===n)continue;s&&(Bi.remove(s.group),aa(s.group));let r=new _n;r.add(Xl(e.pts,Math.max(.35,e.w*.16),e.tint,!1,.9)),e.tall&&r.add(bp(e.pts,2.4,e.tint,!1,1.4)),Bi.add(r),yi.lines.set(e.id,{key:n,group:r})}for(let[e,n]of yi.lines)t.has(e)||(Bi.remove(n.group),aa(n.group),yi.lines.delete(e))}var Iu=0,Pu=0,Du=0,gp=0,wp=0;function Sp(i){requestAnimationFrame(Sp);let t=Math.min(.1,(i-Iu)/1e3);if(i-gp<30||ku||!Un||!pr){(ku||!Un||!pr)&&(Iu=i);return}Iu=i;let e=pr.me,n=pr.zoom|0,s=n===2&&Jn.field?1:0,r=I_[Math.min(n,1)],o=je.set?1-Math.exp(-t*5):1,a=je.set?1-Math.exp(-t*3.2):1,l=s?0:e.x,c=s?0:e.y,d=(((s?0:e.h)-je.h)%360+540)%360-180,u=je.x+je.y+je.h+je.dist+je.pitch;je.x+=(l-je.x)*o,je.y+=(c-je.y)*o,je.h+=d*o;let p=(Jn.field?Jn.field.radius*2.7:300)/(2*Math.tan(ua(Nu)/2)*Math.min(1,Fi.aspect));if(je.dist+=((s?p:r.dist)-je.dist)*a,je.pitch+=((s?.5:r.pitch)-je.pitch)*a,je.ahead+=((s?0:r.ahead)-je.ahead)*a,je.set=!0,Math.abs(je.x+je.y+je.h+je.dist+je.pitch-u)>.002&&(gr=Math.max(gr,i+250)),i>gr&&!window.__keep)return;gp=i;let v=ua(je.h),g=Math.sin(v),m=-Math.cos(v),b=ua(je.pitch),M=je.x+g*je.ahead,y=-je.y+m*je.ahead;Fi.position.set(M-g*je.dist*Math.sin(b),je.dist*Math.cos(b),y-m*je.dist*Math.sin(b)),Fi.up.set(g,0,m),Fi.lookAt(M,0,y),Zi&&Zi.userData.wide&&(Zi.userData.wide.visible=je.dist>420);let I=je.dist/150;if(Ni.visible=!!e.show,e.show){Ni.position.set(e.x,0,-e.y),Ni.rotation.y=-ua(e.h),Ni.scale.setScalar(Math.max(1.5,I*1.5));let R=qs(e.tint,1.9);Ni.userData.arrow.material.color.copy(R),Ni.userData.halo.material.color.copy(R),Ni.userData.pool.material.color.copy(qs(e.tint)),Ni.userData.arrow.material.opacity=e.faded?.4:1,Ni.userData.halo.material.opacity=e.faded?.3:.8}let T=2*Math.tan(ua(Nu)/2)/innerHeight;for(let R of yi.pins.values()){let P=So.get(R.art),S=R.pin.kind==="ping"?1.5:7*I;R.sprite.position.y=S,R.sprite.scale.set(P.w*T,P.h*T,1),R.beam.scale.set(I,S,I)}if(Nn.info.reset(),wp++,Un.town){let R=Un.town,P=Fi.clone();P.position.x-=Un.root.position.x,P.position.z-=Un.root.position.z,P.updateMatrixWorld(),R.update(P)&&(Nn.shadowMap.needsUpdate=!0),Xs.aim(Fi,R.sunDir),Xs.render(vi,Fi)}else Ji?Ji.render():Nn.render(vi,Fi);Du++,t>.055&&Pu++,Du>=90&&(Pu>55&&mr!=="low"&&!window.__keep&&zu(mr==="high"?"mid":"low"),Du=Pu=0)}window.LayrWorld={async goTo(i){return!Jn||!i||!isFinite(i.lat)||!isFinite(i.lng)?null:(Jn={...Jn,origin:{lat:+i.lat,lng:+i.lng},scene:null},await Cu([0,0]),i)},async goToAddress(i){yp=!0;let t=await hp(i);return t?this.goTo(t):null},start(i){Jn=i,Ou=!1,P_(),Ni||(Ni=F_(),Bi.add(Ni)),zu(fa[i.tier]?i.tier:"mid"),N_(),Cu(i.centre||[0,0])},update(i){if(!Jn)return;let t=JSON.stringify(i);t!==fp&&(fp=t,pr=i,ku=!!i.hidden,mp(i.pins||[]),V_(i.rings||[]),G_(i.lines||[]),gr=performance.now()+400,!Jn.scene&&Un&&!Bu&&Math.hypot(i.me.x-Fu[0],i.me.y-Fu[1])>C_&&Cu([i.me.x,i.me.y]))},stats(){let i=Nn.info;return{triangles:i.render.triangles,calls:i.render.calls,textures:i.memory.textures,geometries:i.memory.geometries,tier:mr,frames:wp}},art(i,t,e,n){new Ml().load(t,s=>{s.colorSpace=En,So.set(i,{tex:s,w:e,h:n});for(let r of yi.pins.values())r.pin.art===i&&(r.art=null);pr&&mp(pr.pins||[]),gr=performance.now()+400})}};Yl({t:"loaded"});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
