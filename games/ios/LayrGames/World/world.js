(()=>{var Dp=0,qu=1,Lp=2;var ad=1,Kh=2,ps=3,Ns=0,fi=1,dn=2,ts=0,Vr=1,Fs=2,Yu=3,$u=4,Up=5,er=100,Np=101,Fp=102,Bp=103,Op=104,kp=200,zp=201,Hp=202,Vp=203,Rc=204,Cc=205,Gp=206,Wp=207,Xp=208,qp=209,Yp=210,$p=211,Zp=212,Jp=213,Kp=214,Pc=0,Ic=1,Dc=2,qr=3,Lc=4,Uc=5,Nc=6,Fc=7,ld=0,jp=1,Qp=2,Ii=0,jh=1,Qh=2,tu=3,oo=4,t0=5,eu=6,nu=7;var cd=300,Yr=301,$r=302,Xo=303,Bc=304,El=306,Bs=1e3,ir=1001,Oc=1002,bi=1003,e0=1004;var ya=1005;var Pi=1006,Zl=1007;var ms=1008;var vs=1009,hd=1010,ud=1011,qo=1012,iu=1013,sr=1014,Qi=1015,ni=1016,su=1017,ru=1018,Zr=1020,fd=35902,dd=1021,pd=1022,Xi=1023,md=1024,gd=1025,Gr=1026,Jr=1027,ou=1028,au=1029,xd=1030,lu=1031;var cu=1033,Za=33776,Ja=33777,Ka=33778,ja=33779,kc=35840,zc=35841,Hc=35842,Vc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,$c=37810,Zc=37811,Jc=37812,Kc=37813,jc=37814,Qc=37815,th=37816,eh=37817,nh=37818,ih=37819,sh=37820,rh=37821,Qa=36492,oh=36494,ah=36495,vd=36283,lh=36284,ch=36285,hh=36286;var tl=2300,uh=2301,Jl=2302,Zu=2400,Ju=2401,Ku=2402;var n0=3200,hu=3201;var yd=0,i0=1,Ds="",Sn="srgb",ao="srgb-linear",Tl="linear",hn="srgb";var Mr=7680;var ju=519,s0=512,r0=513,o0=514,_d=515,a0=516,l0=517,c0=518,h0=519,fh=35044;var Qu="300 es",gs=2e3,el=2001,Os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tf=1234567,zo=Math.PI/180,Yo=180/Math.PI;function es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]).toLowerCase()}function Zn(i,t,e){return Math.max(t,Math.min(e,i))}function uu(i,t){return(i%t+t)%t}function u0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function f0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ho(i,t,e){return(1-e)*i+e*t}function d0(i,t,e,n){return Ho(i,t,1-Math.exp(-e*n))}function p0(i,t=1){return t-Math.abs(uu(i,t*2)-t)}function m0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function g0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function x0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function v0(i,t){return i+Math.random()*(t-i)}function y0(i){return i*(.5-Math.random())}function _0(i){i!==void 0&&(tf=i);let t=tf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function M0(i){return i*zo}function b0(i){return i*Yo}function w0(i){return(i&i-1)===0&&i!==0}function S0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function E0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function T0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Md={DEG2RAD:zo,RAD2DEG:Yo,generateUUID:es,clamp:Zn,euclideanModulo:uu,mapLinear:u0,inverseLerp:f0,lerp:Ho,damp:d0,pingpong:p0,smoothstep:m0,smootherstep:g0,randInt:x0,randFloat:v0,randFloatSpread:y0,seededRandom:_0,degToRad:M0,radToDeg:b0,isPowerOfTwo:w0,ceilPowerOfTwo:S0,floorPowerOfTwo:E0,setQuaternionFromProperEuler:T0,normalize:fn,denormalize:Wi},Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],y=s[0],g=s[3],m=s[6],b=s[1],M=s[4],v=s[7],F=s[2],T=s[5],R=s[8];return r[0]=o*y+a*b+l*F,r[3]=o*g+a*M+l*T,r[6]=o*m+a*v+l*R,r[1]=c*y+h*b+f*F,r[4]=c*g+h*M+f*T,r[7]=c*m+h*v+f*R,r[2]=u*y+d*b+p*F,r[5]=u*g+d*M+p*T,r[8]=u*m+d*v+p*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new Xe;function bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function A0(){let i=$o("canvas");return i.style.display="block",i}var ef={};function Oo(i){i in ef||(ef[i]=!0,console.warn(i))}function R0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function C0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function P0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var en={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===hn&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===hn&&(i.r=Wr(i.r),i.g=Wr(i.g),i.b=Wr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ds?Tl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nf=[.64,.33,.3,.6,.15,.06],sf=[.2126,.7152,.0722],rf=[.3127,.329],of=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);en.define({[ao]:{primaries:nf,whitePoint:rf,transfer:Tl,toXYZ:of,fromXYZ:af,luminanceCoefficients:sf,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:nf,whitePoint:rf,transfer:hn,toXYZ:of,fromXYZ:af,luminanceCoefficients:sf,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}});var br,dh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{br===void 0&&(br=$o("canvas")),br.width=t.width,br.height=t.height;let n=br.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=br}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xs(e[n]/255)*255):e[n]=xs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},I0=0,nl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var D0=0,Vn=class i extends Os{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ir,s=ir,r=Pi,o=ms,a=Xi,l=vs,c=i.DEFAULT_ANISOTROPY,h=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=es(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=cd;Vn.DEFAULT_ANISOTROPY=1;var En=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,F=(m+1)/2,T=(h+u)/4,R=(f+y)/4,D=(p+g)/4;return M>v&&M>F?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=R/n):v>F?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=D/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=R/r,s=D/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ph=class extends Os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new En(0,0,t,e),this.scissorTest=!1,this.viewport=new En(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new nl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends ph{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},il=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mh=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=y;return}if(f!==y||l!==u||c!==d||h!==p){let g=1-a,m=l*u+c*d+h*p+f*y,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let F=Math.sqrt(M),T=Math.atan2(F,m*b);g=Math.sin(g*T)/F,a=Math.sin(a*T)/F}let v=a*b;if(l=l*g+u*v,c=c*g+d*v,h=h*g+p*v,f=f*g+y*v,g===1-a){let F=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=F,c*=F,h*=F,f*=F}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ht=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ql=new ht,lf=new ns,ys=class{constructor(t=new ht(1/0,1/0,1/0),e=new ht(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Co),Ma.subVectors(this.max,Co),wr.subVectors(t.a,Co),Sr.subVectors(t.b,Co),Er.subVectors(t.c,Co),Ts.subVectors(Sr,wr),As.subVectors(Er,Sr),$s.subVectors(wr,Er);let e=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-$s.z,$s.y,Ts.z,0,-Ts.x,As.z,0,-As.x,$s.z,0,-$s.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-$s.y,$s.x,0];return!tc(e,wr,Sr,Er,Ma)||(e=[1,0,0,0,1,0,0,0,1],!tc(e,wr,Sr,Er,Ma))?!1:(ba.crossVectors(Ts,As),e=[ba.x,ba.y,ba.z],tc(e,wr,Sr,Er,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},cs=[new ht,new ht,new ht,new ht,new ht,new ht,new ht,new ht],zi=new ht,_a=new ys,wr=new ht,Sr=new ht,Er=new ht,Ts=new ht,As=new ht,$s=new ht,Co=new ht,Ma=new ht,ba=new ht,Zs=new ht;function tc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=t.dot(Zs),c=e.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var L0=new ys,Po=new ht,ec=new ht,_s=class{constructor(t=new ht,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):L0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);let e=Po.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Po,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(ec)),this.expandByPoint(Po.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hs=new ht,nc=new ht,wa=new ht,Rs=new ht,ic=new ht,Sa=new ht,sc=new ht,sl=class{constructor(t=new ht,e=new ht(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nc.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Rs.copy(this.origin).sub(nc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wa),a=Rs.dot(this.direction),l=-Rs.dot(wa),c=Rs.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nc).addScaledVector(wa,u),d}intersectSphere(t,e){hs.subVectors(t.center,this.origin);let n=hs.dot(this.direction),s=hs.dot(hs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,n,s,r){ic.subVectors(e,t),Sa.subVectors(n,t),sc.crossVectors(ic,Sa);let o=this.direction.dot(sc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rs.subVectors(this.origin,t);let l=a*this.direction.dot(Sa.crossVectors(Rs,Sa));if(l<0)return null;let c=a*this.direction.dot(ic.cross(Rs));if(c<0||l+c>o)return null;let h=-a*Rs.dot(sc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),o=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,y=c*f;e[0]=u+y*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,N0)}lookAt(t,e,n){let s=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Cs.crossVectors(n,_i),Cs.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Cs.crossVectors(n,_i)),Cs.normalize(),Ea.crossVectors(_i,Cs),s[0]=Cs.x,s[4]=Ea.x,s[8]=_i.x,s[1]=Cs.y,s[5]=Ea.y,s[9]=_i.y,s[2]=Cs.z,s[6]=Ea.z,s[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],y=n[6],g=n[10],m=n[14],b=n[3],M=n[7],v=n[11],F=n[15],T=s[0],R=s[4],D=s[8],w=s[12],_=s[1],A=s[5],$=s[9],k=s[13],Z=s[2],G=s[6],U=s[10],K=s[14],E=s[3],Y=s[7],nt=s[11],Q=s[15];return r[0]=o*T+a*_+l*Z+c*E,r[4]=o*R+a*A+l*G+c*Y,r[8]=o*D+a*$+l*U+c*nt,r[12]=o*w+a*k+l*K+c*Q,r[1]=h*T+f*_+u*Z+d*E,r[5]=h*R+f*A+u*G+d*Y,r[9]=h*D+f*$+u*U+d*nt,r[13]=h*w+f*k+u*K+d*Q,r[2]=p*T+y*_+g*Z+m*E,r[6]=p*R+y*A+g*G+m*Y,r[10]=p*D+y*$+g*U+m*nt,r[14]=p*w+y*k+g*K+m*Q,r[3]=b*T+M*_+v*Z+F*E,r[7]=b*R+M*A+v*G+F*Y,r[11]=b*D+M*$+v*U+F*nt,r[15]=b*w+M*k+v*K+F*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],y=t[7],g=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+y*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],y=t[13],g=t[14],m=t[15],b=f*g*c-y*u*c+y*l*d-a*g*d-f*l*m+a*u*m,M=p*u*c-h*g*c-p*l*d+o*g*d+h*l*m-o*u*m,v=h*y*c-p*f*c+p*a*d-o*y*d-h*a*m+o*f*m,F=p*f*l-h*y*l-p*a*u+o*y*u+h*a*g-o*f*g,T=e*b+n*M+s*v+r*F;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=b*R,t[1]=(y*u*r-f*g*r-y*s*d+n*g*d+f*s*m-n*u*m)*R,t[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*m+n*l*m)*R,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*R,t[4]=M*R,t[5]=(h*g*r-p*u*r+p*s*d-e*g*d-h*s*m+e*u*m)*R,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*R,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*R,t[8]=v*R,t[9]=(p*f*r-h*y*r-p*n*d+e*y*d+h*n*m-e*f*m)*R,t[10]=(o*y*r-p*a*r+p*n*c-e*y*c-o*n*m+e*a*m)*R,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*R,t[12]=F*R,t[13]=(h*y*s-p*f*s+p*n*u-e*y*u-h*n*g+e*f*g)*R,t[14]=(p*a*s-o*y*s-p*n*l+e*y*l+o*n*g-e*a*g)*R,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,y=o*h,g=o*f,m=a*f,b=l*c,M=l*h,v=l*f,F=n.x,T=n.y,R=n.z;return s[0]=(1-(y+m))*F,s[1]=(d+v)*F,s[2]=(p-M)*F,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(u+m))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(p+M)*R,s[9]=(g-b)*R,s[10]=(1-(u+y))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hi.copy(this);let c=1/r,h=1/o,f=1/a;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=f,Hi.elements[9]*=f,Hi.elements[10]*=f,e.setFromRotationMatrix(Hi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=gs){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,p;if(a===gs)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===el)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gs){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,d=(n+s)*h,p,y;if(a===gs)p=(o+r)*f,y=-2*f;else if(a===el)p=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Tr=new ht,Hi=new Ze,U0=new ht(0,0,0),N0=new ht(1,1,1),Cs=new ht,Ea=new ht,_i=new ht,cf=new Ze,hf=new ns,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hf.setFromEuler(this),this.setFromQuaternion(hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},F0=0,uf=new ht,Ar=new ns,us=new Ze,Ta=new ht,Io=new ht,B0=new ht,O0=new ns,ff=new ht(1,0,0),df=new ht(0,1,0),pf=new ht(0,0,1),mf={type:"added"},k0={type:"removed"},Rr={type:"childadded",child:null},rc={type:"childremoved",child:null},Cn=class i extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ht,e=new is,n=new ns,s=new ht(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Xe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(ff,t)}rotateY(t){return this.rotateOnAxis(df,t)}rotateZ(t){return this.rotateOnAxis(pf,t)}translateOnAxis(t,e){return uf.copy(t).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ff,t)}translateY(t){return this.translateOnAxis(df,t)}translateZ(t){return this.translateOnAxis(pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ta.copy(t):Ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Io,Ta,this.up):us.lookAt(Ta,Io,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(us),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mf),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k0),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mf),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,B0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,O0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Cn.DEFAULT_UP=new ht(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new ht,fs=new ht,oc=new ht,ds=new ht,Cr=new ht,Pr=new ht,gf=new ht,ac=new ht,lc=new ht,cc=new ht,hc=new En,uc=new En,fc=new En,Ls=class i{constructor(t=new ht,e=new ht,n=new ht){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vi.subVectors(s,e),fs.subVectors(n,e),oc.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(fs),l=Vi.dot(oc),c=fs.dot(fs),h=fs.dot(oc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ds.x),l.addScaledVector(o,ds.y),l.addScaledVector(a,ds.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return hc.setScalar(0),uc.setScalar(0),fc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),fc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hc,r.x),o.addScaledVector(uc,r.y),o.addScaledVector(fc,r.z),o}static isFrontFacing(t,e,n,s){return Vi.subVectors(n,e),fs.subVectors(t,e),Vi.cross(fs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Vi.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Cr.subVectors(s,n),Pr.subVectors(r,n),ac.subVectors(t,n);let l=Cr.dot(ac),c=Pr.dot(ac);if(l<=0&&c<=0)return e.copy(n);lc.subVectors(t,s);let h=Cr.dot(lc),f=Pr.dot(lc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Cr,o);cc.subVectors(t,r);let d=Cr.dot(cc),p=Pr.dot(cc);if(p>=0&&d<=p)return e.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Pr,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return gf.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(gf,a);let m=1/(g+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(Cr,o).addScaledVector(Pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,en.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=en.workingColorSpace){return this.r=t,this.g=e,this.b=n,en.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=en.workingColorSpace){if(t=uu(t,1),e=Zn(e,0,1),n=Zn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dc(o,r,t+1/3),this.g=dc(o,r,t),this.b=dc(o,r,t-1/3)}return en.toWorkingColorSpace(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return en.fromWorkingColorSpace(ei.copy(this),t),Math.round(Zn(ei.r*255,0,255))*65536+Math.round(Zn(ei.g*255,0,255))*256+Math.round(Zn(ei.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=en.workingColorSpace){en.fromWorkingColorSpace(ei.copy(this),e);let n=ei.r,s=ei.g,r=ei.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=en.workingColorSpace){return en.fromWorkingColorSpace(ei.copy(this),e),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=Sn){en.fromWorkingColorSpace(ei.copy(this),t);let e=ei.r,n=ei.g,s=ei.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+e,Ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ps),t.getHSL(Aa);let n=Ho(Ps.h,Aa.h,e),s=Ho(Ps.s,Aa.s,e),r=Ho(Ps.l,Aa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new be;be.NAMES=wd;var z0=0,ks=class extends Os{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=es(),this.name="",this.blending=Vr,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Cc,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(n.blending=this.blending),this.side!==Ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Cc&&(n.blendDst=this.blendDst),this.blendEquation!==er&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},On=class extends ks{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Bn=new ht,Ra=new Kt,pn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix3(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fh&&(t.usage=this.usage),t}};var Kr=class extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},H0=0,Ci=new Ze,pc=new Cn,Ir=new ht,Mi=new ys,Do=new ys,qn=new ht,Je=class i extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?jr:Kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,n){return Ci.makeTranslation(t,e,n),this.applyMatrix4(Ci),this}scale(t,e,n){return Ci.makeScale(t,e,n),this.applyMatrix4(Ci),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ht(-1/0,-1/0,-1/0),new ht(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ht,1/0);return}if(t){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(qn.addVectors(Mi.min,Do.min),Mi.expandByPoint(qn),qn.addVectors(Mi.max,Do.max),Mi.expandByPoint(qn)):(Mi.expandByPoint(Do.min),Mi.expandByPoint(Do.max))}Mi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qn.fromBufferAttribute(a,c),l&&(Ir.fromBufferAttribute(t,c),qn.add(Ir)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new ht,l[D]=new ht;let c=new ht,h=new ht,f=new ht,u=new Kt,d=new Kt,p=new Kt,y=new ht,g=new ht;function m(D,w,_){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,_),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,_),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(A),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),a[D].add(y),a[w].add(y),a[_].add(y),l[D].add(g),l[w].add(g),l[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,w=b.length;D<w;++D){let _=b[D],A=_.start,$=_.count;for(let k=A,Z=A+$;k<Z;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new ht,v=new ht,F=new ht,T=new ht;function R(D){F.fromBufferAttribute(s,D),T.copy(F);let w=a[D];M.copy(w),M.sub(F.multiplyScalar(F.dot(w))).normalize(),v.crossVectors(T,w);let A=v.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,A)}for(let D=0,w=b.length;D<w;++D){let _=b[D],A=_.start,$=_.count;for(let k=A,Z=A+$;k<Z;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new ht,r=new ht,o=new ht,a=new ht,l=new ht,c=new ht,h=new ht,f=new ht;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new pn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xf=new Ze,Js=new sl,Ca=new _s,vf=new ht,Pa=new ht,Ia=new ht,Da=new ht,mc=new ht,La=new ht,yf=new ht,Ua=new ht,We=class extends Cn{constructor(t=new Je,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){La.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(mc.fromBufferAttribute(f,t),o?La.addScaledVector(mc,h):La.addScaledVector(mc.sub(e),h))}e.add(La)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Ca.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Ca,vf)===null||Js.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(xf.copy(r).invert(),Js.copy(t.ray).applyMatrix4(xf),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,F=M;v<F;v+=3){let T=a.getX(v),R=a.getX(v+1),D=a.getX(v+2);s=Na(this,m,t,n,c,h,f,T,R,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let b=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=Na(this,o,t,n,c,h,f,b,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,F=M;v<F;v+=3){let T=v,R=v+1,D=v+2;s=Na(this,m,t,n,c,h,f,T,R,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let b=g,M=g+1,v=g+2;s=Na(this,o,t,n,c,h,f,b,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function V0(i,t,e,n,s,r,o,a){let l;if(t.side===fi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ns,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Na(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Pa),i.getVertexPosition(l,Ia),i.getVertexPosition(c,Da);let h=V0(i,t,e,n,Pa,Ia,Da,yf);if(h){let f=new ht;Ls.getBarycoord(yf,Pa,Ia,Da,f),s&&(h.uv=Ls.getInterpolatedAttribute(s,a,l,c,f,new Kt)),r&&(h.uv1=Ls.getInterpolatedAttribute(r,a,l,c,f,new Kt)),o&&(h.normal=Ls.getInterpolatedAttribute(o,a,l,c,f,new ht),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new ht,materialIndex:0};Ls.getNormal(Pa,Ia,Da,u.normal),h.face=u,h.barycoord=f}return h}var Pn=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(f,2));function p(y,g,m,b,M,v,F,T,R,D,w){let _=v/R,A=F/D,$=v/2,k=F/2,Z=T/2,G=R+1,U=D+1,K=0,E=0,Y=new ht;for(let nt=0;nt<U;nt++){let Q=nt*A-k;for(let wt=0;wt<G;wt++){let Pt=wt*_-$;Y[y]=Pt*b,Y[g]=Q*M,Y[m]=Z,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[g]=0,Y[m]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(wt/R),f.push(1-nt/D),K+=1}}for(let nt=0;nt<D;nt++)for(let Q=0;Q<R;Q++){let wt=u+Q+G*nt,Pt=u+Q+G*(nt+1),lt=u+(Q+1)+G*(nt+1),z=u+(Q+1)+G*nt;l.push(wt,Pt,z),l.push(Pt,lt,z),E+=6}a.addGroup(d,E,w),d+=E,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function oi(i){let t={};for(let e=0;e<i.length;e++){let n=Qr(i[e]);for(let s in n)t[s]=n[s]}return t}function G0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:en.workingColorSpace}var Gs={clone:Qr,merge:oi},W0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends ks{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qr(t.uniforms),this.uniformsGroups=G0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},rl=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=gs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Is=new ht,_f=new Kt,Mf=new Kt,ai=class extends rl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,_f,Mf),e.subVectors(Mf,_f)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Dr=-90,Lr=1,gh=class extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ai(Dr,Lr,t,e);s.layers=this.layers,this.add(s);let r=new ai(Dr,Lr,t,e);r.layers=this.layers,this.add(r);let o=new ai(Dr,Lr,t,e);o.layers=this.layers,this.add(o);let a=new ai(Dr,Lr,t,e);a.layers=this.layers,this.add(a);let l=new ai(Dr,Lr,t,e);l.layers=this.layers,this.add(l);let c=new ai(Dr,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===gs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===el)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ol=class extends Vn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Yr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xh=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ol(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fi,blending:ts});r.uniforms.tEquirect.value=e;let o=new We(s,r),a=e.minFilter;return e.minFilter===ms&&(e.minFilter=Pi),new gh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},gc=new ht,q0=new ht,Y0=new Xe,Gi=class{constructor(t=new ht(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gc.subVectors(n,e).cross(q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(gc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Y0.getNormalMatrix(t),s=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ks=new _s,Fa=new ht,rr=class{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gs){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],y=s[10],g=s[11],m=s[12],b=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,u-c,g-d,v-m).normalize(),n[1].setComponents(l+r,u+c,g+d,v+m).normalize(),n[2].setComponents(l+o,u+h,g+p,v+b).normalize(),n[3].setComponents(l-o,u-h,g-p,v-b).normalize(),n[4].setComponents(l-a,u-f,g-y,v-M).normalize(),e===gs)n[5].setComponents(l+a,u+f,g+y,v+M).normalize();else if(e===el)n[5].setComponents(a,f,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){return Ks.center.set(0,0,0),Ks.radius=.7071067811865476,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ed(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],y=f[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var li=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let b=m*u-o;for(let M=0;M<c;M++){let v=M*f-r;p.push(v,-b,0),y.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let M=b+c*m,v=b+c*(m+1),F=b+1+c*(m+1),T=b+1+c*m;d.push(M,v,T),d.push(v,F,T)}this.setIndex(d),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vm=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Ym=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,fx=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,xx=`#define PHONG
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
}`,vx=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,Mx=`#define TOON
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
}`,bx=`uniform float size;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,Ex=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Z0,alphahash_pars_fragment:J0,alphamap_fragment:K0,alphamap_pars_fragment:j0,alphatest_fragment:Q0,alphatest_pars_fragment:tm,aomap_fragment:em,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:rm,beginnormal_vertex:om,bsdfs:am,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:fm,clipping_planes_vertex:dm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:xm,common:vm,cube_uv_reflection_fragment:ym,defaultnormal_vertex:_m,displacementmap_pars_vertex:Mm,displacementmap_vertex:bm,emissivemap_fragment:wm,emissivemap_pars_fragment:Sm,colorspace_fragment:Em,colorspace_pars_fragment:Tm,envmap_fragment:Am,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Hm,envmap_vertex:Im,fog_vertex:Dm,fog_pars_vertex:Lm,fog_fragment:Um,fog_pars_fragment:Nm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Bm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:km,lights_pars_begin:zm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:Ym,lights_fragment_begin:$m,lights_fragment_maps:Zm,lights_fragment_end:Jm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:og,morphinstance_vertex:ag,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:Mg,opaque_fragment:bg,packing:wg,premultiplied_alpha_fragment:Sg,project_vertex:Eg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Dg,shadowmask_pars_fragment:Lg,skinbase_vertex:Ug,skinning_pars_vertex:Ng,skinning_vertex:Fg,skinnormal_vertex:Bg,specularmap_fragment:Og,specularmap_pars_fragment:kg,tonemapping_fragment:zg,tonemapping_pars_fragment:Hg,transmission_fragment:Vg,transmission_pars_fragment:Gg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:Yg,background_vert:$g,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:Kg,cube_vert:jg,cube_frag:Qg,depth_vert:tx,depth_frag:ex,distanceRGBA_vert:nx,distanceRGBA_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ox,linedashed_frag:ax,meshbasic_vert:lx,meshbasic_frag:cx,meshlambert_vert:hx,meshlambert_frag:ux,meshmatcap_vert:fx,meshmatcap_frag:dx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:xx,meshphysical_vert:vx,meshphysical_frag:yx,meshtoon_vert:_x,meshtoon_frag:Mx,points_vert:bx,points_frag:wx,shadow_vert:Sx,shadow_frag:Ex,sprite_vert:Tx,sprite_frag:Ax},me={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ji={basic:{uniforms:oi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:oi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:oi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:oi([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:oi([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:oi([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:oi([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:oi([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:oi([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:oi([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:oi([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:oi([me.common,me.displacementmap,{referencePosition:{value:new ht},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:oi([me.lights,me.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ji.physical={uniforms:oi([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Ba={r:0,b:0,g:0},js=new is,Rx=new Ze;function Cx(i,t,e,n,s,r,o){let a=new be(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function y(b){let M=!1,v=p(b);v===null?m(a,l):v&&v.isColor&&(m(v,1),M=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let v=p(M);v&&(v.isCubeTexture||v.mapping===El)?(h===void 0&&(h=new We(new Pn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Qr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),js.copy(M.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(js)),h.material.toneMapped=en.getTransfer(v.colorSpace)!==hn,(f!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new We(new li(2,2),new gn({name:"BackgroundMaterial",uniforms:Qr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=en.getTransfer(v.colorSpace)!==hn,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(Ba,Sd(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:y,addToRenderList:g}}function Px(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,A,$,k,Z){let G=!1,U=f(k,$,A);r!==U&&(r=U,c(r.object)),G=d(_,k,$,Z),G&&p(_,k,$,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(_,A,$,k),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function f(_,A,$){let k=$.wireframe===!0,Z=n[_.id];Z===void 0&&(Z={},n[_.id]=Z);let G=Z[A.id];G===void 0&&(G={},Z[A.id]=G);let U=G[k];return U===void 0&&(U=u(l()),G[k]=U),U}function u(_){let A=[],$=[],k=[];for(let Z=0;Z<e;Z++)A[Z]=0,$[Z]=0,k[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:$,attributeDivisors:k,object:_,attributes:{},index:null}}function d(_,A,$,k){let Z=r.attributes,G=A.attributes,U=0,K=$.getAttributes();for(let E in K)if(K[E].location>=0){let nt=Z[E],Q=G[E];if(Q===void 0&&(E==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),E==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),nt===void 0||nt.attribute!==Q||Q&&nt.data!==Q.data)return!0;U++}return r.attributesNum!==U||r.index!==k}function p(_,A,$,k){let Z={},G=A.attributes,U=0,K=$.getAttributes();for(let E in K)if(K[E].location>=0){let nt=G[E];nt===void 0&&(E==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),E==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor));let Q={};Q.attribute=nt,nt&&nt.data&&(Q.data=nt.data),Z[E]=Q,U++}r.attributes=Z,r.attributesNum=U,r.index=k}function y(){let _=r.newAttributes;for(let A=0,$=_.length;A<$;A++)_[A]=0}function g(_){m(_,0)}function m(_,A){let $=r.newAttributes,k=r.enabledAttributes,Z=r.attributeDivisors;$[_]=1,k[_]===0&&(i.enableVertexAttribArray(_),k[_]=1),Z[_]!==A&&(i.vertexAttribDivisor(_,A),Z[_]=A)}function b(){let _=r.newAttributes,A=r.enabledAttributes;for(let $=0,k=A.length;$<k;$++)A[$]!==_[$]&&(i.disableVertexAttribArray($),A[$]=0)}function M(_,A,$,k,Z,G,U){U===!0?i.vertexAttribIPointer(_,A,$,Z,G):i.vertexAttribPointer(_,A,$,k,Z,G)}function v(_,A,$,k){y();let Z=k.attributes,G=$.getAttributes(),U=A.defaultAttributeValues;for(let K in G){let E=G[K];if(E.location>=0){let Y=Z[K];if(Y===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(Y=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(Y=_.instanceColor)),Y!==void 0){let nt=Y.normalized,Q=Y.itemSize,wt=t.get(Y);if(wt===void 0)continue;let Pt=wt.buffer,lt=wt.type,z=wt.bytesPerElement,pt=lt===i.INT||lt===i.UNSIGNED_INT||Y.gpuType===iu;if(Y.isInterleavedBufferAttribute){let V=Y.data,ut=V.stride,Tt=Y.offset;if(V.isInstancedInterleavedBuffer){for(let I=0;I<E.locationSize;I++)m(E.location+I,V.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let I=0;I<E.locationSize;I++)g(E.location+I);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let I=0;I<E.locationSize;I++)M(E.location+I,Q/E.locationSize,lt,nt,ut*z,(Tt+Q/E.locationSize*I)*z,pt)}else{if(Y.isInstancedBufferAttribute){for(let V=0;V<E.locationSize;V++)m(E.location+V,Y.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let V=0;V<E.locationSize;V++)g(E.location+V);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let V=0;V<E.locationSize;V++)M(E.location+V,Q/E.locationSize,lt,nt,Q*z,Q/E.locationSize*V*z,pt)}}else if(U!==void 0){let nt=U[K];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(E.location,nt);break;case 3:i.vertexAttrib3fv(E.location,nt);break;case 4:i.vertexAttrib4fv(E.location,nt);break;default:i.vertexAttrib1fv(E.location,nt)}}}}b()}function F(){D();for(let _ in n){let A=n[_];for(let $ in A){let k=A[$];for(let Z in k)h(k[Z].object),delete k[Z];delete A[$]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let $ in A){let k=A[$];for(let Z in k)h(k[Z].object),delete k[Z];delete A[$]}delete n[_.id]}function R(_){for(let A in n){let $=n[A];if($[_.id]===void 0)continue;let k=$[_.id];for(let Z in k)h(k[Z].object),delete k[Z];delete $[_.id]}}function D(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:F,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function Ix(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let y=0;y<f;y++)p+=h[y]*u[y];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Xi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==vs&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Qi&&!D)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:F,maxSamples:T}}function Lx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gi,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,v=m.clippingState||null;l.value=v,v=h(p,u,M,d);for(let F=0;F!==M;++F)v[F]=e[F];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=d+y*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==y;++M,v+=4)o.copy(f[M]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Ux(i){let t=new WeakMap;function e(o,a){return a===Xo?o.mapping=Yr:a===Bc&&(o.mapping=$r),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xo||a===Bc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ss=class extends rl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zr=4,bf=[.125,.215,.35,.446,.526,.582],nr=20,xc=new ss,wf=new be,vc=null,yc=0,_c=0,Mc=!1,tr=(1+Math.sqrt(5))/2,Ur=1/tr,Sf=[new ht(-tr,Ur,0),new ht(tr,Ur,0),new ht(-Ur,0,tr),new ht(Ur,0,tr),new ht(0,tr,-Ur),new ht(0,tr,Ur),new ht(-1,1,-1),new ht(1,1,-1),new ht(-1,1,1),new ht(1,1,1)],to=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vc,yc,_c),this._renderer.xr.enabled=Mc,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yr||t.mapping===$r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:ni,format:Xi,colorSpace:ao,depthBuffer:!1},s=Ef(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ef(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nx(r)),this._blurMaterial=Fx(r,t,e)}return s}_compileMaterial(t){let e=new We(this._lodPlanes[0],t);this._renderer.compile(e,xc)}_sceneToCubeUV(t,e,n,s){let a=new ai(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(wf),h.toneMapping=Ii,h.autoClear=!1;let d=new On({name:"PMREM.Background",side:fi,depthWrite:!1,depthTest:!1}),p=new We(new Pn,d),y=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,y=!0):(d.color.copy(wf),y=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;Oa(s,b*M,m>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Yr||t.mapping===$r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,xc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sf[(s-r-1)%Sf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new We(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*nr-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):nr;g>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let m=[],b=0;for(let R=0;R<nr;++R){let D=R/y,w=Math.exp(-D*D/2);m.push(w),R===0?b+=w:R<g&&(b+=2*w)}for(let R=0;R<m.length;R++)m[R]=m[R]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let v=this._sizeLods[s],F=3*v*(s>M-zr?s-M+zr:0),T=4*(this._cubeSize-v);Oa(e,F,T,3*v,2*v),l.setRenderTarget(e),l.render(f,xc)}};function Nx(i){let t=[],e=[],n=[],s=i,r=i-zr+1+bf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-zr?l=bf[o-i+zr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,y=3,g=2,m=1,b=new Float32Array(y*p*d),M=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let T=0;T<d;T++){let R=T%3*2/3-1,D=T>2?0:-1,w=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];b.set(w,y*p*T),M.set(u,g*p*T);let _=[T,T,T,T,T,T];v.set(_,m*p*T)}let F=new Je;F.setAttribute("position",new pn(b,y)),F.setAttribute("uv",new pn(M,g)),F.setAttribute("faceIndex",new pn(v,m)),t.push(F),s>zr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ef(i,t,e){let n=new Rn(i,t,e);return n.texture.mapping=El,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fx(i,t,e){let n=new Float32Array(nr),s=new ht(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Tf(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Af(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fu(),fragmentShader:`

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
	`}function Bx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xo||l===Bc,h=l===Yr||l===$r;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new to(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new to(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ox(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kx(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let y=u.morphAttributes[p];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let y=d[p];for(let g=0,m=y.length;g<m;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,p=f.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let M=0,v=b.length;M<v;M+=3){let F=b[M+0],T=b[M+1],R=b[M+2];u.push(F,T,T,R,R,F)}}else if(p!==void 0){let b=p.array;y=p.version;for(let M=0,v=b.length/3-1;M<v;M+=3){let F=M+0,T=M+1,R=M+2;u.push(F,T,T,R,R,F)}}else return;let g=new(bd(u)?jr:Kr)(u,1);g.version=y;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function zx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function f(u,d,p,y){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,y,0,p);let m=0;for(let b=0;b<p;b++)m+=d[b]*y[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Hx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vx(i,t,e){let n=new WeakMap,s=new En;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let v=a.attributes.position.count*M,F=1;v>t.maxTextureSize&&(F=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*F*4*f),R=new il(T,v,F,f);R.type=Qi,R.needsUpdate=!0;let D=M*4;for(let _=0;_<f;_++){let A=g[_],$=m[_],k=b[_],Z=v*F*4*_;for(let G=0;G<A.count;G++){let U=G*D;d===!0&&(s.fromBufferAttribute(A,G),T[Z+U+0]=s.x,T[Z+U+1]=s.y,T[Z+U+2]=s.z,T[Z+U+3]=0),p===!0&&(s.fromBufferAttribute($,G),T[Z+U+4]=s.x,T[Z+U+5]=s.y,T[Z+U+6]=s.z,T[Z+U+7]=0),y===!0&&(s.fromBufferAttribute(k,G),T[Z+U+8]=s.x,T[Z+U+9]=s.y,T[Z+U+10]=s.z,T[Z+U+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new Kt(v,F)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var al=class extends Vn{constructor(t,e,n,s,r,o,a,l,c,h=Gr){if(h!==Gr&&h!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gr&&(n=sr),n===void 0&&h===Jr&&(n=Zr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Td=new Vn,Rf=new al(1,1),Ad=new il,Rd=new mh,Cd=new ol,Cf=[],Pf=[],If=new Float32Array(16),Df=new Float32Array(9),Lf=new Float32Array(4);function lo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cf[s];if(r===void 0&&(r=new Float32Array(s),Cf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=Pf[t];e===void 0&&(e=new Int32Array(t),Pf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2fv(this.addr,t),Wn(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Gn(e,t))return;i.uniform3fv(this.addr,t),Wn(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4fv(this.addr,t),Wn(e,t)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;Lf.set(n),i.uniformMatrix2fv(this.addr,!1,Lf),Wn(e,n)}}function Zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;Df.set(n),i.uniformMatrix3fv(this.addr,!1,Df),Wn(e,n)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;If.set(n),i.uniformMatrix4fv(this.addr,!1,If),Wn(e,n)}}function Kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2iv(this.addr,t),Wn(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3iv(this.addr,t),Wn(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4iv(this.addr,t),Wn(e,t)}}function e1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2uiv(this.addr,t),Wn(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3uiv(this.addr,t),Wn(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4uiv(this.addr,t),Wn(e,t)}}function r1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rf.compareFunction=_d,r=Rf):r=Td,e.setTexture2D(t||r,s)}function o1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rd,s)}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Cd,s)}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function c1(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return $x;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return t1;case 5125:return e1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return l1}}function h1(i,t){i.uniform1fv(this.addr,t)}function u1(i,t){let e=lo(t,this.size,2);i.uniform2fv(this.addr,e)}function f1(i,t){let e=lo(t,this.size,3);i.uniform3fv(this.addr,e)}function d1(i,t){let e=lo(t,this.size,4);i.uniform4fv(this.addr,e)}function p1(i,t){let e=lo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function m1(i,t){let e=lo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function g1(i,t){let e=lo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function x1(i,t){i.uniform1iv(this.addr,t)}function v1(i,t){i.uniform2iv(this.addr,t)}function y1(i,t){i.uniform3iv(this.addr,t)}function _1(i,t){i.uniform4iv(this.addr,t)}function M1(i,t){i.uniform1uiv(this.addr,t)}function b1(i,t){i.uniform2uiv(this.addr,t)}function w1(i,t){i.uniform3uiv(this.addr,t)}function S1(i,t){i.uniform4uiv(this.addr,t)}function E1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Td,r[o])}function T1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rd,r[o])}function A1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Cd,r[o])}function R1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ad,r[o])}function C1(i){switch(i){case 5126:return h1;case 35664:return u1;case 35665:return f1;case 35666:return d1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return x1;case 35667:case 35671:return v1;case 35668:case 35672:return y1;case 35669:case 35673:return _1;case 5125:return M1;case 36294:return b1;case 36295:return w1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c1(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C1(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Uf(i,t){i.seq.push(t),i.map[t.id]=t}function P1(i,t,e){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),o=bc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uf(e,c===void 0?new vh(a,i,t):new yh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new _h(a),Uf(e,f)),e=f}}}var Xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);P1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Nf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I1=37297,D1=0;function L1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ff=new Xe;function U1(i){en._getMatrix(Ff,en.workingColorSpace,i);let t=`mat3( ${Ff.elements.map(e=>e.toFixed(4))} )`;switch(en.getTransfer(i)){case Tl:return[t,"LinearTransferOETF"];case hn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+L1(i.getShaderSource(t),o)}else return s}function N1(i,t){let e=U1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F1(i,t){let e;switch(t){case jh:e="Linear";break;case Qh:e="Reinhard";break;case tu:e="Cineon";break;case oo:e="ACESFilmic";break;case eu:e="AgX";break;case nu:e="Neutral";break;case t0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ka=new ht;function B1(){en.getLuminanceCoefficients(ka);let i=ka.x.toFixed(4),t=ka.y.toFixed(4),e=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function k1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ko(i){return i!==""}function Of(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(H1,G1)}var V1=new Map;function G1(i,t){let e=Ye[t];if(e===void 0){let n=V1.get(t);if(n!==void 0)e=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mh(e)}var W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(i){return i.replace(W1,X1)}function X1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function q1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ad?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ps&&(t="SHADOWMAP_TYPE_VSM"),t}function Y1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yr:case $r:t="ENVMAP_TYPE_CUBE";break;case El:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===$r&&(t="ENVMAP_MODE_REFRACTION"),t}function Z1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ld:t="ENVMAP_BLENDING_MULTIPLY";break;case jp:t="ENVMAP_BLENDING_MIX";break;case Qp:t="ENVMAP_BLENDING_ADD";break}return t}function J1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function K1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=q1(e),c=Y1(e),h=$1(e),f=Z1(e),u=J1(e),d=O1(e),p=k1(r),y=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ko).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(g=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Ye.tonemapping_pars_fragment:"",e.toneMapping!==Ii?F1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,N1("linearToOutputTexel",e.outputColorSpace),B1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),o=Mh(o),o=Of(o,e),o=kf(o,e),a=Mh(a),a=Of(a,e),a=kf(a,e),o=zf(o),a=zf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+g+o,v=b+m+a,F=Nf(s,s.VERTEX_SHADER,M),T=Nf(s,s.FRAGMENT_SHADER,v);s.attachShader(y,F),s.attachShader(y,T),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(A){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(y).trim(),k=s.getShaderInfoLog(F).trim(),Z=s.getShaderInfoLog(T).trim(),G=!0,U=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,F,T);else{let K=Bf(s,F,"vertex"),E=Bf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+$+`
`+K+`
`+E)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(k===""||Z==="")&&(U=!1);U&&(A.diagnostics={runnable:G,programLog:$,vertexShader:{log:k,prefix:g},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(F),s.deleteShader(T),D=new Xr(s,y),w=z1(s,y)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,I1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=T,this}var j1=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wh(t),e.set(t,n)),n}},wh=class{constructor(t){this.id=j1++,this.code=t,this.usedTimes=0}};function Q1(i,t,e,n,s,r,o){let a=new Zo,l=new bh,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,_,A,$,k){let Z=$.fog,G=k.geometry,U=w.isMeshStandardMaterial?$.environment:null,K=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),E=K&&K.mapping===El?K.image.height:null,Y=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Q=nt!==void 0?nt.length:0,wt=0;G.morphAttributes.position!==void 0&&(wt=1),G.morphAttributes.normal!==void 0&&(wt=2),G.morphAttributes.color!==void 0&&(wt=3);let Pt,lt,z,pt;if(Y){let on=ji[Y];Pt=on.vertexShader,lt=on.fragmentShader}else Pt=w.vertexShader,lt=w.fragmentShader,l.update(w),z=l.getVertexShaderID(w),pt=l.getFragmentShaderID(w);let V=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Tt=k.isInstancedMesh===!0,I=k.isBatchedMesh===!0,vt=!!w.map,ft=!!w.matcap,dt=!!K,L=!!w.aoMap,Ot=!!w.lightMap,Et=!!w.bumpMap,Yt=!!w.normalMap,Ht=!!w.displacementMap,bt=!!w.emissiveMap,Gt=!!w.metalnessMap,C=!!w.roughnessMap,S=w.anisotropy>0,mt=w.clearcoat>0,j=w.dispersion>0,yt=w.iridescence>0,ct=w.sheen>0,At=w.transmission>0,Dt=S&&!!w.anisotropyMap,Xt=mt&&!!w.clearcoatMap,ee=mt&&!!w.clearcoatNormalMap,zt=mt&&!!w.clearcoatRoughnessMap,se=yt&&!!w.iridescenceMap,ie=yt&&!!w.iridescenceThicknessMap,ve=ct&&!!w.sheenColorMap,oe=ct&&!!w.sheenRoughnessMap,Le=!!w.specularMap,Ee=!!w.specularColorMap,Be=!!w.specularIntensityMap,xt=At&&!!w.transmissionMap,ae=At&&!!w.thicknessMap,kt=!!w.gradientMap,jt=!!w.alphaMap,pe=w.alphaTest>0,ye=!!w.alphaHash,ke=!!w.extensions,yn=Ii;w.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(yn=i.toneMapping);let Un={shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:Pt,fragmentShader:lt,defines:w.defines,customVertexShaderID:z,customFragmentShaderID:pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:I,batchingColor:I&&k._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&k.instanceColor!==null,instancingMorph:Tt&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ao,alphaToCoverage:!!w.alphaToCoverage,map:vt,matcap:ft,envMap:dt,envMapMode:dt&&K.mapping,envMapCubeUVHeight:E,aoMap:L,lightMap:Ot,bumpMap:Et,normalMap:Yt,displacementMap:u&&Ht,emissiveMap:bt,normalMapObjectSpace:Yt&&w.normalMapType===i0,normalMapTangentSpace:Yt&&w.normalMapType===yd,metalnessMap:Gt,roughnessMap:C,anisotropy:S,anisotropyMap:Dt,clearcoat:mt,clearcoatMap:Xt,clearcoatNormalMap:ee,clearcoatRoughnessMap:zt,dispersion:j,iridescence:yt,iridescenceMap:se,iridescenceThicknessMap:ie,sheen:ct,sheenColorMap:ve,sheenRoughnessMap:oe,specularMap:Le,specularColorMap:Ee,specularIntensityMap:Be,transmission:At,transmissionMap:xt,thicknessMap:ae,gradientMap:kt,opaque:w.transparent===!1&&w.blending===Vr&&w.alphaToCoverage===!1,alphaMap:jt,alphaTest:pe,alphaHash:ye,combine:w.combine,mapUv:vt&&y(w.map.channel),aoMapUv:L&&y(w.aoMap.channel),lightMapUv:Ot&&y(w.lightMap.channel),bumpMapUv:Et&&y(w.bumpMap.channel),normalMapUv:Yt&&y(w.normalMap.channel),displacementMapUv:Ht&&y(w.displacementMap.channel),emissiveMapUv:bt&&y(w.emissiveMap.channel),metalnessMapUv:Gt&&y(w.metalnessMap.channel),roughnessMapUv:C&&y(w.roughnessMap.channel),anisotropyMapUv:Dt&&y(w.anisotropyMap.channel),clearcoatMapUv:Xt&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:oe&&y(w.sheenRoughnessMap.channel),specularMapUv:Le&&y(w.specularMap.channel),specularColorMapUv:Ee&&y(w.specularColorMap.channel),specularIntensityMapUv:Be&&y(w.specularIntensityMap.channel),transmissionMapUv:xt&&y(w.transmissionMap.channel),thicknessMapUv:ae&&y(w.thicknessMap.channel),alphaMapUv:jt&&y(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Yt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(vt||jt),fog:!!Z,useFog:w.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ut,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:wt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:yn,decodeVideoTexture:vt&&w.map.isVideoTexture===!0&&en.getTransfer(w.map.colorSpace)===hn,decodeVideoTextureEmissive:bt&&w.emissiveMap.isVideoTexture===!0&&en.getTransfer(w.emissiveMap.colorSpace)===hn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===dn,flipSided:w.side===fi,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||I)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Un.vertexUv1s=c.has(1),Un.vertexUv2s=c.has(2),Un.vertexUv3s=c.has(3),c.clear(),Un}function m(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)_.push(A),_.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(b(_,w),M(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function b(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function M(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let _=p[w.type],A;if(_){let $=ji[_];A=Gs.clone($.uniforms)}else A=w.uniforms;return A}function F(w,_){let A;for(let $=0,k=h.length;$<k;$++){let Z=h[$];if(Z.cacheKey===_){A=Z,++A.usedTimes;break}}return A===void 0&&(A=new K1(i,_,w,r),h.push(A)),A}function T(w){if(--w.usedTimes===0){let _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:F,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:D}}function tv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ev(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,p,y,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:y,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=y,m.group=g),t++,m}function a(f,u,d,p,y,g){let m=o(f,u,d,p,y,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,u,d,p,y,g){let m=o(f,u,d,p,y,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,u){e.length>1&&e.sort(f||ev),n.length>1&&n.sort(u||Vf),s.length>1&&s.sort(u||Vf)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function nv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Gf,i.set(n,[o])):s>=r.length?(o=new Gf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function iv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ht,color:new be};break;case"SpotLight":e={position:new ht,direction:new ht,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ht,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ht,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new ht,halfWidth:new ht,halfHeight:new ht};break}return i[t.id]=e,e}}}function sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rv=0;function ov(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function av(i){let t=new iv,e=sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ht);let s=new ht,r=new Ze,o=new Ze;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,b=0,M=0,v=0,F=0,T=0,R=0;c.sort(ov);for(let w=0,_=c.length;w<_;w++){let A=c[w],$=A.color,k=A.intensity,Z=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=$.r*k,f+=$.g*k,u+=$.b*k;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],k);R++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let K=A.shadow,E=e.get(A);E.shadowIntensity=K.intensity,E.shadowBias=K.bias,E.shadowNormalBias=K.normalBias,E.shadowRadius=K.radius,E.shadowMapSize=K.mapSize,n.directionalShadow[d]=E,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=A.shadow.matrix,b++}n.directional[d]=U,d++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy($).multiplyScalar(k),U.distance=Z,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[y]=U;let K=A.shadow;if(A.map&&(n.spotLightMap[F]=A.map,F++,K.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[y]=K.matrix,A.castShadow){let E=e.get(A);E.shadowIntensity=K.intensity,E.shadowBias=K.bias,E.shadowNormalBias=K.normalBias,E.shadowRadius=K.radius,E.shadowMapSize=K.mapSize,n.spotShadow[y]=E,n.spotShadowMap[y]=G,v++}y++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy($).multiplyScalar(k),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=U,g++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let K=A.shadow,E=e.get(A);E.shadowIntensity=K.intensity,E.shadowBias=K.bias,E.shadowNormalBias=K.normalBias,E.shadowRadius=K.radius,E.shadowMapSize=K.mapSize,E.shadowCameraNear=K.camera.near,E.shadowCameraFar=K.camera.far,n.pointShadow[p]=E,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=A.shadow.matrix,M++}n.point[p]=U,p++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(k),U.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[m]=U,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==d||D.pointLength!==p||D.spotLength!==y||D.rectAreaLength!==g||D.hemiLength!==m||D.numDirectionalShadows!==b||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==F||D.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+F-T,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,D.directionalLength=d,D.pointLength=p,D.spotLength=y,D.rectAreaLength=g,D.hemiLength=m,D.numDirectionalShadows=b,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=F,D.numLightProbes=R,n.version=rv++)}function l(c,h){let f=0,u=0,d=0,p=0,y=0,g=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function Wf(i){let t=new av(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function lv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wf(i),t.set(s,[a])):r>=o.length?(a=new Wf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jo=class extends ks{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=n0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sh=class extends ks{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`;function uv(i,t,e){let n=new rr,s=new Kt,r=new Kt,o=new En,a=new Jo({depthPacking:hu}),l=new Sh,c={},h=e.maxTextureSize,f={[Ns]:fi,[fi]:Ns,[dn]:dn},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Je;p.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new We(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ad;let m=this.type;this.render=function(T,R,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),$=i.state;$.setBlending(ts),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let k=m!==ps&&this.type===ps,Z=m===ps&&this.type!==ps;for(let G=0,U=T.length;G<U;G++){let K=T[G],E=K.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let Y=E.getFrameExtents();if(s.multiply(Y),r.copy(E.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,E.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,E.mapSize.y=r.y)),E.map===null||k===!0||Z===!0){let Q=this.type!==ps?{minFilter:bi,magFilter:bi}:{};E.map!==null&&E.map.dispose(),E.map=new Rn(s.x,s.y,Q),E.map.texture.name=K.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();let nt=E.getViewportCount();for(let Q=0;Q<nt;Q++){let wt=E.getViewport(Q);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),$.viewport(o),E.updateMatrices(K,Q),n=E.getFrustum(),v(R,D,E.camera,K,this.type)}E.isPointLightShadow!==!0&&this.type===ps&&b(E,D),E.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,_,A)};function b(T,R){let D=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,D,u,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,D,d,y,null)}function M(T,R,D,w){let _=null,A=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)_=A;else if(_=D.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let $=_.uuid,k=R.uuid,Z=c[$];Z===void 0&&(Z={},c[$]=Z);let G=Z[k];G===void 0&&(G=_.clone(),Z[k]=G,R.addEventListener("dispose",F)),_=G}if(_.visible=R.visible,_.wireframe=R.wireframe,w===ps?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:f[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,D.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let $=i.properties.get(_);$.light=D}return _}function v(T,R,D,w,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===ps)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let k=t.update(T),Z=T.material;if(Array.isArray(Z)){let G=k.groups;for(let U=0,K=G.length;U<K;U++){let E=G[U],Y=Z[E.materialIndex];if(Y&&Y.visible){let nt=M(T,Y,w,_);T.onBeforeShadow(i,T,R,D,k,nt,E),i.renderBufferDirect(D,null,k,nt,T,E),T.onAfterShadow(i,T,R,D,k,nt,E)}}}else if(Z.visible){let G=M(T,Z,w,_);T.onBeforeShadow(i,T,R,D,k,G,null),i.renderBufferDirect(D,null,k,G,T,null),T.onAfterShadow(i,T,R,D,k,G,null)}}let $=T.children;for(let k=0,Z=$.length;k<Z;k++)v($[k],R,D,w,_)}function F(T){T.target.removeEventListener("dispose",F);for(let D in c){let w=c[D],_=T.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var fv={[Pc]:Ic,[Dc]:Nc,[Lc]:Fc,[qr]:Uc,[Ic]:Pc,[Nc]:Dc,[Fc]:Lc,[Uc]:qr};function dv(i,t){function e(){let xt=!1,ae=new En,kt=null,jt=new En(0,0,0,0);return{setMask:function(pe){kt!==pe&&!xt&&(i.colorMask(pe,pe,pe,pe),kt=pe)},setLocked:function(pe){xt=pe},setClear:function(pe,ye,ke,yn,Un){Un===!0&&(pe*=yn,ye*=yn,ke*=yn),ae.set(pe,ye,ke,yn),jt.equals(ae)===!1&&(i.clearColor(pe,ye,ke,yn),jt.copy(ae))},reset:function(){xt=!1,kt=null,jt.set(-1,0,0,0)}}}function n(){let xt=!1,ae=!1,kt=null,jt=null,pe=null;return{setReversed:function(ye){if(ae!==ye){let ke=t.get("EXT_clip_control");ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);let yn=pe;pe=null,this.setClear(yn)}ae=ye},getReversed:function(){return ae},setTest:function(ye){ye?V(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(ye){kt!==ye&&!xt&&(i.depthMask(ye),kt=ye)},setFunc:function(ye){if(ae&&(ye=fv[ye]),jt!==ye){switch(ye){case Pc:i.depthFunc(i.NEVER);break;case Ic:i.depthFunc(i.ALWAYS);break;case Dc:i.depthFunc(i.LESS);break;case qr:i.depthFunc(i.LEQUAL);break;case Lc:i.depthFunc(i.EQUAL);break;case Uc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}jt=ye}},setLocked:function(ye){xt=ye},setClear:function(ye){pe!==ye&&(ae&&(ye=1-ye),i.clearDepth(ye),pe=ye)},reset:function(){xt=!1,kt=null,jt=null,pe=null,ae=!1}}}function s(){let xt=!1,ae=null,kt=null,jt=null,pe=null,ye=null,ke=null,yn=null,Un=null;return{setTest:function(on){xt||(on?V(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(on){ae!==on&&!xt&&(i.stencilMask(on),ae=on)},setFunc:function(on,Kn,ci){(kt!==on||jt!==Kn||pe!==ci)&&(i.stencilFunc(on,Kn,ci),kt=on,jt=Kn,pe=ci)},setOp:function(on,Kn,ci){(ye!==on||ke!==Kn||yn!==ci)&&(i.stencilOp(on,Kn,ci),ye=on,ke=Kn,yn=ci)},setLocked:function(on){xt=on},setClear:function(on){Un!==on&&(i.clearStencil(on),Un=on)},reset:function(){xt=!1,ae=null,kt=null,jt=null,pe=null,ye=null,ke=null,yn=null,Un=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,y=!1,g=null,m=null,b=null,M=null,v=null,F=null,T=null,R=new be(0,0,0),D=0,w=!1,_=null,A=null,$=null,k=null,Z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,K=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(E)[1]),U=K>=1):E.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),U=K>=2);let Y=null,nt={},Q=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Pt=new En().fromArray(Q),lt=new En().fromArray(wt);function z(xt,ae,kt,jt){let pe=new Uint8Array(4),ye=i.createTexture();i.bindTexture(xt,ye),i.texParameteri(xt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(xt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<kt;ke++)xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,jt,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ae+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ye}let pt={};pt[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(qr),Et(!1),Yt(qu),V(i.CULL_FACE),L(ts);function V(xt){h[xt]!==!0&&(i.enable(xt),h[xt]=!0)}function ut(xt){h[xt]!==!1&&(i.disable(xt),h[xt]=!1)}function Tt(xt,ae){return f[xt]!==ae?(i.bindFramebuffer(xt,ae),f[xt]=ae,xt===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),xt===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function I(xt,ae){let kt=d,jt=!1;if(xt){kt=u.get(ae),kt===void 0&&(kt=[],u.set(ae,kt));let pe=xt.textures;if(kt.length!==pe.length||kt[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,ke=pe.length;ye<ke;ye++)kt[ye]=i.COLOR_ATTACHMENT0+ye;kt.length=pe.length,jt=!0}}else kt[0]!==i.BACK&&(kt[0]=i.BACK,jt=!0);jt&&i.drawBuffers(kt)}function vt(xt){return p!==xt?(i.useProgram(xt),p=xt,!0):!1}let ft={[er]:i.FUNC_ADD,[Np]:i.FUNC_SUBTRACT,[Fp]:i.FUNC_REVERSE_SUBTRACT};ft[Bp]=i.MIN,ft[Op]=i.MAX;let dt={[kp]:i.ZERO,[zp]:i.ONE,[Hp]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[Yp]:i.SRC_ALPHA_SATURATE,[Xp]:i.DST_COLOR,[Gp]:i.DST_ALPHA,[Vp]:i.ONE_MINUS_SRC_COLOR,[Cc]:i.ONE_MINUS_SRC_ALPHA,[qp]:i.ONE_MINUS_DST_COLOR,[Wp]:i.ONE_MINUS_DST_ALPHA,[$p]:i.CONSTANT_COLOR,[Zp]:i.ONE_MINUS_CONSTANT_COLOR,[Jp]:i.CONSTANT_ALPHA,[Kp]:i.ONE_MINUS_CONSTANT_ALPHA};function L(xt,ae,kt,jt,pe,ye,ke,yn,Un,on){if(xt===ts){y===!0&&(ut(i.BLEND),y=!1);return}if(y===!1&&(V(i.BLEND),y=!0),xt!==Up){if(xt!==g||on!==w){if((m!==er||v!==er)&&(i.blendEquation(i.FUNC_ADD),m=er,v=er),on)switch(xt){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.ONE,i.ONE);break;case Yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",xt);break}else switch(xt){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $u:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",xt);break}b=null,M=null,F=null,T=null,R.set(0,0,0),D=0,g=xt,w=on}return}pe=pe||ae,ye=ye||kt,ke=ke||jt,(ae!==m||pe!==v)&&(i.blendEquationSeparate(ft[ae],ft[pe]),m=ae,v=pe),(kt!==b||jt!==M||ye!==F||ke!==T)&&(i.blendFuncSeparate(dt[kt],dt[jt],dt[ye],dt[ke]),b=kt,M=jt,F=ye,T=ke),(yn.equals(R)===!1||Un!==D)&&(i.blendColor(yn.r,yn.g,yn.b,Un),R.copy(yn),D=Un),g=xt,w=!1}function Ot(xt,ae){xt.side===dn?ut(i.CULL_FACE):V(i.CULL_FACE);let kt=xt.side===fi;ae&&(kt=!kt),Et(kt),xt.blending===Vr&&xt.transparent===!1?L(ts):L(xt.blending,xt.blendEquation,xt.blendSrc,xt.blendDst,xt.blendEquationAlpha,xt.blendSrcAlpha,xt.blendDstAlpha,xt.blendColor,xt.blendAlpha,xt.premultipliedAlpha),o.setFunc(xt.depthFunc),o.setTest(xt.depthTest),o.setMask(xt.depthWrite),r.setMask(xt.colorWrite);let jt=xt.stencilWrite;a.setTest(jt),jt&&(a.setMask(xt.stencilWriteMask),a.setFunc(xt.stencilFunc,xt.stencilRef,xt.stencilFuncMask),a.setOp(xt.stencilFail,xt.stencilZFail,xt.stencilZPass)),bt(xt.polygonOffset,xt.polygonOffsetFactor,xt.polygonOffsetUnits),xt.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(xt){_!==xt&&(xt?i.frontFace(i.CW):i.frontFace(i.CCW),_=xt)}function Yt(xt){xt!==Dp?(V(i.CULL_FACE),xt!==A&&(xt===qu?i.cullFace(i.BACK):xt===Lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),A=xt}function Ht(xt){xt!==$&&(U&&i.lineWidth(xt),$=xt)}function bt(xt,ae,kt){xt?(V(i.POLYGON_OFFSET_FILL),(k!==ae||Z!==kt)&&(i.polygonOffset(ae,kt),k=ae,Z=kt)):ut(i.POLYGON_OFFSET_FILL)}function Gt(xt){xt?V(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function C(xt){xt===void 0&&(xt=i.TEXTURE0+G-1),Y!==xt&&(i.activeTexture(xt),Y=xt)}function S(xt,ae,kt){kt===void 0&&(Y===null?kt=i.TEXTURE0+G-1:kt=Y);let jt=nt[kt];jt===void 0&&(jt={type:void 0,texture:void 0},nt[kt]=jt),(jt.type!==xt||jt.texture!==ae)&&(Y!==kt&&(i.activeTexture(kt),Y=kt),i.bindTexture(xt,ae||pt[xt]),jt.type=xt,jt.texture=ae)}function mt(){let xt=nt[Y];xt!==void 0&&xt.type!==void 0&&(i.bindTexture(xt.type,null),xt.type=void 0,xt.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(xt){console.error("THREE.WebGLState:",xt)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(xt){console.error("THREE.WebGLState:",xt)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(xt){console.error("THREE.WebGLState:",xt)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(xt){console.error("THREE.WebGLState:",xt)}}function Dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(xt){console.error("THREE.WebGLState:",xt)}}function Xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(xt){console.error("THREE.WebGLState:",xt)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(xt){console.error("THREE.WebGLState:",xt)}}function zt(){try{i.texStorage3D.apply(i,arguments)}catch(xt){console.error("THREE.WebGLState:",xt)}}function se(){try{i.texImage2D.apply(i,arguments)}catch(xt){console.error("THREE.WebGLState:",xt)}}function ie(){try{i.texImage3D.apply(i,arguments)}catch(xt){console.error("THREE.WebGLState:",xt)}}function ve(xt){Pt.equals(xt)===!1&&(i.scissor(xt.x,xt.y,xt.z,xt.w),Pt.copy(xt))}function oe(xt){lt.equals(xt)===!1&&(i.viewport(xt.x,xt.y,xt.z,xt.w),lt.copy(xt))}function Le(xt,ae){let kt=c.get(ae);kt===void 0&&(kt=new WeakMap,c.set(ae,kt));let jt=kt.get(xt);jt===void 0&&(jt=i.getUniformBlockIndex(ae,xt.name),kt.set(xt,jt))}function Ee(xt,ae){let jt=c.get(ae).get(xt);l.get(ae)!==jt&&(i.uniformBlockBinding(ae,jt,xt.__bindingPointIndex),l.set(ae,jt))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,nt={},f={},u=new WeakMap,d=[],p=null,y=!1,g=null,m=null,b=null,M=null,v=null,F=null,T=null,R=new be(0,0,0),D=0,w=!1,_=null,A=null,$=null,k=null,Z=null,Pt.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:ut,bindFramebuffer:Tt,drawBuffers:I,useProgram:vt,setBlending:L,setMaterial:Ot,setFlipSided:Et,setCullFace:Yt,setLineWidth:Ht,setPolygonOffset:bt,setScissorTest:Gt,activeTexture:C,bindTexture:S,unbindTexture:mt,compressedTexImage2D:j,compressedTexImage3D:yt,texImage2D:se,texImage3D:ie,updateUBOMapping:Le,uniformBlockBinding:Ee,texStorage2D:ee,texStorage3D:zt,texSubImage2D:ct,texSubImage3D:At,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Xt,scissor:ve,viewport:oe,reset:Be}}function Xf(i,t,e,n){let s=pv(n);switch(e){case dd:return i*t;case md:return i*t;case gd:return i*t*2;case ou:return i*t/s.components*s.byteLength;case au:return i*t/s.components*s.byteLength;case xd:return i*t*2/s.components*s.byteLength;case lu:return i*t*2/s.components*s.byteLength;case pd:return i*t*3/s.components*s.byteLength;case Xi:return i*t*4/s.components*s.byteLength;case cu:return i*t*4/s.components*s.byteLength;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:case Vc:return Math.max(i,16)*Math.max(t,8)/4;case kc:case Hc:return Math.max(i,8)*Math.max(t,8)/2;case Gc:case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qa:case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vd:case lh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ch:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pv(i){switch(i){case vs:case hd:return{byteLength:1,components:1};case qo:case ud:case ni:return{byteLength:2,components:1};case su:case ru:return{byteLength:2,components:4};case sr:case iu:case Qi:return{byteLength:4,components:1};case fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function mv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return d?new OffscreenCanvas(C,S):$o("canvas")}function y(C,S,mt){let j=1,yt=Gt(C);if((yt.width>mt||yt.height>mt)&&(j=mt/Math.max(yt.width,yt.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(j*yt.width),At=Math.floor(j*yt.height);f===void 0&&(f=p(ct,At));let Dt=S?p(ct,At):f;return Dt.width=ct,Dt.height=At,Dt.getContext("2d").drawImage(C,0,0,ct,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+ct+"x"+At+")."),Dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,S,mt,j,yt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ct=S;if(S===i.RED&&(mt===i.FLOAT&&(ct=i.R32F),mt===i.HALF_FLOAT&&(ct=i.R16F),mt===i.UNSIGNED_BYTE&&(ct=i.R8)),S===i.RED_INTEGER&&(mt===i.UNSIGNED_BYTE&&(ct=i.R8UI),mt===i.UNSIGNED_SHORT&&(ct=i.R16UI),mt===i.UNSIGNED_INT&&(ct=i.R32UI),mt===i.BYTE&&(ct=i.R8I),mt===i.SHORT&&(ct=i.R16I),mt===i.INT&&(ct=i.R32I)),S===i.RG&&(mt===i.FLOAT&&(ct=i.RG32F),mt===i.HALF_FLOAT&&(ct=i.RG16F),mt===i.UNSIGNED_BYTE&&(ct=i.RG8)),S===i.RG_INTEGER&&(mt===i.UNSIGNED_BYTE&&(ct=i.RG8UI),mt===i.UNSIGNED_SHORT&&(ct=i.RG16UI),mt===i.UNSIGNED_INT&&(ct=i.RG32UI),mt===i.BYTE&&(ct=i.RG8I),mt===i.SHORT&&(ct=i.RG16I),mt===i.INT&&(ct=i.RG32I)),S===i.RGB_INTEGER&&(mt===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),mt===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),mt===i.UNSIGNED_INT&&(ct=i.RGB32UI),mt===i.BYTE&&(ct=i.RGB8I),mt===i.SHORT&&(ct=i.RGB16I),mt===i.INT&&(ct=i.RGB32I)),S===i.RGBA_INTEGER&&(mt===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),mt===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),mt===i.UNSIGNED_INT&&(ct=i.RGBA32UI),mt===i.BYTE&&(ct=i.RGBA8I),mt===i.SHORT&&(ct=i.RGBA16I),mt===i.INT&&(ct=i.RGBA32I)),S===i.RGB&&mt===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),S===i.RGBA){let At=yt?Tl:en.getTransfer(j);mt===i.FLOAT&&(ct=i.RGBA32F),mt===i.HALF_FLOAT&&(ct=i.RGBA16F),mt===i.UNSIGNED_BYTE&&(ct=At===hn?i.SRGB8_ALPHA8:i.RGBA8),mt===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),mt===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function v(C,S){let mt;return C?S===null||S===sr||S===Zr?mt=i.DEPTH24_STENCIL8:S===Qi?mt=i.DEPTH32F_STENCIL8:S===qo&&(mt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===sr||S===Zr?mt=i.DEPTH_COMPONENT24:S===Qi?mt=i.DEPTH_COMPONENT32F:S===qo&&(mt=i.DEPTH_COMPONENT16),mt}function F(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==bi&&C.minFilter!==Pi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){let S=C.target;S.removeEventListener("dispose",T),D(S),S.isVideoTexture&&h.delete(S)}function R(C){let S=C.target;S.removeEventListener("dispose",R),_(S)}function D(C){let S=n.get(C);if(S.__webglInit===void 0)return;let mt=C.source,j=u.get(mt);if(j){let yt=j[S.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&w(C),Object.keys(j).length===0&&u.delete(mt)}n.remove(C)}function w(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let mt=C.source,j=u.get(mt);delete j[S.__cacheKey],o.memory.textures--}function _(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let yt=0;yt<S.__webglFramebuffer[j].length;yt++)i.deleteFramebuffer(S.__webglFramebuffer[j][yt]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let mt=C.textures;for(let j=0,yt=mt.length;j<yt;j++){let ct=n.get(mt[j]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(mt[j])}n.remove(C)}let A=0;function $(){A=0}function k(){let C=A;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),A+=1,C}function Z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function G(C,S){let mt=n.get(C);if(C.isVideoTexture&&Ht(C),C.isRenderTargetTexture===!1&&C.version>0&&mt.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(mt,C,S);return}}e.bindTexture(i.TEXTURE_2D,mt.__webglTexture,i.TEXTURE0+S)}function U(C,S){let mt=n.get(C);if(C.version>0&&mt.__version!==C.version){lt(mt,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,mt.__webglTexture,i.TEXTURE0+S)}function K(C,S){let mt=n.get(C);if(C.version>0&&mt.__version!==C.version){lt(mt,C,S);return}e.bindTexture(i.TEXTURE_3D,mt.__webglTexture,i.TEXTURE0+S)}function E(C,S){let mt=n.get(C);if(C.version>0&&mt.__version!==C.version){z(mt,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture,i.TEXTURE0+S)}let Y={[Bs]:i.REPEAT,[ir]:i.CLAMP_TO_EDGE,[Oc]:i.MIRRORED_REPEAT},nt={[bi]:i.NEAREST,[e0]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[Pi]:i.LINEAR,[Zl]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},Q={[s0]:i.NEVER,[h0]:i.ALWAYS,[r0]:i.LESS,[_d]:i.LEQUAL,[o0]:i.EQUAL,[c0]:i.GEQUAL,[a0]:i.GREATER,[l0]:i.NOTEQUAL};function wt(C,S){if(S.type===Qi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Pi||S.magFilter===Zl||S.magFilter===ya||S.magFilter===ms||S.minFilter===Pi||S.minFilter===Zl||S.minFilter===ya||S.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Y[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Y[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Y[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,nt[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,nt[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Q[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===bi||S.minFilter!==ya&&S.minFilter!==ms||S.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Pt(C,S){let mt=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));let j=S.source,yt=u.get(j);yt===void 0&&(yt={},u.set(j,yt));let ct=Z(S);if(ct!==C.__cacheKey){yt[ct]===void 0&&(yt[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,mt=!0),yt[ct].usedTimes++;let At=yt[C.__cacheKey];At!==void 0&&(yt[C.__cacheKey].usedTimes--,At.usedTimes===0&&w(S)),C.__cacheKey=ct,C.__webglTexture=yt[ct].texture}return mt}function lt(C,S,mt){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);let yt=Pt(C,S),ct=S.source;e.bindTexture(j,C.__webglTexture,i.TEXTURE0+mt);let At=n.get(ct);if(ct.version!==At.__version||yt===!0){e.activeTexture(i.TEXTURE0+mt);let Dt=en.getPrimaries(en.workingColorSpace),Xt=S.colorSpace===Ds?null:en.getPrimaries(S.colorSpace),ee=S.colorSpace===Ds||Dt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let zt=y(S.image,!1,s.maxTextureSize);zt=bt(S,zt);let se=r.convert(S.format,S.colorSpace),ie=r.convert(S.type),ve=M(S.internalFormat,se,ie,S.colorSpace,S.isVideoTexture);wt(j,S);let oe,Le=S.mipmaps,Ee=S.isVideoTexture!==!0,Be=At.__version===void 0||yt===!0,xt=ct.dataReady,ae=F(S,zt);if(S.isDepthTexture)ve=v(S.format===Jr,S.type),Be&&(Ee?e.texStorage2D(i.TEXTURE_2D,1,ve,zt.width,zt.height):e.texImage2D(i.TEXTURE_2D,0,ve,zt.width,zt.height,0,se,ie,null));else if(S.isDataTexture)if(Le.length>0){Ee&&Be&&e.texStorage2D(i.TEXTURE_2D,ae,ve,Le[0].width,Le[0].height);for(let kt=0,jt=Le.length;kt<jt;kt++)oe=Le[kt],Ee?xt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,oe.width,oe.height,se,ie,oe.data):e.texImage2D(i.TEXTURE_2D,kt,ve,oe.width,oe.height,0,se,ie,oe.data);S.generateMipmaps=!1}else Ee?(Be&&e.texStorage2D(i.TEXTURE_2D,ae,ve,zt.width,zt.height),xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt.width,zt.height,se,ie,zt.data)):e.texImage2D(i.TEXTURE_2D,0,ve,zt.width,zt.height,0,se,ie,zt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ee&&Be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,ve,Le[0].width,Le[0].height,zt.depth);for(let kt=0,jt=Le.length;kt<jt;kt++)if(oe=Le[kt],S.format!==Xi)if(se!==null)if(Ee){if(xt)if(S.layerUpdates.size>0){let pe=Xf(oe.width,oe.height,S.format,S.type);for(let ye of S.layerUpdates){let ke=oe.data.subarray(ye*pe/oe.data.BYTES_PER_ELEMENT,(ye+1)*pe/oe.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,ye,oe.width,oe.height,1,se,ke)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,oe.width,oe.height,zt.depth,se,oe.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,kt,ve,oe.width,oe.height,zt.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,oe.width,oe.height,zt.depth,se,ie,oe.data):e.texImage3D(i.TEXTURE_2D_ARRAY,kt,ve,oe.width,oe.height,zt.depth,0,se,ie,oe.data)}else{Ee&&Be&&e.texStorage2D(i.TEXTURE_2D,ae,ve,Le[0].width,Le[0].height);for(let kt=0,jt=Le.length;kt<jt;kt++)oe=Le[kt],S.format!==Xi?se!==null?Ee?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,kt,0,0,oe.width,oe.height,se,oe.data):e.compressedTexImage2D(i.TEXTURE_2D,kt,ve,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?xt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,oe.width,oe.height,se,ie,oe.data):e.texImage2D(i.TEXTURE_2D,kt,ve,oe.width,oe.height,0,se,ie,oe.data)}else if(S.isDataArrayTexture)if(Ee){if(Be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,ve,zt.width,zt.height,zt.depth),xt)if(S.layerUpdates.size>0){let kt=Xf(zt.width,zt.height,S.format,S.type);for(let jt of S.layerUpdates){let pe=zt.data.subarray(jt*kt/zt.data.BYTES_PER_ELEMENT,(jt+1)*kt/zt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,zt.width,zt.height,1,se,ie,pe)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,zt.width,zt.height,zt.depth,se,ie,zt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,zt.width,zt.height,zt.depth,0,se,ie,zt.data);else if(S.isData3DTexture)Ee?(Be&&e.texStorage3D(i.TEXTURE_3D,ae,ve,zt.width,zt.height,zt.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,zt.width,zt.height,zt.depth,se,ie,zt.data)):e.texImage3D(i.TEXTURE_3D,0,ve,zt.width,zt.height,zt.depth,0,se,ie,zt.data);else if(S.isFramebufferTexture){if(Be)if(Ee)e.texStorage2D(i.TEXTURE_2D,ae,ve,zt.width,zt.height);else{let kt=zt.width,jt=zt.height;for(let pe=0;pe<ae;pe++)e.texImage2D(i.TEXTURE_2D,pe,ve,kt,jt,0,se,ie,null),kt>>=1,jt>>=1}}else if(Le.length>0){if(Ee&&Be){let kt=Gt(Le[0]);e.texStorage2D(i.TEXTURE_2D,ae,ve,kt.width,kt.height)}for(let kt=0,jt=Le.length;kt<jt;kt++)oe=Le[kt],Ee?xt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,se,ie,oe):e.texImage2D(i.TEXTURE_2D,kt,ve,se,ie,oe);S.generateMipmaps=!1}else if(Ee){if(Be){let kt=Gt(zt);e.texStorage2D(i.TEXTURE_2D,ae,ve,kt.width,kt.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,se,ie,zt)}else e.texImage2D(i.TEXTURE_2D,0,ve,se,ie,zt);g(S)&&m(j),At.__version=ct.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function z(C,S,mt){if(S.image.length!==6)return;let j=Pt(C,S),yt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+mt);let ct=n.get(yt);if(yt.version!==ct.__version||j===!0){e.activeTexture(i.TEXTURE0+mt);let At=en.getPrimaries(en.workingColorSpace),Dt=S.colorSpace===Ds?null:en.getPrimaries(S.colorSpace),Xt=S.colorSpace===Ds||At===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let ee=S.isCompressedTexture||S.image[0].isCompressedTexture,zt=S.image[0]&&S.image[0].isDataTexture,se=[];for(let jt=0;jt<6;jt++)!ee&&!zt?se[jt]=y(S.image[jt],!0,s.maxCubemapSize):se[jt]=zt?S.image[jt].image:S.image[jt],se[jt]=bt(S,se[jt]);let ie=se[0],ve=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),Le=M(S.internalFormat,ve,oe,S.colorSpace),Ee=S.isVideoTexture!==!0,Be=ct.__version===void 0||j===!0,xt=yt.dataReady,ae=F(S,ie);wt(i.TEXTURE_CUBE_MAP,S);let kt;if(ee){Ee&&Be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Le,ie.width,ie.height);for(let jt=0;jt<6;jt++){kt=se[jt].mipmaps;for(let pe=0;pe<kt.length;pe++){let ye=kt[pe];S.format!==Xi?ve!==null?Ee?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe,0,0,ye.width,ye.height,ve,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe,Le,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe,0,0,ye.width,ye.height,ve,oe,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe,Le,ye.width,ye.height,0,ve,oe,ye.data)}}}else{if(kt=S.mipmaps,Ee&&Be){kt.length>0&&ae++;let jt=Gt(se[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Le,jt.width,jt.height)}for(let jt=0;jt<6;jt++)if(zt){Ee?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,se[jt].width,se[jt].height,ve,oe,se[jt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Le,se[jt].width,se[jt].height,0,ve,oe,se[jt].data);for(let pe=0;pe<kt.length;pe++){let ke=kt[pe].image[jt].image;Ee?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe+1,0,0,ke.width,ke.height,ve,oe,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe+1,Le,ke.width,ke.height,0,ve,oe,ke.data)}}else{Ee?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,ve,oe,se[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Le,ve,oe,se[jt]);for(let pe=0;pe<kt.length;pe++){let ye=kt[pe];Ee?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe+1,0,0,ve,oe,ye.image[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe+1,Le,ve,oe,ye.image[jt])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),ct.__version=yt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function pt(C,S,mt,j,yt,ct){let At=r.convert(mt.format,mt.colorSpace),Dt=r.convert(mt.type),Xt=M(mt.internalFormat,At,Dt,mt.colorSpace),ee=n.get(S),zt=n.get(mt);if(zt.__renderTarget=S,!ee.__hasExternalTextures){let se=Math.max(1,S.width>>ct),ie=Math.max(1,S.height>>ct);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,ct,Xt,se,ie,S.depth,0,At,Dt,null):e.texImage2D(yt,ct,Xt,se,ie,0,At,Dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,yt,zt.__webglTexture,0,Et(S)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,yt,zt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(C,S,mt){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let j=S.depthTexture,yt=j&&j.isDepthTexture?j.type:null,ct=v(S.stencilBuffer,yt),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=Et(S);Yt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,ct,S.width,S.height):mt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,C)}else{let j=S.textures;for(let yt=0;yt<j.length;yt++){let ct=j[yt],At=r.convert(ct.format,ct.colorSpace),Dt=r.convert(ct.type),Xt=M(ct.internalFormat,At,Dt,ct.colorSpace),ee=Et(S);mt&&Yt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Xt,S.width,S.height):Yt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Xt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let yt=j.__webglTexture,ct=Et(S);if(S.depthTexture.format===Gr)Yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(S.depthTexture.format===Jr)Yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Tt(C){let S=n.get(C),mt=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let yt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",yt)};j.addEventListener("dispose",yt),S.__depthDisposeCallback=yt}S.__boundDepthTexture=j}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(mt)throw new Error("target.depthTexture not supported in Cube render targets");ut(S.__webglFramebuffer,C)}else if(mt){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),V(S.__webglDepthbuffer[j],C,!1);else{let yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),V(S.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function I(C,S,mt){let j=n.get(C);S!==void 0&&pt(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),mt!==void 0&&Tt(C)}function vt(C){let S=C.texture,mt=n.get(C),j=n.get(S);C.addEventListener("dispose",R);let yt=C.textures,ct=C.isWebGLCubeRenderTarget===!0,At=yt.length>1;if(At||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,o.memory.textures++),ct){mt.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(S.mipmaps&&S.mipmaps.length>0){mt.__webglFramebuffer[Dt]=[];for(let Xt=0;Xt<S.mipmaps.length;Xt++)mt.__webglFramebuffer[Dt][Xt]=i.createFramebuffer()}else mt.__webglFramebuffer[Dt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){mt.__webglFramebuffer=[];for(let Dt=0;Dt<S.mipmaps.length;Dt++)mt.__webglFramebuffer[Dt]=i.createFramebuffer()}else mt.__webglFramebuffer=i.createFramebuffer();if(At)for(let Dt=0,Xt=yt.length;Dt<Xt;Dt++){let ee=n.get(yt[Dt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Yt(C)===!1){mt.__webglMultisampledFramebuffer=i.createFramebuffer(),mt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<yt.length;Dt++){let Xt=yt[Dt];mt.__webglColorRenderbuffer[Dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,mt.__webglColorRenderbuffer[Dt]);let ee=r.convert(Xt.format,Xt.colorSpace),zt=r.convert(Xt.type),se=M(Xt.internalFormat,ee,zt,Xt.colorSpace,C.isXRRenderTarget===!0),ie=Et(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[Dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(mt.__webglDepthRenderbuffer=i.createRenderbuffer(),V(mt.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),wt(i.TEXTURE_CUBE_MAP,S);for(let Dt=0;Dt<6;Dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Xt=0;Xt<S.mipmaps.length;Xt++)pt(mt.__webglFramebuffer[Dt][Xt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Xt);else pt(mt.__webglFramebuffer[Dt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let Dt=0,Xt=yt.length;Dt<Xt;Dt++){let ee=yt[Dt],zt=n.get(ee);e.bindTexture(i.TEXTURE_2D,zt.__webglTexture),wt(i.TEXTURE_2D,ee),pt(mt.__webglFramebuffer,C,ee,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,0),g(ee)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Dt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Dt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,j.__webglTexture),wt(Dt,S),S.mipmaps&&S.mipmaps.length>0)for(let Xt=0;Xt<S.mipmaps.length;Xt++)pt(mt.__webglFramebuffer[Xt],C,S,i.COLOR_ATTACHMENT0,Dt,Xt);else pt(mt.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,Dt,0);g(S)&&m(Dt),e.unbindTexture()}C.depthBuffer&&Tt(C)}function ft(C){let S=C.textures;for(let mt=0,j=S.length;mt<j;mt++){let yt=S[mt];if(g(yt)){let ct=b(C),At=n.get(yt).__webglTexture;e.bindTexture(ct,At),m(ct),e.unbindTexture()}}}let dt=[],L=[];function Ot(C){if(C.samples>0){if(Yt(C)===!1){let S=C.textures,mt=C.width,j=C.height,yt=i.COLOR_BUFFER_BIT,ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(C),Dt=S.length>1;if(Dt)for(let Xt=0;Xt<S.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Xt=0;Xt<S.length;Xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Xt]);let ee=n.get(S[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,mt,j,0,0,mt,j,yt,i.NEAREST),l===!0&&(dt.length=0,L.length=0,dt.push(i.COLOR_ATTACHMENT0+Xt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(dt.push(ct),L.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Dt)for(let Xt=0;Xt<S.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Xt]);let ee=n.get(S[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Et(C){return Math.min(s.maxSamples,C.samples)}function Yt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function bt(C,S){let mt=C.colorSpace,j=C.format,yt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||mt!==ao&&mt!==Ds&&(en.getTransfer(mt)===hn?(j!==Xi||yt!==vs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",mt)),S}function Gt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=$,this.setTexture2D=G,this.setTexture2DArray=U,this.setTexture3D=K,this.setTextureCube=E,this.rebindTextures=I,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Yt}function gv(i,t){function e(n,s=Ds){let r,o=en.getTransfer(s);if(n===vs)return i.UNSIGNED_BYTE;if(n===su)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ru)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hd)return i.BYTE;if(n===ud)return i.SHORT;if(n===qo)return i.UNSIGNED_SHORT;if(n===iu)return i.INT;if(n===sr)return i.UNSIGNED_INT;if(n===Qi)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===dd)return i.ALPHA;if(n===pd)return i.RGB;if(n===Xi)return i.RGBA;if(n===md)return i.LUMINANCE;if(n===gd)return i.LUMINANCE_ALPHA;if(n===Gr)return i.DEPTH_COMPONENT;if(n===Jr)return i.DEPTH_STENCIL;if(n===ou)return i.RED;if(n===au)return i.RED_INTEGER;if(n===xd)return i.RG;if(n===lu)return i.RG_INTEGER;if(n===cu)return i.RGBA_INTEGER;if(n===Za||n===Ja||n===Ka||n===ja)if(o===hn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===zc||n===Hc||n===Vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Wc)return o===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qc||n===Yc||n===$c||n===Zc||n===Jc||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===th)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ih)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===oh||n===ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return o===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vd||n===lh||n===ch||n===hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Eh=class extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_n=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xv={type:"move"},Vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ht,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ht),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ht,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ht),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Os{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,y=new Th,g=e.getContextAttributes(),m=null,b=null,M=[],v=[],F=new Kt,T=null,R=new ai;R.viewport=new En;let D=new ai;D.viewport=new En;let w=[R,D],_=new Eh,A=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let z=M[lt];return z===void 0&&(z=new Vo,M[lt]=z),z.getTargetRaySpace()},this.getControllerGrip=function(lt){let z=M[lt];return z===void 0&&(z=new Vo,M[lt]=z),z.getGripSpace()},this.getHand=function(lt){let z=M[lt];return z===void 0&&(z=new Vo,M[lt]=z),z.getHandSpace()};function k(lt){let z=v.indexOf(lt.inputSource);if(z===-1)return;let pt=M[z];pt!==void 0&&(pt.update(lt.inputSource,lt.frame,c||o),pt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function Z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",G);for(let lt=0;lt<M.length;lt++){let z=v[lt];z!==null&&(v[lt]=null,M[lt].disconnect(z))}A=null,$=null,y.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,b=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let z={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Xi,type:vs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let z=null,pt=null,V=null;g.depth&&(V=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=g.stencil?Jr:Gr,pt=g.stencil?Zr:sr);let ut={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Rn(u.textureWidth,u.textureHeight,{format:Xi,type:vs,depthTexture:new al(u.textureWidth,u.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function G(lt){for(let z=0;z<lt.removed.length;z++){let pt=lt.removed[z],V=v.indexOf(pt);V>=0&&(v[V]=null,M[V].disconnect(pt))}for(let z=0;z<lt.added.length;z++){let pt=lt.added[z],V=v.indexOf(pt);if(V===-1){for(let Tt=0;Tt<M.length;Tt++)if(Tt>=v.length){v.push(pt),V=Tt;break}else if(v[Tt]===null){v[Tt]=pt,V=Tt;break}if(V===-1)break}let ut=M[V];ut&&ut.connect(pt)}}let U=new ht,K=new ht;function E(lt,z,pt){U.setFromMatrixPosition(z.matrixWorld),K.setFromMatrixPosition(pt.matrixWorld);let V=U.distanceTo(K),ut=z.projectionMatrix.elements,Tt=pt.projectionMatrix.elements,I=ut[14]/(ut[10]-1),vt=ut[14]/(ut[10]+1),ft=(ut[9]+1)/ut[5],dt=(ut[9]-1)/ut[5],L=(ut[8]-1)/ut[0],Ot=(Tt[8]+1)/Tt[0],Et=I*L,Yt=I*Ot,Ht=V/(-L+Ot),bt=Ht*-L;if(z.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(bt),lt.translateZ(Ht),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),ut[10]===-1)lt.projectionMatrix.copy(z.projectionMatrix),lt.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Gt=I+Ht,C=vt+Ht,S=Et-bt,mt=Yt+(V-bt),j=ft*vt/C*Gt,yt=dt*vt/C*Gt;lt.projectionMatrix.makePerspective(S,mt,j,yt,Gt,C),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function Y(lt,z){z===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(z.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let z=lt.near,pt=lt.far;y.texture!==null&&(y.depthNear>0&&(z=y.depthNear),y.depthFar>0&&(pt=y.depthFar)),_.near=D.near=R.near=z,_.far=D.far=R.far=pt,(A!==_.near||$!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,$=_.far),R.layers.mask=lt.layers.mask|2,D.layers.mask=lt.layers.mask|4,_.layers.mask=R.layers.mask|D.layers.mask;let V=lt.parent,ut=_.cameras;Y(_,V);for(let Tt=0;Tt<ut.length;Tt++)Y(ut[Tt],V);ut.length===2?E(_,R,D):_.projectionMatrix.copy(R.projectionMatrix),nt(lt,_,V)};function nt(lt,z,pt){pt===null?lt.matrix.copy(z.matrixWorld):(lt.matrix.copy(pt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(z.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(z.projectionMatrix),lt.projectionMatrixInverse.copy(z.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Yo*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(lt){l=lt,u!==null&&(u.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let Q=null;function wt(lt,z){if(h=z.getViewerPose(c||o),p=z,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let V=!1;pt.length!==_.cameras.length&&(_.cameras.length=0,V=!0);for(let Tt=0;Tt<pt.length;Tt++){let I=pt[Tt],vt=null;if(d!==null)vt=d.getViewport(I);else{let dt=f.getViewSubImage(u,I);vt=dt.viewport,Tt===0&&(t.setRenderTargetTextures(b,dt.colorTexture,u.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(b))}let ft=w[Tt];ft===void 0&&(ft=new ai,ft.layers.enable(Tt),ft.viewport=new En,w[Tt]=ft),ft.matrix.fromArray(I.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(I.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(vt.x,vt.y,vt.width,vt.height),Tt===0&&(_.matrix.copy(ft.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),V===!0&&_.cameras.push(ft)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")){let Tt=f.getDepthInformation(pt[0]);Tt&&Tt.isValid&&Tt.texture&&y.init(t,Tt,s.renderState)}}for(let pt=0;pt<M.length;pt++){let V=v[pt],ut=M[pt];V!==null&&ut!==void 0&&ut.update(V,z,c||o)}Q&&Q(lt,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),p=null}let Pt=new Ed;Pt.setAnimationLoop(wt),this.setAnimationLoop=function(lt){Q=lt},this.dispose=function(){}}},Qs=new is,_v=new Ze;function Mv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Sd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),M=b.envMap,v=b.envMapRotation;M&&(g.envMap.value=M,Qs.copy(v),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),g.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(Qs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let v=M.program;n.uniformBlockBinding(b,v)}function c(b,M){let v=s[b.id];v===void 0&&(p(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));let F=M.program;n.updateUBOMapping(b,F);let T=t.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function h(b){let M=f();b.__bindingPointIndex=M;let v=i.createBuffer(),F=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,F,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],v=b.uniforms,F=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,R=v.length;T<R;T++){let D=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,_=D.length;w<_;w++){let A=D[w];if(d(A,T,w,F)===!0){let $=A.__offset,k=Array.isArray(A.value)?A.value:[A.value],Z=0;for(let G=0;G<k.length;G++){let U=k[G],K=y(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,$+Z,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,Z),Z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,v,F){let T=b.value,R=M+"_"+v;if(F[R]===void 0)return typeof T=="number"||typeof T=="boolean"?F[R]=T:F[R]=T.clone(),!0;{let D=F[R];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return F[R]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function p(b){let M=b.uniforms,v=0,F=16;for(let R=0,D=M.length;R<D;R++){let w=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,A=w.length;_<A;_++){let $=w[_],k=Array.isArray($.value)?$.value:[$.value];for(let Z=0,G=k.length;Z<G;Z++){let U=k[Z],K=y(U),E=v%F,Y=E%K.boundary,nt=E+Y;v+=Y,nt!==0&&F-nt<K.storage&&(v+=F-nt),$.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=v,v+=K.storage}}}let T=v%F;return T>0&&(v+=F-T),b.__size=v,b.__cache={},this}function y(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ll=class{constructor(t={}){let{canvas:e=A0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=Ii,this.toneMappingExposure=1;let v=this,F=!1,T=0,R=0,D=null,w=-1,_=null,A=new En,$=new En,k=null,Z=new be(0),G=0,U=e.width,K=e.height,E=1,Y=null,nt=null,Q=new En(0,0,U,K),wt=new En(0,0,U,K),Pt=!1,lt=new rr,z=!1,pt=!1,V=new Ze,ut=new Ze,Tt=new ht,I=new En,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function dt(){return D===null?E:1}let L=n;function Ot(N,Mt){return e.getContext(N,Mt)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",ye,!1),L===null){let Mt="webgl2";if(L=Ot(Mt,N),L===null)throw Ot(Mt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Et,Yt,Ht,bt,Gt,C,S,mt,j,yt,ct,At,Dt,Xt,ee,zt,se,ie,ve,oe,Le,Ee,Be,xt;function ae(){Et=new Ox(L),Et.init(),Ee=new gv(L,Et),Yt=new Dx(L,Et,t,Ee),Ht=new dv(L,Et),Yt.reverseDepthBuffer&&u&&Ht.buffers.depth.setReversed(!0),bt=new Hx(L),Gt=new tv,C=new mv(L,Et,Ht,Gt,Yt,Ee,bt),S=new Ux(v),mt=new Bx(v),j=new $0(L),Be=new Px(L,j),yt=new kx(L,j,bt,Be),ct=new Gx(L,yt,j,bt),ve=new Vx(L,Yt,C),zt=new Lx(Gt),At=new Q1(v,S,mt,Et,Yt,Be,zt),Dt=new Mv(v,Gt),Xt=new nv,ee=new lv(Et),ie=new Cx(v,S,mt,Ht,ct,d,l),se=new uv(v,ct,Yt),xt=new bv(L,bt,Yt,Ht),oe=new Ix(L,Et,bt),Le=new zx(L,Et,bt),bt.programs=At.programs,v.capabilities=Yt,v.extensions=Et,v.properties=Gt,v.renderLists=Xt,v.shadowMap=se,v.state=Ht,v.info=bt}ae();let kt=new Ah(v,L);this.xr=kt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let N=Et.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Et.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(N){N!==void 0&&(E=N,this.setSize(U,K,!1))},this.getSize=function(N){return N.set(U,K)},this.setSize=function(N,Mt,Bt=!0){if(kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=N,K=Mt,e.width=Math.floor(N*E),e.height=Math.floor(Mt*E),Bt===!0&&(e.style.width=N+"px",e.style.height=Mt+"px"),this.setViewport(0,0,N,Mt)},this.getDrawingBufferSize=function(N){return N.set(U*E,K*E).floor()},this.setDrawingBufferSize=function(N,Mt,Bt){U=N,K=Mt,E=Bt,e.width=Math.floor(N*Bt),e.height=Math.floor(Mt*Bt),this.setViewport(0,0,N,Mt)},this.getCurrentViewport=function(N){return N.copy(A)},this.getViewport=function(N){return N.copy(Q)},this.setViewport=function(N,Mt,Bt,Lt){N.isVector4?Q.set(N.x,N.y,N.z,N.w):Q.set(N,Mt,Bt,Lt),Ht.viewport(A.copy(Q).multiplyScalar(E).round())},this.getScissor=function(N){return N.copy(wt)},this.setScissor=function(N,Mt,Bt,Lt){N.isVector4?wt.set(N.x,N.y,N.z,N.w):wt.set(N,Mt,Bt,Lt),Ht.scissor($.copy(wt).multiplyScalar(E).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(N){Ht.setScissorTest(Pt=N)},this.setOpaqueSort=function(N){Y=N},this.setTransparentSort=function(N){nt=N},this.getClearColor=function(N){return N.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(N=!0,Mt=!0,Bt=!0){let Lt=0;if(N){let _t=!1;if(D!==null){let re=D.texture.format;_t=re===cu||re===lu||re===au}if(_t){let re=D.texture.type,xe=re===vs||re===sr||re===qo||re===Zr||re===su||re===ru,Te=ie.getClearColor(),Ae=ie.getClearAlpha(),Oe=Te.r,Ge=Te.g,Re=Te.b;xe?(p[0]=Oe,p[1]=Ge,p[2]=Re,p[3]=Ae,L.clearBufferuiv(L.COLOR,0,p)):(y[0]=Oe,y[1]=Ge,y[2]=Re,y[3]=Ae,L.clearBufferiv(L.COLOR,0,y))}else Lt|=L.COLOR_BUFFER_BIT}Mt&&(Lt|=L.DEPTH_BUFFER_BIT),Bt&&(Lt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",ye,!1),Xt.dispose(),ee.dispose(),Gt.dispose(),S.dispose(),mt.dispose(),ct.dispose(),Be.dispose(),xt.dispose(),At.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",So),kt.removeEventListener("sessionend",da),Ki.stop()};function jt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let N=bt.autoReset,Mt=se.enabled,Bt=se.autoUpdate,Lt=se.needsUpdate,_t=se.type;ae(),bt.autoReset=N,se.enabled=Mt,se.autoUpdate=Bt,se.needsUpdate=Lt,se.type=_t}function ye(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ke(N){let Mt=N.target;Mt.removeEventListener("dispose",ke),yn(Mt)}function yn(N){Un(N),Gt.remove(N)}function Un(N){let Mt=Gt.get(N).programs;Mt!==void 0&&(Mt.forEach(function(Bt){At.releaseProgram(Bt)}),N.isShaderMaterial&&At.releaseShaderCache(N))}this.renderBufferDirect=function(N,Mt,Bt,Lt,_t,re){Mt===null&&(Mt=vt);let xe=_t.isMesh&&_t.matrixWorld.determinant()<0,Te=ga(N,Mt,Bt,Lt,_t);Ht.setMaterial(Lt,xe);let Ae=Bt.index,Oe=1;if(Lt.wireframe===!0){if(Ae=yt.getWireframeAttribute(Bt),Ae===void 0)return;Oe=2}let Ge=Bt.drawRange,Re=Bt.attributes.position,Qe=Ge.start*Oe,an=(Ge.start+Ge.count)*Oe;re!==null&&(Qe=Math.max(Qe,re.start*Oe),an=Math.min(an,(re.start+re.count)*Oe)),Ae!==null?(Qe=Math.max(Qe,0),an=Math.min(an,Ae.count)):Re!=null&&(Qe=Math.max(Qe,0),an=Math.min(an,Re.count));let mn=an-Qe;if(mn<0||mn===1/0)return;Be.setup(_t,Lt,Te,Bt,Ae);let Mn,qe=oe;if(Ae!==null&&(Mn=j.get(Ae),qe=Le,qe.setIndex(Mn)),_t.isMesh)Lt.wireframe===!0?(Ht.setLineWidth(Lt.wireframeLinewidth*dt()),qe.setMode(L.LINES)):qe.setMode(L.TRIANGLES);else if(_t.isLine){let Ce=Lt.linewidth;Ce===void 0&&(Ce=1),Ht.setLineWidth(Ce*dt()),_t.isLineSegments?qe.setMode(L.LINES):_t.isLineLoop?qe.setMode(L.LINE_LOOP):qe.setMode(L.LINE_STRIP)}else _t.isPoints?qe.setMode(L.POINTS):_t.isSprite&&qe.setMode(L.TRIANGLES);if(_t.isBatchedMesh)if(_t._multiDrawInstances!==null)qe.renderMultiDrawInstances(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount,_t._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))qe.renderMultiDraw(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount);else{let Ce=_t._multiDrawStarts,Ei=_t._multiDrawCounts,sn=_t._multiDrawCount,hi=Ae?j.get(Ae).bytesPerElement:1,as=Gt.get(Lt).currentProgram.getUniforms();for(let Qn=0;Qn<sn;Qn++)as.setValue(L,"_gl_DrawID",Qn),qe.render(Ce[Qn]/hi,Ei[Qn])}else if(_t.isInstancedMesh)qe.renderInstances(Qe,mn,_t.count);else if(Bt.isInstancedBufferGeometry){let Ce=Bt._maxInstanceCount!==void 0?Bt._maxInstanceCount:1/0,Ei=Math.min(Bt.instanceCount,Ce);qe.renderInstances(Qe,mn,Ei)}else qe.render(Qe,mn)};function on(N,Mt,Bt){N.transparent===!0&&N.side===dn&&N.forceSinglePass===!1?(N.side=fi,N.needsUpdate=!0,vr(N,Mt,Bt),N.side=Ns,N.needsUpdate=!0,vr(N,Mt,Bt),N.side=dn):vr(N,Mt,Bt)}this.compile=function(N,Mt,Bt=null){Bt===null&&(Bt=N),m=ee.get(Bt),m.init(Mt),M.push(m),Bt.traverseVisible(function(_t){_t.isLight&&_t.layers.test(Mt.layers)&&(m.pushLight(_t),_t.castShadow&&m.pushShadow(_t))}),N!==Bt&&N.traverseVisible(function(_t){_t.isLight&&_t.layers.test(Mt.layers)&&(m.pushLight(_t),_t.castShadow&&m.pushShadow(_t))}),m.setupLights();let Lt=new Set;return N.traverse(function(_t){if(!(_t.isMesh||_t.isPoints||_t.isLine||_t.isSprite))return;let re=_t.material;if(re)if(Array.isArray(re))for(let xe=0;xe<re.length;xe++){let Te=re[xe];on(Te,Bt,_t),Lt.add(Te)}else on(re,Bt,_t),Lt.add(re)}),M.pop(),m=null,Lt},this.compileAsync=function(N,Mt,Bt=null){let Lt=this.compile(N,Mt,Bt);return new Promise(_t=>{function re(){if(Lt.forEach(function(xe){Gt.get(xe).currentProgram.isReady()&&Lt.delete(xe)}),Lt.size===0){_t(N);return}setTimeout(re,10)}Et.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Kn=null;function ci(N){Kn&&Kn(N)}function So(){Ki.stop()}function da(){Ki.start()}let Ki=new Ed;Ki.setAnimationLoop(ci),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(N){Kn=N,kt.setAnimationLoop(N),N===null?Ki.stop():Ki.start()},kt.addEventListener("sessionstart",So),kt.addEventListener("sessionend",da),this.render=function(N,Mt){if(Mt!==void 0&&Mt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Mt.parent===null&&Mt.matrixWorldAutoUpdate===!0&&Mt.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(Mt),Mt=kt.getCamera()),N.isScene===!0&&N.onBeforeRender(v,N,Mt,D),m=ee.get(N,M.length),m.init(Mt),M.push(m),ut.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse),lt.setFromProjectionMatrix(ut),pt=this.localClippingEnabled,z=zt.init(this.clippingPlanes,pt),g=Xt.get(N,b.length),g.init(),b.push(g),kt.enabled===!0&&kt.isPresenting===!0){let re=v.xr.getDepthSensingMesh();re!==null&&Ss(re,Mt,-1/0,v.sortObjects)}Ss(N,Mt,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Y,nt),ft=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,ft&&ie.addToRenderList(g,N),this.info.render.frame++,z===!0&&zt.beginShadows();let Bt=m.state.shadowsArray;se.render(Bt,N,Mt),z===!0&&zt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Lt=g.opaque,_t=g.transmissive;if(m.setupLights(),Mt.isArrayCamera){let re=Mt.cameras;if(_t.length>0)for(let xe=0,Te=re.length;xe<Te;xe++){let Ae=re[xe];xr(Lt,_t,N,Ae)}ft&&ie.render(N);for(let xe=0,Te=re.length;xe<Te;xe++){let Ae=re[xe];pa(g,N,Ae,Ae.viewport)}}else _t.length>0&&xr(Lt,_t,N,Mt),ft&&ie.render(N),pa(g,N,Mt);D!==null&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),N.isScene===!0&&N.onAfterRender(v,N,Mt),Be.resetDefaultState(),w=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],z===!0&&zt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ss(N,Mt,Bt,Lt){if(N.visible===!1)return;if(N.layers.test(Mt.layers)){if(N.isGroup)Bt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Mt);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||lt.intersectsSprite(N)){Lt&&I.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ut);let xe=ct.update(N),Te=N.material;Te.visible&&g.push(N,xe,Te,Bt,I.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||lt.intersectsObject(N))){let xe=ct.update(N),Te=N.material;if(Lt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),I.copy(N.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),I.copy(xe.boundingSphere.center)),I.applyMatrix4(N.matrixWorld).applyMatrix4(ut)),Array.isArray(Te)){let Ae=xe.groups;for(let Oe=0,Ge=Ae.length;Oe<Ge;Oe++){let Re=Ae[Oe],Qe=Te[Re.materialIndex];Qe&&Qe.visible&&g.push(N,xe,Qe,Bt,I.z,Re)}}else Te.visible&&g.push(N,xe,Te,Bt,I.z,null)}}let re=N.children;for(let xe=0,Te=re.length;xe<Te;xe++)Ss(re[xe],Mt,Bt,Lt)}function pa(N,Mt,Bt,Lt){let _t=N.opaque,re=N.transmissive,xe=N.transparent;m.setupLightsView(Bt),z===!0&&zt.setGlobalState(v.clippingPlanes,Bt),Lt&&Ht.viewport(A.copy(Lt)),_t.length>0&&jn(_t,Mt,Bt),re.length>0&&jn(re,Mt,Bt),xe.length>0&&jn(xe,Mt,Bt),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function xr(N,Mt,Bt,Lt){if((Bt.isScene===!0?Bt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Lt.id]===void 0&&(m.state.transmissionRenderTarget[Lt.id]=new Rn(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?ni:vs,minFilter:ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:en.workingColorSpace}));let re=m.state.transmissionRenderTarget[Lt.id],xe=Lt.viewport||A;re.setSize(xe.z,xe.w);let Te=v.getRenderTarget();v.setRenderTarget(re),v.getClearColor(Z),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),ft&&ie.render(Bt);let Ae=v.toneMapping;v.toneMapping=Ii;let Oe=Lt.viewport;if(Lt.viewport!==void 0&&(Lt.viewport=void 0),m.setupLightsView(Lt),z===!0&&zt.setGlobalState(v.clippingPlanes,Lt),jn(N,Bt,Lt),C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Re=0,Qe=Mt.length;Re<Qe;Re++){let an=Mt[Re],mn=an.object,Mn=an.geometry,qe=an.material,Ce=an.group;if(qe.side===dn&&mn.layers.test(Lt.layers)){let Ei=qe.side;qe.side=fi,qe.needsUpdate=!0,Eo(mn,Bt,Lt,Mn,qe,Ce),qe.side=Ei,qe.needsUpdate=!0,Ge=!0}}Ge===!0&&(C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re))}v.setRenderTarget(Te),v.setClearColor(Z,G),Oe!==void 0&&(Lt.viewport=Oe),v.toneMapping=Ae}function jn(N,Mt,Bt){let Lt=Mt.isScene===!0?Mt.overrideMaterial:null;for(let _t=0,re=N.length;_t<re;_t++){let xe=N[_t],Te=xe.object,Ae=xe.geometry,Oe=Lt===null?xe.material:Lt,Ge=xe.group;Te.layers.test(Bt.layers)&&Eo(Te,Mt,Bt,Ae,Oe,Ge)}}function Eo(N,Mt,Bt,Lt,_t,re){N.onBeforeRender(v,Mt,Bt,Lt,_t,re),N.modelViewMatrix.multiplyMatrices(Bt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),_t.onBeforeRender(v,Mt,Bt,Lt,N,re),_t.transparent===!0&&_t.side===dn&&_t.forceSinglePass===!1?(_t.side=fi,_t.needsUpdate=!0,v.renderBufferDirect(Bt,Mt,Lt,_t,N,re),_t.side=Ns,_t.needsUpdate=!0,v.renderBufferDirect(Bt,Mt,Lt,_t,N,re),_t.side=dn):v.renderBufferDirect(Bt,Mt,Lt,_t,N,re),N.onAfterRender(v,Mt,Bt,Lt,_t,re)}function vr(N,Mt,Bt){Mt.isScene!==!0&&(Mt=vt);let Lt=Gt.get(N),_t=m.state.lights,re=m.state.shadowsArray,xe=_t.state.version,Te=At.getParameters(N,_t.state,re,Mt,Bt),Ae=At.getProgramCacheKey(Te),Oe=Lt.programs;Lt.environment=N.isMeshStandardMaterial?Mt.environment:null,Lt.fog=Mt.fog,Lt.envMap=(N.isMeshStandardMaterial?mt:S).get(N.envMap||Lt.environment),Lt.envMapRotation=Lt.environment!==null&&N.envMap===null?Mt.environmentRotation:N.envMapRotation,Oe===void 0&&(N.addEventListener("dispose",ke),Oe=new Map,Lt.programs=Oe);let Ge=Oe.get(Ae);if(Ge!==void 0){if(Lt.currentProgram===Ge&&Lt.lightsStateVersion===xe)return To(N,Te),Ge}else Te.uniforms=At.getUniforms(N),N.onBeforeCompile(Te,v),Ge=At.acquireProgram(Te,Ae),Oe.set(Ae,Ge),Lt.uniforms=Te.uniforms;let Re=Lt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Re.clippingPlanes=zt.uniform),To(N,Te),Lt.needsLights=va(N),Lt.lightsStateVersion=xe,Lt.needsLights&&(Re.ambientLightColor.value=_t.state.ambient,Re.lightProbe.value=_t.state.probe,Re.directionalLights.value=_t.state.directional,Re.directionalLightShadows.value=_t.state.directionalShadow,Re.spotLights.value=_t.state.spot,Re.spotLightShadows.value=_t.state.spotShadow,Re.rectAreaLights.value=_t.state.rectArea,Re.ltc_1.value=_t.state.rectAreaLTC1,Re.ltc_2.value=_t.state.rectAreaLTC2,Re.pointLights.value=_t.state.point,Re.pointLightShadows.value=_t.state.pointShadow,Re.hemisphereLights.value=_t.state.hemi,Re.directionalShadowMap.value=_t.state.directionalShadowMap,Re.directionalShadowMatrix.value=_t.state.directionalShadowMatrix,Re.spotShadowMap.value=_t.state.spotShadowMap,Re.spotLightMatrix.value=_t.state.spotLightMatrix,Re.spotLightMap.value=_t.state.spotLightMap,Re.pointShadowMap.value=_t.state.pointShadowMap,Re.pointShadowMatrix.value=_t.state.pointShadowMatrix),Lt.currentProgram=Ge,Lt.uniformsList=null,Ge}function ma(N){if(N.uniformsList===null){let Mt=N.currentProgram.getUniforms();N.uniformsList=Xr.seqWithValue(Mt.seq,N.uniforms)}return N.uniformsList}function To(N,Mt){let Bt=Gt.get(N);Bt.outputColorSpace=Mt.outputColorSpace,Bt.batching=Mt.batching,Bt.batchingColor=Mt.batchingColor,Bt.instancing=Mt.instancing,Bt.instancingColor=Mt.instancingColor,Bt.instancingMorph=Mt.instancingMorph,Bt.skinning=Mt.skinning,Bt.morphTargets=Mt.morphTargets,Bt.morphNormals=Mt.morphNormals,Bt.morphColors=Mt.morphColors,Bt.morphTargetsCount=Mt.morphTargetsCount,Bt.numClippingPlanes=Mt.numClippingPlanes,Bt.numIntersection=Mt.numClipIntersection,Bt.vertexAlphas=Mt.vertexAlphas,Bt.vertexTangents=Mt.vertexTangents,Bt.toneMapping=Mt.toneMapping}function ga(N,Mt,Bt,Lt,_t){Mt.isScene!==!0&&(Mt=vt),C.resetTextureUnits();let re=Mt.fog,xe=Lt.isMeshStandardMaterial?Mt.environment:null,Te=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ao,Ae=(Lt.isMeshStandardMaterial?mt:S).get(Lt.envMap||xe),Oe=Lt.vertexColors===!0&&!!Bt.attributes.color&&Bt.attributes.color.itemSize===4,Ge=!!Bt.attributes.tangent&&(!!Lt.normalMap||Lt.anisotropy>0),Re=!!Bt.morphAttributes.position,Qe=!!Bt.morphAttributes.normal,an=!!Bt.morphAttributes.color,mn=Ii;Lt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(mn=v.toneMapping);let Mn=Bt.morphAttributes.position||Bt.morphAttributes.normal||Bt.morphAttributes.color,qe=Mn!==void 0?Mn.length:0,Ce=Gt.get(Lt),Ei=m.state.lights;if(z===!0&&(pt===!0||N!==_)){let Nn=N===_&&Lt.id===w;zt.setState(Lt,N,Nn)}let sn=!1;Lt.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Ei.state.version||Ce.outputColorSpace!==Te||_t.isBatchedMesh&&Ce.batching===!1||!_t.isBatchedMesh&&Ce.batching===!0||_t.isBatchedMesh&&Ce.batchingColor===!0&&_t.colorTexture===null||_t.isBatchedMesh&&Ce.batchingColor===!1&&_t.colorTexture!==null||_t.isInstancedMesh&&Ce.instancing===!1||!_t.isInstancedMesh&&Ce.instancing===!0||_t.isSkinnedMesh&&Ce.skinning===!1||!_t.isSkinnedMesh&&Ce.skinning===!0||_t.isInstancedMesh&&Ce.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&Ce.instancingColor===!1&&_t.instanceColor!==null||_t.isInstancedMesh&&Ce.instancingMorph===!0&&_t.morphTexture===null||_t.isInstancedMesh&&Ce.instancingMorph===!1&&_t.morphTexture!==null||Ce.envMap!==Ae||Lt.fog===!0&&Ce.fog!==re||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==zt.numPlanes||Ce.numIntersection!==zt.numIntersection)||Ce.vertexAlphas!==Oe||Ce.vertexTangents!==Ge||Ce.morphTargets!==Re||Ce.morphNormals!==Qe||Ce.morphColors!==an||Ce.toneMapping!==mn||Ce.morphTargetsCount!==qe)&&(sn=!0):(sn=!0,Ce.__version=Lt.version);let hi=Ce.currentProgram;sn===!0&&(hi=vr(Lt,Mt,_t));let as=!1,Qn=!1,Ys=!1,Ke=hi.getUniforms(),$n=Ce.uniforms;if(Ht.useProgram(hi.program)&&(as=!0,Qn=!0,Ys=!0),Lt.id!==w&&(w=Lt.id,Qn=!0),as||_!==N){Ht.buffers.depth.getReversed()?(V.copy(N.projectionMatrix),C0(V),P0(V),Ke.setValue(L,"projectionMatrix",V)):Ke.setValue(L,"projectionMatrix",N.projectionMatrix),Ke.setValue(L,"viewMatrix",N.matrixWorldInverse);let bn=Ke.map.cameraPosition;bn!==void 0&&bn.setValue(L,Tt.setFromMatrixPosition(N.matrixWorld)),Yt.logarithmicDepthBuffer&&Ke.setValue(L,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Lt.isMeshPhongMaterial||Lt.isMeshToonMaterial||Lt.isMeshLambertMaterial||Lt.isMeshBasicMaterial||Lt.isMeshStandardMaterial||Lt.isShaderMaterial)&&Ke.setValue(L,"isOrthographic",N.isOrthographicCamera===!0),_!==N&&(_=N,Qn=!0,Ys=!0)}if(_t.isSkinnedMesh){Ke.setOptional(L,_t,"bindMatrix"),Ke.setOptional(L,_t,"bindMatrixInverse");let Nn=_t.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Ke.setValue(L,"boneTexture",Nn.boneTexture,C))}_t.isBatchedMesh&&(Ke.setOptional(L,_t,"batchingTexture"),Ke.setValue(L,"batchingTexture",_t._matricesTexture,C),Ke.setOptional(L,_t,"batchingIdTexture"),Ke.setValue(L,"batchingIdTexture",_t._indirectTexture,C),Ke.setOptional(L,_t,"batchingColorTexture"),_t._colorsTexture!==null&&Ke.setValue(L,"batchingColorTexture",_t._colorsTexture,C));let ls=Bt.morphAttributes;if((ls.position!==void 0||ls.normal!==void 0||ls.color!==void 0)&&ve.update(_t,Bt,hi),(Qn||Ce.receiveShadow!==_t.receiveShadow)&&(Ce.receiveShadow=_t.receiveShadow,Ke.setValue(L,"receiveShadow",_t.receiveShadow)),Lt.isMeshGouraudMaterial&&Lt.envMap!==null&&($n.envMap.value=Ae,$n.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Lt.isMeshStandardMaterial&&Lt.envMap===null&&Mt.environment!==null&&($n.envMapIntensity.value=Mt.environmentIntensity),Qn&&(Ke.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&xa($n,Ys),re&&Lt.fog===!0&&Dt.refreshFogUniforms($n,re),Dt.refreshMaterialUniforms($n,Lt,E,K,m.state.transmissionRenderTarget[N.id]),Xr.upload(L,ma(Ce),$n,C)),Lt.isShaderMaterial&&Lt.uniformsNeedUpdate===!0&&(Xr.upload(L,ma(Ce),$n,C),Lt.uniformsNeedUpdate=!1),Lt.isSpriteMaterial&&Ke.setValue(L,"center",_t.center),Ke.setValue(L,"modelViewMatrix",_t.modelViewMatrix),Ke.setValue(L,"normalMatrix",_t.normalMatrix),Ke.setValue(L,"modelMatrix",_t.matrixWorld),Lt.isShaderMaterial||Lt.isRawShaderMaterial){let Nn=Lt.uniformsGroups;for(let bn=0,Ti=Nn.length;bn<Ti;bn++){let Ao=Nn[bn];xt.update(Ao,hi),xt.bind(Ao,hi)}}return hi}function xa(N,Mt){N.ambientLightColor.needsUpdate=Mt,N.lightProbe.needsUpdate=Mt,N.directionalLights.needsUpdate=Mt,N.directionalLightShadows.needsUpdate=Mt,N.pointLights.needsUpdate=Mt,N.pointLightShadows.needsUpdate=Mt,N.spotLights.needsUpdate=Mt,N.spotLightShadows.needsUpdate=Mt,N.rectAreaLights.needsUpdate=Mt,N.hemisphereLights.needsUpdate=Mt}function va(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(N,Mt,Bt){Gt.get(N.texture).__webglTexture=Mt,Gt.get(N.depthTexture).__webglTexture=Bt;let Lt=Gt.get(N);Lt.__hasExternalTextures=!0,Lt.__autoAllocateDepthBuffer=Bt===void 0,Lt.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,Mt){let Bt=Gt.get(N);Bt.__webglFramebuffer=Mt,Bt.__useDefaultFramebuffer=Mt===void 0},this.setRenderTarget=function(N,Mt=0,Bt=0){D=N,T=Mt,R=Bt;let Lt=!0,_t=null,re=!1,xe=!1;if(N){let Ae=Gt.get(N);if(Ae.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(L.FRAMEBUFFER,null),Lt=!1;else if(Ae.__webglFramebuffer===void 0)C.setupRenderTarget(N);else if(Ae.__hasExternalTextures)C.rebindTextures(N,Gt.get(N.texture).__webglTexture,Gt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Re=N.depthTexture;if(Ae.__boundDepthTexture!==Re){if(Re!==null&&Gt.has(Re)&&(N.width!==Re.image.width||N.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(N)}}let Oe=N.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(xe=!0);let Ge=Gt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ge[Mt])?_t=Ge[Mt][Bt]:_t=Ge[Mt],re=!0):N.samples>0&&C.useMultisampledRTT(N)===!1?_t=Gt.get(N).__webglMultisampledFramebuffer:Array.isArray(Ge)?_t=Ge[Bt]:_t=Ge,A.copy(N.viewport),$.copy(N.scissor),k=N.scissorTest}else A.copy(Q).multiplyScalar(E).floor(),$.copy(wt).multiplyScalar(E).floor(),k=Pt;if(Ht.bindFramebuffer(L.FRAMEBUFFER,_t)&&Lt&&Ht.drawBuffers(N,_t),Ht.viewport(A),Ht.scissor($),Ht.setScissorTest(k),re){let Ae=Gt.get(N.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ae.__webglTexture,Bt)}else if(xe){let Ae=Gt.get(N.texture),Oe=Mt||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.__webglTexture,Bt||0,Oe)}w=-1},this.readRenderTargetPixels=function(N,Mt,Bt,Lt,_t,re,xe){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Gt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){Ht.bindFramebuffer(L.FRAMEBUFFER,Te);try{let Ae=N.texture,Oe=Ae.format,Ge=Ae.type;if(!Yt.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Mt>=0&&Mt<=N.width-Lt&&Bt>=0&&Bt<=N.height-_t&&L.readPixels(Mt,Bt,Lt,_t,Ee.convert(Oe),Ee.convert(Ge),re)}finally{let Ae=D!==null?Gt.get(D).__webglFramebuffer:null;Ht.bindFramebuffer(L.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(N,Mt,Bt,Lt,_t,re,xe){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Gt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){let Ae=N.texture,Oe=Ae.format,Ge=Ae.type;if(!Yt.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Mt>=0&&Mt<=N.width-Lt&&Bt>=0&&Bt<=N.height-_t){Ht.bindFramebuffer(L.FRAMEBUFFER,Te);let Re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.bufferData(L.PIXEL_PACK_BUFFER,re.byteLength,L.STREAM_READ),L.readPixels(Mt,Bt,Lt,_t,Ee.convert(Oe),Ee.convert(Ge),0);let Qe=D!==null?Gt.get(D).__webglFramebuffer:null;Ht.bindFramebuffer(L.FRAMEBUFFER,Qe);let an=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await R0(L,an,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,re),L.deleteBuffer(Re),L.deleteSync(an),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,Mt=null,Bt=0){N.isTexture!==!0&&(Oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Mt=arguments[0]||null,N=arguments[1]);let Lt=Math.pow(2,-Bt),_t=Math.floor(N.image.width*Lt),re=Math.floor(N.image.height*Lt),xe=Mt!==null?Mt.x:0,Te=Mt!==null?Mt.y:0;C.setTexture2D(N,0),L.copyTexSubImage2D(L.TEXTURE_2D,Bt,0,0,xe,Te,_t,re),Ht.unbindTexture()},this.copyTextureToTexture=function(N,Mt,Bt=null,Lt=null,_t=0){N.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture function signature has changed."),Lt=arguments[0]||null,N=arguments[1],Mt=arguments[2],_t=arguments[3]||0,Bt=null);let re,xe,Te,Ae,Oe,Ge,Re,Qe,an,mn=N.isCompressedTexture?N.mipmaps[_t]:N.image;Bt!==null?(re=Bt.max.x-Bt.min.x,xe=Bt.max.y-Bt.min.y,Te=Bt.isBox3?Bt.max.z-Bt.min.z:1,Ae=Bt.min.x,Oe=Bt.min.y,Ge=Bt.isBox3?Bt.min.z:0):(re=mn.width,xe=mn.height,Te=mn.depth||1,Ae=0,Oe=0,Ge=0),Lt!==null?(Re=Lt.x,Qe=Lt.y,an=Lt.z):(Re=0,Qe=0,an=0);let Mn=Ee.convert(Mt.format),qe=Ee.convert(Mt.type),Ce;Mt.isData3DTexture?(C.setTexture3D(Mt,0),Ce=L.TEXTURE_3D):Mt.isDataArrayTexture||Mt.isCompressedArrayTexture?(C.setTexture2DArray(Mt,0),Ce=L.TEXTURE_2D_ARRAY):(C.setTexture2D(Mt,0),Ce=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Mt.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Mt.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Mt.unpackAlignment);let Ei=L.getParameter(L.UNPACK_ROW_LENGTH),sn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hi=L.getParameter(L.UNPACK_SKIP_PIXELS),as=L.getParameter(L.UNPACK_SKIP_ROWS),Qn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,mn.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mn.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ae),L.pixelStorei(L.UNPACK_SKIP_ROWS,Oe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ge);let Ys=N.isDataArrayTexture||N.isData3DTexture,Ke=Mt.isDataArrayTexture||Mt.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let $n=Gt.get(N),ls=Gt.get(Mt),Nn=Gt.get($n.__renderTarget),bn=Gt.get(ls.__renderTarget);Ht.bindFramebuffer(L.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let Ti=0;Ti<Te;Ti++)Ys&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gt.get(N).__webglTexture,_t,Ge+Ti),N.isDepthTexture?(Ke&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gt.get(Mt).__webglTexture,_t,an+Ti),L.blitFramebuffer(Ae,Oe,re,xe,Re,Qe,re,xe,L.DEPTH_BUFFER_BIT,L.NEAREST)):Ke?L.copyTexSubImage3D(Ce,_t,Re,Qe,an+Ti,Ae,Oe,re,xe):L.copyTexSubImage2D(Ce,_t,Re,Qe,an+Ti,Ae,Oe,re,xe);Ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ke?N.isDataTexture||N.isData3DTexture?L.texSubImage3D(Ce,_t,Re,Qe,an,re,xe,Te,Mn,qe,mn.data):Mt.isCompressedArrayTexture?L.compressedTexSubImage3D(Ce,_t,Re,Qe,an,re,xe,Te,Mn,mn.data):L.texSubImage3D(Ce,_t,Re,Qe,an,re,xe,Te,Mn,qe,mn):N.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_t,Re,Qe,re,xe,Mn,qe,mn.data):N.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_t,Re,Qe,mn.width,mn.height,Mn,mn.data):L.texSubImage2D(L.TEXTURE_2D,_t,Re,Qe,re,xe,Mn,qe,mn);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ei),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,sn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hi),L.pixelStorei(L.UNPACK_SKIP_ROWS,as),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qn),_t===0&&Mt.generateMipmaps&&L.generateMipmap(Ce),Ht.unbindTexture()},this.copyTextureToTexture3D=function(N,Mt,Bt=null,Lt=null,_t=0){return N.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Bt=arguments[0]||null,Lt=arguments[1]||null,N=arguments[2],Mt=arguments[3],_t=arguments[4]||0),Oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,Mt,Bt,Lt,_t)},this.initRenderTarget=function(N){Gt.get(N).__webglFramebuffer===void 0&&C.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?C.setTextureCube(N,0):N.isData3DTexture?C.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?C.setTexture2DArray(N,0):C.setTexture2D(N,0),Ht.unbindTexture()},this.resetState=function(){T=0,R=0,D=null,Ht.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=en._getDrawingBufferColorSpace(t),e.unpackColorSpace=en._getUnpackColorSpace()}},eo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zs=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},cl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ri=new ht,Ko=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},jo=class extends ks{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nr,Lo=new ht,Fr=new ht,Br=new ht,Or=new Kt,Uo=new Kt,Pd=new Ze,za=new ht,No=new ht,Ha=new ht,qf=new Kt,wc=new Kt,Yf=new Kt,hl=class extends Cn{constructor(t=new jo){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new Je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cl(e,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new Ko(n,3,0,!1)),Nr.setAttribute("uv",new Ko(n,2,3,!1))}this.geometry=Nr,this.material=t,this.center=new Kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),Pd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Va(za.set(-.5,-.5,0),Br,o,Fr,s,r),Va(No.set(.5,-.5,0),Br,o,Fr,s,r),Va(Ha.set(.5,.5,0),Br,o,Fr,s,r),qf.set(0,0),wc.set(1,0),Yf.set(1,1);let a=t.ray.intersectTriangle(za,No,Ha,!1,Lo);if(a===null&&(Va(No.set(-.5,.5,0),Br,o,Fr,s,r),wc.set(0,1),a=t.ray.intersectTriangle(za,Ha,No,!1,Lo),a===null))return;let l=t.ray.origin.distanceTo(Lo);l<t.near||l>t.far||e.push({distance:l,point:Lo.clone(),uv:Ls.getInterpolation(Lo,za,No,Ha,qf,wc,Yf,new Kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Va(i,t,e,n,s,r){Or.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Uo.x=r*Or.x-s*Or.y,Uo.y=s*Or.x+r*Or.y):Uo.copy(Or),i.copy(t),i.x+=Uo.x,i.y+=Uo.y,i.applyMatrix4(Pd)}var Ga=new ht,$f=new ht,ul=class extends Cn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Ga.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Ga);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ga.setFromMatrixPosition(t.matrixWorld),$f.setFromMatrixPosition(this.matrixWorld);let n=Ga.distanceTo($f)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var Rh=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=bi,h=bi,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new Ze,Zf=new Ze,Wa=[],Jf=new ys,wv=new Ze,Fo=new We,Bo=new _s,di=class extends We{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ys),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Jf.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Bo.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(n),t.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Zf.multiplyMatrices(n,kr),Fo.matrixWorld=Zf,Fo.raycast(t,Wa);for(let o=0,a=Wa.length;o<a;o++){let l=Wa[o];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rh(new Float32Array(s*this.count),s,this.count,ou,Qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pi=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Kt:new ht);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new ht,s=[],r=[],o=[],a=new ht,l=new Ze;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new ht)}r[0]=new ht,o[0]=new ht;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Zn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Zn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qo=class extends Di{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ch=class extends Qo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xa=new ht,Sc=new du,Ec=new du,Tc=new du,Ph=class extends Di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ht){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xa.subVectors(s[0],s[1]).add(s[0]),c=Xa);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Sc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,y,g),Ec.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,y,g),Tc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ec.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Tc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Sc.calc(l),Ec.calc(l),Tc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Sv(i,t){let e=1-i;return e*e*t}function Ev(i,t){return 2*(1-i)*i*t}function Tv(i,t){return i*i*t}function Go(i,t,e,n){return Sv(i,t)+Ev(i,e)+Tv(i,n)}function Av(i,t){let e=1-i;return e*e*e*t}function Rv(i,t){let e=1-i;return 3*e*e*i*t}function Cv(i,t){return 3*(1-i)*i*i*t}function Pv(i,t){return i*i*i*t}function Wo(i,t,e,n,s){return Av(i,t)+Rv(i,e)+Cv(i,n)+Pv(i,s)}var fl=class extends Di{constructor(t=new Kt,e=new Kt,n=new Kt,s=new Kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Kt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(t,s.x,r.x,o.x,a.x),Wo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ih=class extends Di{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(t,s.x,r.x,o.x,a.x),Wo(t,s.y,r.y,o.y,a.y),Wo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Di{constructor(t=new Kt,e=new Kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dh=class extends Di{constructor(t=new ht,e=new ht){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Di{constructor(t=new Kt,e=new Kt,n=new Kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Kt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Go(t,s.x,r.x,o.x),Go(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lh=class extends Di{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Go(t,s.x,r.x,o.x),Go(t,s.y,r.y,o.y),Go(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Kt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Kf(a,l.x,c.x,h.x,f.x),Kf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Kt().fromArray(s))}return this}},Uh=Object.freeze({__proto__:null,ArcCurve:Ch,CatmullRomCurve3:Ph,CubicBezierCurve:fl,CubicBezierCurve3:Ih,EllipseCurve:Qo,LineCurve:dl,LineCurve3:Dh,QuadraticBezierCurve:pl,QuadraticBezierCurve3:Lh,SplineCurve:ml}),Nh=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Uh[s.type]().fromJSON(s))}return this}},gl=class extends Nh{constructor(t){super(),this.type="Path",this.currentPoint=new Kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new dl(this.currentPoint.clone(),new Kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pl(this.currentPoint.clone(),new Kt(t,e),new Kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new fl(this.currentPoint.clone(),new Kt(t,e),new Kt(n,s),new Kt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ml(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Qo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Hs=class i extends Je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ht,h=new Kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},In=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,y=[],g=n/2,m=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(d,2));function b(){let v=new ht,F=new ht,T=0,R=(e-t)/n;for(let D=0;D<=r;D++){let w=[],_=D/r,A=_*(e-t)+t;for(let $=0;$<=s;$++){let k=$/s,Z=k*l+a,G=Math.sin(Z),U=Math.cos(Z);F.x=A*G,F.y=-_*n+g,F.z=A*U,f.push(F.x,F.y,F.z),v.set(G,R,U).normalize(),u.push(v.x,v.y,v.z),d.push(k,1-_),w.push(p++)}y.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let _=y[w][D],A=y[w+1][D],$=y[w+1][D+1],k=y[w][D+1];(t>0||w!==0)&&(h.push(_,A,k),T+=3),(e>0||w!==r-1)&&(h.push(A,$,k),T+=3)}c.addGroup(m,T,0),m+=T}function M(v){let F=p,T=new Kt,R=new ht,D=0,w=v===!0?t:e,_=v===!0?1:-1;for(let $=1;$<=s;$++)f.push(0,g*_,0),u.push(0,_,0),d.push(.5,.5),p++;let A=p;for(let $=0;$<=s;$++){let Z=$/s*l+a,G=Math.cos(Z),U=Math.sin(Z);R.x=w*U,R.y=g*_,R.z=w*G,f.push(R.x,R.y,R.z),u.push(0,_,0),T.x=G*.5+.5,T.y=U*.5*_+.5,d.push(T.x,T.y),p++}for(let $=0;$<s;$++){let k=F+$,Z=A+$;v===!0?h.push(Z,Z+1,k):h.push(Z+1,Z,k),D+=3}c.addGroup(m,D,v===!0?1:2),m+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xl=class i extends Je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new ht,v=new ht,F=new ht;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],v),d(e[T+2],F),l(M,v,F,b)}function l(b,M,v,F){let T=F+1,R=[];for(let D=0;D<=T;D++){R[D]=[];let w=b.clone().lerp(v,D/T),_=M.clone().lerp(v,D/T),A=T-D;for(let $=0;$<=A;$++)$===0&&D===T?R[D][$]=w:R[D][$]=w.clone().lerp(_,$/A)}for(let D=0;D<T;D++)for(let w=0;w<2*(T-D)-1;w++){let _=Math.floor(w/2);w%2===0?(u(R[D][_+1]),u(R[D+1][_]),u(R[D][_])):(u(R[D][_+1]),u(R[D+1][_+1]),u(R[D+1][_]))}}function c(b){let M=new ht;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(b),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let b=new ht;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let v=g(b)/2/Math.PI+.5,F=m(b)/Math.PI+.5;o.push(v,1-F)}p(),f()}function f(){for(let b=0;b<o.length;b+=6){let M=o[b+0],v=o[b+2],F=o[b+4],T=Math.max(M,v,F),R=Math.min(M,v,F);T>.9&&R<.1&&(M<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),F<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,M){let v=b*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let b=new ht,M=new ht,v=new ht,F=new ht,T=new Kt,R=new Kt,D=new Kt;for(let w=0,_=0;w<r.length;w+=9,_+=6){b.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),T.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),D.set(o[_+4],o[_+5]),F.copy(b).add(M).add(v).divideScalar(3);let A=g(F);y(T,_+0,b,A),y(R,_+2,M,A),y(D,_+4,v,A)}}function y(b,M,v,F){F<0&&b.x===1&&(o[M]=b.x-1),v.x===0&&v.z===0&&(o[M]=F/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},no=class i extends xl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Li=class extends gl{constructor(t){super(t),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gl().fromJSON(s))}return this}},Iv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Id(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=Fv(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)f=i[p],u=i[p+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return ta(r,o,e,a,l,d,0),o}};function Id(i,t,e,n,s){let r,o;if(s===Yv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=jf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=jf(r,i[r],i[r+1],o);return o&&Rl(o,o.next)&&(na(o),o=o.next),o}function or(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rl(e,e.next)||An(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Hv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Lv(i,n,s,r):Dv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Uv(or(i),t,e),ta(i,t,e,n,s,r,2)):o===2&&Nv(i,t,e,n,s,r):ta(or(i),t,e,n,s,r,1);break}}}function Dv(i){let t=i.prev,e=i,n=i.next;if(An(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Hr(s,a,r,l,o,c,p.x,p.y)&&An(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(An(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<f?h<u?h:u:f<u?f:u,y=a>l?a>c?a:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,m=Fh(d,p,t,e,n),b=Fh(y,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=b;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Hr(a,h,l,f,c,u,M.x,M.y)&&An(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Hr(a,h,l,f,c,u,v.x,v.y)&&An(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Hr(a,h,l,f,c,u,M.x,M.y)&&An(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Hr(a,h,l,f,c,u,v.x,v.y)&&An(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Uv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Rl(s,r)&&Dd(s,n,n.next,r)&&ea(s,r)&&ea(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),na(n),na(n.next),n=i=r),n=n.next}while(n!==i);return or(n)}function Nv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wv(o,a)){let l=Ld(o,a);o=or(o,o.next),l=or(l,l.next),ta(o,t,e,n,s,r,0),ta(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Fv(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Id(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Gv(c));for(s.sort(Bv),r=0;r<s.length;r++)e=Ov(s[r],e);return e}function Bv(i,t){return i.x-t.x}function Ov(i,t){let e=kv(i,t);if(!e)return t;let n=Ld(e,i);return or(n,n.next),or(e,e.next)}function kv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Hr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),ea(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&zv(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function zv(i,t){return An(i.prev,i,t.prev)<0&&An(t.next,i,i.next)<0}function Hv(i,t,e,n){let s=i;do s.z===0&&(s.z=Fh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vv(s)}function Vv(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Fh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Wv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xv(i,t)&&(ea(i,t)&&ea(t,i)&&qv(i,t)&&(An(i.prev,i,t.prev)||An(i,t.prev,t))||Rl(i,t)&&An(i.prev,i,i.next)>0&&An(t.prev,t,t.next)>0)}function An(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rl(i,t){return i.x===t.x&&i.y===t.y}function Dd(i,t,e,n){let s=Ya(An(i,t,e)),r=Ya(An(i,t,n)),o=Ya(An(e,n,i)),a=Ya(An(e,n,t));return!!(s!==r&&o!==a||s===0&&qa(i,e,t)||r===0&&qa(i,n,t)||o===0&&qa(e,i,n)||a===0&&qa(e,t,n))}function qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function Xv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Dd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return An(i.prev,i,i.next)<0?An(i,t,i.next)>=0&&An(i,i.prev,t)>=0:An(i,t,i.prev)<0||An(i,i.next,t)<0}function qv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ld(i,t){let e=new Bh(i.i,i.x,i.y),n=new Bh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function jf(i,t,e,n){let s=new Bh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Qf(t),td(n,t);let o=t.length;e.forEach(Qf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,td(n,e[l]);let a=Iv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function td(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vl=class i extends Je{constructor(t=new Li([new Kt(.5,.5),new Kt(-.5,.5),new Kt(-.5,-.5),new Kt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:$v,M,v=!1,F,T,R,D;m&&(M=m.getSpacedPoints(h),v=!0,u=!1,F=m.computeFrenetFrames(h,!1),T=new ht,R=new ht,D=new ht),u||(g=0,d=0,p=0,y=0);let w=a.extractPoints(c),_=w.shape,A=w.holes;if(!Us.isClockWise(_)){_=_.reverse();for(let ft=0,dt=A.length;ft<dt;ft++){let L=A[ft];Us.isClockWise(L)&&(A[ft]=L.reverse())}}let k=Us.triangulateShape(_,A),Z=_;for(let ft=0,dt=A.length;ft<dt;ft++){let L=A[ft];_=_.concat(L)}function G(ft,dt,L){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(dt,L)}let U=_.length,K=k.length;function E(ft,dt,L){let Ot,Et,Yt,Ht=ft.x-dt.x,bt=ft.y-dt.y,Gt=L.x-ft.x,C=L.y-ft.y,S=Ht*Ht+bt*bt,mt=Ht*C-bt*Gt;if(Math.abs(mt)>Number.EPSILON){let j=Math.sqrt(S),yt=Math.sqrt(Gt*Gt+C*C),ct=dt.x-bt/j,At=dt.y+Ht/j,Dt=L.x-C/yt,Xt=L.y+Gt/yt,ee=((Dt-ct)*C-(Xt-At)*Gt)/(Ht*C-bt*Gt);Ot=ct+Ht*ee-ft.x,Et=At+bt*ee-ft.y;let zt=Ot*Ot+Et*Et;if(zt<=2)return new Kt(Ot,Et);Yt=Math.sqrt(zt/2)}else{let j=!1;Ht>Number.EPSILON?Gt>Number.EPSILON&&(j=!0):Ht<-Number.EPSILON?Gt<-Number.EPSILON&&(j=!0):Math.sign(bt)===Math.sign(C)&&(j=!0),j?(Ot=-bt,Et=Ht,Yt=Math.sqrt(S)):(Ot=Ht,Et=bt,Yt=Math.sqrt(S/2))}return new Kt(Ot/Yt,Et/Yt)}let Y=[];for(let ft=0,dt=Z.length,L=dt-1,Ot=ft+1;ft<dt;ft++,L++,Ot++)L===dt&&(L=0),Ot===dt&&(Ot=0),Y[ft]=E(Z[ft],Z[L],Z[Ot]);let nt=[],Q,wt=Y.concat();for(let ft=0,dt=A.length;ft<dt;ft++){let L=A[ft];Q=[];for(let Ot=0,Et=L.length,Yt=Et-1,Ht=Ot+1;Ot<Et;Ot++,Yt++,Ht++)Yt===Et&&(Yt=0),Ht===Et&&(Ht=0),Q[Ot]=E(L[Ot],L[Yt],L[Ht]);nt.push(Q),wt=wt.concat(Q)}for(let ft=0;ft<g;ft++){let dt=ft/g,L=d*Math.cos(dt*Math.PI/2),Ot=p*Math.sin(dt*Math.PI/2)+y;for(let Et=0,Yt=Z.length;Et<Yt;Et++){let Ht=G(Z[Et],Y[Et],Ot);V(Ht.x,Ht.y,-L)}for(let Et=0,Yt=A.length;Et<Yt;Et++){let Ht=A[Et];Q=nt[Et];for(let bt=0,Gt=Ht.length;bt<Gt;bt++){let C=G(Ht[bt],Q[bt],Ot);V(C.x,C.y,-L)}}}let Pt=p+y;for(let ft=0;ft<U;ft++){let dt=u?G(_[ft],wt[ft],Pt):_[ft];v?(R.copy(F.normals[0]).multiplyScalar(dt.x),T.copy(F.binormals[0]).multiplyScalar(dt.y),D.copy(M[0]).add(R).add(T),V(D.x,D.y,D.z)):V(dt.x,dt.y,0)}for(let ft=1;ft<=h;ft++)for(let dt=0;dt<U;dt++){let L=u?G(_[dt],wt[dt],Pt):_[dt];v?(R.copy(F.normals[ft]).multiplyScalar(L.x),T.copy(F.binormals[ft]).multiplyScalar(L.y),D.copy(M[ft]).add(R).add(T),V(D.x,D.y,D.z)):V(L.x,L.y,f/h*ft)}for(let ft=g-1;ft>=0;ft--){let dt=ft/g,L=d*Math.cos(dt*Math.PI/2),Ot=p*Math.sin(dt*Math.PI/2)+y;for(let Et=0,Yt=Z.length;Et<Yt;Et++){let Ht=G(Z[Et],Y[Et],Ot);V(Ht.x,Ht.y,f+L)}for(let Et=0,Yt=A.length;Et<Yt;Et++){let Ht=A[Et];Q=nt[Et];for(let bt=0,Gt=Ht.length;bt<Gt;bt++){let C=G(Ht[bt],Q[bt],Ot);v?V(C.x,C.y+M[h-1].y,M[h-1].x+L):V(C.x,C.y,f+L)}}}lt(),z();function lt(){let ft=s.length/3;if(u){let dt=0,L=U*dt;for(let Ot=0;Ot<K;Ot++){let Et=k[Ot];ut(Et[2]+L,Et[1]+L,Et[0]+L)}dt=h+g*2,L=U*dt;for(let Ot=0;Ot<K;Ot++){let Et=k[Ot];ut(Et[0]+L,Et[1]+L,Et[2]+L)}}else{for(let dt=0;dt<K;dt++){let L=k[dt];ut(L[2],L[1],L[0])}for(let dt=0;dt<K;dt++){let L=k[dt];ut(L[0]+U*h,L[1]+U*h,L[2]+U*h)}}n.addGroup(ft,s.length/3-ft,0)}function z(){let ft=s.length/3,dt=0;pt(Z,dt),dt+=Z.length;for(let L=0,Ot=A.length;L<Ot;L++){let Et=A[L];pt(Et,dt),dt+=Et.length}n.addGroup(ft,s.length/3-ft,1)}function pt(ft,dt){let L=ft.length;for(;--L>=0;){let Ot=L,Et=L-1;Et<0&&(Et=ft.length-1);for(let Yt=0,Ht=h+g*2;Yt<Ht;Yt++){let bt=U*Yt,Gt=U*(Yt+1),C=dt+Ot+bt,S=dt+Et+bt,mt=dt+Et+Gt,j=dt+Ot+Gt;Tt(C,S,mt,j)}}}function V(ft,dt,L){l.push(ft),l.push(dt),l.push(L)}function ut(ft,dt,L){I(ft),I(dt),I(L);let Ot=s.length/3,Et=b.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);vt(Et[0]),vt(Et[1]),vt(Et[2])}function Tt(ft,dt,L,Ot){I(ft),I(dt),I(Ot),I(dt),I(L),I(Ot);let Et=s.length/3,Yt=b.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);vt(Yt[0]),vt(Yt[1]),vt(Yt[3]),vt(Yt[1]),vt(Yt[2]),vt(Yt[3])}function I(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function vt(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Uh[s.type]().fromJSON(s)),new i(n,t.options)}},$v={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Kt(r,o),new Kt(a,l),new Kt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Kt(o,1-l),new Kt(c,1-f),new Kt(u,1-p),new Kt(y,1-m)]:[new Kt(a,1-l),new Kt(h,1-f),new Kt(d,1-p),new Kt(g,1-m)]}};function Zv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ar=class i extends xl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var lr=class i extends Je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new ht,p=new Kt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let b=m+g,M=b,v=b+n+1,F=b+n+2,T=b+1;a.push(M,v,T),a.push(v,F,T)}}this.setIndex(a),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},bs=class i extends Je{constructor(t=new Li([new Kt(0,.5),new Kt(-.5,-.5),new Kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;Us.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];Us.isClockWise(b)===!0&&(p[g]=b.reverse())}let y=Us.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];d=d.concat(b)}for(let g=0,m=d.length;g<m;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,m=y.length;g<m;g++){let b=y[g],M=b[0]+f,v=b[1]+f,F=b[2]+f;n.push(M,v,F),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Jv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Jv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Vs=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new ht,u=new ht,d=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let F=0;F<=e;F++){let T=F/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(T+v,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let M=h[m][b+1],v=h[m][b],F=h[m+1][b],T=h[m+1][b+1];(m!==0||o>0)&&d.push(M,v,T),(m!==n-1||l<Math.PI)&&d.push(v,F,T)}this.setIndex(d),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yl=class extends gn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},cn=class extends ks{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yd,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function $a(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var io=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oh=class extends io{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ju:r=t,a=2*e-n;break;case Ku:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ju:o=t,l=2*n-e;break;case Ku:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-u*g+2*u*y-u*p,b=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*y+.5*p,v=d*g-d*y;for(let F=0;F!==a;++F)r[F]=m*o[h+F]+b*o[c+F]+M*o[l+F]+v*o[f+F];return r}},kh=class extends io{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},zh=class extends io{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$a(e,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$a(t.times,Array),values:$a(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case tl:e=this.InterpolantFactoryMethodDiscrete;break;case uh:e=this.InterpolantFactoryMethodLinear;break;case Jl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tl;case this.InterpolantFactoryMethodLinear:return uh;case this.InterpolantFactoryMethodSmooth:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Kv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[u+p]||y!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=uh;var cr=class extends qi{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=tl;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hh=class extends qi{};Hh.prototype.ValueTypeName="color";var Vh=class extends qi{};Vh.prototype.ValueTypeName="number";var Gh=class extends io{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ns.slerpFlat(r,0,o,c-a,o,c,l);return r}},_l=class extends qi{InterpolantFactoryMethodLinear(t){return new Gh(this.times,this.values,this.getValueSize(),t)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends qi{constructor(t,e,n){super(t,e,n)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=tl;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wh=class extends qi{};Wh.prototype.ValueTypeName="vector";var ed={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Xh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},jv=new Xh,ia=class{constructor(t){this.manager=t!==void 0?t:jv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var qh=class extends ia{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ed.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=$o("img");function l(){h(),ed.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ml=class extends ia{constructor(t){super(t)}load(t,e,n,s){let r=new Vn,o=new qh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},bl=class extends Cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new be(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},so=class extends bl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ac=new Ze,nd=new ht,id=new ht,Yh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new En(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(nd),id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(id),e.updateMatrixWorld(),Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $h=class extends Yh{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new $h}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=sd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=sd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function sd(){return performance.now()}var pu="\\[\\]\\.:\\/",Qv=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",ty="[^"+pu.replace("\\.","")+"]",ey=/((?:WC+[\/:])*)/.source.replace("WC",mu),ny=/(WCOD+)?/.source.replace("WCOD",ty),iy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),ry=new RegExp("^"+ey+ny+iy+sy+"$"),oy=["material","materials","bones","map"],Zh=class{constructor(t,e,n){let s=n||wn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},wn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qv,"")}static parseTrackName(t){let e=ry.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);oy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wn.Composite=Zh;wn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wn.prototype.GetterByBindingType=[wn.prototype._getValue_direct,wn.prototype._getValue_array,wn.prototype._getValue_arrayElement,wn.prototype._getValue_toArray];wn.prototype.SetterByBindingTypeAndVersioning=[[wn.prototype._setValue_direct,wn.prototype._setValue_direct_setNeedsUpdate,wn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_array,wn.prototype._setValue_array_setNeedsUpdate,wn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_arrayElement,wn.prototype._setValue_arrayElement_setNeedsUpdate,wn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_fromArray,wn.prototype._setValue_fromArray_setNeedsUpdate,wn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);var rd=new Ze,Sl=class{constructor(t,e,n=0,s=1/0){this.ray=new sl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(t,e=!0,n=[]){return Jh(t,this,n,e),n.sort(od),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Jh(t[s],this,n,e);return n.sort(od),n}};function od(i,t){return i.distance-t.distance}function Jh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Jh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Cl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ay=new ss(-1,1,1,-1,0,1),gu=class extends Je{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}},ly=new gu,Ws=class{constructor(t){this._mesh=new We(ly,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ay)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ho=class extends wi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof gn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gs.clone(t.uniforms),this.material=new gn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ws(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var sa=class extends wi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Pl=class extends wi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Il=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Kt);this._width=n.width,this._height=n.height,e=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ni}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ho(Cl),this.copyPass.material.blending=ts,this.clock=new wl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sa!==void 0&&(o instanceof sa?n=!0:o instanceof Pl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Kt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dl=class extends wi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new be}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Ud={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var uo=class i extends wi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Kt(t.x,t.y):new Kt(256,256),this.clearColor=new be(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,o,{type:ni}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new Rn(r,o,{type:ni});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Rn(r,o,{type:ni});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Ud;this.highPassUniforms=Gs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Kt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ht(1,1,1),new ht(1,1,1),new ht(1,1,1),new ht(1,1,1),new ht(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Cl;this.copyUniforms=Gs.clone(h.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Fs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new be,this.oldClearAlpha=1,this.basic=new On,this.fsQuad=new Ws(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Kt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new gn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Kt(.5,.5)},direction:{value:new Kt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new gn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};uo.BlurDirectionX=new Kt(1,0);uo.BlurDirectionY=new Kt(0,1);var Nd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ll=class extends wi{constructor(){super();let t=Nd;this.uniforms=Gs.clone(t.uniforms),this.material=new yl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ws(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},en.getTransfer(this._outputColorSpace)===hn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===eu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Yn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Je,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Fd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let p=Fd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Fd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new pn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let y=h.getComponent(u,p);a.setComponent(u+f,p,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ra(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,M=a.length;b<M;b++){let v=a[b],F=i.attributes[v];l[v]=new F.constructor(new F.array.constructor(F.count*F.itemSize),F.itemSize,F.normalized);let T=i.morphAttributes[v];T&&(c[v]||(c[v]=[]),T.forEach((R,D)=>{let w=new R.array.constructor(R.count*R.itemSize);c[v][D]=new R.constructor(w,R.itemSize,R.normalized)}))}let d=t*.5,p=Math.log10(1/t),y=Math.pow(10,p),g=d*y;for(let b=0;b<r;b++){let M=n?n.getX(b):b,v="";for(let F=0,T=a.length;F<T;F++){let R=a[F],D=i.getAttribute(R),w=D.itemSize;for(let _=0;_<w;_++)v+=`${~~(D[f[_]](M)*y+g)},`}if(v in e)h.push(e[v]);else{for(let F=0,T=a.length;F<T;F++){let R=a[F],D=i.getAttribute(R),w=i.morphAttributes[R],_=D.itemSize,A=l[R],$=c[R];for(let k=0;k<_;k++){let Z=f[k],G=u[k];if(A[G](o,D[Z](M)),w)for(let U=0,K=w.length;U<K;U++)$[U][G](o,w[U][Z](M))}}e[v]=o,h.push(o),o++}}let m=i.clone();for(let b in i.attributes){let M=l[b];if(m.setAttribute(b,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),b in c)for(let v=0;v<c[b].length;v++){let F=c[b][v];m.morphAttributes[b][v]=new F.constructor(F.array.slice(0,o*F.itemSize),F.itemSize,F.normalized)}}return m.setIndex(h),m}function nn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var fo=(i,t=2)=>Math.round(i*10**t)/10**t;function Xn(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l?Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)):0;return Math.hypot(i-e-o*c,t-n-a*c)}function rs(i,t){let e=[...i].sort((v,F)=>v[0]-F[0]||v[1]-F[1]),n=(v,F,T)=>(F[0]-v[0])*(T[1]-v[1])-(F[1]-v[1])*(T[0]-v[0]),s=[],r=[];for(let v of e){for(;s.length>=2&&n(s[s.length-2],s[s.length-1],v)<=0;)s.pop();s.push(v)}for(let v of e.reverse()){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],v)<=0;)r.pop();r.push(v)}let o=s.slice(0,-1).concat(r.slice(0,-1)),a=null;for(let v=0;v<o.length;v++){let F=o[v],T=o[(v+1)%o.length],R=Math.hypot(T[0]-F[0],T[1]-F[1]);if(R<1e-6)continue;let D=(T[0]-F[0])/R,w=(T[1]-F[1])/R,_=1e9,A=-1e9,$=1e9,k=-1e9;for(let[G,U]of o){let K=G*D+U*w,E=-G*w+U*D;K<_&&(_=K),K>A&&(A=K),E<$&&($=E),E>k&&(k=E)}let Z=(A-_)*(k-$);(!a||Z<a.A)&&(a={A:Z,ux:D,uy:w,s0:_,s1:A,t0:$,t1:k})}if(!a)return null;let{ux:l,uy:c,s0:h,s1:f,t0:u,t1:d}=a,p=f-h,y=d-u,g=(h+f)/2,m=(u+d)/2,b=g*l-m*c,M=g*c+m*l;return p<y&&([l,c]=[-c,l],[p,y]=[y,p]),p<.5||y<.5?null:{c:[fo(b),fo(M)],u:[fo(l,4),fo(c,4)],a:fo(p/2),b:fo(y/2),fill:t/Math.max(1,p*y)}}var ii=class{constructor(t){this.half=t,this.n=Math.ceil(2*t),this.d=new Uint8Array(this.n*this.n)}at(t,e){let n=Math.floor(t+this.half),s=Math.floor(e+this.half);return n>=0&&s>=0&&n<this.n&&s<this.n?this.d[s*this.n+n]:0}fill(t){let{n:e,half:n,d:s}=this,r=1e9,o=-1e9;for(let a of t)for(let l of a)l[1]<r&&(r=l[1]),l[1]>o&&(o=l[1]);for(let a=Math.max(0,Math.floor(r+n));a<=Math.min(e-1,Math.floor(o+n));a++){let l=a-n+.5,c=[];for(let h of t)for(let f=0;f<h.length;f++){let u=h[f],d=h[(f+1)%h.length];u[1]>l!=d[1]>l&&c.push(u[0]+(l-u[1])/(d[1]-u[1])*(d[0]-u[0]))}c.sort((h,f)=>h-f);for(let h=0;h+1<c.length;h+=2)for(let f=Math.max(0,Math.round(c[h]+n));f<Math.min(e,Math.round(c[h+1]+n));f++)s[a*e+f]=1}}stroke(t,e,n=!1){let{n:s,half:r,d:o}=this,a=n?t.length:t.length-1;for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%t.length],f=Math.max(1,Math.ceil(Math.hypot(h[0]-c[0],h[1]-c[1])/8));for(let u=0;u<f;u++){let d=c[0]+(h[0]-c[0])*u/f,p=c[1]+(h[1]-c[1])*u/f,y=c[0]+(h[0]-c[0])*(u+1)/f,g=c[1]+(h[1]-c[1])*(u+1)/f,m=Math.max(0,Math.floor(Math.min(d,y)-e+r)),b=Math.min(s-1,Math.floor(Math.max(d,y)+e+r)),M=Math.max(0,Math.floor(Math.min(p,g)-e+r)),v=Math.min(s-1,Math.floor(Math.max(p,g)+e+r));for(let F=M;F<=v;F++)for(let T=m;T<=b;T++)!o[F*s+T]&&Xn(T-r+.5,F-r+.5,d,p,y,g)<=e&&(o[F*s+T]=1)}}}};var po=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Yi=(i,t,e)=>i+(t-i)*e,Od=i=>[i>>16&255,i>>8&255,i&255],kn=(i,t=1)=>`rgba(${Od(i).join(",")},${t})`;function Bd(i){let t=nn(i),e=256,n=new Float32Array(e*e);for(let o=0;o<n.length;o++)n[o]=t();let s=(o,a)=>n[(a&255)<<8|o&255],r=(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,f=a-c,u=h*h*(3-2*h),d=f*f*(3-2*f);return Yi(Yi(s(l,c),s(l+1,c),u),Yi(s(l,c+1),s(l+1,c+1),u),d)};return(o,a,l=4)=>{let c=0,h=.5,f=0;for(let u=0;u<l;u++)c+=r(o,a)*h,f+=h,o*=2.03,a*=2.03,h*=.5;return c/f}}var cy={apocalypse:{sun:15786672,sunPower:3.6,sunDir:[-.45,.66,.42],skyLight:11186320,groundLight:3814698,ambient:2.1,fog:9277807,fogDensity:.0012,exposure:1.25,ground:[6051655,8024665,9537636,2762274],woodFloor:3815215,pitch:6772794,play:6112822,trail:5524797,trailEdge:2499357,road:3355442,roadEdge:1776152,main:3815992,mainEdge:1907738,water:4155938,waterRim:10935356,waterGlow:5213978,wall:[9407616,8025964,10130564,7104348,8747626],roof:[3815734,5913900,4473404,3026219,5064248],trunk:2827810,leaf:[5065260,5919282,4144424],accent:[6965802],accentShare:.1,glow:16742954,bloom:.45,detail:{grass:["ash",11],wood:["mud",10],trail:["cracked",7],road:["asphalt",13]}}};function hy(i,t,e,n,s={}){let r=n,o=i.half,a=r/(2*o),l=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=E=>(E+o)*a,f=E=>(o-E)*a,u=Bd(11),d=Bd(29),p=nn(5),y=e==="apocalypse";{let Y=c.createImageData(1024,1024),nt=t.ground.map(Od);for(let wt=0;wt<1024;wt++)for(let Pt=0;Pt<1024;Pt++){let lt=u(Pt/90,wt/90,5),z=d(Pt/28,wt/28,4),pt=d(Pt/260+9,wt/260+3,3),V=Math.min(1,Math.max(0,(lt-.3)*2.2)),ut=V<.5?nt[0].map((ft,dt)=>Yi(ft,nt[1][dt],V*2)):nt[1].map((ft,dt)=>Yi(ft,nt[2][dt],(V-.5)*2)),Tt=Math.min(1,Math.max(0,(pt-(y?.5:.58))*6));ut=ut.map((ft,dt)=>Yi(ft,nt[3][dt],Tt*(y?.85:.55)));let I=.86+z*.28,vt=(wt*1024+Pt)*4;Y.data[vt]=ut[0]*I,Y.data[vt+1]=ut[1]*I,Y.data[vt+2]=ut[2]*I,Y.data[vt+3]=255}let Q=document.createElement("canvas");Q.width=Q.height=1024,Q.getContext("2d").putImageData(Y,0,0),c.imageSmoothingQuality="high",c.drawImage(Q,0,0,r,r)}let g=E=>{c.beginPath();for(let Y of E)for(let nt of Y)nt.forEach(([Q,wt],Pt)=>Pt?c.lineTo(h(Q),f(wt)):c.moveTo(h(Q),f(wt))),c.closePath()},m=(E,Y)=>{let nt=Math.max(2,E),Q=Math.ceil(r/nt),wt=document.createElement("canvas");wt.width=wt.height=Q;let Pt=wt.getContext("2d");Pt.scale(1/nt,1/nt);let lt=[c.beginPath,c.moveTo,c.lineTo,c.closePath];Y(Pt),c.imageSmoothingEnabled=!0,c.drawImage(wt,0,0,r,r)},b=(E,Y)=>{E.beginPath();for(let nt of Y)for(let Q of nt)Q.forEach(([wt,Pt],lt)=>lt?E.lineTo(h(wt),f(Pt)):E.moveTo(h(wt),f(Pt))),E.closePath()};{let E=y?[1841686,8024400,2762272,9077864]:[8824906,3103274,11124060,4091440];for(let nt=0;nt<9e4;nt++){let Q=p()*r,wt=p()*r,Pt=(.25+p()*.5)*a;c.strokeStyle=kn(E[Math.floor(p()*E.length)],.28+p()*.3),c.lineWidth=.09*a,c.beginPath(),c.moveTo(Q,wt),c.lineTo(Q+(p()-.5)*Pt,wt-Pt),c.stroke()}let Y=y?[]:[15919824,15254090,11832024,14711402];for(let nt=0;nt<(y?0:420);nt++){let Q=p()*r,wt=p()*r,Pt=Y[Math.floor(p()*Y.length)];if(!(u(Q/300,wt/300,2)<.5))for(let lt=0;lt<26;lt++)c.fillStyle=kn(Pt,.5+p()*.4),c.beginPath(),c.arc(Q+(p()-.5)*7*a,wt+(p()-.5)*7*a,(.09+p()*.1)*a,0,7),c.fill()}}m(10,E=>{b(E,i.wood),E.fillStyle=kn(t.woodFloor,.78),E.fill("evenodd")});for(let E of i.lawns){let Y=E.k==="pitch"?t.pitch:E.k==="play"?t.play:t.ground[2];if(m(4,nt=>{b(nt,[E.p]),nt.fillStyle=kn(Y,E.k==="lawn"?.45:.95),nt.fill("evenodd")}),E.k==="pitch"){c.save(),g([E.p]),c.clip("evenodd"),c.fillStyle=kn(y?0:16777215,.05);for(let nt=-r;nt<r*2;nt+=14*a)c.save(),c.translate(nt,0),c.rotate(.5),c.fillRect(0,-r,7*a,r*3),c.restore();c.restore(),c.strokeStyle=kn(y?9077350:15787720,y?.35:.6),c.lineWidth=.5*a,g([E.p]),c.stroke()}}m(8,E=>{E.fillStyle="rgba(0,0,0,0.55)",E.strokeStyle="rgba(0,0,0,0.5)",E.lineWidth=5*a,b(E,i.walls.map(Y=>[Y.p])),E.fill(),E.stroke()});let M=document.createElement("canvas");M.width=M.height=r;let v=M.getContext("2d");v.lineCap=v.lineJoin=c.lineCap=c.lineJoin="round";let F=(E,Y)=>{E.beginPath(),Y.p.forEach(([nt,Q],wt)=>wt?E.lineTo(h(nt),f(Q)):E.moveTo(h(nt),f(Q)))},T=(E,Y,nt=0)=>{for(let Q of Y)E.lineWidth=Math.max(.2,Q.w+nt)*a,F(E,Q),E.stroke()},R=(E,Y)=>{v.globalCompositeOperation="source-over",v.clearRect(0,0,r,r),v.fillStyle=v.strokeStyle="#fff",E(v),v.globalCompositeOperation="source-atop",Y(v),v.globalCompositeOperation="source-over",c.drawImage(M,0,0)},D=(E,Y,nt,Q,wt,Pt)=>{for(let lt=0;lt<Y;lt++)E.fillStyle=kn(nt[Math.floor(p()*nt.length)],Pt*(.4+p()*.6)),E.beginPath(),E.ellipse(p()*r,p()*r,Q+p()*(wt-Q),Q+p()*(wt-Q),p()*3,0,7),E.fill()},w=E=>i.lines.filter(Y=>Y.k===E),_=w("trail");m(3,E=>{E.lineCap=E.lineJoin="round",E.strokeStyle=kn(t.trailEdge,.6),T(E,_,1.6)}),R(E=>T(E,_),E=>{E.fillStyle=kn(t.trail,.95),E.fillRect(0,0,r,r),D(E,9e3,[t.trailEdge,t.ground[2]],.15*a,.5*a,.5)});let A=()=>{let E=.85*a,Y=Math.max(8,Math.round(60/.85)),nt=Math.round(Y*E),Q=document.createElement("canvas");Q.width=Q.height=nt;let wt=Q.getContext("2d"),Pt=nn(17);for(let lt=0;lt<Y;lt++)for(let z=0;z<Y;z++){let pt=Pt(),V=(z+lt%2*.5)*(nt/Y),ut=(lt+.5)*(nt/Y);wt.fillStyle=pt<.5?`rgba(255,244,220,${.05+pt*.16})`:`rgba(30,22,12,${(pt-.5)*.3})`;for(let Tt of[0,-nt])wt.beginPath(),wt.ellipse(V+Tt+(Pt()-.5)*2,ut+(Pt()-.5)*2,E*.36,E*.3,0,0,7),wt.fill()}return c.createPattern(Q,"repeat")},$=w("main"),k=[];for(let[E,Y,nt]of[[w("road"),t.road,t.roadEdge],[$,t.main,t.mainEdge]])E.length&&(m(6,Q=>{Q.lineCap=Q.lineJoin="round",Q.strokeStyle=kn(nt,.75),T(Q,E,4.5)}),c.strokeStyle=kn(nt,.9),T(c,E,.45),R(Q=>T(Q,E),Q=>{if(Q.fillStyle=kn(Y),Q.fillRect(0,0,r,r),y){D(Q,26e3,[1710617,4473664,3814699],.2*a,1.6*a,.55),Q.strokeStyle="rgba(8,8,8,0.75)",Q.lineWidth=.16*a;for(let wt=0;wt<5200;wt++){let Pt=p()*r,lt=p()*r,z=p()*7;Q.beginPath(),Q.moveTo(Pt,lt);for(let pt=0;pt<6;pt++)z+=(p()-.5)*1.6,Pt+=Math.cos(z)*a*1.6,lt+=Math.sin(z)*a*1.6,Q.lineTo(Pt,lt);Q.stroke()}D(Q,5e3,[4868650,5920306],.3*a,1.1*a,.5)}else s.cobbles||(Q.fillStyle=A(),Q.fillRect(0,0,r,r))}));if(y){c.strokeStyle=kn(10130034,.42),c.lineWidth=.18*a,c.lineCap="butt";for(let E of i.lines)E.k==="trail"||E.w<6||(c.setLineDash([3*a,4.5*a+p()*8*a]),c.lineDashOffset=p()*40,F(c,E),c.stroke());c.setLineDash([]),c.lineCap="round"}let Z=[...i.waterLines||[],...k],G=(E,Y=0)=>{i.water.length&&(b(E,i.water),E.fill("evenodd"),Y&&(E.globalCompositeOperation="destination-out",E.lineWidth=2*Y*a,E.stroke(),E.globalCompositeOperation="source-over")),T(E,Z,-2*Y)};m(5,E=>{E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle=kn(y?1842962:2306076,.8),b(E,i.water),E.lineWidth=4*a,E.stroke(),T(E,Z,4)}),R(E=>G(E),E=>{E.fillStyle=kn(t.waterRim),E.fillRect(0,0,r,r)}),R(E=>G(E,.55),E=>{E.fillStyle=kn(t.water),E.fillRect(0,0,r,r)}),g(i.pools),c.fillStyle=kn(y?2832924:4165530),c.fill("evenodd");let U=document.createElement("canvas");U.width=U.height=Math.min(r,2048);{let E=U.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,U.width,U.height),E.scale(U.width/r,U.width/r),E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle="#fff",G(E,.2)}let K=document.createElement("canvas");K.width=K.height=1024;{let E=K.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,1024,1024),E.scale(1024/r,1024/r),E.lineCap=E.lineJoin="round",E.fillStyle="#00f",b(E,i.wood),E.fill("evenodd"),E.strokeStyle="#0f0",T(E,_),E.strokeStyle="#f00",T(E,w("road")),T(E,$),E.fillStyle=E.strokeStyle="#fff",G(E)}M.width=M.height=1;for(let[E,Y,nt,Q]of i.trees){let wt=nt*(y?.22:.42)*a,Pt=c.createRadialGradient(h(E),f(Y),0,h(E),f(Y),wt);Pt.addColorStop(0,`rgba(0,0,0,${Q?.42:.3})`),Pt.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=Pt,c.fillRect(h(E)-wt,f(Y)-wt,wt*2,wt*2)}return{canvas:l,X:h,Y:f,k:a,ctx:c,wetMask:U,kinds:K,wet:i.water.length+Z.length>0}}function uy(i,t={}){let s=document.createElement("canvas"),r=document.createElement("canvas");s.width=r.width=512,s.height=r.height=256;let o=s.getContext("2d"),a=r.getContext("2d"),l=nn(3);a.fillStyle="#000",a.fillRect(0,0,512,256);{o.fillStyle="#e8e6de",o.fillRect(0,0,512,256),t.stained&&(o.drawImage(t.stained,0,0,256,256),o.drawImage(t.stained,256,0,256,256),o.fillStyle="rgba(232,230,222,0.3)",o.fillRect(0,0,512,256));for(let h=0;h<256;h+=16)o.fillStyle=`rgba(0,0,0,${.06+l()*.08})`,o.fillRect(0,h,512,2);for(let h=0;h<90;h++){let f=l()*512,u=3+l()*22,d=o.createLinearGradient(0,0,0,120+l()*136);d.addColorStop(0,`rgba(${30+l()*50},${22+l()*25},10,${.25+l()*.3})`),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(f,0,u,256)}for(let h=0;h<1800;h++)o.fillStyle=`rgba(0,0,0,${l()*.16})`,o.fillRect(l()*512,l()*256,1+l()*9,1+l()*9);let c=o.createLinearGradient(0,166,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(18,16,12,0.75)"),o.fillStyle=c,o.fillRect(0,166,512,90);for(let[h,f]of[[90,!1],[346,!0]]){if(o.fillStyle="#1b1a18",o.fillRect(h-5,96,86,96),o.fillStyle="#050505",o.fillRect(h,101,76,86),f){o.fillStyle="#5a4a36";for(let d=0;d<4;d++)o.save(),o.translate(h+38,112+d*22),o.rotate((l()-.5)*.25),o.fillRect(-46,-7,92,13),o.restore()}else o.strokeStyle="rgba(190,200,200,0.35)",o.lineWidth=2,o.beginPath(),o.moveTo(h,187),o.lineTo(h+22,150),o.lineTo(h+40,176),o.lineTo(h+60,140),o.lineTo(h+76,187),o.stroke();let u=o.createLinearGradient(0,30,0,100);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=u,o.fillRect(h-12,30,100,70)}}return[s,r]}function fy(i,t={}){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=nn(8);{s.fillStyle="#b8b4aa",s.fillRect(0,0,256,256),t.rust&&(s.drawImage(t.rust,0,0,256,256),s.fillStyle="rgba(210,200,185,0.45)",s.fillRect(0,0,256,256));for(let o=0;o<256;o+=32)s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(o,0,3,256),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+3,0,3,256);for(let o=0;o<500;o++)s.fillStyle=`rgba(${90+r()*70},${40+r()*30},${15+r()*15},${r()*.4})`,s.beginPath(),s.ellipse(r()*256,r()*256,2+r()*22,2+r()*12,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";for(let o=0;o<7;o++){let a=r()*256,l=r()*256;s.beginPath();for(let c=0;c<7;c+=.5){let h=10+r()*26;s.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h*.8)}s.closePath(),s.fill()}s.globalCompositeOperation="source-over"}return n}function Ul(i,t=!0){let e=new pi(i);return e.colorSpace=Sn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Bs),e}var oa=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],y=n[1]-t[1],g=n[2]-t[2];(u*g-d*y)*s[0]+(d*p-f*g)*s[1]+(f*y-u*p)*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}mesh(t){let e=new Je;e.setAttribute("position",new Se(this.pos,3)),e.setAttribute("normal",new Se(this.nor,3)),e.setAttribute("uv",new Se(this.uv,2)),e.setAttribute("color",new Se(this.col,3));let n=new We(e,t);return n.castShadow=n.receiveShadow=!0,n}},mo=(i,t=1)=>{let e=new be(i);return[e.r*t,e.g*t,e.b*t]},go=(i,t,e)=>[i,e,-t];function kd(i,t,e={}){let n=cy.apocalypse,s=!0,r=new _n,o=nn(21),a=i.half,l=e.art||{},c=hy(i,n,t,e.groundSize||4096,l),h=[],f=3.2,u=3,[d,p]=uy(t,l),y=new cn({map:Ul(d),vertexColors:!0,roughness:.92,side:dn});s||(y.emissiveMap=Ul(p),y.emissive=new be(16757338),y.emissiveIntensity=2.6);let g=new cn({map:Ul(fy(t,l)),vertexColors:!0,roughness:s?.8:.72,metalness:s?.25:0,side:dn,alphaTest:s?.5:0}),m=new oa,b=new oa,M=new oa,v=[],F=V=>s&&po(V*3.7+1)<.32;for(let V of i.walls){let ut=V.p,Tt=ut.length-1,I=0;for(let Et=0;Et<Tt;Et++)I+=ut[Et][0]*ut[Et+1][1]-ut[Et+1][0]*ut[Et][1];let vt=I>0?1:-1,ft=mo(n.wall[Math.floor(V.t*n.wall.length)%n.wall.length],V.s?.75:1),dt=ft.map(Et=>Et*(s?.5:.62)),L=F(V.g),Ot=Math.floor(po(V.g+.5)*2)*f;for(let Et=0;Et<Tt;Et++){let[Yt,Ht]=ut[Et],[bt,Gt]=ut[Et+1],C=Math.hypot(bt-Yt,Gt-Ht);if(C<.15)continue;let S=(Gt-Ht)/C*vt,mt=-(bt-Yt)/C*vt,j=[S,0,-mt];for(let At=1+o()*3;At<C-.5;At+=2.2+o()*5)o()<(L?.9:.42)&&v.push([Yt+(bt-Yt)*At/C+S*(.9+o()*1.4),Ht+(Gt-Ht)*At/C+mt*(.9+o()*1.4),L]);let yt=L?Math.max(1,Math.round(C/1.3)):1,ct=L?V.h*(.3+.7*po(Yt*13.1+Ht*7.3)):V.h;for(let At=0;At<yt;At++){let Dt=At/yt,Xt=(At+1)/yt,ee=Yi(Yt,bt,Dt),zt=Yi(Ht,Gt,Dt),se=Yi(Yt,bt,Xt),ie=Yi(Ht,Gt,Xt),ve=L?At===yt-1?V.h*(.3+.7*po(bt*13.1+Gt*7.3)):V.h*(.25+.75*o()):V.h,oe=(Ot+C*Dt)/f,Le=(Ot+C*Xt)/f,Ee=Be=>ft.map((xt,ae)=>Yi(dt[ae],xt,Math.min(1,Be/2.2)));m.quad(go(ee,zt,0),go(se,ie,0),go(se,ie,ve),go(ee,zt,ct),j,[oe,0],[Le,0],[Le,ve/u],[oe,ct/u],dt,dt,Ee(ve),Ee(ct)),ct=ve}Ot+=C}}for(let V of i.roofs){if(F(V.g))continue;let[ut,Tt]=V.c,[I,vt]=V.u,ft=-vt,dt=I,L=.45,Ot=(ct,At,Dt)=>go(ut+I*ct+ft*At,Tt+vt*ct+dt*At,Dt),Et=s?.82:1,Yt=V.h+V.r*Et,Ht=V.a+(V.row?.1:L),bt=V.b+L,Gt=V.h-.22,C=mo(n.roof[Math.floor(V.t*n.roof.length)%n.roof.length]),S=C.map(ct=>ct*.8),mt=Math.hypot(bt,Yt-Gt),j=!s&&l.tiles?4.6:2.4;for(let ct of[1,-1]){let At=Math.hypot(Yt-Gt,bt),Dt=[ft*ct*(Yt-Gt)/At,bt/At,-dt*ct*(Yt-Gt)/At];b.quad(Ot(-Ht,ct*bt,Gt),Ot(Ht,ct*bt,Gt),Ot(Ht,0,Yt),Ot(-Ht,0,Yt),Dt,[0,0],[2*Ht/j,0],[2*Ht/j,mt/j],[0,mt/j],S,S,C,C)}let yt=mo(n.wall[Math.floor(V.t*7.3*n.wall.length)%n.wall.length],.9);for(let ct of[1,-1]){let At=[I*ct,0,-vt*ct];m.tri(Ot(ct*V.a,-V.b,V.h),Ot(ct*V.a,V.b,V.h),Ot(ct*V.a,0,V.h+V.r*Et),At,[.5-V.b/f+.5,.02],[.5+V.b/f+.5,.02],[1,.02+V.r*Et/u],yt)}if(!s&&V.a>3&&po(V.g*9.1)<.7){let ct=(po(V.g*2.3)-.5)*V.a*1.2,At=V.b*.35,Dt=V.h+V.r*.4,Xt=Yt+.9,ee=.42,zt=mo(8222316),se=mo(5920078),ie=[[-ee,-ee],[ee,-ee],[ee,ee],[-ee,ee]];for(let ve=0;ve<4;ve++){let[oe,Le]=ie[ve],[Ee,Be]=ie[(ve+1)%4],xt=(oe+Ee)/2,ae=(Le+Be)/2,kt=Math.hypot(xt,ae),jt=[(I*xt+ft*ae)/kt,0,-(vt*xt+dt*ae)/kt];b.quad(Ot(ct+oe,At+Le,Dt),Ot(ct+Ee,At+Be,Dt),Ot(ct+Ee,At+Be,Xt),Ot(ct+oe,At+Le,Xt),jt,[.5,.5],[.5,.5],[.5,.5],[.5,.5],zt,zt,se,se)}}}for(let V of i.flats){let ut=new Li(V.p.map(([dt,L])=>new Kt(dt,L))),Tt=new bs(ut),I=Tt.getAttribute("position"),vt=Tt.getIndex(),ft=mo(s?3486510:7038556);for(let dt=0;dt<vt.count;dt+=3){let L=[0,1,2].map(Ot=>{let Et=vt.getX(dt+Ot);return go(I.getX(Et),I.getY(Et),V.h-(s?.4:.15))});M.tri(L[0],L[1],L[2],[0,1,0],[.5,.5],[.5,.5],[.5,.5],ft)}}r.add(m.mesh(y),b.mesh(g)),r.add(M.mesh(new cn({vertexColors:!0,roughness:1,side:dn})));let T=(V,ut,Tt=e.treeDetail===1?1:2)=>{let I=nn(V),vt=[];for(let Ot=0;Ot<ut;Ot++){let Et=new ar(1,Tt),Yt=Et.getAttribute("position");for(let C=0;C<Yt.count;C++){let S=Yt.getX(C),mt=Yt.getY(C),j=Yt.getZ(C),yt=1+.16*Math.sin(S*5.1+V+Ot)*Math.sin(mt*4.3+Ot*2)+.1*Math.sin(j*7.3+V*3);Yt.setXYZ(C,S*yt,mt*yt*.85,j*yt)}let Ht=Ot===0?.5:.28+I()*.16,bt=I()*6.3,Gt=Ot===0?0:.2+I()*.22;Et.scale(Ht,Ht,Ht),Et.translate(Math.cos(bt)*Gt,.62+(Ot===0?0:(I()-.35)*.3),Math.sin(bt)*Gt),vt.push(Et)}let ft=ra(xu(vt),.001);ft.computeVertexNormals();let dt=ft.getAttribute("position"),L=new Float32Array(dt.count*3);for(let Ot=0;Ot<dt.count;Ot++){let Et=.5+Math.min(1,Math.max(0,(dt.getY(Ot)-.25)/.7))*.62;L[Ot*3]=L[Ot*3+1]=L[Ot*3+2]=Et}return ft.setAttribute("color",new pn(L,3)),ft},R=new In(.035,.06,.5,6);R.translate(0,.25,0);let D=V=>{let ut=nn(V),Tt=[],I=new In(.018,.06,.8,5);I.translate(0,.4,0),Tt.push(I);for(let ft=0;ft<6;ft++){let dt=.2+ut()*.26,L=new In(.006,.02,dt,4);L.translate(0,dt/2,0),L.rotateZ(.5+ut()*.7),L.rotateY(ut()*6.3),L.translate(0,.32+ut()*.4,0),Tt.push(L)}let vt=xu(Tt);return vt.computeVertexNormals(),vt},w=new cn({vertexColors:!0,roughness:.95,flatShading:!1}),_=new cn({color:n.trunk,roughness:1}),A=(V,ut,Tt,I={})=>({geo:T(V,ut),far:e.treeDetail==="near"?T(V,ut,1):null,mat:w,share:Tt,leafy:!0,...I}),$=s?[{geo:D(1),mat:_,share:.4},{geo:D(2),mat:_,share:.35},A(4,2,.25,{thin:!0})]:[A(1,4,.4),A(2,5,.35),A(3,3,.25)],k=e.chunk||1e6,Z=new Map;for(let V of i.trees){if(s&&o()<.42)continue;let ut=o(),Tt=0;for(;Tt<$.length-1&&ut>$[Tt].share;)ut-=$[Tt].share,Tt++;let I=`${Tt}:${Math.floor(V[0]/k)}:${Math.floor(V[1]/k)}`;Z.has(I)||Z.set(I,{kind:$[Tt],list:[],mid:e.chunk?[(Math.floor(V[0]/k)+.5)*k,(Math.floor(V[1]/k)+.5)*k]:[0,0]}),Z.get(I).list.push(V)}let G=new Cn,U=new be;for(let{kind:V,list:ut,mid:Tt}of Z.values()){let I=new di(V.geo,V.mat,ut.length),vt=V.leafy?new di(R,_,ut.length):null;ut.forEach(([dt,L,Ot],Et)=>{let Yt=s&&!V.leafy?(o()-.5)*.5:(o()-.5)*.08;G.position.set(dt-Tt[0],0,-(L-Tt[1])),G.rotation.set(Yt,o()*6.3,Yt*.6);let Ht=Ot*(V.thin?.6:1);if(G.scale.set(Ht*(.85+o()*.3),Ht,Ht*(.85+o()*.3)),G.updateMatrix(),I.setMatrixAt(Et,G.matrix),V.leafy){let bt=o()<n.accentShare,Gt=bt?n.accent:n.leaf;U.setHex(Gt[Math.floor(o()*Gt.length)]).multiplyScalar(.8+o()*.4),I.setColorAt(Et,U),vt.setMatrixAt(Et,G.matrix)}}),I.castShadow=I.receiveShadow=!0;let ft=new _n;if(ft.position.set(Tt[0],0,-Tt[1]),V.far){let dt=new di(V.far,V.mat,ut.length);dt.instanceMatrix=I.instanceMatrix,dt.instanceColor=I.instanceColor,dt.castShadow=dt.receiveShadow=!0;let L=new ul;L.addLevel(I,0),L.addLevel(dt,e.nearTrees||300),ft.add(L)}else ft.add(I);vt&&(vt.castShadow=!0,ft.add(vt)),r.add(ft)}{let V=s?new no(.5,0):ra(new ar(.5,1),.001);V.computeVertexNormals();let ut=new di(V,new cn({roughness:1,flatShading:s}),v.length),Tt=s?[4867904,6051660,3749167,6971474]:[2906666,4027444,2377770,5933628,8014442];v.forEach(([I,vt,ft],dt)=>{let L=s?ft?.8+o()*1.8:.4+o()*.7:1.1+o()*1.5;G.position.set(I,s?L*.12:L*.3,-vt),G.rotation.set(o()*6,o()*6,o()*6),G.scale.set(L*(.8+o()*.6),L*(s?.5+o()*.5:.75),L*(.8+o()*.6)),G.updateMatrix(),ut.setMatrixAt(dt,G.matrix),ut.setColorAt(dt,U.setHex(Tt[Math.floor(o()*Tt.length)]).multiplyScalar(.8+o()*.4))}),ut.castShadow=ut.receiveShadow=!0,r.add(ut)}let K=[];for(let V of i.lines){if(V.k==="trail")continue;let ut=o()*20;for(let Tt=0;Tt<V.p.length-1;Tt++){let[I,vt]=V.p[Tt],[ft,dt]=V.p[Tt+1],L=Math.hypot(ft-I,dt-vt),Ot=(ft-I)/L,Et=(dt-vt)/L,Yt=30;for(let Ht=ut;Ht<L;Ht+=Yt){let bt=o()<.5?1:-1;o()<.55&&K.push([I+Ot*Ht-Et*bt*V.w*.22,vt+Et*Ht+Ot*bt*V.w*.22,Math.atan2(Et,Ot)+(o()-.5)*.9])}ut=(ut-L)%Yt,ut<0&&(ut+=Yt)}}let E=([V,ut])=>Math.abs(V)<a-4&&Math.abs(ut)<a-4;{let V=K.filter(E),ut=new Pn(4.6,.85,1.95);ut.translate(0,.68,0);let Tt=new Pn(2.4,.7,1.75);Tt.translate(-.25,1.42,0);let I=xu([ut,Tt]);I.computeVertexNormals();let vt=new di(I,new cn({roughness:.75,metalness:.35}),V.length),ft=[9062956,5591628,10117688,3815477,6715500,10239786,11569738];V.forEach(([Ot,Et,Yt],Ht)=>{G.position.set(Ot,-.12,-Et),G.rotation.set((o()-.5)*.12,Yt,(o()-.5)*.16),G.scale.set(1,1,1),G.updateMatrix(),vt.setMatrixAt(Ht,G.matrix),vt.setColorAt(Ht,U.setHex(ft[Math.floor(o()*ft.length)])),o()<.1&&h.push([Ot,Et,7,.75,!0])}),vt.castShadow=vt.receiveShadow=!0,r.add(vt);let dt=h.filter(Ot=>Ot[4]),L=new di(new Vs(.55,8,6),new On({color:new be(n.glow).multiplyScalar(5),toneMapped:!1}),dt.length);dt.forEach(([Ot,Et],Yt)=>{G.rotation.set(0,0,0),G.scale.set(1,1.5,1),G.position.set(Ot,1.5,-Et),G.updateMatrix(),L.setMatrixAt(Yt,G.matrix)}),r.add(L)}{let V=c.ctx,{X:ut,Y:Tt,k:I}=c;for(let[vt,ft,dt,L,Ot]of h){if(Ot){let Yt=V.createRadialGradient(ut(vt),Tt(ft),0,ut(vt),Tt(ft),6*I);Yt.addColorStop(0,"rgba(0,0,0,0.8)"),Yt.addColorStop(1,"rgba(0,0,0,0)"),V.fillStyle=Yt,V.fillRect(ut(vt)-6*I,Tt(ft)-6*I,12*I,12*I)}V.globalCompositeOperation="lighter";let Et=V.createRadialGradient(ut(vt),Tt(ft),0,ut(vt),Tt(ft),dt*I);Et.addColorStop(0,kn(n.glow,L)),Et.addColorStop(.4,kn(n.glow,L*.3)),Et.addColorStop(1,kn(n.glow,0)),V.fillStyle=Et,V.fillRect(ut(vt)-dt*I,Tt(ft)-dt*I,2*dt*I,2*dt*I),V.globalCompositeOperation="source-over"}}let Y=Ul(c.canvas,!1),nt=new cn({map:Y,roughness:1});dy(nt,n,l,c.kinds,2*a);let Q=new We(new li(2*a,2*a),nt);Q.rotation.x=-Math.PI/2,Q.receiveShadow=!0,r.add(Q);let wt=new We(new li(9e3,9e3),new cn({color:n.ground[1],roughness:1}));if(wt.rotation.x=-Math.PI/2,wt.position.y=-.05,wt.receiveShadow=!0,r.add(wt),c.wet){let V=new pi(c.wetMask),ut=new We(new li(2*a,2*a),new cn({color:n.water,roughness:.12,metalness:.1,transparent:!0,opacity:.7,alphaMap:V,depthWrite:!1,emissive:n.waterGlow,emissiveIntensity:s?1.6:0}));ut.rotation.x=-Math.PI/2,ut.position.y=.06,ut.receiveShadow=!0,r.add(ut)}let Pt=new ro(n.sun,n.sunPower),lt=new ht(...n.sunDir).normalize();Pt.position.copy(lt.multiplyScalar(900)),Pt.castShadow=!0,Pt.shadow.mapSize.set(e.shadowSize||4096,e.shadowSize||4096);let z=Pt.shadow.camera,pt=e.shadowReach||a*1.05;return z.left=-pt,z.right=pt,z.top=pt,z.bottom=-pt,z.near=100,z.far=2e3,Pt.shadow.bias=-4e-4,Pt.shadow.normalBias=.35,Pt.shadow.radius=s?6:2.5,r.add(Pt,Pt.target,new so(n.skyLight,n.groundLight,n.ambient)),{root:r,theme:n,fog:new eo(n.fog,n.fogDensity)}}function dy(i,t,e,n,s){let r=Object.entries(t.detail||{}).map(([a,[l,c]])=>[a,e[l],c]);if(r.some(([,a])=>!a))return;let o={dKinds:{value:new pi(n)},dSize:{value:s}};for(let[a,l,c]of r){let h=new Vn(l);h.colorSpace=Sn,h.wrapS=h.wrapT=Bs,h.anisotropy=4,h.needsUpdate=!0;let f=document.createElement("canvas");f.width=f.height=16;let u=f.getContext("2d");u.drawImage(l,0,0,16,16);let d=u.getImageData(0,0,16,16).data,p=g=>Math.pow(g/255,2.2),y=[0,0,0];for(let g=0;g<d.length;g+=4)for(let m=0;m<3;m++)y[m]+=p(d[g+m])/256;o[`d_${a}`]={value:h},o[`m_${a}`]={value:new ht(...y)},o[`s_${a}`]={value:c}}i.userData.detail=o,i.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)}}function aa(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n of Object.values(e))n&&n.isTexture&&n.dispose();e.dispose()}t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}function xu(i){let t=[],e=[],n=0;for(let r of i){let o=r.getAttribute("position"),a=r.getIndex();for(let l=0;l<o.count;l++)t.push(o.getX(l),o.getY(l),o.getZ(l));if(a)for(let l=0;l<a.count;l++)e.push(n+a.getX(l));else for(let l=0;l<o.count;l++)e.push(n+l);n+=o.count}let s=new Je;return s.setAttribute("position",new Se(t,3)),s.setIndex(e),s}var xo=(i,t,e)=>Math.max(t,Math.min(e,i)),zd=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function py(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=nn(17),r=(a,l,c,h,f,u)=>{e.save(),e.translate(a,l),e.rotate(f),e.fillStyle=`hsl(${86+s()*30}, ${22+s()*18}%, ${u*.82}%)`,e.beginPath(),e.moveTo(-c/2,0),e.quadraticCurveTo(0,-h,c/2,0),e.quadraticCurveTo(0,h,-c/2,0),e.fill(),e.strokeStyle="rgba(30,40,10,0.35)",e.lineWidth=Math.max(1,h*.12),e.beginPath(),e.moveTo(-c/2,0),e.lineTo(c/2,0),e.stroke(),e.restore()},o=(a,l,c,h,f)=>{let u=a+n/2,d=l+n/2;e.save(),e.beginPath(),e.rect(a+2,l+2,n-4,n-4),e.clip(),e.strokeStyle="#3a2a1c",e.lineWidth=i/300;for(let p=0;p<7;p++){let y=s()*6.28;e.beginPath(),e.moveTo(u,d+n*.25),e.lineTo(u+Math.cos(y)*n*.38,d+Math.sin(y)*n*.38),e.stroke()}for(let p=0;p<c;p++){let y=s()*6.28,g=Math.sqrt(s())*n*.43,m=u+Math.cos(y)*g,b=d+Math.sin(y)*g*.9,M=30+g/(n*.43)*26-(b-d)/n*22+s()*12;r(m,b,h*(.7+s()*.6),f*(.7+s()*.5),y+(s()-.5)*1.4,xo(M,18,64))}e.restore()};e.clearRect(0,0,i,i),o(0,0,650,i*.034,i*.015),o(n,0,1e3,i*.021,i*.01);{let l=n,c=0+n/2,h=l+n/2;e.save(),e.beginPath(),e.rect(2,l+2,n-4,n-4),e.clip();for(let f=0;f<40;f++){let u=s()*6.28,d=n*(.2+s()*.22),p=c+Math.cos(u)*d,y=h+Math.sin(u)*d*.7;e.strokeStyle="#2a2016",e.lineWidth=i/400,e.beginPath(),e.moveTo(c,h),e.lineTo(p,y),e.stroke();for(let g=0;g<40;g++){let m=s(),b=c+(p-c)*m,M=h+(y-h)*m,v=u+(s()<.5?1:-1)*(.5+s()*.6),F=n*.05*(1-m*.5);e.strokeStyle=`hsl(${120+s()*30}, ${22+s()*15}%, ${16+s()*22}%)`,e.lineWidth=i/500,e.beginPath(),e.moveTo(b,M),e.lineTo(b+Math.cos(v)*F,M+Math.sin(v)*F),e.stroke()}}e.restore()}{let a=n,l=n;e.fillStyle="#6e6458",e.fillRect(a,l,n,n);for(let c=0;c<900;c++){let h=a+s()*n,f=l+s()*n,u=8+s()*60,d=50+s()*80;e.fillStyle=`rgba(${d},${d*.9},${d*.78},${.25+s()*.4})`,e.fillRect(h,f,1+s()*4,u)}for(let c=0;c<160;c++)e.fillStyle=`rgba(20,16,12,${.3+s()*.4})`,e.fillRect(a+s()*n,l+s()*n,1+s()*2,20+s()*90)}return t}var Hd={broad:[0,.5],small:[.5,.5],needle:[0,0],bark:[.5,0]},vu={oak:{cell:"broad",cards:120,far:16,bark:[.24,.2,.17],tint:[.29,.33,.14],spread:.62,base:.34,top:.98,lumps:6},beech:{cell:"broad",cards:100,far:14,bark:[.4,.39,.37],tint:[.34,.37,.14],spread:.42,base:.3,top:1,lumps:5},birch:{cell:"small",cards:44,far:10,bark:[.85,.83,.78],tint:[.42,.45,.2],spread:.3,base:.42,top:1,lumps:4},pine:{cell:"needle",cards:54,far:12,bark:[.3,.21,.16],tint:[.15,.2,.14],spread:.3,base:.22,top:1,lumps:0},willow:{cell:"small",cards:100,far:14,bark:[.26,.23,.19],tint:[.37,.41,.21],spread:.6,base:.3,top:.85,lumps:6},dead:{cell:"broad",cards:8,far:4,bark:[.36,.33,.29],tint:[.42,.4,.22],spread:.55,base:.3,top:.95,lumps:5},bush:{cell:"broad",cards:26,far:8,bark:[.3,.26,.22],tint:[.25,.29,.12],spread:1,base:0,top:1,lumps:3}},RM=Object.keys(vu);function Vd(i,t,e,n){let s=vu[i],r=nn(t*7+(e?1:0)*0+3),o=[],a=[],l=[],c=[],h=[],f=[],u=(w,_,A,$,k,Z)=>{o.push(...w),a.push(..._),l.push(...A),c.push(...$),h.push(k),f.push(Z)},d=(w,_,A,$,k,Z,G,U,K,E,Y,nt,Q,wt,Pt,lt)=>{u(w,$,G,E,Q,lt),u(_,k,U,Y,wt,lt),u(A,Z,K,nt,Pt,lt)},[p,y]=Hd.bark,g=(w,_,A,$,k,Z,G)=>{let U=[_[0]-w[0],_[1]-w[1],_[2]-w[2]],K=Math.hypot(...U)||1,E=U.map(z=>z/K),Y=Math.abs(E[1])<.9?[0,1,0]:[1,0,0],nt=[E[1]*Y[2]-E[2]*Y[1],E[2]*Y[0]-E[0]*Y[2],E[0]*Y[1]-E[1]*Y[0]],Q=Math.hypot(...nt);for(let z=0;z<3;z++)nt[z]/=Q;let wt=[E[1]*nt[2]-E[2]*nt[1],E[2]*nt[0]-E[0]*nt[2],E[0]*nt[1]-E[1]*nt[0]],Pt=(z,pt,V)=>{let ut=V/k*Math.PI*2,Tt=Math.cos(ut),I=Math.sin(ut),vt=[nt[0]*Tt+wt[0]*I,nt[1]*Tt+wt[1]*I,nt[2]*Tt+wt[2]*I];return[[z[0]+vt[0]*pt,z[1]+vt[1]*pt,z[2]+vt[2]*pt],vt]},lt=s.bark;for(let z=0;z<k;z++){let[pt,V]=Pt(w,A,z),[ut,Tt]=Pt(w,A,z+1),[I,vt]=Pt(_,$,z+1),[ft,dt]=Pt(_,$,z),L=p+.02+z/k*.46,Ot=p+.02+(z+1)/k*.46,Et=lt.map(Ht=>Ht*.55),Yt=lt;d(pt,ut,I,V,Tt,vt,[L,y+.02],[Ot,y+.02],[Ot,y+.48],Et,Et,Yt,Z,Z,G,0),d(pt,I,ft,V,vt,dt,[L,y+.02],[Ot,y+.48],[L,y+.48],Et,Yt,Yt,Z,G,G,0)}},[m,b]=Hd[s.cell],M=[0,(s.base+s.top)/2+.02,0],v=(w,_,A,$=1,k=0)=>{let Z=Math.abs(_[1])<.85?[0,1,0]:[1,0,0],G=[_[1]*Z[2]-_[2]*Z[1],_[2]*Z[0]-_[0]*Z[2],_[0]*Z[1]-_[1]*Z[0]],U=Math.hypot(...G);G=G.map(vt=>vt/U);let K=[_[1]*G[2]-_[2]*G[1],_[2]*G[0]-_[0]*G[2],_[0]*G[1]-_[1]*G[0]],E=r()*6.28,Y=Math.cos(E),nt=Math.sin(E),Q=[G[0]*Y+K[0]*nt,G[1]*Y+K[1]*nt,G[2]*Y+K[2]*nt],wt=[K[0]*Y-G[0]*nt,K[1]*Y-G[1]*nt,K[2]*Y-G[2]*nt];if(k){K=[0,-1,0],G=[_[2],0,-_[0]];let vt=Math.hypot(...G)||1;G=G.map(ft=>ft/vt),Q.splice(0,3,...G),wt.splice(0,3,...K)}let Pt=A/2,lt=A*$/2,z=(vt,ft)=>[w[0]+Q[0]*Pt*vt+wt[0]*lt*ft,w[1]+Q[1]*Pt*vt+wt[1]*lt*ft,w[2]+Q[2]*Pt*vt+wt[2]*lt*ft],pt=[z(-1,-1),z(1,-1),z(1,1),z(-1,1)],V=pt.map(vt=>{let ft=[vt[0]-M[0],(vt[1]-M[1])*1.3,vt[2]-M[2]],dt=Math.hypot(...ft)||1,L=[ft[0]/dt*.75+_[0]*.25,ft[1]/dt*.75+_[1]*.25,ft[2]/dt*.75+_[2]*.25],Ot=Math.hypot(...L);return L.map(Et=>Et/Ot)}),ut=pt.map(vt=>{let ft=Math.hypot(vt[0]-M[0],(vt[1]-M[1])*1.2,vt[2]-M[2])/(s.spread+.05),dt=xo((vt[1]-s.base)/(s.top-s.base),0,1),L=xo(.14+.86*Math.pow(.55*xo(ft,0,1)+.45*dt,1.35),.12,1)*(.62+.38*(_[1]*.5+.5));return[L,L*.98,L*.94]}),Tt=[[m+.01,b+.01],[m+.49,b+.01],[m+.49,b+.49],[m+.01,b+.49]],I=pt.map(vt=>xo(vt[1],.2,1));d(pt[0],pt[1],pt[2],V[0],V[1],V[2],Tt[0],Tt[1],Tt[2],ut[0],ut[1],ut[2],I[0],I[1],I[2],1),d(pt[0],pt[2],pt[3],V[0],V[2],V[3],Tt[0],Tt[2],Tt[3],ut[0],ut[2],ut[3],I[0],I[2],I[3],1)},F=Math.max(4,Math.round((e?s.far:s.cards)*(n&&!e?.62:1))),T=e?4:6,R=[(r()-.5)*.06,0,(r()-.5)*.06];if(i==="pine"){g([0,0,0],[R[0],1,R[2]],.016,.003,T,0,.6);for(let w=0;w<F;w++){let _=w/F,A=s.base+(s.top-s.base)*(1-Math.pow(1-_,1.2))*.95,$=(1-(A-s.base)/(s.top-s.base))*.27+.03,k=w*2.4+r()*.6,Z=$*(.5+r()*.5),G=[Math.cos(k)*Z+R[0]*A,A,Math.sin(k)*Z+R[2]*A];v(G,[Math.cos(k)*.5,.85,Math.sin(k)*.5],(e?.3:.17)*(.8+$*2),1)}}else if(i==="bush")for(let w=0;w<F;w++){let _=r()*6.28,A=r()*1.3,$=.35+r()*.2,k=[Math.cos(_)*Math.cos(A),Math.sin(A),Math.sin(_)*Math.cos(A)];v([k[0]*$,.35+k[1]*$*.7,k[2]*$],k,e?.75:.5,1)}else{let w=s.base+.04+r()*.06,_=[R[0],w,R[2]],A=i==="birch"?.011:i==="dead"?.026:.02;g([0,-.05,0],_,A*1.35,A,T,0,.15);let $=[],k=s.lumps+Math.floor(r()*2);for(let Z=0;Z<k;Z++){let G=Z/k*6.28+r()*.8,U=r(),K=s.spread*(.45+r()*.4)*(i==="beech"||i==="birch"?.75:1),E=s.base+.12+(s.top-s.base-.2)*(i==="beech"?U:.25+U*.6);$.push([Math.cos(G)*K*.7+R[0],E,Math.sin(G)*K*.7+R[2],s.spread*(.3+r()*.16)])}$.push([R[0],s.top-s.spread*.3,R[2],s.spread*.38]);for(let[Z,G,U]of $){let K=[_[0]+(Z-_[0])*.5+(r()-.5)*.05,_[1]+(G-_[1])*.55,_[2]+(U-_[2])*.5+(r()-.5)*.05];g(_,K,A*.75,A*.5,Math.max(4,T-2),.15,.4),e||g(K,[Z*.92,G-.02,U*.92],A*.5,A*.22,4,.4,.7),i==="dead"&&g([Z*.92,G-.02,U*.92],[Z*1.25+(r()-.5)*.1,G+.1,U*1.25],A*.22,.003,4,.7,.9)}for(let Z=0;Z<F;Z++){let G=$[Z%$.length],U=r()*6.28,K=(r()-.3)*1.6,E=G[3]*(.45+.55*Math.sqrt(r())),Y=[Math.cos(U)*Math.cos(K),Math.sin(K),Math.sin(U)*Math.cos(K)],nt=[G[0]+Y[0]*E,G[1]+Y[1]*E*.8,G[2]+Y[2]*E],Q=(e?.42:.19)*(i==="birch"?.8:1)*(.85+r()*.3);i==="willow"?v([nt[0]*1.08,nt[1]-.06,nt[2]*1.08],Y,Q*.7,2.4,1):v(nt,Y,Q,1)}}let D=new Je;return D.setAttribute("position",new Se(o,3)),D.setAttribute("normal",new Se(a,3)),D.setAttribute("uv",new Se(l,2)),D.setAttribute("color",new Se(c,3)),D.setAttribute("wind",new Se(h,1)),D.setAttribute("leaf",new Se(f,1)),D.computeBoundingSphere(),D}function my(i,t,e){let n=new cn({map:i,vertexColors:!0,roughness:.62,side:dn,alphaTest:.42,envMapIntensity:.5});return n.alphaToCoverage=!0,n.customProgramCacheKey=()=>"forest",n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{uSunView:e,uSun:{value:new be(16767144)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}var yu=["oak","beech","birch","pine","willow","dead","bush"],vo=4,Wd=2,gy=(i,t)=>{let e=i*2-1,n=t*2-1,s=(e+n)/2,r=(e-n)/2;return new ht(s,Math.max(0,1-Math.abs(s)-Math.abs(r)),r).normalize()},xy=`
  vec2 hemiEnc(vec3 d) {
    d.y = max(d.y, 0.0);
    d /= abs(d.x) + abs(d.y) + abs(d.z);
    return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
  }
  vec3 impRight(vec3 v) { vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;function Gd(i,t,e,n,s,r){let o={tImpA:{value:i},tImpN:{value:t},uBox:{value:n},uN:{value:e},uTime:s.uTime,uWind:s.uWind},a=r?new Jo({depthPacking:hu}):new cn({roughness:.8,envMapIntensity:.45,alphaTest:.5,side:dn});return r||(a.alphaToCoverage=!0),a.customProgramCacheKey=()=>r?"imp-depth":"imp",a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 tint; attribute float fam; attribute float fade;
      uniform vec4 uBox[${yu.length}]; uniform float uN, uTime, uWind;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      ${xy}`).replace("#include <begin_vertex>",`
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
      vCell = vec2(mod(float(fi), ${vo}.0), floor(float(fi) / ${vo}.0));
      vTint = tint; vFade = fade;
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uN;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      vec2 impUV(vec2 f) { return (vCell * uN + f + clamp(vQ, 0.01, 0.99)) / vec2(${vo}.0 * uN, ${Wd}.0 * uN); }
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
            normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>")},a}function vy(i,t,{N:e,F:n}){let s=vo*e*n,r=Wd*e*n,o={generateMipmaps:!0,minFilter:ms,magFilter:Pi,depthBuffer:!0},a=new Rn(s,r,{...o,colorSpace:Sn}),l=new Rn(s,r,o),c=`attribute float leaf; varying vec2 vUv; varying vec3 vCol; varying vec3 vN; varying float vLeaf;
    void main() { vUv = uv; vCol = color; vN = normal; vLeaf = leaf; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,h=(M,v)=>new gn({uniforms:{map:{value:v}},vertexColors:!0,side:dn,vertexShader:c,fragmentShader:M}),f=t[0].map,u=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vCol; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(t.rgb * vCol * mix(1.0, 0.85, vLeaf), 1.0); }`,f),d=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vLeaf); }`,f),p=new zs,y=new ss(-1,1,1,-1,.01,10),g=[],m={rt:i.getRenderTarget(),color:i.getClearColor(new be),alpha:i.getClearAlpha(),auto:i.autoClear,tone:i.toneMapping};i.autoClear=!1,i.toneMapping=Ii;let b=performance.now();for(let[M,v,F]of[[a,u,[0,0,0]],[l,d,[.5,1,.5]]])i.setRenderTarget(M),i.setClearColor(new be(...F),0),i.clear(),yu.forEach((T,R)=>{let w=t.find(U=>U.fam===T).hi;w.computeBoundingSphere();let _=w.boundingSphere,A=_.radius*1.02,$=_.center;g[R]=new En($.x,$.y,$.z,A);let k=new We(w,v);p.add(k),y.left=-A,y.right=A,y.top=A,y.bottom=-A,y.near=.01,y.far=A*6,y.updateProjectionMatrix();let Z=R%vo,G=Math.floor(R/vo);for(let U=0;U<e;U++)for(let K=0;K<e;K++){let E=gy(K/(e-1),U/(e-1)),Y=new ht(E.z,0,-E.x);Y.length()<1e-4&&Y.set(1,0,0),Y.normalize(),y.up.copy(new ht().crossVectors(E,Y)),y.position.copy($).addScaledVector(E,A*3),y.lookAt($),M.viewport.set((Z*e+K)*n,(G*e+U)*n,n,n),M.scissor.copy(M.viewport),M.scissorTest=!0,i.setRenderTarget(M),i.render(p,y)}p.remove(k)}),M.scissorTest=!1,M.viewport.set(0,0,s,r),M.scissor.set(0,0,s,r);return i.setRenderTarget(m.rt),i.setClearColor(m.color,m.alpha),i.autoClear=m.auto,i.toneMapping=m.tone,u.dispose(),d.dispose(),{atlasA:a.texture,atlasN:l.texture,boxes:g,ms:performance.now()-b,bytes:s*r*4*2*4/3,size:[s,r]}}function Xd(i,{phone:t,sunDir:e,bushes:n=[],hAt:s,U:r,nearWater:o,wild:a=null,impostors:l=!0}){let c=new pi(py(t?512:1024));c.colorSpace=Sn,c.anisotropy=4;let h={value:new ht},f=my(c,r,h),u=new _n,d=[],p=["oak","beech","birch","pine","willow","dead","bush"];for(let z of p)for(let pt=0;pt<(z==="dead"||z==="bush"?2:3);pt++){let V=p.indexOf(z)*10+pt;d.push({fam:z,map:c,hi:Vd(z,V,!1,t),lo:Vd(z,V,!0,t)})}let y=z=>d.map((pt,V)=>pt.fam===z?V:-1).filter(pt=>pt>=0),g=[],m=new Cn,b=nn(29),M=(z,pt)=>{let V=(L,Ot)=>{let Et=Math.sin(L*127.1+Ot*311.7)*43758.5453;return Et-Math.floor(Et)},ut=Math.floor(z),Tt=Math.floor(pt),I=z-ut,vt=pt-Tt,ft=I*I*(3-2*I),dt=vt*vt*(3-2*vt);return(V(ut,Tt)*(1-ft)+V(ut+1,Tt)*ft)*(1-dt)+(V(ut,Tt+1)*(1-ft)+V(ut+1,Tt+1)*ft)*dt},v=(z,pt=0,V=0)=>{let ut=M(pt/130+4.2,V/130-2.6),Tt=M(pt/210-1.3,V/210+5.1)-.5,I=vu[z].tint,vt=(.78+b()*.42)*(.66+.5*ut),ft=(b()-.5)*.18+Tt*.22,dt=b()<.06?1:0;return[I[0]*vt*(1+ft+dt*.6),I[1]*vt*(1-dt*.15),I[2]*vt*(1-ft)]};function F(z,pt,V,ut,Tt,I=s){let vt=y(z),ft=vt[Math.floor(b()*vt.length)],dt=z==="bush"?ut:xo(ut*1.55+2.5,5,19)*(z==="pine"?1.25:z==="birch"?1.1:1)*(.85+b()*.3),L=I(pt,V);m.position.set(pt,L-.05,-V),m.rotation.set((b()-.5)*.08,b()*6.3,(b()-.5)*.08);let Ot=z==="bush"?1.6+b()*.8:.9+b()*.3;return m.scale.set(dt*Ot,dt*(z==="bush"?.8:1),dt*Ot*(.9+b()*.2)),m.updateMatrix(),{id:Tt,type:"tree",fam:z,kind:ft,x:pt,y:V,size:ut,H:dt,z:L,matrix:m.matrix.clone(),tint:v(z,pt,V),r:dt*.35,blot:0}}i.forEach(([z,pt,V,ut],Tt)=>{let I=zd(z*.37+pt*1.13),vt;o(z,pt)&&I<.55?vt="willow":I<.03?vt="dead":ut?vt=I<.42?"oak":I<.64?"beech":I<.84?"birch":"pine":vt=I<.45?"oak":I<.75?"beech":I<.9?"pine":"birch",g.push(F(vt,z,pt,V,`t${Tt}`))}),n.forEach(([z,pt,V],ut)=>g.push(F("bush",z,pt,V*1.6,`b${ut}`)));let T=[];a&&a.list.forEach(([z,pt,V],ut)=>{let Tt=zd(z*.11+pt*.7);T.push(F(Tt<.4?"pine":Tt<.75?"oak":"beech",z,pt,V,`w${ut}`,a.at))});let R=(z,pt)=>(z.geometry.setAttribute("tint",new Ms(new Float32Array(pt*3),3)),z.geometry.setAttribute("fade",new Ms(new Float32Array(pt).fill(1),1)),z.count=0,z.frustumCulled=!1,z.userData.items=[],u.add(z),z),D=z=>g.filter(pt=>pt.kind===z).length+64,w=d.map((z,pt)=>{let V=ut=>{let Tt=D(pt),I=R(new di(ut,f,Tt),Tt);return I.castShadow=!0,I.receiveShadow=!0,I};return{hi:V(z.hi.clone()),lo:V(z.lo.clone())}}),_=null,A=null,$=t?150:230,k=t?260:420,Z=30,G=new rr,U=new Ze,K=new _s,E={p:new ht(1e9,0,0),q:new ns},Y=!0,nt=l,Q=(z,pt,V)=>{let ut=z.count++;z.instanceMatrix.array.set(pt.matrix.elements,ut*16),z.geometry.attributes.tint.array.set(pt.tint,ut*3),z.geometry.attributes.fade.array[ut]=V,z.geometry.attributes.fam&&(z.geometry.attributes.fam.array[ut]=yu.indexOf(pt.fam)),z.userData.items.push(pt)};function wt(z){U.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G.setFromProjectionMatrix(U);let pt=[...w.flatMap(I=>[I.hi,I.lo]),..._?[_]:[]];for(let I of pt)I.count=0,I.userData.items.length=0;let V=z.position,ut=_&&nt,Tt=(I,vt)=>{if(I.edit?.del)return;let ft=I.matrix.elements;if(K.center.set(ft[12],ft[13]+I.H*.5,ft[14]),K.radius=I.H*.7+10,!G.intersectsSphere(K))return;let dt=V.distanceTo(K.center);if(vt){ut&&Q(_,I,1);return}dt<$?Q(w[I.kind].hi,I,1):(!ut||dt<k)&&Q(w[I.kind].lo,I,ut&&dt>k-Z?(k-dt)/Z:1),ut&&dt>k-Z&&Q(_,I,dt<k?1-(k-dt)/Z:1)};for(let I of g)Tt(I,!1);for(let I of T)Tt(I,!0);for(let I of pt){I.instanceMatrix.needsUpdate=!0;for(let vt of["tint","fade","fam"])I.geometry.attributes[vt]&&(I.geometry.attributes[vt].needsUpdate=!0);I.visible=I.count>0}E.p.copy(V),E.q.copy(z.quaternion),Y=!1}let Pt=0,lt={impostorMs:0,impostorBytes:0,atlas:null};return{group:u,count:g.length,items:g,material:f,stats:lt,lod(z){h.value.copy(e).transformDirection(z.matrixWorldInverse);let pt=z.position.distanceTo(E.p)>Math.max(4,z.position.y*.04)||1-Math.abs(z.quaternion.dot(E.q))>4e-4;(Y||pt)&&wt(z)},bake(z){if(A||!l)return;A=vy(z,d,t?{N:8,F:64}:{N:8,F:96});let pt=g.length+T.length+64;_=R(new di(new li(1,1),Gd(A.atlasA,A.atlasN,8,A.boxes,r,!1),pt),pt),_.geometry.setAttribute("fam",new Ms(new Float32Array(pt),1)),_.customDepthMaterial=Gd(A.atlasA,A.atlasN,8,A.boxes,r,!0),_.castShadow=!0,_.receiveShadow=!0,lt.impostorMs=Math.round(A.ms),lt.impostorBytes=Math.round(A.bytes),lt.atlas=A.size,Y=!0},setImpostors(z){nt=z,Y=!0},get baked(){return!!A},dirty(){Y=!0},pickables(){return w.flatMap(z=>[z.hi,z.lo]).filter(z=>z.count>0)},add(z,pt,V,ut){let Tt=ut?ut.fam:z.startsWith("tree:")?z.slice(5):z==="bush"?"bush":["oak","beech","birch","pine"][Math.floor(b()*4)],I=F(Tt,pt,V,ut?ut.size:Tt==="bush"?2:6,`ta${Pt++}`);return ut&&(I.kind=ut.kind,I.tint=ut.tint.slice()),g.filter(vt=>vt.kind===I.kind).length+1>=w[I.kind].hi.instanceMatrix.count?null:(g.push(I),Y=!0,I)}}}var _u=i=>i*i*(3-2*i),yy=(i,t,e)=>_u(Math.min(1,Math.max(0,(e-i)/(t-i))));function _y(i,t,e=0){let n=(l,c)=>{let h=Math.sin(l*127.1+c*311.7+e*74.7)*43758.5453;return h-Math.floor(h)},s=Math.floor(i),r=Math.floor(t),o=_u(i-s),a=_u(t-r);return(n(s,r)*(1-o)+n(s+1,r)*o)*(1-a)+(n(s,r+1)*(1-o)+n(s+1,r+1)*o)*a}var Nl=(i,t,e=5)=>{let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*_y(i*r,t*r,o),r*=2.03,s*=.5;return n};function qd({half:i,phone:t,noiseTex:e,U:n,floor:s=-150}){let r=new _n,o=i*.92,a=9e3,l=t?56:96,c=t?112:192,h=R=>o*2.1+Math.sin(R*3)*160+Math.sin(R*7+1.3)*70,f=(R,D)=>{let w=Math.hypot(R,D),_=Nl(R/900,D/900)*150+Nl(R/230+7,D/230)*40,A=Math.max(0,(w-1500)/6e3)*380,$=Math.abs(w-h(Math.atan2(D,R))),k=Math.exp(-(($/260)**2))*70,Z=Math.min(1,Math.max(0,(w-o)/300));return s-30+(_-60-k)*(.35+.65*Z)+A},u=(R,D)=>{let w=Math.hypot(R,D),_=Math.abs(w-h(Math.atan2(D,R))),A=6,$=Math.hypot(f(R+A,D)-f(R-A,D),f(R,D+A)-f(R,D-A))/(2*A),k=Nl(R/1300+3.1,D/1300-1.7,4)*.9+Nl(R/330,D/330,3)*.35+$*1.6;return k+=(f(R,D)-s)/900,k-=Math.exp(-((_/650)**2))*.32,k+=Math.exp(-(((w-o)/220)**2))*.5,yy(.55,.63,k)},d=[],p=[],y=[];for(let R=0;R<=l;R++){let D=R/l,w=o*.35,_=w*Math.pow(a/w,D*D*.4+D*.6);for(let A=0;A<=c;A++){let $=A/c*Math.PI*2,k=Math.cos($)*_,Z=Math.sin($)*_;d.push(k,f(k,Z),-Z),y.push(_<o?1:u(k,Z))}}for(let R=0;R<l;R++)for(let D=0;D<c;D++){let w=R*(c+1)+D,_=w+c+1;p.push(w,_,w+1,w+1,_,_+1)}let g=new Je;g.setAttribute("position",new Se(d,3)),g.setAttribute("wood",new Se(y,1)),g.setIndex(p),g.computeVertexNormals();let m={tNoise:{value:e},uR0:{value:o},...n},b=new cn({roughness:1,color:16777215});b.customProgramCacheKey=()=>"wild2",b.onBeforeCompile=R=>{Object.assign(R.uniforms,m),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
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
      }`)};let M=new We(g,b);M.receiveShadow=!1,r.add(M);let v=[];{let R=nn(55),D=t?3e3:9e3;for(let w=0;w<D*4&&v.length<D;w++){let _=R()*Math.PI*2,A=o+20+Math.pow(R(),1.8)*950,$=Math.cos(_)*A,k=Math.sin(_)*A;u($,k)<.55+R()*.3||v.push([$,k,7+R()*7])}for(let w=0;w<(t?120:360);w++){let _=R()*Math.PI*2,A=o+200+R()*900,$=Math.cos(_)*A,k=Math.sin(_)*A;u($,k)>.3||v.push([$,k,8+R()*6])}}{let R=[];for(let k=0;k<=360;k++){let Z=k/360*Math.PI*2,G=h(Z);R.push([Math.cos(Z)*G,Math.sin(Z)*G])}let w=[];for(let k=0;k<R.length-1;k++){let[Z,G]=R[k],[U,K]=R[k+1],E=Math.hypot(U-Z,K-G),Y=-(K-G)/E,nt=(U-Z)/E,Q=14*(.8+.4*Math.sin(k*.37)),wt=14*(.8+.4*Math.sin((k+1)*.37)),Pt=f(Z,G)+3,lt=f(U,K)+3,z=[[Z-Y*Q,G-nt*Q,Pt],[Z+Y*Q,G+nt*Q,Pt],[U+Y*wt,K+nt*wt,lt],[U-Y*wt,K-nt*wt,lt]];for(let pt of[0,2,1,0,3,2])w.push(z[pt][0],z[pt][2],-z[pt][1])}let _=new Je;_.setAttribute("position",new Se(w,3));let A=new Float32Array(w.length);for(let k=1;k<A.length;k+=3)A[k]=1;_.setAttribute("normal",new pn(A,3));let $=new cn({color:1713190,roughness:.06,metalness:0,envMapIntensity:2.2,side:dn});r.add(new We(_,$))}let F={tNoise:{value:e},uTime:n.uTime,uColor:{value:new be(14208962)},uFog:{value:1},uR0:{value:o}},T=new gn({uniforms:F,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1900.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 700.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w), ang = atan(-w.y, w.x);
        float riv = uR0 * 2.1 + sin(ang * 3.0) * 160.0 + sin(ang * 7.0 + 1.3) * 70.0;
        float valley = exp(-pow((r - riv) / 520.0, 2.0));
        float a = smoothstep(0.32, 0.8, n) * (0.25 + 0.75 * valley) * smoothstep(uR0 * 1.02, uR0 * 1.4, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.18 * uFog);
      }`});for(let R of[s-55,s-25]){let D=new We(new lr(o,a*.95,96,1),T);D.rotation.x=-Math.PI/2,D.position.y=R,D.renderOrder=2,r.add(D)}return{group:r,height:f,trees:v,mist:F}}var Wt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},gi=(i,t,e)=>Math.max(t,Math.min(e,i)),dr=(i,t,e)=>i+(t-i)*e,Si=i=>i*Math.PI/180,mi=0,Jt=(i,t,e)=>[i,e+mi,-t],te=(i,t=1)=>{let e=new be(i);return[e.r*t,e.g*t,e.b*t]},My=(i,t,e)=>[dr(i[0],t[0],e),dr(i[1],t[1],e),dr(i[2],t[2],e)],ue=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],xi=i=>{let t=0;for(let e=0;e<i.length-1;e++)t+=i[e][0]*i[e+1][1]-i[e+1][0]*i[e][1];return t/2},yo=i=>{let t=0,e=0,n=i.length-1;for(let s=0;s<n;s++)t+=i[s][0],e+=i[s][1];return[t/n,e/n]},by={clay:"town-clay.jpg",clayN:"town-clay-n.jpg",slate:"town-slate.jpg",slateN:"town-slate-n.jpg",road:"town-road.jpg",yard:"town-yard.jpg",grass:"town-grass.jpg",meadow:"town-meadow.jpg",stone:"town-stone.jpg",wood:"town-wood.jpg",plaster:"plaster.jpg"};function Kd(i=""){let t={};return Promise.all(Object.entries(by).map(([e,n])=>new Promise(s=>{let r=new Image;r.onload=()=>{t[e]=r,s()},r.onerror=()=>s(),r.src=i+n}))).then(()=>t)}var Ui={sun:16765858,sunPower:3.6,elevation:22,sky:11056320,horizon:15912856,below:6114102,envPower:.62,fog:13217416,fogDensity:.0011};function wy(i,t=[0,0]){if(Number.isInteger(i.landmark)&&i.walls[i.landmark])return Math.floor(i.walls[i.landmark].g/64);let e=new Map,n=new Set;for(let o of i.walls){let a=Math.floor(o.g/64);e.has(a)||e.set(a,{pts:[],A:0});let l=e.get(a);l.pts.push(...o.p.slice(0,-1)),l.A+=Math.abs(xi(o.p));for(let c=0;c<o.p.length-1;c++)Xn(t[0],t[1],...o.p[c],...o.p[c+1])<10&&n.add(a)}let s=-1,r=-1;for(let[o,a]of e){if(a.A<180||n.has(o))continue;let l=rs(a.pts,a.A);if(!l||l.fill<.6||l.a>32||l.b<4)continue;let c=Math.hypot(l.c[0]-t[0],l.c[1]-t[1]),h=Math.min(a.A,600)*Math.exp(-c/70)*(.8+.4*Wt(o*1.37+.2));h>r&&(r=h,s=o)}return s}function Yd(i,t){let e=[],n=0;for(let s of i.walls)Math.floor(s.g/64)===t&&(e.push(...s.p.slice(0,-1)),n+=Math.abs(xi(s.p)));return e.length?rs(e,n):null}function Sy(i,{exaggerate:t=1,area:e=null}={}){let n=i.height,s=i.half,r=2,o=Math.ceil(2*s/r)+1,a=new Float32Array(o*o),l=(p,y,g,m)=>{g=gi(g,0,y-1.001),m=gi(m,0,y-1.001);let b=Math.floor(g),M=Math.floor(m),v=g-b,F=m-M,T=M*y+b;return(p[T]*(1-v)+p[T+1]*v)*(1-F)+(p[T+y]*(1-v)+p[T+y+1]*v)*F},c=()=>0;if(n){let p=n.n,y=n.step,g=new Float32Array(p*p),m=new Float32Array(p*p);for(let M=0;M<p*p;M++)g[M]=n.min+n.d[M]*n.q;for(let M=0;M<2;M++){for(let v=0;v<p;v++)for(let F=0;F<p;F++){let T=0,R=0;for(let D=-1;D<=1;D++)for(let w=-1;w<=1;w++){let _=F+w,A=v+D;_>=0&&A>=0&&_<p&&A<p&&(T+=g[A*p+_],R++)}m[v*p+F]=T/R}[g,m]=[m,g]}let b=l(g,p,(p-1)/2,(p-1)/2);c=(M,v)=>(l(g,p,(M+s)/y,(v+s)/y)-b)*t}let h=(p,y,g,m)=>{for(let b=0;b<p.length-1;b++){let[M,v]=p[b],[F,T]=p[b+1],R=y/2+m,D=Math.max(0,Math.floor((Math.min(M,F)-R+s)/r)),w=Math.min(o-1,Math.ceil((Math.max(M,F)+R+s)/r)),_=Math.max(0,Math.floor((Math.min(v,T)-R+s)/r)),A=Math.min(o-1,Math.ceil((Math.max(v,T)+R+s)/r));for(let $=_;$<=A;$++)for(let k=D;k<=w;k++){let Z=Xn(-s+k*r,-s+$*r,M,v,F,T);if(Z>=R)continue;let G=Z<y/2?1:1-(Z-y/2)/m,U=G*G*(3-2*G),K=$*o+k;g*U>a[K]&&(a[K]=g*U)}}};for(let p of i.waterLines||[])h(p.p,p.w+1,1.5,6);for(let p of[...i.water||[],...i.pools||[]])for(let y of p){h(y,1,.9,3);let g=1e9,m=1e9,b=-1e9,M=-1e9;for(let[v,F]of y)g=Math.min(g,v),b=Math.max(b,v),m=Math.min(m,F),M=Math.max(M,F);for(let v=m;v<=M;v+=r)for(let F=g;F<=b;F+=r)if(la(y,F,v)){let T=Math.round((v+s)/r)*o+Math.round((F+s)/r);T>=0&&T<a.length&&(a[T]=Math.max(a[T],1.2))}}for(let p of i.lines)p.k!=="trail"&&h(p.p,p.w,.12,1.5);let f=(p,y)=>c(p,y)-l(a,o,(p+s)/r,(y+s)/r);if(!e)return{at:f,flat:!n};let u=1e9;for(let p=0;p<e.length;p++)u=Math.min(u,Xn(0,0,...e[p],...e[(p+1)%e.length]));return{at:(p,y)=>{let g=f(p,y);if(Math.hypot(p,y)<u-8)return g;let m=bu(e,p,y);if(m>-5)return g;let b=Math.sin(p*.031+y*.017)*Math.sin(y*.027-p*.013),M=(fr(p*.06+1,y*.055+2)-.5)*2,v=Math.max(0,-m-5+b*10+M*4),F=Math.min(1,v/60),T=Math.sin(p*.0041+y*.0027)*.9+Math.sin(y*.011-p*.007)*.35,R=Fl(.55,.85,Math.sin(p*.057+y*.021+b*2)*Math.sin(y*.049-p*.033)*.5+.5),D=F*5+T+M*.3,w=D-Math.floor(D),_=(Math.floor(D)-T+dr(Fl(.5,1,w),w,R))/5,A=gi(_*.7+F*.3,0,1),$=Fl(0,.08,F)*A,k=((fr(p*.045+y*.012,y*.05-p*.01)-.5)*1.6+(fr(p*.17+3.1,y*.15-p*.06)-.5)*.9+(fr(p*.43-y*.2,y*.39+5.7)-.5)*.4)*6;return g-$*(150+k*2)-Math.min(v,4)*.6+k*$-Math.min(140,Math.max(0,v-58)*1.5)},flat:!n,floor:-150}}function fr(i,t){let e=(c,h)=>{let f=Math.sin(c*127.1+h*311.7)*43758.5453;return f-Math.floor(f)},n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o);return(e(n,s)*(1-a)+e(n+1,s)*a)*(1-l)+(e(n,s+1)*(1-a)+e(n+1,s+1)*a)*l}var Fl=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function ws(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function os(i,{repeat:t=!0,srgb:e=!0,aniso:n=8}={}){let s=i instanceof HTMLCanvasElement?new pi(i):new Vn(i);return e&&(s.colorSpace=Sn),t&&(s.wrapS=s.wrapT=Bs),s.anisotropy=n,s.needsUpdate=!0,s}function Ey(i=256,t=9){let e=ws(i),n=e.getContext("2d"),s=n.createImageData(i,i),r=nn(t),o=l=>{let c=new Float32Array(l*l);for(let h=0;h<c.length;h++)c[h]=r();return(h,f)=>{let u=h/i*l,d=f/i*l,p=Math.floor(u),y=Math.floor(d),g=u-p,m=d-y,b=(F,T)=>c[(T%l+l)%l*l+(F%l+l)%l],M=g*g*(3-2*g),v=m*m*(3-2*m);return dr(dr(b(p,y),b(p+1,y),M),dr(b(p,y+1),b(p+1,y+1),M),v)}},a=[[o(4),o(8),o(16)],[o(8),o(16),o(32)],[o(16),o(32),o(64)]];for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(l*i+c)*4;for(let f=0;f<3;f++){let[u,d,p]=a[f];s.data[h+f]=gi((u(c,l)*.55+d(c,l)*.3+p(c,l)*.15)*255,0,255)}s.data[h+3]=255}return n.putImageData(s,0,0),e}var Ty=(()=>{let t=(n,s,r,o,a={})=>({x:n/512,y:1-s/512,w:r/512,h:o/512,...a}),e=(n,s,r)=>({x:n/512,y:r/2/512,w:s/512,h:r/512,door:!0});return{timber:[t(66,88,48,56),t(320,88,48,56),t(192,214,44,46),t(448,214,44,46),t(66,344,48,56),t(448,344,48,56),e(260,46,150)],stone:[t(128,110,34,64,{arch:!0}),t(384,110,34,64,{arch:!0}),t(100,370,34,64,{arch:!0}),e(330,52,150)],plank:[t(150,100,40,40),t(400,110,40,40),t(120,360,40,40),e(330,60,160)]}})();function Ay(i,t){let s=ws(512,512),r=s.getContext("2d"),o=nn(i.length*7+3),a=(u,d,p,y=1)=>{if(u){r.globalAlpha=y;for(let g=0;g<512;g+=p)for(let m=0;m<512;m+=d)r.drawImage(u,m,g,d,p);r.globalAlpha=1}},l=[],c=(u,d,p,y,g=!1)=>{if(r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-p/2-4,d-y/2-4,p+8,y+8),r.fillStyle="#0e0c0b",r.beginPath(),g?(r.moveTo(u-p/2,d+y/2),r.lineTo(u-p/2,d-y/2+p/2),r.arc(u,d-y/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+y/2)):r.rect(u-p/2,d-y/2,p,y),r.fill(),r.fillStyle="rgba(70,52,36,0.9)",r.fillRect(u-1.5,d-y/2,3,y),r.fillRect(u-p/2,d-1.5,p,3),r.fillStyle="rgba(150,140,120,0.55)",r.fillRect(u-p/2-6,d+y/2+2,p+12,5),!g&&o()<.7){let m=["#3f5a4a","#5a3f30","#44505e","#6a5a3a","#4a3a2a"][Math.floor(o()*5)];r.fillStyle=m,r.fillRect(u-p/2-4-p*.48,d-y/2-2,p*.46,y+4),r.fillRect(u+p/2+4,d-y/2-2,p*.46,y+4),r.fillStyle="rgba(0,0,0,0.25)";for(let b of[u-p/2-4-p*.48,u+p/2+4])for(let M=1;M<4;M++)r.fillRect(b,d-y/2+M*y/4,p*.46,2)}l.push([u,d,p,y,g])},h=(u,d,p)=>{r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-d/2-4,512-p-4,d+8,p+4),r.fillStyle="#4a3424",r.fillRect(u-d/2,512-p,d,p),r.fillStyle="rgba(0,0,0,0.3)";for(let y=1;y<4;y++)r.fillRect(u-d/2+y*d/4,512-p,2,p);r.fillStyle="#1c1814",r.fillRect(u+d/4,512-p/2,4,4)};if(i==="timber"){r.fillStyle="#e9e2d2",r.fillRect(0,0,512,512),a(t.plaster,256,256,.75);for(let d=0;d<1800;d++)r.fillStyle=`rgba(${80+o()*50},${62+o()*40},${40+o()*30},${o()*.08})`,r.fillRect(o()*512,o()*512,3+o()*30,2+o()*12);let u=(d,p,y,g,m)=>{r.strokeStyle="#2e2219",r.lineWidth=m,r.beginPath(),r.moveTo(d,p),r.lineTo(y,g),r.stroke()};for(let d of[0,256]){for(let y of[5,128,256,384,507])u(y,d,y,d+256,10);u(0,d+5,512,d+5,11),u(0,d+168,512,d+168,9),u(0,d+251,512,d+251,11);let p=d?1:-1;for(let[y,g]of[[5,128],[256,384]])u(p>0?y:g,d+168,p>0?g:y,d+8,7);for(let[y,g]of[[128,256],[507,384]])u(y,d+168,g,d+8,7)}t.wood&&(r.save(),r.globalCompositeOperation="multiply",r.globalAlpha=.35,a(t.wood,128,128),r.restore()),c(66,88,48,56),c(320,88,48,56),c(192,214,44,46),c(448,214,44,46),c(66,344,48,56),c(448,344,48,56),h(260,46,150)}else if(i==="stone")r.fillStyle="#b8ab98",r.fillRect(0,0,512,512),a(t.stone,256,256),c(128,110,34,64,!0),c(384,110,34,64,!0),c(100,370,34,64,!0),h(330,52,150);else{if(r.fillStyle="#7a6650",r.fillRect(0,0,512,512),t.wood){r.save(),r.translate(512,0),r.rotate(Math.PI/2);for(let u=0;u<512;u+=256)for(let d=0;d<768;d+=256)r.drawImage(t.wood,d-128,u,256,256);r.restore()}r.fillStyle="rgba(255,235,200,0.16)",r.fillRect(0,0,512,512),c(150,100,40,40),c(400,110,40,40),c(120,360,40,40),h(330,60,160)}for(let u=0;u<120;u++){let d=o()*512,p=4+o()*26,y=o()<.5?0:256,g=r.createLinearGradient(0,y,0,y+60+o()*120);g.addColorStop(0,`rgba(40,30,20,${.08+o()*.15})`),g.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=g,r.fillRect(d,y,p,200)}let f=r.createLinearGradient(0,422,0,512);f.addColorStop(0,"rgba(40,32,22,0)"),f.addColorStop(1,"rgba(40,32,22,0.35)"),r.fillStyle=f,r.fillRect(0,422,512,90),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="rgba(0,0,0,0.55)";for(let[u,d,p,y,g]of l)r.beginPath(),g?(r.moveTo(u-p/2,d+y/2),r.lineTo(u-p/2,d-y/2+p/2),r.arc(u,d-y/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+y/2)):r.rect(u-p/2+2,d-y/2+2,p-4,y-4),r.fill();return r.restore(),s}function Ry(i){let t=ws(256),e=t.getContext("2d");return e.fillStyle="#6a5440",e.fillRect(0,0,256,256),i.wood&&e.drawImage(i.wood,0,0,256,256),t}function Cy(i,t){let s=ws(256,128),r=s.getContext("2d"),o=h=>`#${new be(h).getHexString()}`,a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,o(Ui.sky)),a.addColorStop(.42,o(14206632)),a.addColorStop(.5,o(Ui.horizon)),a.addColorStop(.52,o(9074008)),a.addColorStop(1,o(Ui.below)),r.fillStyle=a,r.fillRect(0,0,256,128);let l=((-i+90)/360%1+1)%1,c=.5-t/180;for(let h of[-256,0,256]){let f=r.createRadialGradient(l*256+h,c*128,0,l*256+h,c*128,56.32);f.addColorStop(0,"rgba(255,236,190,1)"),f.addColorStop(.08,"rgba(255,214,150,0.85)"),f.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=f,r.fillRect(0,0,256,128)}return s}var Bl=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}get count(){return this.pos.length/9}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],y=n[1]-t[1],g=n[2]-t[2],m=u*g-d*y,b=d*p-f*g,M=f*y-u*p;if(!s){let v=Math.hypot(m,b,M)||1;s=[m/v,b/v,M/v],s[1]<-.01&&(s=s.map(F=>-F))}m*s[0]+b*s[1]+M*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}box(t,e,n,s,r,o,a,l,c=l,h=1){let f=Math.cos(a),u=Math.sin(a),d=-u,p=f,y=(m,b,M)=>Jt(t+f*m+d*b,e+u*m+p*b,M),g=[[-r,-o],[r,-o],[r,o],[-r,o]];for(let m=0;m<4;m++){let[b,M]=g[m],[v,F]=g[(m+1)%4],T=(b+v)/2,R=(M+F)/2,D=Math.hypot(T,R),w=[(f*T+d*R)/D,0,-(u*T+p*R)/D],_=Math.hypot(v-b,F-M)/h,A=(s-n)/h;this.quad(y(b,M,n),y(v,F,n),y(v,F,s),y(b,M,s),w,[0,0],[_,0],[_,A],[0,A],ue(l,.8),ue(l,.8),l,l)}this.quad(y(-r,-o,s),y(r,-o,s),y(r,o,s),y(-r,o,s),[0,1,0],[0,0],[2*r/h,0],[2*r/h,2*o/h],[0,2*o/h],c)}geometry(){let t=new Je;return t.setAttribute("position",new Se(this.pos,3)),t.setAttribute("normal",new Se(this.nor,3)),t.setAttribute("uv",new Se(this.uv,2)),t.setAttribute("color",new Se(this.col,3)),t}mesh(t){let e=new We(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},Py=["#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;`],Mu=["#include <project_vertex>",`#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
    vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
    vWorld = (modelMatrix * wp).xyz; vWorldN = normalize(mat3(modelMatrix) * wn); }`];function _o(i,t,e,n){return i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace(...Py).replace(Mu[0],i.isMeshBasicMaterial?Mu[1].replace("objectNormal","vec3(0.0, 1.0, 0.0)"):Mu[1]),e.vhead&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+e.vhead)),e.vertex&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.vertex)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;
`+(e.head||""));for(let[r,o]of Object.entries(e))r==="head"||r==="vhead"||r==="vertex"||(r[0]==="="?s.fragmentShader=s.fragmentShader.replace(`#include <${r.slice(1)}>`,o):s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,`#include <${r}>
${o}`))},i}var jd=`
  vec4 noTile(sampler2D t, vec2 uv, vec2 w, float scale) {
    float k = texture2D(tNoise, w / scale).r * 8.0;
    float i = floor(k), f = fract(k);
    vec2 oa = sin(vec2(3.0, 7.0) * i), ob = sin(vec2(3.0, 7.0) * (i + 1.0));
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec4 a = textureGrad(t, uv + oa, dx, dy), b = textureGrad(t, uv + ob, dx, dy);
    return mix(a, b, smoothstep(0.2, 0.8, f - 0.1 * dot(a.rgb - b.rgb, vec3(1.0))));
  }`;function ur(i,t,{roof:e=!1,tiles:n=8,key:s,windows:r=!1,U:o={},noTile:a=!1}){return _o(i,{tNoise:{value:t},...o},{head:"uniform sampler2D tNoise; uniform float uNight, uWet; float gWin; float gThatch = 0.0;"+jd,[a?"=map_fragment":"map_fragment"]:(a?`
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
        th *= 0.7 + 0.6 * texture2D(tNoise, vWorld.xz / 2.9 + vWorld.y * 0.1).r;
        th *= 0.88 + 0.24 * texture2D(tNoise, vec2(tu.x * 0.12, tu.y * 0.6) + 0.3).b;
        float pn = texture2D(tNoise, vWorld.xz / 8.0 + vec2(0.2, vWorld.y * 0.05)).b;
        th = mix(th, vec3(0.3, 0.22, 0.11) * (0.8 + 0.3 * strand), smoothstep(0.68, 0.74, pn) * 0.75);
        float lowR = 1.0 - smoothstep(0.0, 2.8, tu.y);
        float mossT = smoothstep(0.5, 0.8, texture2D(tNoise, vWorld.xz / 3.7).g + lowR * 0.3);
        th = mix(th, vec3(0.05, 0.058, 0.025), mossT * 0.6);
        th *= mix(0.55, 1.0, smoothstep(0.0, 0.5, tu.y));
        diffuseColor.rgb = th * vColor.g * (1.0 - uWet * 0.3);
      }
      #endif`,normal_fragment_maps:"if (gThatch > 0.5) normal = normalize(mix(normal, nonPerturbedNormal, 0.9));",roughnessmap_fragment:"roughnessFactor *= 1.0 - uWet * 0.45; roughnessFactor = mix(roughnessFactor, 0.97, gThatch);"}:{roughnessmap_fragment:"roughnessFactor *= 1.0 - uWet * 0.45;"},emissivemap_fragment:r?`{
      vec2 cell = floor(vMapUv * vec2(4.0, 2.0)) + floor(vWorld.xz / 5.0);
      float on = step(0.35, fract(sin(dot(cell, vec2(17.1, 91.7))) * 43758.5453));
      totalEmissiveRadiance += vec3(1.0, 0.58, 0.24) * smoothstep(0.2, 0.5, gWin) * on * uNight * 2.6;
    }`:""},s+(a?"-nt":"")+(r?"-w":""))}function Iy(i,t){let e=t||i.boundary;if(e&&e.length>2)return xi([...e,e[0]])<0?[...e].reverse():e.slice();let n=i.half-58,s=4.2,r=[];for(let o=0;o<112;o++){let a=o/112*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=n/Math.pow(Math.abs(l)**s+Math.abs(c)**s,1/s);r.push([Math.round(l*h*10)/10,Math.round(c*h*10)/10])}return r}function bu(i,t,e){let n=1e9,s=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[r],[c,h]=i[o];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s),n=Math.min(n,Xn(t,e,a,l,c,h))}return s?n:-n}function Dy(i,t={},e=[]){let n=[],s=(i.waterLines||[]).map(u=>({...u})),r=[...i.water||[]],o=(u,d)=>{let p=t[d];if(!p?.del){if(p?.k==="water"){s.push({p:u.p,w:Math.max(2.5,(p.w??u.w)*.7),i:d});return}n.push({...u,w:p?.w??u.w,i:d})}};i.lines.forEach(o),e.forEach((u,d)=>{!u?.p||u.p.length<2||(u.k==="road"?o({k:"road",w:u.w||5,p:u.p,drawn:d},`d${d}`):u.k==="river"?s.push({p:u.p,w:u.w||6,i:`d${d}`,drawn:d}):u.k==="lake"&&u.p.length>2&&r.push([[...u.p,u.p[0]]]))});let a=n.filter(u=>u.k!=="trail").map(u=>{let d=1e9,p=1e9,y=-1e9,g=-1e9;for(let[m,b]of u.p)d=Math.min(d,m),y=Math.max(y,m),p=Math.min(p,b),g=Math.max(g,b);return{l:u,x0:d,y0:p,x1:y,y1:g,m:u.w/2+8}}),l=u=>{let d=0,p=0;for(let y=1;y<u.p.length;y++){let[g,m]=u.p[y-1],[b,M]=u.p[y],v=Math.max(1,Math.ceil(Math.hypot(b-g,M-m)/3));for(let F=0;F<v;F++){let T=g+(b-g)*F/v,R=m+(M-m)*F/v;d++,a.some(D=>T>D.x0-D.m&&T<D.x1+D.m&&R>D.y0-D.m&&R<D.y1+D.m&&D.l.p.some((w,_)=>_>0&&Xn(T,R,...D.l.p[_-1],...w)<D.m))&&p++}}return d>0&&p/d>.7},c=n.filter(u=>u.k!=="trail"||u.drawn!==void 0||!l(u)),h=u=>{let d=u.slice(0,-1);for(let p=0;p<2;p++){let y=[];for(let g=0;g<d.length;g++){let m=d[g],b=d[(g+1)%d.length];y.push([m[0]*.75+b[0]*.25,m[1]*.75+b[1]*.25],[m[0]*.25+b[0]*.75,m[1]*.25+b[1]*.75])}d=y}return[...d,d[0]]},f=(i.pools||[]).map(u=>[h(u[0]),...u.slice(1)]);return{...i,lines:c,waterLines:s,water:r,pools:f}}function Qd(i,t={}){let e=t.art||{},n=t.tier==="phone",s=!n,r=t.edits||{},o=Dy(i,r.roads,r.drawn),a=o.half,l=new _n,c=nn(21),h=Iy(o,t.boundary),f=Sy(o,{exaggerate:t.exaggerate??1,area:h}),u=f.at,d=(x,P,O=0)=>bu(h,x,P)>O,p=t.landmark??wy(o,t.centre||[0,0]),y=t.sunAzimuth??235,g=t.sunElevation??Ui.elevation,m=new ht(Math.sin(Si(y))*Math.cos(Si(g)),Math.sin(Si(g)),-Math.cos(Si(y))*Math.cos(Si(g))).normalize(),b={buildings:0,trees:0,clutter:0,infill:0,types:{}},M=os(Ey(),{srgb:!1,aniso:1}),v=new ii(a),F=new ii(a),T=[],R=[],D=[],w=[],_=[],A=[],$=new ii(a);for(let x of o.wood)$.fill(x);{let x=new ii(a);x.fill([h]);for(let P=0;P<v.d.length;P++)x.d[P]||(v.d[P]=1);v.stroke(h,11,!0)}let k=(x,P=!0)=>e[x]?os(e[x],{repeat:P}):null,Z=x=>e[x]?os(e[x],{srgb:!1}):null,G={uNight:{value:0},uWet:{value:0},uRain:{value:0},uTime:{value:0},uWind:{value:1},uSkyC:{value:new be(9414082)},uCloudSh:{value:1}},U={};for(let x of["timber","stone","plank"])U[x]=ur(new cn({map:os(Ay(x,e)),vertexColors:!0,roughness:.93}),M,{key:"wall",windows:!0,U:G});let K={clay:ur(new cn({map:k("clay"),normalMap:Z("clayN"),normalScale:new Kt(2.4,2.4),vertexColors:!0,roughness:.78}),M,{roof:!0,tiles:8,key:"clay",U:G,noTile:!0}),slate:ur(new cn({map:k("slate"),normalMap:Z("slateN"),normalScale:new Kt(1.3,1.3),vertexColors:!0,roughness:.7}),M,{roof:!0,tiles:24,key:"slate",U:G,noTile:!0})},E=ur(new cn({map:os(Ry(e)),vertexColors:!0,roughness:.9}),M,{key:"trim",U:G}),Y=ur(new cn({map:k("stone"),vertexColors:!0,roughness:.95}),M,{key:"stone",U:G,noTile:!0}),nt=_o(new On({vertexColors:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),G,{head:"uniform float uNight;",color_fragment:"diffuseColor.rgb = mix(vec3(0.03, 0.026, 0.022), diffuseColor.rgb * 2.2, uNight) + diffuseColor.rgb * 0.06;"},"glow"),Q=["timber","stone","plank","clay","slate","trim","masonry","glow","detail"],wt=x=>x in U?U[x]:x in K?K[x]:x==="trim"||x==="detail"?E:x==="glow"?nt:Y,Pt=128,lt=new Map,z=[],pt=new Map,V=[.035,.03,.026],ut=()=>{let x=Object.fromEntries(Q.map(O=>[O,new Bl])),P=x.glow.tri.bind(x.glow);return x.glow.tri=(O,B,ot,tt,st,X,St,H,et,J)=>{P(O,B,ot,tt,st,X,St,H,et,J),x.trim.tri(O,B,ot,tt,st,X,St,V)},x},Tt=(x,P)=>{let O=`${Math.floor(x/Pt)}:${Math.floor(P/Pt)}`;return lt.has(O)||lt.set(O,ut()),lt.get(O)},I=null,vt=null;function ft(x,P,O,B,ot,tt,st){I=st||Tt(O,B);let X=u(O,B),St=X;for(let[H,et]of tt||[]){let J=u(H,et);X=Math.max(X,J),St=Math.min(St,J)}return mi=X,vt={id:x,type:P,x:O,y:B,r:ot,z:X,drop:St-X,T:I,start:Q.map(H=>I[H].pos.length/3)},b.types[P]=(b.types[P]||0)+1,vt}function dt(x={}){let P=Object.assign(vt,x);return P.end=Q.map(O=>P.T[O].pos.length/3),z.push(P),pt.set(P.id,P),vt=null,mi=0,P}let L=6.4,Ot=6.4,Et=[15853263,15259316,15722972,14468768,15127232,14077368,13615784].map(x=>te(x,1)),Yt=[16777215,15260875,13682876,15786184,13156532].map(x=>te(x)),Ht=[16777215,14206124,12101780,10128508].map(x=>te(x)),bt=[[1.35,1,.82],[1.2,1.02,.9],[1.05,.86,.74],[1.4,1,.74],[.9,.8,.7],[1.25,.92,.78],[.8,.72,.64],[1.15,.78,.6]],Gt=[[.56,.6,.68],[.46,.5,.57],[.52,.52,.55],[.62,.58,.56],[.4,.44,.5]],C=(x,P)=>x[Math.floor(P*x.length)%x.length],S=te(13486271),mt=te(1183500),j=te(13616046);function yt(x,P,O,B,ot=0,tt={}){let st=x.length-1,X=xi(x)>0?1:-1,St=I[O],H=tt.jetty?Math.min(3,P-1.4):0,et=H?$d(x,.42):x,J=gt=>gt/Math.max(Ot,P+.1),q=Math.min(0,tt.drop??vt?.drop??0)-.25,at=(gt,Rt,Vt,It,Ct,Ft)=>{let Ut=ot;for(let ne=0;ne<st;ne++){let[fe,Zt]=gt[ne],[Nt,he]=gt[ne+1],$t=Math.hypot(Nt-fe,he-Zt);if($t<.1)continue;let qt=(he-Zt)/$t*X,ce=-(Nt-fe)/$t*X,_e=Ut/L,Ne=(Ut+$t)/L;if(St.quad(Jt(fe,Zt,Rt),Jt(Nt,he,Rt),Jt(Nt,he,Vt),Jt(fe,Zt,Vt),[qt,0,-ce],[_e,J(Rt)],[Ne,J(Rt)],[Ne,J(Vt)],[_e,J(Vt)],It,It,Ct,Ct),Ft){let le=O==="stone"?.02:.07,Qt=O==="stone"?.25:.6;I.masonry.quad(Jt(fe+qt*le,Zt+ce*le,q),Jt(Nt+qt*le,he+ce*le,q),Jt(Nt+qt*le,he+ce*le,Qt),Jt(fe+qt*le,Zt+ce*le,Qt),[qt,0,-ce],[Ut/2,q/2],[(Ut+$t)/2,q/2],[(Ut+$t)/2,Qt/2],[Ut/2,Qt/2],te(6971476),te(6971476),te(10523780),te(10523780))}Ut+=$t}},it=ue(B,.5),W=ue(B,.97),rt=ue(B,.78);if(H){at(x,0,1,it,W,!0),at(x,1,H,W,ue(B,.8)),at(et,H,P,ue(B,.95),rt);for(let gt=0;gt<st;gt++){let Rt=x[gt],Vt=x[gt+1],It=et[gt],Ct=et[gt+1],Ft=Math.hypot(Vt[0]-Rt[0],Vt[1]-Rt[1]);if(Ft<.1)continue;let Ut=(Vt[1]-Rt[1])/Ft*X,ne=-(Vt[0]-Rt[0])/Ft*X;I.trim.quad(Jt(Rt[0],Rt[1],H),Jt(Vt[0],Vt[1],H),Jt(Ct[0],Ct[1],H),Jt(It[0],It[1],H),[0,-1,0],[0,0],[Ft/1.5,0],[Ft/1.5,.2],[0,.2],te(2760728)),I.trim.quad(Jt(It[0]+Ut*.03,It[1]+ne*.03,H-.02),Jt(Ct[0]+Ut*.03,Ct[1]+ne*.03,H-.02),Jt(Ct[0]+Ut*.03,Ct[1]+ne*.03,H+.3),Jt(It[0]+Ut*.03,It[1]+ne*.03,H+.3),[Ut,0,-ne],[0,0],[Ft/1.5,0],[Ft/1.5,.15],[0,.15],te(4864040))}}else at(x,0,1,it,W,!0),at(x,1,P,W,rt);tt.quoins&&At(x,P,X),(s||tt.detail)&&ct(H?[[x,0,H],[et,H,P]]:[[x,0,P]],O,ot,X,P)}function ct(x,P,O,B,ot){let tt=Ty[P];if(!tt)return;let st=Math.max(Ot,ot+.1),X=I.detail,St=Math.abs(O*13.7+ot*3.1),H=[te(11024938),te(14200896),te(9067168),te(15261904),te(12081770)],et=[te(3820092),te(5913130),te(4081232),te(5917748),te(4864554),te(6960166)];for(let[J,q,at]of x){let it=O;for(let W=0;W<J.length-1;W++){let[rt,gt]=J[W],[Rt,Vt]=J[W+1],It=Math.hypot(Rt-rt,Vt-gt);if(It<.1)continue;let Ct=(Rt-rt)/It,Ft=(Vt-gt)/It,Ut=Ft*B,ne=-Ct*B;for(let fe of tt){let Zt=fe.y*st,Nt=Zt+fe.h*st/2,he=Zt-fe.h*st/2;if(!(he<q+.2||Nt>at-.15))for(let $t=Math.floor((it-O)/L)-1;$t*L+O<it+It+L;$t++){let qt=($t+fe.x)*L+O-it,ce=fe.w*L/2;if(qt-ce<.45||qt+ce>It-.45)continue;let _e=Wt(St+$t*7.1+fe.x*31+W*3.3),Ne=rt+Ct*qt,le=gt+Ft*qt,Qt=(Ue,ze,ln)=>Jt(Ne+Ct*Ue+Ut*ze,le+Ft*Ue+ne*ze,ln),Pe=[Ut,0,-ne];if(fe.door){let Ue=ce+.25,ze=Nt+.12,ln=.65;X.quad(Qt(-Ue,.02,ze+.35),Qt(Ue,.02,ze+.35),Qt(Ue,ln,ze),Qt(-Ue,ln,ze),[Ut*.5,.86,-ne*.5],[0,0],[1,0],[1,.3],[0,.3],te(6961704));for(let $e of[-1,1])X.tri(Qt($e*Ue,.02,ze+.35),Qt($e*Ue,ln,ze),Qt($e*Ue,.02,ze-.3),[Ct*$e,0,-Ft*$e],[0,0],[.2,0],[0,.2],te(3811870));continue}{let Ue=P==="stone",ze=te(Ue?11576462:4863526),ln=Math.atan2(Ft,Ct),$e=ce+.14,tn=.13;X.quad(Qt(-$e,tn,he-.16),Qt($e,tn,he-.16),Qt($e,tn,he-.02),Qt(-$e,tn,he-.02),Pe,[0,0],[.2,0],[.2,.05],[0,.05],ue(ze,.75)),Ue&&X.quad(Qt(-$e-.06,.05,Nt+.02),Qt($e+.06,.05,Nt+.02),Qt($e+.06,.05,Nt+.2),Qt(-$e-.06,.05,Nt+.2),Pe,[0,0],[.2,0],[.2,.05],[0,.05],ue(ze,.95))}if(!fe.arch){if(_e<.8){let Ue=ce*.95,ze=1.2+Wt(_e*9.1)*.9,ln=et[Math.floor(Wt(_e*3.7)*6)];for(let $e of[-1,1]){let tn=$e*(ce+.04),Ri=Math.cos(ze),ge=Math.sin(ze),Ve=tn+$e*Ue*Ri,Ie=.04+Ue*ge,Fe=[Ct*$e*ge-Ut*Ri,0,-(Ft*$e*ge-ne*Ri)];for(let we=0;we<2;we++){let Me=we/2+.015,He=(we+1)/2-.015,de=tn+(Ve-tn)*Me,De=tn+(Ve-tn)*He,vn=.04+(Ie-.04)*Me+.005,un=.04+(Ie-.04)*He+.005;X.quad(Qt(de,vn,he-.02),Qt(De,un,he-.02),Qt(De,un,Nt+.02),Qt(de,vn,Nt+.02),Fe,[0,0],[.25,0],[.25,.5],[0,.5],ue(ln,.62+.22*Wt(_e*11.3+we+$e)))}X.quad(Qt(Ve,Ie,he-.02),Qt(tn,.04,he-.02),Qt(tn,.04,Nt+.02),Qt(Ve,Ie,Nt+.02),[-Ct*$e*ge,0,Ft*$e*ge],[0,0],[.25,0],[.25,.5],[0,.5],ue(ln,.7))}}if(_e>.45&&he>1.6){let Ue=ce+.05,ze=he-.05;X.box(Ne+Ut*.14,le+ne*.14,ze-.2,ze,Ue,.12,Math.atan2(Ft,Ct),te(4863012),te(3811868),.5);let ln=H[Math.floor(Wt(_e*5.3)*5)];X.box(Ne+Ut*.16,le+ne*.16,ze,ze+.16,Ue*.92,.13,Math.atan2(Ft,Ct),ue(te(3824170),.9),ln,.5)}}}}it+=It}}}function At(x,P,O){let B=x.length-1;for(let ot=0;ot<B;ot++){let tt=x[ot],st=x[(ot-1+B)%B],X=x[ot+1],St=[st[0]-tt[0],st[1]-tt[1]],H=[X[0]-tt[0],X[1]-tt[1]],et=Math.hypot(...St),J=Math.hypot(...H);if(!(et<1.5||J<1.5||Math.abs((St[0]*H[0]+St[1]*H[1])/(et*J))>.5))for(let[q,at,it,W]of[[St,et,st,tt],[H,J,tt,X]]){let rt=(W[1]-it[1])/at*O,gt=-(W[0]-it[0])/at*O,Rt=q[0]/at,Vt=q[1]/at,It=0;for(let Ct=.6;Ct<P-.3;Ct+=.34,It++){let Ft=(It%2?.32:.6)*(.9+Wt(ot+Ct)*.2),Ut=tt[0]+rt*.035,ne=tt[1]+gt*.035,fe=ue(te(14866112),.85+Wt(Ct*7+ot)*.25);I.masonry.quad(Jt(Ut,ne,Ct),Jt(Ut+Rt*Ft,ne+Vt*Ft,Ct),Jt(Ut+Rt*Ft,ne+Vt*Ft,Ct+.3),Jt(Ut,ne,Ct+.3),[rt,0,-gt],[0,Ct/2],[Ft/2,Ct/2],[Ft/2,(Ct+.3)/2],[0,(Ct+.3)/2],fe)}}}}function Dt(x){let[P,O]=x.c,[B,ot]=x.u,tt=-ot,st=B,X=(Zt,Nt,he)=>Jt(P+B*Zt+tt*Nt,O+ot*Zt+st*Nt,he),St=I[x.mat],H=x.mat==="clay"?2.6:2.2,et=x.seed??0,J=x.eave+x.rise,q=x.oe??.5,at=x.og??.3,it=x.eave-x.rise*q/x.b,W=x.b+q,rt=x.a+at,gt=Math.hypot(W,J-it),Rt=ue(x.tint,.8),Vt=x.tint,It=x.hip?Math.max(0,rt-W):rt,Ct=Math.max(1,Math.min(6,Math.round(rt/2.2))),Ft=x.sag??0,Ut=Zt=>J-Ft*Math.sin(Math.PI*Zt),ne=Zt=>it-Ft*.35*Math.sin(Math.PI*Zt);for(let Zt of[1,-1]){for(let Nt=0;Nt<Ct;Nt++){let he=Nt/Ct,$t=(Nt+1)/Ct,qt=-rt+2*rt*he,ce=-rt+2*rt*$t,_e=qt*It/rt,Ne=ce*It/rt,le=.86+.28*Wt(et*3.7+Nt*5.1+Zt),Qt=.94+.12*Wt(et+Nt*1.9-Zt),Pe=[Rt[0]*le*Qt,Rt[1]*le,Rt[2]*le/Qt],Ue=[Vt[0]*le*Qt,Vt[1]*le,Vt[2]*le/Qt];St.quad(X(qt,Zt*W,ne(he)),X(ce,Zt*W,ne($t)),X(Ne,0,Ut($t)),X(_e,0,Ut(he)),null,[qt/H,0],[ce/H,0],[Ne/H,gt/H],[_e/H,gt/H],Pe,Pe,Ue,Ue)}I.trim.quad(X(-rt,Zt*W,it),X(rt,Zt*W,it),X(rt,Zt*W,it-.22),X(-rt,Zt*W,it-.22),[tt*Zt,0,-st*Zt],[0,0],[2*rt/1.5,0],[2*rt/1.5,.15],[0,.15],te(4864556))}if(x.tint[0]>5){let Zt=ue(x.tint,1),Nt=[x.tint[0],x.tint[1]*.85,x.tint[2]*.85],he=($t,qt)=>[[$t-.55,qt+(J-it)*(.55/W)+.04],[$t+.12,qt+.26],[$t+.3,qt-.02],[$t+.12,qt-.32],[$t-.25,qt-.36]];for(let $t of[1,-1])for(let qt=0;qt<Ct;qt++){let ce=qt/Ct,_e=(qt+1)/Ct,Ne=-rt+2*rt*ce,le=-rt+2*rt*_e,Qt=he(W,ne(ce)),Pe=he(W,ne(_e));for(let Ue=0;Ue<Qt.length-1;Ue++){let ze=[X(Ne,$t*Qt[Ue][0],Qt[Ue][1]),X(le,$t*Pe[Ue][0],Pe[Ue][1]),X(le,$t*Pe[Ue+1][0],Pe[Ue+1][1]),X(Ne,$t*Qt[Ue+1][0],Qt[Ue+1][1])],ln=Qt[Ue+1][0]-Qt[Ue][0],$e=Qt[Ue+1][1]-Qt[Ue][1],tn=Math.hypot(ln,$e)||1,Ri=-$e/tn,ge=ln/tn;St.quad(...ze,[tt*$t*Ri,ge,-st*$t*Ri],[Ne/H,0],[le/H,0],[le/H,.05],[Ne/H,.05],Zt)}}if(x.hip)for(let $t of[1,-1]){let qt=he(rt,it);for(let ce=0;ce<qt.length-1;ce++){let _e=qt[ce+1][0]-qt[ce][0],Ne=qt[ce+1][1]-qt[ce][1],le=Math.hypot(_e,Ne)||1,Qt=-Ne/le,Pe=_e/le;St.quad(X($t*qt[ce][0],-W,qt[ce][1]),X($t*qt[ce][0],W,qt[ce][1]),X($t*qt[ce+1][0],W,qt[ce+1][1]),X($t*qt[ce+1][0],-W,qt[ce+1][1]),[B*$t*Qt,Pe,-ot*$t*Qt],[-W/H,0],[W/H,0],[W/H,.05],[-W/H,.05],Zt)}}if(It>.3){let $t=[[-.6,-.28],[-.36,.14],[0,.3],[.36,.14],[.6,-.28]];for(let qt=0;qt<Ct;qt++){let ce=qt/Ct,_e=(qt+1)/Ct,Ne=(-rt+2*rt*ce)*It/rt,le=(-rt+2*rt*_e)*It/rt;for(let Qt=0;Qt<$t.length-1;Qt++){let Pe=$t[Qt+1][0]-$t[Qt][0],Ue=$t[Qt+1][1]-$t[Qt][1],ze=Math.hypot(Pe,Ue),ln=-Ue/ze,$e=Pe/ze;St.quad(X(Ne,$t[Qt+1][0],Ut(ce)+$t[Qt+1][1]),X(le,$t[Qt+1][0],Ut(_e)+$t[Qt+1][1]),X(le,$t[Qt][0],Ut(_e)+$t[Qt][1]),X(Ne,$t[Qt][0],Ut(ce)+$t[Qt][1]),[tt*ln,$e,-st*ln],[Ne/H,1.2],[le/H,1.2],[le/H,1.3],[Ne/H,1.3],Nt)}}}}if(x.hip){let Zt=Math.hypot(rt-It,J-it);for(let he of[1,-1])St.tri(X(he*rt,-W,it),X(he*rt,W,it),X(he*It,0,J),null,[-W/H,0],[W/H,0],[0,Zt/H],Rt,Rt,Vt);let Nt=ue(x.tint,.62);if(x.tint[0]<5)for(let he of[1,-1])for(let $t of[1,-1]){let qt=X(he*It,0,J+.08),ce=X(he*rt,$t*W,it+.06),_e=[tt*.12,0,-st*.12];St.quad([qt[0]-_e[0],qt[1],qt[2]-_e[2]],[qt[0]+_e[0],qt[1],qt[2]+_e[2]],[ce[0]+_e[0],ce[1],ce[2]+_e[2]],[ce[0]-_e[0],ce[1],ce[2]-_e[2]],null,[0,.1],[.1,.1],[.1,.2],[0,.2],Nt)}}else for(let Zt of[1,-1]){let Nt=I[x.wall],he=Zt*x.a,$t=.56;Nt.tri(X(he,-x.b,x.eave),X(he,x.b,x.eave),X(he,0,J-.05),[B*Zt,0,-ot*Zt],[0,$t],[2*x.b/L,$t],[x.b/L,Math.min(.98,$t+(J-x.eave)/Ot)],x.gable,x.gable,ue(x.gable,1.05));for(let qt of[1,-1])I.trim.quad(X(Zt*rt,qt*W,it),X(Zt*rt,0,J),X(Zt*rt,0,J-.25),X(Zt*rt,qt*W,it-.25),[B*Zt,0,-ot*Zt],[0,0],[1,0],[1,.1],[0,.1],te(4075556))}if(It>.3){let Zt=ue(x.tint,.62);for(let Nt=0;Nt<Ct;Nt++){let he=Nt/Ct,$t=(Nt+1)/Ct,qt=(-rt+2*rt*he)*It/rt,ce=(-rt+2*rt*$t)*It/rt;for(let _e of[1,-1])St.quad(X(qt,0,Ut(he)+.12),X(ce,0,Ut($t)+.12),X(ce,_e*.22,Ut($t)-.06),X(qt,_e*.22,Ut(he)-.06),null,[0,.1],[(ce-qt)/H,.1],[(ce-qt)/H,.18],[0,.18],Zt)}}let fe=Zt=>J-(J-x.eave)*Zt/x.b;for(let Zt of x.dormers||[]){let{s:Nt,side:he}=Zt,$t=.75,qt=x.b*.72,ce=fe(qt)-.1,_e=ce+1.15,Ne=_e+.62;if(Ne>J-.3)continue;let le=(J-Ne)*x.b/(J-x.eave),Qt=(J-_e)*x.b/(J-x.eave),Pe=(ze,ln,$e)=>X(Nt+ze,he*ln,$e),Ue=My(x.gable,[.3,.25,.2],.25);I.trim.quad(Pe(-$t,qt,ce),Pe($t,qt,ce),Pe($t,qt,_e),Pe(-$t,qt,_e),[tt*he,0,-st*he],[0,0],[1,0],[1,.7],[0,.7],Ue),I.trim.tri(Pe(-$t,qt,_e),Pe($t,qt,_e),Pe(0,qt,Ne),[tt*he,0,-st*he],[0,0],[1,0],[.5,.4],Ue),I.glow.quad(Pe(-$t*.55,qt+.02,ce+.2),Pe($t*.55,qt+.02,ce+.2),Pe($t*.55,qt+.02,_e-.15),Pe(-$t*.55,qt+.02,_e-.15),[tt*he,0,-st*he],[0,0],[.1,0],[.1,.1],[0,.1],[.9,.55,.22]);for(let ze of[1,-1])I.trim.tri(Pe(ze*$t,qt,ce),Pe(ze*$t,qt,_e),Pe(ze*$t,Qt,_e),[B*ze,0,-ot*ze],[0,0],[0,.5],[.8,.5],ue(Ue,.8));for(let ze of[1,-1])St.quad(Pe(ze*($t+.18),qt+.18,_e-.1),Pe(0,qt+.18,Ne+.04),Pe(0,le,Ne+.04),Pe(ze*($t+.18),le,_e-.1),null,[0,0],[.4,0],[.4,.6],[0,.6],ue(x.tint,.92))}for(let Zt of x.chimneys||[]){let Nt=Zt.t,he=fe(Math.abs(Nt))-.6,$t=J+.9+Zt.up,qt=Zt.big?.7:.42,ce=P+B*Zt.s+tt*Nt,_e=O+ot*Zt.s+st*Nt;I.masonry.box(ce,_e,he,$t,qt,qt*.8,Math.atan2(ot,B),te(11839638),te(3814448),1.6),I.masonry.box(ce,_e,$t,$t+.14,qt+.08,qt*.8+.08,Math.atan2(ot,B),te(9076848),te(2499102),1.6),w.push({x:ce,y:_e,z:$t+.2+mi,owner:vt?.id,dark:!!Zt.big})}}function Xt(x,P,O,B,ot={}){let tt=ot.sides||14,st=I.masonry,X=Math.min(0,vt?.drop??0)-.5,St=ot.tint||S;for(let H=0;H<tt;H++){let et=H/tt*Math.PI*2,J=(H+1)/tt*Math.PI*2,q=(et+J)/2,at=(W,rt,gt=1)=>Jt(x+Math.cos(W)*O*gt,P+Math.sin(W)*O*gt,rt),it=O*2*Math.PI/tt/3;if(st.quad(at(et,X),at(J,X),at(J,B),at(et,B),[Math.cos(q),0,-Math.sin(q)],[H*it,X/3],[(H+1)*it,X/3],[(H+1)*it,B/3],[H*it,B/3],ue(St,.55),ue(St,.55),St,St),ot.slits&&H%3===0)for(let W of ot.slits)I.glow.quad(at(q-.04,W,1.01),at(q+.04,W,1.01),at(q+.04,W+1.1,1.01),at(q-.04,W+1.1,1.01),[Math.cos(q),0,-Math.sin(q)],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}if(ot.cone){let H=ot.cone,et=1.18,J=ot.coneMat||"slate",q=ot.coneTint||[.6,.6,.66];for(let at=0;at<tt;at++){let it=at/tt*Math.PI*2,W=(at+1)/tt*Math.PI*2;I[J].tri(Jt(x+Math.cos(it)*O*et,P+Math.sin(it)*O*et,B-.3),Jt(x+Math.cos(W)*O*et,P+Math.sin(W)*O*et,B-.3),Jt(x,P,B+H),null,[at*.6,0],[(at+1)*.6,0],[(at+.5)*.6,H/2],ue(q,.8),ue(q,.8),q)}I.trim.box(x,P,B+H,B+H+1.2,.05,.05,0,te(2762274))}else{st.box(x,P,B,B+.3,O+.35,O+.35,0,te(11576464),te(9076848),1.6);let H=Math.max(8,Math.round(O*2*Math.PI/1.9));for(let et=0;et<H;et+=2){let J=et/H*Math.PI*2;st.box(x+Math.cos(J)*(O+.05),P+Math.sin(J)*(O+.05),B+.3,B+1.5,.45,.35,J+Math.PI/2,ue(St,.95),ue(St,.8),1.6)}}}let ee=(x,P,O,B,ot,tt="lamp")=>_.push({x,y:P,z:O+mi,c:B,s:ot,kind:tt,owner:vt?.id});function zt(x,P,O,B){let[ot,tt]=P.u,st=-tt,X=ot,St=(et,J)=>[P.c[0]+ot*et+st*J,P.c[1]+tt*et+X*J],H=Wt(B*2.2)<.5?1:-1;if(x==="tavern"){let[et,J]=St(P.a*.6,H*(P.b+.1)),[q,at]=St(P.a*.6,H*(P.b+1.4));I.trim.quad(Jt(et,J,3.25),Jt(q,at,3.25),Jt(q,at,3.33),Jt(et,J,3.33),[ot,0,-tt],[0,0],[.5,0],[.5,.05],[0,.05],te(1709844));let[it,W]=St(P.a*.6,H*(P.b+1));I.trim.box(it,W,2.25,3.2,.04,.45,Math.atan2(tt,ot),te(6965802),te(6965802),.5),I.glow.box(it,W,2.4,2.75,.06,.2,Math.atan2(tt,ot),[.8,.6,.15]);let[rt,gt]=St(-P.a*.3,H*(P.b+.35));I.glow.box(rt,gt,2.4,2.75,.13,.13,0,[1.4,.9,.4]),ee(rt,gt,2.6,[1,.62,.3],4.5);let[Rt,Vt]=St(-P.a*.1,H*(P.b+.8));I.trim.box(Rt,Vt,0,.45,1.2,.2,Math.atan2(tt,ot),te(5914672),te(8018496),.6)}else if(x==="smithy"){let[et,J]=St(P.a*.2,H*(P.b+.05)),q=(W,rt,gt)=>{let[Rt,Vt]=St(P.a*.2+W,H*(P.b+rt));return Jt(Rt,Vt,gt)};I.glow.quad(q(-1.1,.06,.2),q(1.1,.06,.2),q(1.1,.06,1.9),q(-1.1,.06,1.9),[st*H,0,-X*H],[0,0],[0,0],[0,0],[0,0],[1.6,.55,.12],[1.6,.55,.12],[.5,.15,.03],[.5,.15,.03]),I.clay.quad(q(-2,-.1,2.9),q(2,-.1,2.9),q(2,2.2,2.2),q(-2,2.2,2.2),null,[0,1],[1.5,1],[1.5,0],[0,0],[.9,.75,.62]);for(let W of[-1.9,1.9]){let[rt,gt]=St(P.a*.2+W,H*(P.b+2.1));I.trim.box(rt,gt,0,2.25,.09,.09,0,te(4864040))}let[at,it]=St(P.a*.2+1.2,H*(P.b+1.4));I.masonry.box(at,it,0,.55,.3,.2,.3,te(3814964)),ee(et,J,1,[1,.45,.12],6,"forge")}else if(x==="mill"){let et=null,J=1e9;for(let Rt of o.waterLines||[])for(let Vt=0;Vt<Rt.p.length-1;Vt++){let It=Xn(P.c[0],P.c[1],...Rt.p[Vt],...Rt.p[Vt+1]);It<J&&(J=It,et=[...Rt.p[Vt],...Rt.p[Vt+1]])}let q=et&&Math.sign(((et[0]+et[2])/2-P.c[0])*st+((et[1]+et[3])/2-P.c[1])*X)||1,[at,it]=St(0,q*(P.b+.7)),W=2.6,rt=Math.atan2(tt,ot),gt=Math.max(1.2,W-.6+Math.min(0,vt.drop));if(J<30){A.push({x:at,y:it,z:gt+mi,ang:rt,R:W,owner:vt?.id}),I.trim.box(at,it,gt-.3,gt+.3,.3,.6,rt,te(3812384));return}if(J>=30)return;for(let Rt=0;Rt<12;Rt++){let Vt=Rt/12*Math.PI*2,It=Math.cos(Vt),Ct=Math.sin(Vt);I.trim.box(at+ot*It*W,it+tt*It*W,gt+Ct*W-.08,gt+Ct*W+.5,.55,.06,rt+Math.PI/2,te(5915696)),I.trim.box(at+ot*It*W*.5,it+tt*It*W*.5,gt+Ct*W*.5-.05,gt+Ct*W*.5+.05,W*.5,.05,rt,te(4864040))}I.trim.box(at,it,gt-.3,gt+.3,.3,.6,rt,te(3812384))}else if(x==="manor"){let[et,J]=St(P.a,H*P.b);Xt(et,J,2.2,O+3.5,{cone:5.5,sides:12,coneTint:[.55,.56,.62],slits:[3,6]})}else if(x==="hall"||x==="barn"){let et=(J,q,at)=>{let[it,W]=St(J,H*(P.b+q));return Jt(it,W,at)};I.trim.quad(et(-1.4,.05,0),et(1.4,.05,0),et(1.4,.05,Math.min(3.2,O-.4)),et(-1.4,.05,Math.min(3.2,O-.4)),[st*H,0,-X*H],[0,0],[1.5,0],[1.5,1.5],[0,1.5],te(3812384))}}let se=(x,P)=>x==="timber"?C(Et,Wt(P*2.2)):x==="stone"?C(Yt,Wt(P)):C(Ht,Wt(P*3.1)),ie=x=>P=>Wt(P*x),ve={cottage:{kind:x=>ie(1)(x)<.62?"timber":ie(1.9)(x)<.6?"stone":"plank",mat:x=>ie(4.4)(x)<.3?"slate":"clay",eave:x=>3.4+ie(5.1)(x)*1.6,pitch:50,hip:x=>ie(7.3)(x)<.2,dormers:!0,chimney:!0},townhouse:{kind:x=>ie(1)(x)<.8?"timber":"stone",mat:x=>ie(4.4)(x)<.35?"slate":"clay",eave:x=>6.2+ie(5.1)(x)*1.2,pitch:56,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},hall:{kind:x=>ie(1)(x)<.5?"plank":"stone",mat:x=>ie(4.4)(x)<.4?"slate":"clay",eave:x=>3.8+ie(5.1)(x)*.8,pitch:54,hip:x=>ie(7.3)(x)<.5},barn:{kind:()=>"plank",mat:x=>ie(4.4)(x)<.3?"slate":"clay",eave:x=>3.2+ie(5.1)(x)*.8,pitch:52,hip:x=>ie(7.3)(x)<.6},manor:{kind:()=>"stone",mat:x=>ie(4.4)(x)<.6?"slate":"clay",eave:x=>6.4+ie(5.1)(x),pitch:52,hip:x=>ie(7.3)(x)<.6,dormers:!0,chimney:!0},tavern:{kind:()=>"timber",mat:()=>"clay",eave:x=>5.8+ie(5.1)(x)*.8,pitch:54,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},smithy:{kind:()=>"stone",mat:x=>ie(4.4)(x)<.5?"slate":"clay",eave:()=>3,pitch:44,hip:()=>!1},mill:{kind:x=>ie(1)(x)<.6?"stone":"timber",mat:()=>"clay",eave:x=>5+ie(5.1)(x),pitch:52,hip:()=>!1},shed:{kind:x=>ie(1)(x)<.6?"plank":ie(1.9)(x)<.6?"timber":"stone",mat:x=>ie(4.4)(x)<.25?"slate":"clay",eave:x=>2.3+ie(5.1)(x),pitch:42,hip:()=>!1}},oe={market(x,P){let[O,B]=x.u,ot=-B,tt=O,st=(H,et)=>[x.c[0]+O*H+ot*et,x.c[1]+B*H+tt*et];I.masonry.box(x.c[0],x.c[1],-.3,.35,x.a+.4,x.b+.4,Math.atan2(B,O),te(11576464),te(12629152),2);let X=2*x.a/Math.max(2,Math.round(x.a/2));for(let H=-x.a;H<=x.a+.01;H+=X)for(let et of[-x.b,x.b]){let[J,q]=st(H,et);I.trim.box(J,q,.35,3.6,.17,.17,Math.atan2(B,O),te(4864040))}Dt({c:x.c,u:x.u,a:x.a,b:x.b,eave:3.6,rise:Math.min(x.b*1.3,6),hip:!0,mat:"clay",tint:C(bt,Wt(P)),wall:"timber",gable:S,oe:.7,og:.6,seed:P,sag:.1});let St=[[1.2,.5,.35],[.4,.5,.75],[.9,.8,.45],[.4,.6,.4]];for(let H=0;H<4;H++){let[et,J]=st((H-1.5)*x.a*.45,(Wt(P+H)-.5)*x.b);I.trim.box(et,J,.35,1.2,.8,.45,Math.atan2(B,O),te(6966324),ue(St[H],.6))}},windmill(x,P){let[O,B]=x.c,ot=3.2,tt=11;Xt(O,B,ot,tt,{cone:3.2,sides:10,coneTint:[.62,.5,.42],coneMat:"clay",slits:[3,7]});let st=Wt(P)*6.28,X=Math.cos(st),St=Math.sin(st),H=O+X*(ot+.6),et=B+St*(ot+.6),J=tt+.9;I.trim.box(H,et,J-.35,J+.35,.4,.35,st,te(3812384));for(let q=0;q<4;q++){let at=q*Math.PI/2+.4,it=Math.cos(at),W=Math.sin(at);for(let rt=.6;rt<8.5;rt+=.5)I.trim.box(H-St*it*rt,et+X*it*rt,J+W*rt-.06,J+W*rt+.06,.06,rt>2?.8:.08,st,te(5916726))}},watchtower(x){let[P,O]=x.c,B=Math.atan2(x.u[1],x.u[0]),ot=15;I.masonry.box(P,O,Math.min(0,vt.drop)-.5,ot,2.4,2.4,B,S,te(9076848),3),I.masonry.box(P,O,ot,ot+.4,2.8,2.8,B,te(11576464),te(9076848),3);for(let[tt,st]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]])I.masonry.box(P+Math.cos(B)*tt*2.5-Math.sin(B)*st*2.5,O+Math.sin(B)*tt*2.5+Math.cos(B)*st*2.5,ot+.4,ot+1.6,.4,.4,B,ue(S,.95),ue(S,.8),3);ee(P,O,ot+1,[1,.6,.3],5)},wizard(x){let[P,O]=x.c;Xt(P,O,3.4,20,{cone:11,sides:16,coneTint:[.42,.42,.55],slits:[4,9,14,18],tint:te(13616824)}),Xt(P+3.2,O+1.2,1.4,14,{cone:5,sides:10,coneTint:[.42,.42,.55]}),ee(P,O,18.5,[.55,.7,1.4],6,"magic")},well(x){let[P,O]=x.c;for(let B=0;B<10;B++){let ot=B/10*Math.PI*2;I.masonry.box(P+Math.cos(ot)*.95,O+Math.sin(ot)*.95,-.2,.85,.32,.2,ot+Math.PI/2,ue(S,.8+Wt(B)*.3),te(10129020),1)}for(let B of[-1,1])I.trim.box(P+B*1,O,0,2.3,.08,.08,0,te(4864040));I.trim.box(P,O,2,2.1,1.1,.05,0,te(3812384));for(let B of[-1,1])I.clay.quad(Jt(P-1.3,O+B*.9,2.1),Jt(P+1.3,O+B*.9,2.1),Jt(P+1.3,O,2.7),Jt(P-1.3,O,2.7),null,[0,0],[1,0],[1,.5],[0,.5],[1.1,.85,.7]);I.trim.quad(Jt(P-.75,O-.75,.6),Jt(P+.75,O-.75,.6),Jt(P+.75,O+.75,.6),Jt(P-.75,O+.75,.6),[0,1,0],[0,0],[0,0],[0,0],[0,0],te(658444))},stones(x,P){let[O,B]=x.c,ot=9,tt=6.5;for(let st=0;st<ot;st++){let X=st/ot*Math.PI*2+Wt(P+st)*.2,St=2.2+Wt(P*3+st)*1.6,H=O+Math.cos(X)*tt,et=B+Math.sin(X)*tt;I.masonry.box(H,et,-.4,St,.55,.32,X+Math.PI/2+(Wt(st)-.5)*.3,ue(te(10131084),.8+Wt(st*7)*.3),te(6973022),1.5),I.glow.box(H-Math.cos(X)*.34,et-Math.sin(X)*.34,St*.4,St*.7,.12,.02,X+Math.PI/2,[.15,.3,.6])}I.masonry.box(O,B,-.3,.9,1.4,.7,Wt(P)*3,te(9078396),te(6973022),1.5),ee(O,B,1.2,[.45,.65,1.3],7,"magic")},lantern(x){let[P,O]=x.c;I.trim.box(P,O,0,3.1,.07,.07,0,te(1973274)),I.trim.box(P+.35,O,3,3.06,.38,.03,0,te(1973274)),I.glow.box(P+.62,O,2.55,2.9,.11,.11,0,[1.5,1,.45]),ee(P+.62,O,2.7,[1,.66,.32],5)}},Le={shed:[1.6,2.6,1.4,1.3],cottage:[2.8,2.4,2.4,1.2],townhouse:[3.2,1.4,3,1],barn:[5.5,3,4,1.5],hall:[7,4,3.6,1],manor:[7,3,5,1.5],tavern:[5,2,3.4,.8],smithy:[3,1,2.6,.6],mill:[4,1.5,3.2,.8],market:[6,2,3.5,1],windmill:[3.4,0,3.4,0],watchtower:[2.8,0,2.8,0],wizard:[4.5,0,4.5,0],well:[1.3,0,1.3,0],stones:[7.5,0,7.5,0],lantern:[.8,0,.8,0]},Ee=(x,P,O)=>{let[B,ot,tt,st]=Le[x];return[B+P*ot,tt+O*st]};function Be(x,P,O,B,ot,tt,st,X){let St=Math.cos(ot),H=Math.sin(ot),et=Math.abs(O*3.7+B*1.3)+1,J=[[-tt,-st],[tt,-st],[tt,st],[-tt,st],[-tt,-st]].map(([fe,Zt])=>[O+St*fe-H*Zt,B+H*fe+St*Zt]),q={c:[O,B],u:[St,H],a:tt,b:st};if(ft(x,P,O,B,Math.hypot(tt,st)+(P==="windmill"?7:0),J,X),oe[P])return oe[P](q,et),dt({rings:[J]});let at=ve[P]||ve.cottage,it=at.kind(et),W=se(it,et),rt=at.mat(et),gt=at.eave(et),Rt=Ki(P,O,B,et,rt,C(rt==="clay"?bt:Gt,Wt(et*6.6))),Vt=Rt.mat,It=Rt.rtint;yt(J,gt,it,W,Wt(et)*L,{jetty:at.jetty&&it==="timber"&&gt>5,quoins:s&&it==="stone"&&P!=="shed"});let Ct=Si(at.pitch+Wt(et*6.2)*8+(Rt.thatch?6:0)),Ft=Math.min(st*Math.tan(Ct),7.5),Ut=at.dormers&&tt>3&&Wt(et*2.1)<.5?[{s:(Wt(et*4.4)-.5)*tt*.6,side:Wt(et*3.3)<.5?1:-1}]:[],ne=P==="smithy"?[{s:-tt+.8,t:0,up:1.2,big:!0}]:at.chimney&&Wt(et*8.1)<.8?[{s:(Wt(et*9.1)<.5?1:-1)*(tt-.4),t:0,up:Wt(et)*.5}]:[];return Dt({c:[O,B],u:[St,H],a:tt,b:st,eave:gt,rise:Ft,hip:at.hip(et)||Rt.thatch&&Wt(et*4.1)<.4,mat:Vt,tint:It,wall:it,gable:W,oe:Rt.thatch?.7:P==="shed"?.3:.45,og:.28,seed:et,sag:s?.05+Wt(et*8.8)*.15:.05,dormers:Ut,chimneys:ne}),zt(P,q,gt,et),dt({rings:[J]})}function xt(x,P,O,B,ot,tt,st,X,St){let H=Wt(St*6.3)<.5?1:-1,et=gi(x.a*.3,1.5,2.6),J=gi((Wt(St*7.9)-.5)*2*(x.a-et),-(x.a-et-.3),x.a-et-.3),[q,at]=x.u,it=-at,W=q,rt=(Ct,Ft)=>[x.c[0]+q*Ct+it*Ft,x.c[1]+at*Ct+W*Ft],gt=1.3+Wt(St*8.3)*1.9;for(let Ct=J-et-.5;Ct<=J+et+.5&&gt;Ct+=1)for(let Ft=x.b+.6;Ft<=x.b+gt+.8;Ft+=1){let[Ut,ne]=rt(Ct,H*Ft);if(v.at(Ut,ne)){gt=0;break}}let Rt=null;gt&&(Rt=[rt(J-et,H*(x.b-.3)),rt(J+et,H*(x.b-.3)),rt(J+et,H*(x.b+gt)),rt(J-et,H*(x.b+gt)),rt(J-et,H*(x.b-.3))],yt(Rt,P,ot,tt,0,{quoins:s&&ot==="stone"}),v.fill([Rt.slice(0,-1)]),F.fill([Rt.slice(0,-1)]));let Vt=Math.min(et*Math.tan(B),O*.82),It=(x.b+gt)/2;return Dt({c:rt(J,H*It),u:[it*H,W*H],a:It,b:et,eave:P,rise:Vt,hip:!1,mat:st,tint:ue(X,.96),wall:ot,gable:ue(tt,.95),oe:.35,og:gt?.3:.12,seed:St+5,sag:0}),Rt}function ae(x,P,O,B,ot,tt,st){let X=Wt(st*2.7)<.5?1:-1,St=1.9+Wt(st*3.9)*.9,H=x.a*(.4+Wt(st*4.7)*.4),[et,J]=x.u,q=-J,at=et,it=(Wt(st*5.3)-.5)*(x.a-H),W=(Ft,Ut)=>[x.c[0]+et*Ft+q*Ut,x.c[1]+J*Ft+at*Ut];for(let Ft=it-H;Ft<=it+H;Ft+=1)for(let Ut=x.b+.6;Ut<=x.b+St+.6;Ut+=1){let[ne,fe]=W(Ft,X*Ut);if(v.at(ne,fe))return null}let rt=Math.min(P-.35,3.3),gt=Math.max(1.9,rt-St*.6),Rt=[W(it-H,X*x.b),W(it+H,X*x.b),W(it+H,X*(x.b+St)),W(it-H,X*(x.b+St)),W(it-H,X*x.b)];yt(Rt,gt,O,B,0);for(let Ft of[-1,1]){let[Ut,ne]=W(it+Ft*H,X*x.b),[fe,Zt]=W(it+Ft*H,X*(x.b+St));I[O].tri(Jt(Ut,ne,gt),Jt(fe,Zt,gt),Jt(Ut,ne,rt),[et*Ft,0,-J*Ft],[0,.3],[St/L,.3],[0,.3+(rt-gt)/Ot],ue(B,.8))}let Vt=ot==="clay"?2.6:2.2,It=Math.hypot(St+.4,rt-gt),Ct=(Ft,Ut,ne)=>{let[fe,Zt]=W(Ft,X*Ut);return Jt(fe,Zt,ne)};return I[ot].quad(Ct(it-H-.2,x.b-.05,rt+.12),Ct(it+H+.2,x.b-.05,rt+.12),Ct(it+H+.2,x.b+St+.35,gt-.12),Ct(it-H-.2,x.b+St+.35,gt-.12),null,[0,It/Vt],[2*H/Vt,It/Vt],[2*H/Vt,0],[0,0],ue(tt,.95),ue(tt,.95),ue(tt,.78),ue(tt,.78)),v.fill([Rt.slice(0,-1)]),F.fill([Rt.slice(0,-1)]),Rt}function kt(x,P,O){let B=new Li(x.slice(0,-1).map(([X,St])=>new Kt(X,St))),ot=new bs(B),tt=ot.getAttribute("position"),st=ot.getIndex();for(let X=0;X<st.count;X+=3){let St=[0,1,2].map(H=>{let et=st.getX(X+H);return Jt(tt.getX(et),tt.getY(et),P)});I.trim.tri(St[0],St[1],St[2],[0,1,0],[0,0],[.3,0],[0,.3],O)}ot.dispose()}for(let x of o.lines)v.stroke(x.p,x.k==="trail"?x.w/2+.3:x.w/2+.8);for(let x of o.waterLines||[])v.stroke(x.p,x.w/2+1.2);let jt=(r.drawn||[]).filter(x=>x?.k==="wall"&&x.p?.length>1);for(let x of jt)v.stroke(x.p,2.6);let pe=(r.drawn||[]).filter(x=>x?.p?.length>1),ye=x=>pe.some(P=>{let O=P.k==="wall"?2.2:P.k==="lake"?0:(P.w||5)/2+.6;return P.k==="lake"?x.some(([B,ot])=>la([...P.p,P.p[0]],B,ot)):x.some(([B,ot])=>P.p.some((tt,st)=>st&&Xn(B,ot,...P.p[st-1],...tt)<O))||P.p.some(([B,ot])=>la(x,B,ot))});for(let x of[...o.water,...o.pools])v.fill(x);let ke=null;{let x=p>=0?Yd(o,p):null;if(x&&d(x.c[0],x.c[1],25)){let P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([O,B])=>[x.c[0]+x.u[0]*O*x.a-x.u[1]*B*x.b,x.c[1]+x.u[1]*O*x.a+x.u[0]*B*x.b]);ft("church","church",x.c[0],x.c[1],Math.hypot(x.a,x.b)+4,P),ke=Te(x),dt({rings:[ke.yard.concat([ke.yard[0]])]}),v.fill([ke.yard])}}let yn=x=>x.s?2.7:gi(.5+(x.h>=9?2.4:x.h>=6.4?1.9:1.5)*2.75+(Wt(x.g*3.1)-.5)*.7+x.h%1*.3,3.4,7.6),Un=new Map;for(let x of o.roofs)Un.has(x.g)||Un.set(x.g,[]),Un.get(x.g).push(x);let on=(x,P)=>Si((P==="slate"?54:50)+Wt(x*5.3)*8),Kn=(()=>{let x=p>=0?Yd(o,p):null;return x?x.c:[0,0]})(),ci=0;for(let[x,P]of h)ci=Math.max(ci,Math.hypot(x-Kn[0],P-Kn[1]));let So=(x,P)=>1-Fl(ci*.12,ci*.8,Math.hypot(x-Kn[0],P-Kn[1])),da={cottage:1,shed:1,barn:1,smithy:.8,mill:.7,hall:.4,townhouse:.3};function Ki(x,P,O,B,ot,tt){let st=da[x]||0,X=st*Math.pow(1-So(P,O),1.6)*.6;if(Wt(B*13.7+.21)<X){b.thatch=(b.thatch||0)+1;let St=.8+Wt(B*3.1)*.35;return{mat:"slate",rtint:[10,St,St],thatch:!0}}return ot==="clay"&&Wt(B*5.9)<So(P,O)*.2?{mat:"slate",rtint:C(Gt,Wt(B*2.2))}:{mat:ot,rtint:tt}}let Ss=o.walls.map(x=>{let[P,O]=yo(x.p);return d(P,O,14)});o.walls.forEach((x,P)=>{Ss[P]&&(v.fill([x.p.slice(0,-1)]),F.fill([x.p.slice(0,-1)]))});let pa=(x,P,O,B)=>o.lines.some(ot=>O(ot)&&ot.p.some((tt,st)=>st&&Xn(x,P,...ot.p[st-1],...tt)<B+ot.w/2)),xr=(x,P,O)=>(o.waterLines||[]).some(B=>B.p.some((ot,tt)=>tt&&Xn(x,P,...B.p[tt-1],...ot)<O)),jn=0,Eo=-1,vr=["timber","stone","plank"],ma=420,To=1700,ga=new Set;{let x=o.walls.map((B,ot)=>[ot,Math.abs(xi(B.p)),yo(B.p)]).filter(([,B])=>B>=To).sort((B,ot)=>ot[1]-B[1]),P=[],O=Math.max(1,Math.round(a*a/8e4));for(let[B,,ot]of x)P.length<O&&P.every(tt=>Math.hypot(tt[0]-ot[0],tt[1]-ot[1])>320)&&(P.push(ot),ga.add(B))}let xa=[te(10103328),te(2768778),te(11569712),te(2779706)];function va(x,P,O,B,ot=!0){let tt=x.length,st=S;for(let X=0;X<(ot?tt:tt-1);X++){let[St,H]=x[X],[et,J]=x[(X+1)%tt],q=Math.hypot(et-St,J-H);if(q<.5)continue;let at=(St+et)/2,it=(H+J)/2,W=Math.atan2(J-H,et-St),rt=(J-H)/q*B,gt=-(et-St)/q*B;I.masonry.box(at,it,Math.min(0,vt.drop)-.5,P,q/2+.05,O/2,W,st,te(10129020),3);for(let Rt=-q/2+.6;Rt<q/2-.3;Rt+=1.9)I.masonry.box(at+Math.cos(W)*Rt+rt*(O/2-.3),it+Math.sin(W)*Rt+gt*(O/2-.3),P,P+1.1,.5,.3,W,ue(st,.92+Wt(Rt+at)*.12),ue(st,.75),1.6)}}function N(x,P){let O=[];for(let B=0;B<x.length-1;B++){let ot=x[B];(!O.length||Math.hypot(ot[0]-O[O.length-1][0],ot[1]-O[O.length-1][1])>P)&&O.push(ot)}return O}function Mt(x,P,O,B,ot,tt,st){ft(x,"castle",O,B,ot,P);let X=xi(P)>0?1:-1,St=$d(P,-1.6),H=N(St,2.5),et=9+Wt(st)*3;va(H,et,2.6,X);let J=[];for(let It=0;It<H.length;It++){let Ct=H[(It-1+H.length)%H.length],Ft=H[It],Ut=H[(It+1)%H.length],ne=Math.atan2(Ft[1]-Ct[1],Ft[0]-Ct[0]),fe=Math.atan2(Ut[1]-Ft[1],Ut[0]-Ft[0]),Zt=Math.abs(fe-ne);Zt>Math.PI&&(Zt=2*Math.PI-Zt),Zt>.5&&J.every(Nt=>Math.hypot(Nt[0]-Ft[0],Nt[1]-Ft[1])>14)&&J.push(Ft)}for(let It=0;It<H.length&&J.length<16;It++){let Ct=H[It];J.every(Ft=>Math.hypot(Ft[0]-Ct[0],Ft[1]-Ct[1])>34)&&J.push(Ct)}J.slice(0,16).forEach(([It,Ct],Ft)=>{let Ut=Wt(st+Ft*1.7)<.5;if(Xt(It,Ct,3.4,et+4.5,Ut?{cone:6,coneTint:[.5,.52,.58],slits:[4,8,11]}:{slits:[4,8,11]}),Ft%2===0){let ne=xa[Math.floor(Wt(st)*4)];I.trim.box(It,Ct,et+5.5,et+(Ut?12.5:9),.04,.04,0,te(2762274)),I.trim.quad(Jt(It,Ct,et+(Ut?12:8.5)),Jt(It+1.6,Ct,et+(Ut?12:8.5)),Jt(It+1.6,Ct,et+(Ut?11:7.5)),Jt(It,Ct,et+(Ut?11:7.5)),[0,0,1],[0,0],[0,0],[0,0],[0,0],ne)}});let q=0,at=1e9;for(let It=0;It<H.length;It++){let Ct=H[It],Ft=H[(It+1)%H.length],Ut=(Ct[0]+Ft[0])/2,ne=(Ct[1]+Ft[1])/2;for(let fe of o.lines)for(let Zt=1;Zt<fe.p.length;Zt++){let Nt=Xn(Ut,ne,...fe.p[Zt-1],...fe.p[Zt]);Nt<at&&(at=Nt,q=It)}}{let It=H[q],Ct=H[(q+1)%H.length],Ft=(It[0]+Ct[0])/2,Ut=(It[1]+Ct[1])/2,ne=Math.hypot(Ct[0]-It[0],Ct[1]-It[1])||1,fe=(Ct[0]-It[0])/ne,Zt=(Ct[1]-It[1])/ne,Nt=Math.atan2(Zt,fe);for(let qt of[-1,1])Xt(Ft+fe*qt*4.6,Ut+Zt*qt*4.6,2.9,et+6,{slits:[5,9,12],sides:12});I.masonry.box(Ft,Ut,et-3,et+3,4.2,2.2,Nt,S,te(10129020),3);let he=Zt*X,$t=-fe*X;I.trim.quad(Jt(Ft-fe*1.9+he*2.25,Ut-Zt*1.9+$t*2.25,0),Jt(Ft+fe*1.9+he*2.25,Ut+Zt*1.9+$t*2.25,0),Jt(Ft+fe*1.9+he*2.25,Ut+Zt*1.9+$t*2.25,5),Jt(Ft-fe*1.9+he*2.25,Ut-Zt*1.9+$t*2.25,5),[he,0,-$t],[0,0],[0,0],[0,0],[0,0],te(920586));for(let qt of[-1,1])ee(Ft+fe*qt*2.4+he*2.6,Ut+Zt*qt*2.4+$t*2.6,4.5,[1,.6,.28],5,"torch")}let it=O,W=B;la(P,it,W)||(it=(P[0][0]+P[Math.floor(P.length/2)][0])/2,W=(P[0][1]+P[Math.floor(P.length/2)][1])/2);let rt=1e9;for(let It=0;It<H.length;It++)rt=Math.min(rt,Xn(it,W,...H[It],...H[(It+1)%H.length]));let gt=gi(Math.min(rt-6,Math.sqrt(tt)*.18),5,11),Rt=et+12+Wt(st*3)*6,Vt=Math.atan2(H[1][1]-H[0][1],H[1][0]-H[0][0]);if(rt>9){I.masonry.box(it,W,Math.min(0,vt.drop)-.5,Rt,gt,gt,Vt,S,te(10129020),3);for(let Ct=0;Ct<4;Ct++){let Ft=Vt+Ct*Math.PI/2;for(let Ut=-gt+.6;Ut<gt-.3;Ut+=1.9)I.masonry.box(it+Math.cos(Ft)*Ut-Math.sin(Ft)*(gt-.3),W+Math.sin(Ft)*Ut+Math.cos(Ft)*(gt-.3),Rt,Rt+1.2,.5,.3,Ft,S,ue(S,.8),1.6)}for(let[Ct,Ft]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Ut=it+Math.cos(Vt)*Ct*gt-Math.sin(Vt)*Ft*gt,ne=W+Math.sin(Vt)*Ct*gt+Math.cos(Vt)*Ft*gt;mi+=Rt-3,Xt(Ut,ne,1.8,6,{cone:4,coneTint:[.5,.52,.58],sides:10}),mi-=Rt-3}for(let Ct=0;Ct<4;Ct++){let Ft=Vt+Ct*Math.PI/2,Ut=Math.cos(Ft),ne=Math.sin(Ft);for(let fe of[Rt*.45,Rt*.7]){let Zt=it+Ut*(gt+.02),Nt=W+ne*(gt+.02);I.glow.quad(Jt(Zt-ne*.35,Nt+Ut*.35,fe),Jt(Zt+ne*.35,Nt-Ut*.35,fe),Jt(Zt+ne*.35,Nt-Ut*.35,fe+1.6),Jt(Zt-ne*.35,Nt+Ut*.35,fe+1.6),[Ut,0,-ne],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}}let It=xa[Math.floor(Wt(st*7)*4)];I.trim.box(it,W,Rt,Rt+7,.06,.06,0,te(2762274)),I.trim.quad(Jt(it,W,Rt+6.8),Jt(it+2.6,W,Rt+6.5),Jt(it+2.6,W,Rt+5),Jt(it,W,Rt+5.2),[0,0,1],[0,0],[0,0],[0,0],[0,0],It),w.push({x:it+gt*.5,y:W,z:Rt+1+mi,owner:x})}return b.castles=(b.castles||0)+1,dt({rings:[P]})}function Bt(x,P,O,B,ot,tt,st,X){let St=st.a/Math.max(st.b,.5),H=Wt(X*1.91),J=St>1.7?H<.4?"chapel":H<.7?"greathall":"tithebarn":H<.45?"courtyard":H<.72?"covered":"guildhall";if(ft(x,J,O,B,ot,P),J==="chapel"){let rt=Te({...st,a:Math.min(st.a,17),b:gi(st.b,5.5,7)},!0);return b.big=(b.big||0)+1,dt({rings:[P,rt.yard.concat([rt.yard[0]])]})}if(J==="covered")return oe.market({c:st.c,u:st.u,a:st.a*.92,b:st.b*.92},X),b.big=(b.big||0)+1,dt({rings:[P]});let q=J==="guildhall"||J==="courtyard"?"stone":"timber",at=se(q,X),it=J==="tithebarn"?"clay":Wt(X*2.2)<.5?"slate":"clay",W=C(it==="clay"?bt:Gt,Wt(X*3.3));if(J==="courtyard"){let rt=N(P,4),gt=xi(P)>0?1:-1,Rt=3.6,Vt=6+Wt(X)*1.5;for(let It=0;It<rt.length;It++){let[Ct,Ft]=rt[It],[Ut,ne]=rt[(It+1)%rt.length],fe=Math.hypot(Ut-Ct,ne-Ft);if(fe<6)continue;let Zt=(Ut-Ct)/fe,Nt=(ne-Ft)/fe,he=-Nt*gt,$t=Zt*gt,qt=[(Ct+Ut)/2+he*Rt,(Ft+ne)/2+$t*Rt],ce=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([_e,Ne])=>[qt[0]+Zt*_e*fe/2-Nt*Ne*Rt,qt[1]+Nt*_e*fe/2+Zt*Ne*Rt]);yt(ce,Vt,It%3?q:"timber",at,It*2.1,{quoins:s}),Dt({c:qt,u:[Zt,Nt],a:fe/2+.3,b:Rt,eave:Vt,rise:Rt*1.1,hip:!1,mat:it,tint:W,wall:q,gable:at,oe:.4,og:.25,seed:X+It,sag:.08,dormers:fe>14?[{s:0,side:1}]:[],chimneys:Wt(X+It)<.5?[{s:fe/2-1,t:0,up:.6}]:[]})}oe.well({c:st.c,u:st.u,a:1.3,b:1.3},X)}else{let rt=J==="guildhall"?8.5:J==="greathall"?7.5:5.5;yt(P,rt,q,at,Wt(X)*L,{quoins:s&&q==="stone"});for(let gt of Zd(P)){let Rt=Math.min(gt.b*1.25,11),Vt=J!=="tithebarn"&&Wt(X+gt.a)<.5,It={b:gt.b,mat:it,wall:q,gable:at,oe:.5,og:.3,dormers:[]};if(gt.a>7){let[Ct,Ft]=gt.u,Ut=.2+Wt(X*4.1)*.35,ne=-gt.a+2*gt.a*Ut,fe=(ne+gt.a)/2,Zt=(gt.a-ne)/2,Nt=[gt.c[0]+Ct*(ne-fe),gt.c[1]+Ft*(ne-fe)],he=[gt.c[0]+Ct*(ne+Zt),gt.c[1]+Ft*(ne+Zt)],$t=Wt(X*5.7)<.5,qt=.7+Wt(X*6.1)*.9;Dt({...It,c:Nt,u:gt.u,a:fe+.15,eave:rt-($t?qt:0),rise:Rt*($t?.86:1),hip:Vt&&Wt(X*2.9)<.5,tint:ue(W,.9+Wt(X*7.3)*.2),seed:X+gt.a,sag:J==="tithebarn"?.3:.14,chimneys:[]}),Dt({...It,c:he,u:gt.u,a:Zt+.15,eave:rt-($t?0:qt),rise:Rt*($t?1:.86),hip:Vt,tint:ue(W,.92+Wt(X*8.9)*.18),seed:X+gt.a+3,sag:J==="tithebarn"?.2:.08,chimneys:J==="tithebarn"?[]:[{s:Zt*.5,t:0,up:1}]}),xt({...gt,c:gt.c},rt-.4,Rt,Si(52),q,at,it,W,X*1.7),Wt(X*9.1)<.75&&ae(gt,rt,q,at,it,ue(W,.95),X*2.3)}else Dt({...It,c:gt.c,u:gt.u,a:gt.a,eave:rt,rise:Rt,hip:Vt,tint:W,seed:X+gt.a,sag:J==="tithebarn"?.25:.1,chimneys:J==="tithebarn"?[]:[{s:gt.a*.6,t:0,up:1}]})}if(J==="guildhall"){let[gt,Rt]=st.u,Vt=st.c[0]+gt*(st.a+.5)-Rt*(st.b*.5),It=st.c[1]+Rt*(st.a+.5)+gt*(st.b*.5);Xt(Vt,It,2.6,rt+9,{cone:6,coneTint:[.5,.52,.58],slits:[4,8,12]})}if(J==="tithebarn"){let[gt,Rt]=st.u;for(let Vt of[-1,1]){let It=st.c[0]-Rt*Vt*(st.b+.05),Ct=st.c[1]+gt*Vt*(st.b+.05);I.trim.quad(Jt(It-gt*2,Ct-Rt*2,0),Jt(It+gt*2,Ct+Rt*2,0),Jt(It+gt*2,Ct+Rt*2,4.5),Jt(It-gt*2,Ct-Rt*2,4.5),[-Rt*Vt,0,-gt*Vt],[0,0],[0,0],[0,0],[0,0],te(2760728))}}}return b.big=(b.big||0)+1,dt({rings:[P]})}o.walls.forEach((x,P)=>{let O=x.p,B=Math.floor(x.g/64);if(B===p||!Ss[P]||pe.length&&ye(O))return;{let Nt=Math.abs(xi(O)),he=t.home&&Math.hypot(O[0][0]-t.home[0],O[0][1]-t.home[1])<70;if(Nt>=ma&&!x.s&&!he){let[$t,qt]=yo(O),ce=0;for(let[Ne,le]of O)ce=Math.max(ce,Math.hypot(Ne-$t,le-qt));let _e=rs(O.slice(0,-1),Nt);if(Nt>=To&&ga.has(P)){Mt(`w${P}`,O,$t,qt,ce,Nt,x.g*1.37+3);return}if(_e){Bt(`w${P}`,O,$t,qt,ce,Nt,_e,x.g*1.37+3);return}}}B!==Eo?(jn=0,Eo=B):jn++,b.buildings++;let[ot,tt]=yo(O),st=Math.abs(xi(O)),X=rs(O.slice(0,-1),st),St=0;for(let[Nt,he]of O)St=Math.max(St,Math.hypot(Nt-ot,he-tt));let H=Un.get(x.g),et=!!(H&&H.some(Nt=>Nt.row)),J=X?X.a/Math.max(X.b,.5):1,q=Wt(x.g*2.71+.13),at="house";x.s||st<32?at="shed":!et&&st<320&&xr(ot,tt,18)?at="mill":!et&&st>230&&J<2.2&&q<.55?at="manor":!et&&J>2.5&&st>100?at=q<.5?"hall":"barn":st>60&&st<260&&q<.14&&pa(ot,tt,Nt=>Nt.k!=="trail"&&Nt.w>=5,9)?at="tavern":!et&&st<110&&q>.93&&(at="smithy"),ft(`w${P}`,at==="house"?et?"townhouse":"cottage":at,ot,tt,St,O);let it=at==="house"?null:ve[at],W=at==="shed"?2.7:it?Math.min(it.eave(x.g),yn(x)+1.5):yn(x),rt=it&&at!=="shed"?it.kind(x.g):x.s?"plank":et?vr[(Math.floor(Wt(B*1.7)*3)+jn)%3]:Wt(B*1.7+.3)<.62?"timber":Wt(B*2.9)<.6?"stone":"plank",gt=se(rt,x.g*.37+B+jn),Rt=it?it.mat(x.g):Wt(B*4.1+.7)<.3!=(jn%3===2)?"slate":"clay",Vt=Ki(at==="house"?et?"townhouse":"cottage":at,ot,tt,x.g*1.7+jn,Rt,Rt==="clay"?C(bt,Wt(x.g*2.3+.1)+jn*.37):C(Gt,Wt(x.g*2.3+.1)+jn*.41)),It=Vt.mat,Ct=Vt.rtint,Ft=[],Ut=[],ne=0;if(H&&H.length)for(let Nt of H)Nt.row&&Nt.a>1.8&&Nt.a<4.6&&Wt(x.g*6.1+.4)<.38?(Ft.push({c:Nt.c,u:[-Nt.u[1],Nt.u[0]],a:Nt.b,b:Nt.a,row:!0,front:!0}),ne=.9):Ft.push({c:Nt.c,u:Nt.u,a:Nt.a,b:Nt.b,row:!!Nt.row});else for(let Nt of Zd(O))Ft.push(Nt);W+=ne+(et?(Wt(x.g*1.3+jn)-.5)*1.2:0);let fe=(at==="house"||at==="tavern")&&rt==="timber"&&W>5&&Wt(B*3.3+jn*.7)<.75;yt(O,W,rt,gt,Wt(x.g)*L,{jetty:fe,quoins:s&&rt==="stone"});let Zt=0;for(let Nt of Ft){Zt+=4*Nt.a*Nt.b;let he=Nt.b>10?Math.min(3,Math.ceil(Nt.b/7)):1;for(let $t=0;$t<he;$t++){let qt=Nt.b/he,ce=-Nt.b+qt*(2*$t+1),_e=[Nt.c[0]-Nt.u[1]*ce,Nt.c[1]+Nt.u[0]*ce],Ne=(it?Si(it.pitch+Wt(x.g+$t)*6):on(x.g+$t+jn,It))+(Vt.thatch?Si(5):0),le=Math.min(qt*Math.tan(Ne),7.5),Qt=x.g*7.7+$t,Pe=Nt.a*qt>120,Ue=it?it.hip(Qt):!Nt.row&&he===1&&(Pe||Wt(Qt*1.3)<.32&&Nt.a<qt*2.4),ze=[];if((!it||it.dormers||Nt.a>12)&&Nt.a>3.2&&qt>2.6&&(Nt.a>12||Wt(Qt*2.1)<(Nt.row?.42:.55))){let tn=Nt.a>12?Math.min(6,Math.floor(Nt.a/4.5)):Nt.a>7?2:1,Ri=Wt(Qt*3.3)<.5?1:-1;for(let ge=0;ge<tn;ge++)ze.push({s:tn===1?(Wt(Qt*4.4)-.5)*Nt.a*.6:tn===2?(ge?1:-1)*Nt.a*.45:-Nt.a*.75+1.5*Nt.a*ge/(tn-1)+(Wt(Qt+ge)-.5)*1.2,side:tn>2&&Wt(Qt*7.7+ge)<.35?-Ri:Ri});Wt(Qt*5.5)<.3&&ze.push({s:(Wt(Qt*6.6)-.5)*Nt.a*.5,side:-Ri})}let ln=[];at==="smithy"?ln.push({s:-Nt.a+.8,t:0,up:1.2,big:!0}):it&&!it.chimney||(Nt.row?Wt(Qt*8.8)<.65&&ln.push({s:(Wt(Qt*9.1)<.5?1:-1)*(Nt.a-.35),t:0,up:Wt(Qt)*.6}):Wt(Qt*8.8)<.7&&Nt.a>2.5&&ln.push({s:(Wt(Qt*9.1)-.5)*Nt.a*1.2,t:(Wt(Qt*9.9)-.5)*qt*.7,up:Wt(Qt)*.8}));let $e=s?(.04+Wt(Qt*7.1)*.2)*Math.min(2.2,Nt.a/6):.06;if(Dt({c:_e,u:Nt.u,a:Nt.a,b:qt,eave:W,rise:le,hip:Ue,mat:It,tint:Ct,wall:rt,gable:ue(gt,.95),oe:Nt.front?.05:fe?.8:Vt.thatch?.7:.5,og:Nt.front?.45:Nt.row?.04:.32,dormers:Nt.front?[]:ze,chimneys:ln,seed:Qt,sag:$e}),at==="house"&&!Nt.row&&he===1&&!Pe&&Ft.length===1){if(Nt.a>3.8&&qt>2.4&&Wt(Qt*4.9)<.5){let tn=xt({...Nt,b:qt},W,le,Ne,rt,gt,It,Ct,Qt);tn&&Ut.push(tn)}else if(Nt.a>2.8&&Wt(Qt*5.9)<.45){let tn=ae({...Nt,b:qt},W,rt,gt,It,Ct,Qt);tn&&Ut.push(tn)}}}}at!=="house"&&at!=="shed"&&Ft[0]&&zt(at,Ft[0],W,x.g),(!H||Zt<st*.98)&&kt(O,W+.05,te(It==="clay"?6964784:4868684)),dt({rings:[O,...Ut]})});let Lt=(x,P,O,B,ot,tt,st)=>{for(let X=-ot-st;X<=ot+st;X+=1)for(let St=-tt-st;St<=tt+st;St+=1){let H=x+O*X-B*St,et=P+B*X+O*St;if(v.at(H,et)||$.at(H,et))return!1}return!0},_t=x=>{for(let P of x.rings)v.fill([P.slice(0,-1)]),F.fill([P.slice(0,-1)])},re=new ii(a);o.walls.forEach((x,P)=>{Ss[P]&&re.stroke(x.p,40,!0)});{let x=nn(303),P=(J,q)=>{for(let at=0;at<J;at++){let it=(x()-.5)*2*a,W=(x()-.5)*2*a;if(q(it,W))return[it,W]}return null},O=(J,q,at=x()*Math.PI)=>{if(!q)return;let[it,W]=Ee(J,.5,.5),rt=Math.cos(at),gt=Math.sin(at);Lt(q[0],q[1],rt,gt,it,W,1)&&_t(Be(`k${J}${z.length}`,J,q[0],q[1],at,it,W))},B=null,ot=-1e9;for(let J=0;J<1500;J++){let q=(x()-.5)*2*a,at=(x()-.5)*2*a;if(!d(q,at,30)||v.at(q,at)||$.at(q,at))continue;let it=u(q,at);it>ot&&Lt(q,at,1,0,4,4,2)&&(ot=it,B=[q,at])}O("windmill",B);let tt=new ii(a);for(let J of o.wood)tt.stroke(J[0],12,!0);O("wizard",P(4e3,(J,q)=>d(J,q,40)&&tt.at(J,q)&&!$.at(J,q)&&Lt(J,q,1,0,5,5,2))),O("stones",P(4e3,(J,q)=>d(J,q,40)&&!re.at(J,q)&&Lt(J,q,1,0,8,8,1))||P(4e3,(J,q)=>d(J,q,40)&&Lt(J,q,1,0,8,8,1)));let st=null,X=0;for(let J of o.lawns){if(J.k==="play")continue;let[q,at]=yo(J.p[0]),it=Math.abs(xi(J.p[0])),W=it*Math.exp(-Math.hypot(q,at)/250);it>150&&W>X&&d(q,at,30)&&(X=W,st=[q,at])}O("market",st||P(4e3,(J,q)=>d(J,q,30)&&re.at(J,q)&&Lt(J,q,1,0,7,4.5,1.5)),.3);for(let J=0;J<2;J++)O("watchtower",P(4e3,(q,at)=>d(q,at,20)&&bu(h,q,at)<90&&re.at(q,at)&&Lt(q,at,1,0,3,3,1)));let St=new Map;for(let J of o.lines)for(let q of[J.p[0],J.p[J.p.length-1]]){let at=`${Math.round(q[0]/4)}:${Math.round(q[1]/4)}`;St.set(at,(St.get(at)||[]).concat([q]))}let H=0;for(let J of St.values()){if(J.length<3||H>=(n?5:9))continue;let[q,at]=J[0];for(let it of[.8,2.4,4,5.5]){let W=q+Math.cos(it)*7,rt=at+Math.sin(it)*7;if(re.at(W,rt)&&Lt(W,rt,1,0,1.4,1.4,.5)){_t(Be(`well${H++}`,"well",W,rt,0,1.3,1.3));break}}}let et=0;for(let J of o.lines){if(J.k==="trail"||J.w<5)continue;let q=x()*20;for(let at=0;at<J.p.length-1;at++){let[it,W]=J.p[at],[rt,gt]=J.p[at+1],Rt=Math.hypot(rt-it,gt-W),Vt=(rt-it)/Rt,It=(gt-W)/Rt;for(let Ct=q;Ct<Rt&&et<(n?50:120);Ct+=32){let Ft=et%2*2-1,Ut=it+Vt*Ct-It*Ft*(J.w/2+1.2),ne=W+It*Ct+Vt*Ft*(J.w/2+1.2);re.at(Ut,ne)&&!v.at(Ut,ne)&&(Be(`lamp${et++}`,"lantern",Ut,ne,Math.atan2(It,Vt)+(Ft>0?Math.PI/2:-Math.PI/2),.4,.4),v.stroke([[Ut,ne],[Ut,ne]],1))}q=0}}}{let x=nn(77),P=n?420:900,O=0,B=["cottage","cottage","townhouse","cottage","smithy","cottage","townhouse","tavern","cottage","hall"];for(let ot of o.lines)if(!(ot.k==="trail"||O>=P))for(let tt of[1,-1]){let st=x()*6;for(let X=0;X<ot.p.length-1&&O<P;X++){let[St,H]=ot.p[X],[et,J]=ot.p[X+1],q=Math.hypot(et-St,J-H);if(q<4)continue;let at=(et-St)/q,it=(J-H)/q,W=Math.atan2(it,at),rt=st;for(;rt<q-2;){let gt=x()<.9?B[Math.floor(x()*7)]:B[7+Math.floor(x()*3)],[Rt,Vt]=Ee(gt,x(),x()),It=ot.w/2+1.8+Vt+x()*1.2,Ct=St+at*(rt+Rt)-it*tt*It,Ft=H+it*(rt+Rt)+at*tt*It;re.at(Ct,Ft)&&Lt(Ct,Ft,at,it,Rt,Vt,.6)?(_t(Be(`f${O}`,gt,Ct,Ft,W+(tt<0?Math.PI:0),Rt,Vt)),O++,rt+=2*Rt+.15+(x()<.25?2+x()*7:0)):rt+=2.5}st=Math.max(0,rt-q)}}b.infill=O}{let x=new Map,P=12;for(let H of o.roofs)x.set(`${Math.floor(H.c[0]/P)}:${Math.floor(H.c[1]/P)}`,Math.atan2(H.u[1],H.u[0]));let O=(H,et)=>{let J=Math.floor(H/P),q=Math.floor(et/P);for(let at=0;at<3;at++)for(let it=-at;it<=at;it++)for(let W=-at;W<=at;W++){let rt=x.get(`${J+it}:${q+W}`);if(rt!==void 0)return rt}return null},B=new ii(a);o.walls.forEach((H,et)=>{Ss[et]&&B.stroke(H.p,20,!0)});let ot=n?420:1e3,tt=5,st=nn(55),X=[];for(let H=-a+8;H<a-8;H+=tt)for(let et=-a+8;et<a-8;et+=tt)X.push([H+(st()-.5)*3,et+(st()-.5)*3,st()]);X.sort((H,et)=>H[2]-et[2]);let St=0;for(let[H,et]of X){if(St>=ot)break;let J=st();if(!B.at(H,et)||$.at(H,et)||v.at(H,et))continue;let q=O(H,et)??st()*Math.PI,at=Math.cos(q),it=Math.sin(q);if(J>.55){J>.86&&!v.at(H+2,et)&&!v.at(H-2,et)?T.push([H,et,4.5+st()*3.5,1]):J>.7&&R.push([H,et,.9+st()*1.4]);continue}if(J<.08){let Rt=3+st()*3,Vt=2.4+st()*1.8;if(Lt(H,et,at,it,Rt,Vt,.8)){D.push({c:[H,et],u:[at,it],a:Rt,b:Vt});let It=[[-Rt,-Vt],[Rt,-Vt],[Rt,Vt],[-Rt,Vt]].map(([Ct,Ft])=>[H+at*Ct-it*Ft,et+it*Ct+at*Ft]);v.fill([It])}continue}let W=J<.11?"barn":J<.14?"hall":J<.2?"cottage":"shed",[rt,gt]=Ee(W,st(),st());Lt(H,et,at,it,rt,gt,W==="shed"?.7:1)&&(_t(Be(`s${St}`,W,H,et,q,rt,gt)),St++)}b.sheds=St}{let x=(B,ot,tt,st)=>{let X=[ot[0]-B[0],ot[1]-B[1]],St=[st[0]-tt[0],st[1]-tt[1]],H=X[0]*St[1]-X[1]*St[0];if(Math.abs(H)<1e-9)return null;let et=((tt[0]-B[0])*St[1]-(tt[1]-B[1])*St[0])/H,J=((tt[0]-B[0])*X[1]-(tt[1]-B[1])*X[0])/H;return et>=0&&et<=1&&J>=0&&J<=1?[B[0]+X[0]*et,B[1]+X[1]*et]:null},P=0,O=[];for(let B of o.lines)for(let ot=1;ot<B.p.length;ot++)for(let tt of o.waterLines||[])for(let st=1;st<tt.p.length;st++){let X=x(B.p[ot-1],B.p[ot],tt.p[st-1],tt.p[st]);if(!X||!d(X[0],X[1],4)||O.some(Ut=>Math.hypot(Ut[0]-X[0],Ut[1]-X[1])<8))continue;O.push(X);let St=B.p[ot][0]-B.p[ot-1][0],H=B.p[ot][1]-B.p[ot-1][1],et=Math.hypot(St,H)||1,J=St/et,q=H/et,at=tt.w+5,it=B.w/2+.4,W=Math.atan2(q,J),rt=B.k==="main",gt=u(X[0]-J*at/2,X[1]-q*at/2),Rt=u(X[0]+J*at/2,X[1]+q*at/2),Vt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([Ut,ne])=>[X[0]+J*Ut*at/2-q*ne*it,X[1]+q*Ut*at/2+J*ne*it]);ft(`br${P++}`,"bridge",X[0],X[1],at/2+2,Vt);let It=Math.max(gt,Rt)-vt.z+.45,Ct=rt?I.masonry:I.trim,Ft=rt?S:te(9071178);Ct.box(X[0],X[1],It-(rt?1.4:.35),It,at/2,it,W,Ft,ue(Ft,.9),rt?3:1.2);for(let Ut of[-1,1]){let ne=X[0]-q*Ut*(it-.15),fe=X[1]+J*Ut*(it-.15);if(rt)Ct.box(ne,fe,It,It+.9,at/2,.22,W,Ft,ue(Ft,.85),3);else{I.trim.box(ne,fe,It+.85,It+.95,at/2,.06,W,te(5915696));for(let Zt=-at/2;Zt<=at/2+.01;Zt+=1.6)I.trim.box(ne+J*Zt,fe+q*Zt,It-.3,It+.95,.07,.07,W,te(4864040))}}if(rt)for(let Ut of[-at/4,at/4])I.masonry.box(X[0]+J*Ut,X[1]+q*Ut,Math.min(0,vt.drop)-1.5,It-1.4,.7,it-.2,W,ue(S,.8),S,3);else for(let Ut of[-at/3,0,at/3])for(let ne of[-1,1])I.trim.box(X[0]+J*Ut-q*ne*(it-.5),X[1]+q*Ut+J*ne*(it-.5),Math.min(0,vt.drop)-1.5,It-.3,.12,.12,W,te(3812384));dt({rings:[Vt]})}b.bridges=P}(r.drawn||[]).forEach((x,P)=>{if(x?.k!=="wall"||!x.p||x.p.length<2)return;let O=[],B=[];for(let W=1;W<x.p.length;W++){let[rt,gt]=x.p[W-1],[Rt,Vt]=x.p[W],It=Math.hypot(Rt-rt,Vt-gt),Ct=Math.max(1,Math.ceil(It/2));for(let Ft=W===1?0:1;Ft<=Ct;Ft++)O.push([rt+(Rt-rt)*Ft/Ct,gt+(Vt-gt)*Ft/Ct])}let ot=(W,rt)=>o.lines.some(gt=>gt.p.some((Rt,Vt)=>Vt&&Xn(W,rt,...gt.p[Vt-1],...Rt)<gt.w/2+1.2)),tt=0,st=0;for(let[W,rt]of O)tt+=W,st+=rt;tt/=O.length,st/=O.length;let X=0;for(let[W,rt]of O)X=Math.max(X,Math.hypot(W-tt,rt-st));ft(`dw${P}`,"wall",tt,st,X+4,O);let St=x.h||8,H=2.2,et=[],J=()=>{et.length>1&&va(et,St,H,1,!1),et=[]},q=!1;for(let W of O){let rt=ot(...W);rt&&!q&&(et.length&&B.push(et[et.length-1]),J(),q=!0),!rt&&q&&(B.push(W),q=!1),rt||et.push(W)}J();let at=[O[0],O[O.length-1],...B],it=0;for(let W=1;W<O.length-1;W++){it+=Math.hypot(O[W][0]-O[W-1][0],O[W][1]-O[W-1][1]);let rt=Math.atan2(O[W][1]-O[W-1][1],O[W][0]-O[W-1][0]),gt=Math.atan2(O[W+1][1]-O[W][1],O[W+1][0]-O[W][0]),Rt=Math.abs(gt-rt);Rt>Math.PI&&(Rt=2*Math.PI-Rt),(Rt>.6||it>34)&&at.every(Vt=>Math.hypot(Vt[0]-O[W][0],Vt[1]-O[W][1])>10)&&(at.push(O[W]),it=0)}at.forEach(([W,rt],gt)=>Xt(W,rt,2.8,St+4,Wt(W+rt+gt)<.4?{cone:5,coneTint:[.5,.52,.58],slits:[3,7]}:{slits:[3,7]}));for(let W of B)ee(W[0],W[1],4.5,[1,.6,.28],5,"torch");dt({rings:[]})});let xe=(()=>{let x=ut();I=x,mi=0;let P=h.length,O=12,B=4.4,ot=I.masonry,tt=S,st=[];for(let q of o.lines)if(q.k!=="trail")for(let at=0;at<q.p.length-1;at++){let[it,W]=q.p[at],[rt,gt]=q.p[at+1];if(d(it,W)===d(rt,gt))continue;let Rt=0,Vt=1;for(let Ft=0;Ft<20;Ft++){let Ut=(Rt+Vt)/2;d(it+(rt-it)*Ut,W+(gt-W)*Ut)===d(it,W)?Rt=Ut:Vt=Ut}let It=it+(rt-it)*Rt,Ct=W+(gt-W)*Rt;st.every(Ft=>Math.hypot(Ft.x-It,Ft.y-Ct)>140)&&st.push({x:It,y:Ct,w:q.w,score:q.w+(q.k==="main"?10:0)})}st.sort((q,at)=>at.score-q.score),st.length=Math.min(st.length,4);let X=[];for(let q=0;q<P;q++){let at=h[q],it=h[(q+1)%P],W=Math.hypot(it[0]-at[0],it[1]-at[1]),rt=Math.max(1,Math.round(W/6));for(let gt=0;gt<rt;gt++)X.push([at[0]+(it[0]-at[0])*gt/rt,at[1]+(it[1]-at[1])*gt/rt])}let St=(q,at)=>st.find(it=>Math.hypot(it.x-q,it.y-at)<it.w/2+4.5),H=0,et=30,J=[];for(let q=0;q<X.length;q++){let[at,it]=X[q],[W,rt]=X[(q+1)%X.length],gt=Math.hypot(W-at,rt-it),Rt=(rt-it)/gt,Vt=-(W-at)/gt,It=(at+W)/2,Ct=(it+rt)/2;if(H+=gt,et+=gt,St(It,Ct))continue;let Ft=Math.min(u(at,it),u(W,rt)),Ut=Math.max(u(at,it),u(W,rt))+O,ne=(Pe,Ue,ze)=>[Pe+Rt*ze,Ue+Vt*ze],[fe,Zt]=ne(at,it,B/2),[Nt,he]=ne(W,rt,B/2),[$t,qt]=ne(at,it,-B/2),[ce,_e]=ne(W,rt,-B/2),Ne=H/4.5,le=(H+gt)/4.5,Qt=Ft-7;ot.quad(Jt(fe,Zt,Qt),Jt(Nt,he,Qt),Jt(Nt,he,Ut+1.5),Jt(fe,Zt,Ut+1.5),[Rt,0,-Vt],[Ne,Qt/4.5],[le,Qt/4.5],[le,(Ut+1.5)/4.5],[Ne,(Ut+1.5)/4.5],ue(tt,.4),ue(tt,.4),tt,tt),ot.quad(Jt(ce,_e,Ft-1),Jt($t,qt,Ft-1),Jt($t,qt,Ut),Jt(ce,_e,Ut),[-Rt,0,Vt],[le,0],[Ne,0],[Ne,O/3.1],[le,O/3.1],ue(tt,.5),ue(tt,.5),ue(tt,.92),ue(tt,.92)),ot.quad(Jt($t,qt,Ut),Jt(fe,Zt,Ut),Jt(Nt,he,Ut),Jt(ce,_e,Ut),[0,1,0],[Ne,0],[Ne,1.4],[le,1.4],[le,0],te(10129020)),ot.box(...ne(It,Ct,-B/2+.2),Ut,Ut+.7,gt/2,.2,Math.atan2(rt-it,W-at),ue(tt,.85),ue(tt,.7),1.6);for(let Pe=-gt/2+.7;Pe<gt/2-.4;Pe+=2.2){let Ue=It+(W-at)/gt*Pe,ze=Ct+(rt-it)/gt*Pe,[ln,$e]=ne(Ue,ze,B/2-.35);ot.box(ln,$e,Ut+1.5,Ut+2.7,.6,.35,Math.atan2(rt-it,W-at),ue(tt,.9+Wt(Ue)*.15),ue(tt,.75),1.6)}et>72&&(J.push([It,Ct,Rt,Vt]),et=0)}for(let[q,at,it,W]of J)mi=u(q,at),vt={drop:-8},Xt(q+it*2,at+W*2,5.4,18+Wt(q)*4,Wt(at)<.35?{cone:9,coneTint:[.5,.52,.58],slits:[5,10,15]}:{slits:[5,10,15]}),vt=null;for(let q of st){mi=u(q.x,q.y);let at=1e9,it=[1,0];for(let gt=0;gt<P;gt++){let Rt=h[gt],Vt=h[(gt+1)%P],It=Xn(q.x,q.y,...Rt,...Vt);if(It<at){at=It;let Ct=Math.hypot(Vt[0]-Rt[0],Vt[1]-Rt[1]);it=[(Vt[0]-Rt[0])/Ct,(Vt[1]-Rt[1])/Ct]}}let W=q.w/2+4.5,rt=Math.atan2(it[1],it[0]);vt={drop:-8};for(let gt of[-1,1])Xt(q.x+it[0]*gt*(W+2),q.y+it[1]*gt*(W+2),4.6,20,{sides:12,slits:[6,12,16]});I.masonry.box(q.x,q.y,6.5,17,W+1,B/2+1,rt,tt,te(10129020),3);for(let gt=-W;gt<=W;gt+=2.2)I.masonry.box(q.x+it[0]*gt-it[1]*(B/2+.7),q.y+it[1]*gt+it[0]*(B/2+.7),17,18.2,.6,.35,rt,ue(tt,.9),ue(tt,.75),1.6);for(let gt of[-1,1]){let Rt=-it[1]*gt,Vt=it[0]*gt,It=(Ct,Ft)=>Jt(q.x+it[0]*Ct+Rt*(B/2+1.02),q.y+it[1]*Ct+Vt*(B/2+1.02),Ft);I.trim.quad(It(-q.w/2-.6,0),It(q.w/2+.6,0),It(q.w/2+.6,6.5),It(-q.w/2-.6,6.5),[Rt,0,-Vt],[0,0],[0,0],[0,0],[0,0],te(920586));for(let Ct=-q.w/2;Ct<=q.w/2;Ct+=.5)I.trim.box(q.x+it[0]*Ct+Rt*(B/2+1.1),q.y+it[1]*Ct+Vt*(B/2+1.1),5,6.4,.04,.04,rt,te(1841688))}for(let gt of[-1,1])ee(q.x-it[1]*gt*(B/2+2),q.y+it[0]*gt*(B/2+2),5.5,[1,.6,.28],6,"torch");vt=null}mi=0;for(let q of Q)if(x[q].count){let at=x[q].mesh(wt(q));q==="glow"&&(at.castShadow=!1),l.add(at)}return{gates:st,towers:J}})();function Te(x,P=!1){let[O,B]=x.u,ot=-B,tt=O,st=Math.min(x.a,P?17:24),X=gi(x.b,5.5,8),St=gi(X*1.45,7.5,10.5),H=st-St/2,et=(2*st-St)/2-.5,J=-st+et,q=(ge,Ve)=>[x.c[0]+O*ge+ot*Ve,x.c[1]+B*ge+tt*Ve],at=Math.min(0,vt?.drop??0)-.3,it=(ge,Ve,Ie,Fe,we,Me,He=I.masonry,de=te(14208960))=>{let De=[q(ge,Ie),q(Ve,Ie),q(Ve,Fe),q(ge,Fe),q(ge,Ie)],vn=xi(De)>0?1:-1,un=we===0?at:we;for(let zn=0;zn<4;zn++){let[Fn,si]=De[zn],[Hn,ui]=De[zn+1],ki=Math.hypot(Hn-Fn,ui-si),Es=(ui-si)/ki*vn,_r=-(Hn-Fn)/ki*vn;He.quad(Jt(Fn,si,un),Jt(Hn,ui,un),Jt(Hn,ui,Me),Jt(Fn,si,Me),[Es,0,-_r],[0,un/4.5],[ki/4.5,un/4.5],[ki/4.5,Me/4.5],[0,Me/4.5],ue(de,.55),ue(de,.55),de,de)}He.quad(Jt(...De[0],Me),Jt(...De[1],Me),Jt(...De[2],Me),Jt(...De[3],Me),[0,1,0],[0,0],[1,0],[1,1],[0,1],ue(de,.7))},W=te(15789284),rt=(ge,Ve,Ie,Fe,we,Me,He=!0)=>{let de=(vn,un,zn)=>{let[Fn,si]=He?q(ge+vn,Ve+Ie*zn):q(ge+Ie*zn,Ve+vn);return Jt(Fn,si,un)},De=He?[ot*Ie,0,-tt*Ie]:[O*Ie,0,-B*Ie];I.masonry.quad(de(-Me-.22,Fe-.25,.06),de(Me+.22,Fe-.25,.06),de(Me+.22,we,.06),de(-Me-.22,we,.06),De,[0,0],[.3,0],[.3,1],[0,1],j),I.masonry.tri(de(-Me-.22,we,.06),de(Me+.22,we,.06),de(0,we+Me*1.6+.3,.06),De,[0,0],[.3,0],[.15,.4],j),I.masonry.quad(de(-Me-.3,Fe-.3,.2),de(Me+.3,Fe-.3,.2),de(Me+.3,Fe-.15,.2),de(-Me-.3,Fe-.15,.2),De,[0,0],[.3,0],[.3,.05],[0,.05],ue(j,1.1)),I.glow.quad(de(-Me,Fe,.1),de(Me,Fe,.1),de(Me,we,.1),de(-Me,we,.1),De,[0,0],[0,0],[0,0],[0,0],[.8,.5,.25]),I.glow.tri(de(-Me,we,.1),de(Me,we,.1),de(0,we+Me*1.5,.1),De,[0,0],[0,0],[0,0],[.8,.5,.25])},gt=10.5,Rt=P?0:3.2,Vt=Rt>0,It=5,Ct=8,Ft=X+(Vt?Rt:0);it(J-et,J+et,-X,X,0,gt,I.masonry,W),it(J-et-.12,J+et+.12,-X-.12,X+.12,gt-.7,gt-.4,I.masonry,te(12102808));let Ut=J+et*(.12+Wt(x.c[0]*.37)*.2),ne=2.4+(P?0:.6);if(Vt)for(let ge of[-1,1]){it(J-et+.4,J+et-.4,ge>0?X:-X-Rt,ge>0?X+Rt:-X,0,It,I.masonry,ue(W,.96));let Ve=[.47,.49,.53],Ie=2.2;for(let[Fe,we,Me]of[[J-et+.1,Ut,0],[Ut,J+et-.1,.25]]){let He=It-.25-Me*.4,de=Ct+Me,De=ge*(X+Rt+.45),vn=ge*X,un=(Hn,ui,ki)=>{let[Es,_r]=q(Hn,ui);return Jt(Es,_r,ki)},zn=Math.hypot(Rt+.45,de-He),Fn=.9+.2*Wt(Fe*1.3+ge),si=ge>0?[un(Fe,De,He),un(we,De,He),un(we,vn,de),un(Fe,vn,de)]:[un(we,De,He),un(Fe,De,He),un(Fe,vn,de),un(we,vn,de)];I.slate.quad(...si,null,[0,0],[(we-Fe)/Ie,0],[(we-Fe)/Ie,zn/Ie],[0,zn/Ie],ue(Ve,.8*Fn),ue(Ve,.8*Fn),ue(Ve,Fn),ue(Ve,Fn));for(let Hn of[Fe,we])if(Hn===J-et+.1||Hn===J+et-.1){let[ui,ki]=q(Hn,De),[Es,_r]=q(Hn,vn),Xu=Hn<Ut?-1:1;I.masonry.tri(Jt(ui,ki,He),Jt(Es,_r,He),Jt(Es,_r,de),[O*Xu,0,-B*Xu],[0,0],[.5,0],[.5,.5],ue(W,.9))}}for(let Fe=J-et+3.2;Fe<J+et-2;Fe+=4.4+Wt(Fe*3.1)*1.4)Math.abs(Fe-Ut)>ne+1.4&&(rt(Fe,ge*(X+Rt),ge,1.7,3.6,.5),rt(Fe+.4,ge*X,ge,Ct+.7,gt-1.3,.38))}else for(let ge=J-et+4.8;ge<J+et-2;ge+=4.6)for(let Ve of[-1,1])Math.abs(ge-Ut)>ne+1.2&&rt(ge,Ve*X,Ve,3,7.6,.62);let fe=Ut,Zt=(fe-(J-et))/2,Nt=(J+et-fe)/2,he=Math.min(X*Math.tan(Si(56)),11);Dt({c:q(J-et+Zt,0),u:x.u,a:Zt,b:X,eave:gt,rise:he,hip:!1,mat:"slate",tint:[.47,.49,.53],wall:"stone",gable:W,oe:.4,og:.1,seed:3,sag:.35,dormers:Zt>6?[{s:-Zt*.5,side:1},{s:-Zt*.05,side:-1},{s:Zt*.45,side:1}]:[]}),Dt({c:q(fe+Nt,0),u:x.u,a:Nt,b:X,eave:gt,rise:he-.35,hip:!1,mat:"slate",tint:[.58,.56,.55],wall:"stone",gable:W,oe:.4,og:.3,seed:7,sag:.18,dormers:Nt>6?[{s:-Nt*.3,side:1},{s:Nt*.3,side:-1}]:[]});{let ge=Ft+2.2,Ve=gt-1.2,Ie=Math.min(ne*Math.tan(Si(58)),he-.8);it(Ut-ne,Ut+ne,-ge,ge,0,Ve,I.masonry,ue(W,.97)),Dt({c:q(Ut,0),u:[ot,tt],a:ge,b:ne,eave:Ve,rise:Ie,hip:!1,mat:"slate",tint:[.5,.51,.55],wall:"stone",gable:W,oe:.35,og:.3,seed:11,sag:.1});for(let Fe of[-1,1])rt(Ut,Fe*ge,Fe,2.4,Ve-1.6,.9)}{let ge=Ft+.45,Ve=Vt?It-.4:7.4;for(let Ie=J-et+1.6+Wt(x.c[1])*1.2,Fe=0;Ie<J+et-1.2;Ie+=3.6+Wt(Ie*7.7+Fe)*2.6,Fe++)if(!(Math.abs(Ie-Ut)<ne+.9))for(let we of[-1,1]){if(Wt(Ie*1.7+we*3.3)<.18)continue;let Me=we*ge,He=.36+Wt(Ie+we)*.14,de=.42+Wt(Ie*2.3+we)*.2,De=Ve-Wt(Ie*5.1+we)*.9;it(Ie-He,Ie+He,Me-de,Me+de,0,De*.55,I.masonry,ue(W,.88+Wt(Ie)*.08)),it(Ie-He*.8,Ie+He*.8,Me-de*.55-we*.15,Me+de*.55-we*.15,De*.55,De,I.masonry,ue(W,.86));let[vn,un]=q(Ie-He*.8,Me+we*de*.4),[zn,Fn]=q(Ie+He*.8,Me+we*de*.4),[si,Hn]=q(Ie+He*.8,Me-we*de*.7),[ui,ki]=q(Ie-He*.8,Me-we*de*.7),Es=we>0?[Jt(vn,un,De),Jt(zn,Fn,De),Jt(si,Hn,De+.7),Jt(ui,ki,De+.7)]:[Jt(zn,Fn,De),Jt(vn,un,De),Jt(ui,ki,De+.7),Jt(si,Hn,De+.7)];I.masonry.quad(...Es,null,[0,0],[.2,0],[.2,.2],[0,.2],ue(W,.8))}}let $t=3.2,qt=X*.72,ce=J-et-$t+.2;it(ce-$t,ce+$t,-qt,qt,0,7.5,I.masonry,W),rt(ce-$t,0,-1,2.6,5.6,.75,!1),Dt({c:q(ce,0),u:x.u,a:$t,b:qt,eave:7.5,rise:qt*Math.tan(Si(54)),hip:!0,mat:"slate",tint:[.48,.5,.53],wall:"stone",gable:W,oe:.35,og:.2,seed:4});let _e=gi(Ut+(Ut<J?1:-1)*(ne+3.2),J-et+2.2,J+et-2.2),Ne=Ft;it(_e-1.8,_e+1.8,Ne,Ne+3.6,0,3.6,I.masonry,W),Dt({c:q(_e,Ne+1.9),u:[ot,tt],a:1.9,b:1.8,eave:3.6,rise:2.4,hip:!1,mat:"slate",tint:[.52,.54,.58],wall:"stone",gable:W,oe:.3,og:.3,seed:5});{let ge=(Ie,Fe,we)=>{let[Me,He]=q(_e+Ie,Fe);return Jt(Me,He,we)},Ve=[ot,0,-tt];I.trim.quad(ge(-.7,Ne+3.62,0),ge(.7,Ne+3.62,0),ge(.7,Ne+3.62,2.6),ge(-.7,Ne+3.62,2.6),Ve,[0,0],[.1,0],[.1,.1],[0,.1],mt),it(_e-1.4,_e+1.4,Ne+3.6,Ne+4.4,0,.18,I.masonry,te(11576464)),it(_e-1.2,_e+1.2,Ne+3.6,Ne+4,.18,.36,I.masonry,te(12102808))}let le=St/2,Qt=P?12:21,Pe=P?17:31;it(H-le,H+le,-le,le,0,Qt,I.masonry,W),it(H-le*.92,H+le*.92,-le*.92,le*.92,Qt,Pe,I.masonry,ue(W,.95));for(let ge of[7,14])it(H-le-.12,H+le+.12,-le-.12,le+.12,ge,ge+.3,I.masonry,te(12102808));it(H-le-.25,H+le+.25,-le-.25,le+.25,Qt-.6,Qt,I.masonry,te(11576464)),it(H-le*.92-.3,H+le*.92+.3,-le*.92-.3,le*.92+.3,Pe,Pe+.7,I.masonry,te(11576464));for(let ge of[-1,1])for(let Ve of[-1,1])it(H+ge*le-.65,H+ge*le+.65,Ve*le-.65,Ve*le+.65,0,9,I.masonry,ue(W,.9)),it(H+ge*le-.5,H+ge*le+.5,Ve*le-.5,Ve*le+.5,9,Qt-2,I.masonry,ue(W,.88));let Ue=le*.92;for(let ge=0;ge<4;ge++){let Ve=ge*Math.PI/2,Ie=Math.cos(Ve),Fe=Math.sin(Ve),we=[O*Ie-ot*Fe,0,-(B*Ie-tt*Fe)];for(let He of[-.42,.42]){let de=(De,vn,un)=>{let zn=H+Ie*(Ue+un)-Fe*(He*Ue+De),Fn=Fe*(Ue+un)+Ie*(He*Ue+De),[si,Hn]=q(zn,Fn);return Jt(si,Hn,vn)};I.masonry.quad(de(-.8,Qt+2.7,.04),de(.8,Qt+2.7,.04),de(.8,Qt+7.6,.04),de(-.8,Qt+7.6,.04),we,[0,0],[.4,0],[.4,1],[0,1],j),I.masonry.tri(de(-.8,Qt+7.6,.04),de(.8,Qt+7.6,.04),de(0,Qt+8.6,.04),we,[0,0],[.4,0],[.2,.3],j),I.trim.quad(de(-.55,Qt+3,.08),de(.55,Qt+3,.08),de(.55,Qt+7.4,.08),de(-.55,Qt+7.4,.08),we,[0,0],[.1,0],[.1,.1],[0,.1],mt),I.trim.tri(de(-.55,Qt+7.4,.08),de(.55,Qt+7.4,.08),de(0,Qt+8.1,.08),we,[0,0],[.1,0],[0,.1],mt);for(let De=Qt+3.4;De<Qt+7.2;De+=.55)I.trim.quad(de(-.5,De,.14),de(.5,De,.14),de(.5,De+.12,.1),de(-.5,De+.12,.1),[we[0],.5,we[2]],[0,0],[.2,0],[.2,.05],[0,.05],te(3812900))}let Me=(He,de,De)=>{let vn=H+Ie*(le+De)-Fe*He,un=Fe*(le+De)+Ie*He,[zn,Fn]=q(vn,un);return Jt(zn,Fn,de)};I.masonry.quad(Me(-.7,8.7,.04),Me(.7,8.7,.04),Me(.7,13.2,.04),Me(-.7,13.2,.04),we,[0,0],[.3,0],[.3,1],[0,1],j),I.trim.quad(Me(-.45,9,.08),Me(.45,9,.08),Me(.45,13,.08),Me(-.45,13,.08),we,[0,0],[.1,0],[.1,.1],[0,.1],mt);for(let He=0;He<12;He++){let de=He/12*Math.PI*2,De=(He+1)/12*Math.PI*2;I.masonry.tri(Me(0,17,.05),Me(Math.cos(de),17+Math.sin(de),.05),Me(Math.cos(De),17+Math.sin(De),.05),we,[0,0],[.1,0],[0,.1],te(15722192))}}let ze=(ge,Ve,Ie,Fe,we,Me,He,de)=>{for(let De=0;De<Me;De++){let vn=De/Me*Math.PI*2+Math.PI/Me,un=(De+1)/Me*Math.PI*2+Math.PI/Me,zn=Jt(ge+Math.cos(vn)*we,Ve+Math.sin(vn)*we,Ie),Fn=Jt(ge+Math.cos(un)*we,Ve+Math.sin(un)*we,Ie),si=Jt(ge,Ve,Fe),Hn=Math.hypot(we,Fe-Ie),ui=2*we*Math.sin(Math.PI/Me);I[He].tri(zn,Fn,si,null,[0,0],[ui/2.4,0],[ui/4.8,Hn/2.4],ue(de,.85),ue(de,.85),de)}};for(let ge of[-1,1])for(let Ve of[-1,1]){let[Ie,Fe]=q(H+ge*(le*.92+.05),Ve*(le*.92+.05));I.masonry.box(Ie,Fe,Pe,Pe+1.6,.45,.45,Math.atan2(B,O),te(13155238),te(13155238),1.6),ze(Ie,Fe,Pe+1.6,Pe+5.2,.5,4,"masonry",te(12628636))}let[ln,$e]=q(H,0),tn=St*(P?1:2.35);ze(ln,$e,Pe+.6,Pe+.6+tn,le,8,"slate",[.5,.52,.56]);for(let ge=0;ge<4;ge++){let Ve=ge*Math.PI/2+Math.atan2(B,O),Ie=Math.cos(Ve),Fe=Math.sin(Ve),we=le*.62,Me=Pe+.6+tn*.28,He=(de,De,vn)=>Jt(ln+Ie*de-Fe*De,$e+Fe*de+Ie*De,vn);I.trim.quad(He(we,-.5,Me),He(we,.5,Me),He(we,.5,Me+1.3),He(we,-.5,Me+1.3),[Ie,0,-Fe],[0,0],[.1,0],[.1,.1],[0,.1],te(1380622));for(let de of[1,-1])I.slate.quad(He(we+.3,de*.7,Me+1.2),He(we+.3,0,Me+1.9),He(we-.9,0,Me+1.9),He(we-.9,de*.7,Me+1.2),null,[0,0],[.3,0],[.3,.4],[0,.4],[.55,.56,.6])}I.trim.box(ln,$e,Pe+.6+tn,Pe+2.4+tn,.06,.06,0,te(2762274)),I.trim.box(ln,$e,Pe+1.6+tn,Pe+1.75+tn,.5,.05,Math.atan2(B,O),te(2762274));let Ri=[q(-st-6,-X-6),q(st+4,-X-6),q(st+4,X+6),q(-st-6,X+6)];return{centre:q(H,0),top:Pe+.6+tn+mi,yard:Ri,ring:[q(-st-7,-Ft-2.5),q(st,-Ft-2.5),q(st,Ft+4),q(-st-7,Ft+4)]}}let Ae=new _n,Oe=[];l.add(Ae);function Ge(x,P){let O={};for(let B of Q){let ot=x[B];if(!ot.count)continue;let tt=ot.mesh(wt(B));if(B==="glow"&&(tt.castShadow=!1,Qe.push(tt),tt.visible=G.uNight.value>.02),tt.userData.ranges=[],P.add(tt),Oe.push(tt),O[B]=tt,B==="detail"){tt.castShadow=!0,tt.geometry.computeBoundingSphere();let st=tt.geometry.boundingSphere.center;tt.userData.centre=[st.x,st.y,st.z],Re.push(tt)}}for(let B of z)B.T===x&&(B.ranges=[],Q.forEach((ot,tt)=>{let st=B.end[tt]-B.start[tt];if(st>0){let X={mesh:O[ot],start:B.start[tt],count:st};B.ranges.push(X),O[ot].userData.ranges.push([X.start,X.start+st,B])}}),delete B.T,delete B.start,delete B.end);for(let B of Q)x[B]=null;return O}let Re=[],Qe=[];for(let x of lt.values())Ge(x,Ae);b.buildings+=b.infill+(b.sheds||0);let an=qd({half:a,phone:n,noiseTex:M,U:G,floor:f.floor??-150});l.add(an.group);let mn=z.filter(x=>x.rings).flatMap(x=>x.rings),Mn=5,qe=Math.ceil(2*a/Mn),Ce=new Float32Array(qe*qe).fill(1e9);for(let x of z)if(x.rings&&x.r){let P=Math.max(0,Math.floor((x.x-x.r-45+a)/Mn)),O=Math.min(qe-1,Math.floor((x.x+x.r+45+a)/Mn)),B=Math.max(0,Math.floor((x.y-x.r-45+a)/Mn)),ot=Math.min(qe-1,Math.floor((x.y+x.r+45+a)/Mn));for(let tt=B;tt<=ot;tt++)for(let st=P;st<=O;st++){let X=Math.hypot(st*Mn-a+2.5-x.x,tt*Mn-a+2.5-x.y)-x.r;X<Ce[tt*qe+st]&&(Ce[tt*qe+st]=X)}}let Ei=(x,P)=>{let O=Math.floor((x+a)/Mn),B=Math.floor((P+a)/Mn);return O>=0&&B>=0&&O<qe&&B<qe?Ce[B*qe+O]:1e9},sn={at:(x,P)=>Ei(x,P)<20},hi={at:(x,P)=>Ei(x,P)<45},as=(x,P)=>fr(x/85+3.1,P/85-1.7)*.75+fr(x/31-7.3,P/31+2.2)*.25,Qn=o.trees.filter(([x,P,,O])=>{if(F.at(x,P)||!d(x,P,8))return!1;if(O)return!0;let B=Wt(x*.71+P*1.37),ot=as(x,P);return ot<.4?B<.06:sn.at(x,P)?B<.5+(ot-.4)*.8:hi.at(x,P)?B<.8:!0});if(s||n)for(let x=-a;x<a;x+=7)for(let P=-a;P<a;P+=7){let O=P+(Wt(x*.13)-.5)*2,B=x+(Wt(P*.17)-.5)*1.2;as(O,B)>.34||!hi.at(O,B)||sn.at(O,B)&&Wt(O+B)<.5||fr(O/60+9.1,B/60)<.45||!d(O,B,10)||v.at(O,B)||F.at(O,B)||xr(O,B,6)||Qn.push([O,B,1.6+Wt(O*3.1+B)*.8,1])}let Ys=Qn.concat(T),Ke=Xd(Ys,{phone:n,sunDir:m,bushes:R.filter(([x,P])=>d(x,P,8)),hAt:u,U:G,nearWater:(x,P)=>xr(x,P,14),wild:{list:an.trees,at:an.height},impostors:t.impostors!==!1});l.add(Ke.group),b.trees=Ke.count;let $n=i_(o,{occ:v,houses:F,r:c,art:e,noiseTex:M,church:ke,phone:n,plots:D,hAt:u,U:G,inside:d,rings:mn,markets:z.filter(x=>x.type==="market"||x.type==="covered"),gates:xe?.gates||[]});l.add($n.group),b.clutter=$n.count;for(let x of[...Ke.items,...$n.items])z.push(x),pt.set(x.id,x);Oe.push(...$n.pickables);let ls=()=>({rings:z.filter(x=>x.rings&&!x.edit?.del).flatMap(x=>x.edit?x.rings.map(P=>P.map(O=>yr(x,O))):x.rings),trees:z.filter(x=>x.type==="tree"&&!x.edit?.del).map(x=>{let[P,O]=x.edit?yr(x,[x.x,x.y]):[x.x,x.y];return[P,O,x.H*.6*(x.edit?.s??1)]}),blots:z.filter(x=>x.blot&&!x.edit?.del).map(x=>{let[P,O]=x.edit?yr(x,[x.x,x.y]):[x.x,x.y];return[P,O,x.blot*(x.edit?.s??1)]})}),Nn=s_(o,{art:e,size:t.groundSize||(n?2048:4096),noiseTex:M,church:ke,half:a,plots:D,hAt:u,phone:n,U:G,...ls()});l.add(Nn.mesh),Nn.water&&l.add(Nn.water);let bn=new ro(Ui.sun,Ui.sunPower);bn.castShadow=!0;let Ti=t.shadowSize||(n?2048:4096);bn.shadow.mapSize.set(Ti,Ti),bn.shadow.bias=-3e-4,bn.shadow.normalBias=.25,bn.shadow.camera.near=1,bn.shadow.camera.far=1800;let Ao=new so(9345248,6968384,.5);l.add(bn,bn.target,Ao);let zu=os(Cy(y,g),{repeat:!1,aniso:1});zu.mapping=Xo;let Ai=null,Ro=new Sl,wp=new Gi(new ht(0,1,0),0),Hu=new ht;function Sp(x,P){x.updateMatrixWorld();let O=1e9,B=1e9,ot=-1e9,tt=-1e9;for(let[q,at]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){Ro.setFromCamera(new Kt(q,at),x);let it=Ro.ray.direction,W;it.y<-.05&&Ro.ray.intersectPlane(wp,Hu)?W=Hu.clone():W=Ro.ray.origin.clone().addScaledVector(new ht(it.x,0,it.z).normalize(),900);let rt=Ro.ray.origin;W.distanceTo(rt)>1100&&(W=rt.clone().add(W.sub(rt).setLength(1100))),O=Math.min(O,W.x),ot=Math.max(ot,W.x),B=Math.min(B,W.z),tt=Math.max(tt,W.z)}let st=(O+ot)/2,X=(B+tt)/2,St=Math.max(40,Math.hypot(ot-O,tt-B)/2)*1.1+30;if(St=Math.min(St,n?380:520),!P&&Ai&&Math.hypot(Ai.x-st,Ai.z-X)<Ai.R*.22&&St<Ai.R*1&&St>Ai.R*.6)return!1;St=Math.ceil(St/20)*20;let H=2*St/Ti,et=q=>Math.round(q/H)*H;Ai={x:et(st),z:et(X),R:St};let J=bn.shadow.camera;return J.left=-St,J.right=St,J.top=St,J.bottom=-St,J.updateProjectionMatrix(),bn.target.position.set(Ai.x,u(Ai.x,-Ai.z),Ai.z),bn.position.copy(bn.target.position).addScaledVector(m,800),bn.target.updateMatrixWorld(),bn.updateMatrixWorld(),!0}let Ep=new Ze,Tp=new Ze,Ap=new Ze,Rp=new Ze,Cp=new Ze;function yr(x,[P,O]){let B=x.edit||{},ot=Math.cos(B.rot||0),tt=Math.sin(B.rot||0),st=B.s??1,X=P-x.x,St=O-x.y;return[x.x+(B.dx||0)+st*(ot*X-tt*St),x.y+(B.dy||0)+st*(tt*X+ot*St)]}function Pp(x,P,O){let B=P.del?1e-4:P.s??1,ot=x.x+(P.dx||0),tt=x.y+(P.dy||0),st=u(ot,tt)-u(x.x,x.y)+(P.lift||0);return O.makeTranslation(ot,x.z0+st,-tt),O.multiply(Tp.makeRotationY(P.rot||0)).multiply(Ap.makeScale(B,B,B)).multiply(Rp.makeTranslation(-x.x,-x.z0,x.y)),O}function Vu(x){x.z0===void 0&&(x.z0=x.z??u(x.x,x.y));let P=x.edit||{},O=Pp(x,P,Ep),B=O.elements,ot=Math.cos(P.rot||0),tt=Math.sin(P.rot||0);for(let st of x.ranges||[]){let X=st.mesh.geometry,St=X.attributes.position,H=X.attributes.normal,et=st.start*3,J=(st.start+st.count)*3;st.base||(st.base={p:St.array.slice(et,J),n:H.array.slice(et,J)});let q=st.base.p,at=st.base.n,it=St.array,W=H.array;for(let rt=0;rt<q.length;rt+=3){let gt=q[rt],Rt=q[rt+1],Vt=q[rt+2];it[et+rt]=B[0]*gt+B[4]*Rt+B[8]*Vt+B[12],it[et+rt+1]=B[1]*gt+B[5]*Rt+B[9]*Vt+B[13],it[et+rt+2]=B[2]*gt+B[6]*Rt+B[10]*Vt+B[14];let It=at[rt],Ct=at[rt+2];W[et+rt]=ot*It+tt*Ct,W[et+rt+1]=at[rt+1],W[et+rt+2]=-tt*It+ot*Ct}St.addUpdateRange(et,J-et),St.needsUpdate=!0,H.addUpdateRange(et,J-et),H.needsUpdate=!0,st.mesh.userData.dirty=!0}if(x.inst){let[st,X]=x.inst;x.baseM||(x.baseM=new Ze,st.getMatrixAt(X,x.baseM)),st.setMatrixAt(X,Cp.multiplyMatrices(O,x.baseM)),st.instanceMatrix.needsUpdate=!0,st.userData.dirty=!0}x.matrix&&(x.baseM||(x.baseM=x.matrix.clone()),x.matrix.multiplyMatrices(O,x.baseM),Ke.dirty())}let $l=new _n;l.add($l);function Gu(x){let{id:P,x:O,y:B}=x;if(pt.has(P))return pt.get(P);let ot=null;if(x.from){let tt=pt.get(x.from);if(!tt)return null;if(tt.ranges){ot={id:P,type:tt.type,x:O,y:B,r:tt.r,z:u(O,B),ranges:[],rings:tt.rings&&tt.rings.map(H=>H.map(([et,J])=>[et+O-tt.x,J+B-tt.y]))};let st=ot.z-(tt.z0??tt.z),X=O-tt.x,St=B-tt.y;for(let H of tt.ranges){let et=H.mesh.geometry,J=H.start*3,q=(H.start+H.count)*3,at=new Je,it=(H.base?H.base.p:et.attributes.position.array.slice(J,q)).slice();for(let rt=0;rt<it.length;rt+=3)it[rt]+=X,it[rt+1]+=st,it[rt+2]-=St;at.setAttribute("position",new pn(it,3)),at.setAttribute("normal",new pn((H.base?H.base.n:et.attributes.normal.array.slice(J,q)).slice(),3)),at.setAttribute("uv",new pn(et.attributes.uv.array.slice(H.start*2,(H.start+H.count)*2),2)),at.setAttribute("color",new pn(et.attributes.color.array.slice(J,q),3));let W=new We(at,H.mesh.material);W.castShadow=H.mesh.castShadow,W.receiveShadow=!0,W.userData.ranges=[[0,H.count,ot]],$l.add(W),Oe.push(W),ot.ranges.push({mesh:W,start:0,count:H.count})}}else tt.type==="tree"?ot=Ke.add(tt.kind,O,B,tt):tt.inst&&(ot=$n.add(tt.kind,O,B,tt))}else if(Le[x.type]||x.type==="church"){let tt=ut(),st=x.rot0??0;if(x.type==="church"){let St={c:[O,B],u:[Math.cos(st),Math.sin(st)],a:17,b:6.5,fill:1},H=[[-17,-6.5],[17,-6.5],[17,6.5],[-17,6.5]].map(([J,q])=>[O+St.u[0]*J-St.u[1]*q,B+St.u[1]*J+St.u[0]*q]);ft(P,"church",O,B,22,H,tt);let et=Te(St);ot=dt({rings:[et.yard.concat([et.yard[0]])]})}else{let[St,H]=Ee(x.type,.5,.5);ot=Be(P,x.type,O,B,st,St,H,tt)}z.pop(),pt.delete(P),ot.T=tt;let X=z.length;z.push(ot),Ge(tt,$l),z.length=X}else x.type==="tree"||x.type==="bush"||x.type.startsWith("tree:")?ot=Ke.add(x.type,O,B,null):ot=$n.add(x.type,O,B,null);return ot?(ot.id=P,ot.added=!0,z.push(ot),pt.set(P,ot),ot):null}for(let x of r.added||[])Gu(x);for(let[x,P]of Object.entries(r.objects||{})){let O=pt.get(x);O&&(O.edit=P,Vu(O))}let Wu=()=>{for(let x of Oe)x.userData.dirty&&(x.geometry.computeBoundingSphere(),x.isInstancedMesh&&x.computeBoundingSphere(),x.userData.dirty=!1)};(Object.keys(r.objects||{}).length||(r.added||[]).length)&&(Wu(),Nn.repaint(ls()));let Ip=(x,P)=>{let O=x.userData.ranges,B=0,ot=O.length-1;for(;B<=ot;){let tt=B+ot>>1;if(P<O[tt][0])ot=tt-1;else if(P>=O[tt][1])B=tt+1;else return O[tt][2]}return null};return{root:l,sun:bn,fill:Ao,sunDir:m,sky:zu,stats:b,church:ke,scene:o,objects:z,plots:D,byId:pt,hAt:u,ground:Nn,U:G,smoke:w,glows:_,area:h,wall:xe,inside:d,trees:Ke,wild:an,land:f,fog:new eo(Ui.fog,Ui.fogDensity),background:new be(Ui.fog),update(x,P=!1){Ke.lod(x);let O=n?80:100,B=G.uNight.value>.02;for(let ot of Qe)ot.visible=B;for(let ot of Re){let tt=ot.userData.centre;ot.visible=Math.hypot(x.position.x-tt[0],x.position.y-tt[1],x.position.z-tt[2])<O+Pt*.71}return Sp(x,P)},setSun(x){m.copy(x),Ai=null},materials:[Ke.material],pick(x){let P=x.intersectObjects([...Oe,...Ke.pickables()],!1);for(let X of P){let St=X.object.userData.ranges?Ip(X.object,X.faceIndex*3):X.object.userData.items?.[X.instanceId];if(St&&!St.edit?.del)return{object:St,point:X.point}}let O=x.intersectObject(Nn.mesh,!1)[0];if(!O)return null;let B=O.point.x,ot=-O.point.z,tt=null,st=1e9;for(let X of[...o.lines,...o.waterLines||[]])if(X.i!==void 0)for(let St=0;St<X.p.length-1;St++){let H=Xn(B,ot,...X.p[St],...X.p[St+1])-X.w/2;H<st&&(st=H,tt=X)}return{point:O.point,line:st<1.5?tt:null}},groundAt(x){let P=x.intersectObject(Nn.mesh,!1)[0];return P?P.point:null},onBuilding(x,P){return F.at(x,P)===1},edit(x,P){x.edit=P,Vu(x)},add:Gu,commit({ground:x=!0}={}){Wu(),x&&Nn.repaint(ls())},smokeNow(){return w.map(x=>{let P=x.owner&&pt.get(x.owner);if(!P||!P.edit)return x;if(P.edit.del)return null;let[O,B]=yr(P,[x.x,x.y]);return{...x,x:O,y:B,z:x.z+u(O,B)-u(x.x,x.y)}}).filter(Boolean)},wheelsNow(){return A.map(x=>{let P=x.owner&&pt.get(x.owner);if(!P||!P.edit)return x;if(P.edit.del)return null;let[O,B]=yr(P,[x.x,x.y]);return{...x,x:O,y:B,z:x.z+u(O,B)-u(x.x,x.y),ang:x.ang+(P.edit.rot||0),R:x.R*(P.edit.s??1)}}).filter(Boolean)},glowsNow(){return _.map(x=>{let P=x.owner&&pt.get(x.owner);if(!P||!P.edit)return x;if(P.edit.del)return null;let[O,B]=yr(P,[x.x,x.y]);return{...x,x:O,y:B,z:x.z+u(O,B)-u(x.x,x.y)}}).filter(Boolean)}}}function $d(i,t){let e=i.length-1,n=xi(i)>0?1:-1,s=[],r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[1]-o[1])/l*n,-(a[0]-o[0])/l*n]};for(let o=0;o<e;o++){let a=i[(o-1+e)%e],l=i[o],c=i[o+1],h=r(a,l),f=r(l,c),u=1+h[0]*f[0]+h[1]*f[1],d=t/Math.max(u,.3);s.push([l[0]+(h[0]+f[0])*d,l[1]+(h[1]+f[1])*d])}return s.push(s[0]),s}function la(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function Zd(i){let t=i.slice(0,-1),e=Math.abs(xi(i)),n=rs(t,e);if(!n)return[];if(n.fill>.9||e<40)return[{c:n.c,u:n.u,a:n.a,b:n.b}];let[s,r]=n.u,o=-r,a=s,l=.5,c=Math.ceil(2*n.a/l),h=Math.ceil(2*n.b/l),f=t.map(([y,g])=>[(y-n.c[0])*s+(g-n.c[1])*r,(y-n.c[0])*o+(g-n.c[1])*a]),u=new Uint8Array(c*h);for(let y=0;y<h;y++){let g=-n.b+(y+.5)*l,m=[];for(let b=0;b<f.length;b++){let M=f[b],v=f[(b+1)%f.length];M[1]>g!=v[1]>g&&m.push(M[0]+(g-M[1])/(v[1]-M[1])*(v[0]-M[0]))}m.sort((b,M)=>b-M);for(let b=0;b+1<m.length;b+=2)for(let M=Math.max(0,Math.ceil((m[b]+n.a)/l-.5));M<Math.min(c,Math.floor((m[b+1]+n.a)/l+.5));M++)u[y*c+M]=1}let d=[],p=new Int32Array(c);for(let y=0;y<5;y++){let g=null;p.fill(0);for(let T=0;T<h;T++){for(let D=0;D<c;D++)p[D]=u[T*c+D]?p[D]+1:0;let R=[];for(let D=0;D<=c;D++){let w=D<c?p[D]:0,_=D;for(;R.length&&R[R.length-1][1]>=w;){let[A,$]=R.pop(),k=$*(D-A);$>0&&(!g||k>g.area)&&(g={area:k,i0:A,i1:D,j0:T-$+1,j1:T+1}),_=A}R.push([_,w])}}if(!g)break;let m=(g.i1-g.i0)*l,b=(g.j1-g.j0)*l;if(Math.min(m,b)<2.6||m*b<14)break;for(let T=g.j0;T<g.j1;T++)for(let R=g.i0;R<g.i1;R++)u[T*c+R]=0;let M=-n.a+(g.i0+g.i1)/2*l,v=-n.b+(g.j0+g.j1)/2*l,F=[n.c[0]+s*M+o*v,n.c[1]+r*M+a*v];d.push(m>=b?{c:F,u:[s,r],a:m/2,b:b/2}:{c:F,u:[o,a],a:b/2,b:m/2})}return d}function rn(i,t){let e=i.getAttribute("position").count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t[0],n[s*3+1]=t[1],n[s*3+2]=t[2];return i.setAttribute("color",new pn(n,3)),i.index?i.toNonIndexed():i}function Ly(){let i=new In(.32,.32,.92,9,3),t=i.getAttribute("position"),e=t.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){let r=t.getY(s),o=1+.12*Math.cos(r/.46*Math.PI*.5);t.setX(s,t.getX(s)*o),t.setZ(s,t.getZ(s)*o);let a=Math.abs(Math.abs(r)-.3)<.05||Math.abs(r)>.44?.45:1;n[s*3]=n[s*3+1]=n[s*3+2]=a}return i.translate(0,.46,0),i.computeVertexNormals(),i.setAttribute("color",new pn(n,3)),i.toNonIndexed()}function Uy(){let i=[],t=new Pn(2.3,.18,1.25);t.translate(0,.72,0),i.push(rn(t,[1,1,1]));for(let s of[-.6,.6]){let r=new Pn(2.3,.4,.07);r.translate(0,.98,s),i.push(rn(r,[.9,.9,.9]))}for(let s of[-1.12,1.12]){let r=new Pn(.07,.4,1.25);r.translate(s,.98,0),i.push(rn(r,[.9,.9,.9]))}for(let s of[-.72,.72]){let r=new In(.55,.55,.09,14);r.rotateX(Math.PI/2),r.translate(.15,.55,s),i.push(rn(r,[.5,.45,.4]))}for(let s of[-.35,.35]){let r=new Pn(1.9,.08,.08);r.rotateZ(.28),r.translate(2,.42,s),i.push(rn(r,[.8,.8,.8]))}let e=new Pn(1.4,.4,.9);e.translate(-.2,1,0),i.push(rn(e,[1.3,1.15,.8]));let n=Yn(i);return n.computeVertexNormals(),n}function Ny(){let i=[],t=[[4,0],[3,1],[2,2]];for(let[e,n]of t)for(let s=0;s<e;s++){let r=new In(.13,.13,1.6,7);r.rotateX(Math.PI/2),r.translate((s-(e-1)/2)*.27,.13+n*.23,0),i.push(rn(r,[.85+s%2*.15,.8,.72]))}return Yn(i)}function Jd(i){let t=new ar(.5,0),e=t.getAttribute("position"),n=nn(i);for(let r=0;r<e.count;r++){let o=.75+n()*.4;e.setXYZ(r,e.getX(r)*o,e.getY(r)*o*.6,e.getZ(r)*o)}let s=ra(t,.001);return s.computeVertexNormals(),rn(s.toNonIndexed(),[1,1,1])}function Fy(){return rn(new Pn(.8,.7,.8).translate(0,.35,0),[1,1,1])}function By(){let i=new Vs(.32,8,6);return i.scale(1,.75,.8),i.translate(0,.22,0),rn(i,[1.5,1.35,1.05])}function Oy(i){let t=nn(i),e=[],n=[];for(let o=0;o<9;o++){let a=t()*6.28,l=t()*.12,c=Math.cos(a)*l,h=Math.sin(a)*l,f=.25+t()*.35,u=.025+t()*.02,d=.1+t()*.18,p=a+(t()-.5),y=c+Math.cos(p)*d,g=h+Math.sin(p)*d,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,y,f,g);let M=.75+t()*.5;n.push(.35,.35,.3,.35,.35,.3,M,M,M*.9)}let s=new Je;s.setAttribute("position",new Se(e,3)),s.setAttribute("color",new Se(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function ky(){let i=[],t=new Pn(.11,1.05,.11);t.translate(-1.25,.52,0),i.push(rn(t,[.8,.8,.8]));for(let[e,n]of[[.42,.02],[.82,-.03]]){let s=new Pn(2.55,.07,.05);s.rotateZ(n),s.translate(0,e,0),i.push(rn(s,[1,1,1]))}return Yn(i)}function zy(){let i=[];for(let t=0;t<5;t++){let e=new In(.03,.035,.9,4);e.translate(-1+t*.5,.45,0),i.push(rn(e.toNonIndexed(),[.7,.7,.7]))}for(let t=0;t<6;t++){let e=new Pn(2,.09,.07);e.translate(0,.12+t*.13,t%2?.02:-.02),i.push(rn(e,[.95-t%2*.12,.92,.85]))}return Yn(i)}function Hy(){let i=new Vs(1.3,10,7,0,Math.PI*2,0,Math.PI*.62);i.scale(1,1.25,1);let t=i.attributes.position;for(let n=0;n<t.count;n++){let s=1+Math.sin(t.getX(n)*7+t.getY(n)*5)*.04;t.setXYZ(n,t.getX(n)*s,t.getY(n),t.getZ(n)*s)}i.translate(0,-.35,0),i.computeVertexNormals();let e=[];for(let n=0;n<t.count;n++){let s=t.getY(n),r=.55+.45*Math.min(1,Math.max(0,(s+.35)/1.6)),o=.9+.2*Math.sin(t.getX(n)*13+t.getZ(n)*11);e.push(.95*r*o,.8*r*o,.52*r*o)}return i.setAttribute("color",new Se(e,3)),i.index?i.toNonIndexed():i}function Vy(){let i=[],t=new Pn(2,.5,.7);t.translate(0,.35,0),i.push(rn(t,[.9,.9,.9]));let e=new Pn(1.85,.05,.55);return e.translate(0,.58,0),i.push(rn(e,[.18,.2,.2])),Yn(i)}function xn(i,t,e,n,s,r,o,a=0,l=0){let c=new Pn(i,t,e);return a&&c.rotateX(a),l&&c.rotateZ(l),c.translate(n,s,r),rn(c,o)}function Gy(){let i=[],t=Math.atan2(.9,3.8);for(let e of[-.22,.22])i.push(xn(.06,3.9,.06,e,1.95,.5,[.9,.85,.75],t));for(let e=0;e<11;e++){let n=.3+e*.33;i.push(xn(.5,.04,.04,0,n,.95-n/3.9*.9,[.8,.75,.66]))}return Yn(i)}function Wy(){return Yn([xn(1.6,.07,.34,0,.45,.35,[1,.95,.85]),xn(.08,.45,.3,-.65,.22,.35,[.8,.75,.68]),xn(.08,.45,.3,.65,.22,.35,[.8,.75,.68])])}function Xy(i){let t=nn(i),e=[],n=[],s=[];for(let o=0;o<52;o++){let a=Math.pow(t(),1.3)*4.4,l=(t()-.5)*(2.4-a*.35),c=.16+t()*.2,h=.05+t()*.12,f=t()*6.3,u=.4+t()*.45;for(let d=0;d<3;d++){let p=f+d*2.09+(t()-.5)*.9,y=c*(.6+t()*.7);n.push(l+Math.cos(p)*y,a+.15+Math.sin(p)*y,h+(t()-.5)*.08),s.push(.06*u,.095*u,.035*u)}}let r=new Je;return r.setAttribute("position",new Se(n,3)),r.setAttribute("color",new Se(s,3)),r.setAttribute("uv",new Se(new Array(n.length/3*2).fill(.5),2)),r.computeVertexNormals(),r}function qy(i){let t=nn(i),e=[],n=[];for(let o=0;o<16;o++){let a=t()*6.28,l=t()*.35,c=Math.cos(a)*l,h=Math.sin(a)*l,f=.9+t()*.9,u=.02+t()*.015,d=a+(t()-.5),p=.08+t()*.25,y=c+Math.cos(d)*p,g=h+Math.sin(d)*p,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,y,f,g);let M=.7+t()*.4,v=t()<.3;if(n.push(.3,.32,.22,.3,.32,.22,v?.9*M:.55*M,v?.75*M:.62*M,v?.45*M:.32*M),o%5===0){let F=f*.82,T=f*.97,R=.035;for(let[D,w]of[[R,0],[0,R]])e.push(y*.85-D,F,g*.85-w,y*.85+D,F,g*.85+w,y*.9,T,g*.9),n.push(.22,.14,.08,.22,.14,.08,.26,.17,.1)}}let s=new Je;s.setAttribute("position",new Se(e,3)),s.setAttribute("color",new Se(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function Yy(){let i=new Pn(2.4,1.6,1.2);i.translate(0,.8,0);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.getY(r)>1&&s.getZ(r)>0&&s.setZ(r,s.getZ(r)-.7)}i.computeVertexNormals();let t=new In(.55,.55,.3,12);t.rotateX(Math.PI/2-.35),t.translate(0,.95,.42);let e=new Hs(.2,10);e.rotateX(-.35),e.translate(0,.98,.6);let n=new Hs(.07,8);return n.rotateX(-.35),n.translate(0,.98,.61),Yn([rn(i.toNonIndexed(),[.32,.36,.18]),rn(t.toNonIndexed(),[.9,.75,.45]),rn(e.toNonIndexed(),[1.3,1.3,1.25]),rn(n.toNonIndexed(),[.08,.06,.05])])}function $y(){let i=[xn(1.3,.8,1,0,.75,0,[1,.92,.8]),xn(1.5,.06,1.25,0,1.25,0,[.7,.6,.5],.25),xn(.3,.04,1,.55,.2,.75,[.85,.8,.7],-.45)];for(let[t,e]of[[-.55,-.4],[.55,-.4],[-.55,.4],[.55,.4]])i.push(xn(.07,.4,.07,t,.18,e,[.7,.65,.58]));return Yn(i)}function Zy(){let i=[];for(let t=0;t<5;t++){i.push(xn(3.4,.12,.42,0,.06,-1.1+t*.55,[.42,.3,.2]));for(let e=0;e<8;e++){let n=new Vs(.17,5,3);n.scale(1,.7,1),n.translate(-1.5+e*.43,.2,-1.1+t*.55),i.push(rn(n,t%2?[.38,.55,.2]:[.3,.46,.22]))}}return Yn(i)}function Jy(){let i=[xn(.08,2.2,.08,-2.4,1.1,0,[.7,.62,.52]),xn(.08,2.2,.08,2.4,1.1,0,[.7,.62,.52]),xn(4.8,.015,.015,0,2.05,0,[.5,.48,.45])],t=[[1.6,1.55,1.45],[1.5,1.4,1.2],[1.2,.5,.4],[1.45,1.45,1.5],[.6,.7,1.1]];for(let e=0;e<5;e++){let n=.5+e%3*.2,s=.6+e%2*.35,r=new li(n,s);r.translate(-1.8+e*.9,2.04-s/2,0),i.push(rn(r,t[e]))}return Yn(i)}function Ky(){let i=[];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,n=new no(.17,0);n.scale(1.2,.7,1),n.translate(Math.cos(e)*.62,.08,Math.sin(e)*.62),i.push(rn(n,[.26+t%3*.04,.24,.22]))}for(let t=0;t<3;t++){let e=new In(.06,.07,.9,5);e.rotateZ(Math.PI/2-.25),e.rotateY(t/3*Math.PI*2),e.translate(0,.16,0),i.push(rn(e,[.12,.09,.07]))}i.push(rn(new In(.4,.45,.05,8).translate(0,.03,0),[.08,.06,.05]));for(let t=0;t<3;t++){let e=t/3*Math.PI*2+.5,n=new In(.025,.03,1.5,4);n.rotateX(.32),n.translate(0,.72,.24),n.rotateY(e),i.push(rn(n,[.42,.34,.26]))}return i.push(rn(new In(.2,.15,.24,8).translate(0,.6,0),[.16,.15,.15])),Yn(i.map(t=>t.index?t.toNonIndexed():t).map(t=>(t.deleteAttribute("uv"),t)))}function jy(){let i=[];for(let e=0;e<3;e++){let n=e/3*Math.PI*2,s=new In(.025,.03,.95,4);s.rotateZ(.18),s.translate(.18,.47,0),s.rotateY(n),i.push(rn(s,[.14,.13,.13]))}let t=new In(.36,.2,.26,10,1,!0);return t.translate(0,1,0),i.push(rn(t,[.16,.14,.13])),i.push(rn(new In(.33,.33,.04,10).translate(0,1.08,0),[.35,.12,.05])),Yn(i.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute("uv"),e)))}function Qy(){let i=[];for(let[n,s]of[[-1.2,-.8],[1.2,-.8],[-1.2,.8],[1.2,.8]])i.push(xn(.08,s<0?2.5:2.1,.08,n,(s<0?2.5:2.1)/2,s,[.5,.42,.34]));let t=[[1,.93,.78],[.78,.36,.26]];for(let n=0;n<6;n++){let s=new li(.44,1.9);s.rotateX(-Math.PI/2+.21),s.translate(-1.1+n*.44,2.33,0),i.push(rn(s,t[n%2]))}i.push(xn(2.4,.06,1,0,.85,.25,[.75,.62,.48]));for(let n of[-1,1])i.push(xn(.06,.85,.9,n,.42,.25,[.45,.38,.3]));let e=[[.9,.55,.25],[.55,.62,.3],[.95,.85,.6],[.7,.32,.22],[.6,.5,.35]];for(let n=0;n<7;n++){let s=new In(.15,.12,.14+n%3*.05,6);s.translate(-.95+n*.32,.95,.15+n%2*.25),i.push(rn(s,e[n%5]))}return i.push(xn(.5,.35,.4,-.6,.17,.9,[.85,.75,.58]),xn(.4,.3,.4,.7,.15,.95,[.8,.72,.55])),Yn(i.map(n=>n.index?n.toNonIndexed():n).map(n=>(n.getAttribute("uv")&&n.deleteAttribute("uv"),n)))}function t_(){return Yn([xn(.06,.06,1,0,3.3,.5,[.35,.3,.26]),xn(.04,.5,.04,0,3.05,.95,[.35,.3,.26]),xn(.05,.55,.75,0,2.6,.75,[1.1,.9,.6])])}function e_(){return Yn([xn(.12,1.1,.12,-.9,.55,0,[.8,.72,.62]),xn(.12,1.1,.12,.9,.55,0,[.8,.72,.62]),xn(2,.09,.09,0,1,0,[.9,.82,.7])])}function n_(){let i=[];for(let t=0;t<3;t++)i.push(xn(3.2,.06,.28,(t-1)*.05,.05,(t-1)*.31,[.95-t*.07,.85,.72]));return i.push(xn(.2,.08,1,-1.3,.02,0,[.6,.55,.48]),xn(.2,.08,1,1.3,.02,0,[.6,.55,.48])),Yn(i)}function i_(i,{occ:t,houses:e,r:n,art:s,noiseTex:r,church:o,phone:a,plots:l=[],hAt:c,U:h,inside:f,rings:u,markets:d=[],gates:p=[]}){let y=s.wood?os(s.wood):null,g=ur(new cn({map:y,vertexColors:!0,roughness:.9}),r,{key:"prop",U:h}),m=ur(new cn({vertexColors:!0,roughness:.95}),r,{key:"rock",U:h}),b=_o(new cn({vertexColors:!0,roughness:1,side:dn,color:9083472}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); transformed.xz += vec2(sin(uTime * 1.7 + ip.x * 0.3), cos(uTime * 1.3 + ip.z * 0.3)) * 0.05 * uWind * position.y; }"},"tuft"),M={barrel:{geo:Ly(),mat:g,list:[],pal:[10516560,9071176,11569760],blot:.7},crate:{geo:Fy(),mat:g,list:[],pal:[13149304,11045476,14203018],blot:.7},cart:{geo:Uy(),mat:g,list:[],pal:[10123864,8808522],blot:1.8},woodpile:{geo:Ny(),mat:g,list:[],pal:[12095592,10517076],blot:1.1},fence:{geo:ky(),mat:g,list:[],pal:[9075300,10126440,8022614],blot:.8},wattle:{geo:zy(),mat:g,list:[],pal:[10126432,9074262],blot:.6},sack:{geo:By(),mat:m,list:[],pal:[12101768,11049080,13154456],blot:.5},rock:{geo:Jd(3),mat:m,list:[],pal:[9077880,10261640,7104094,11577496],blot:.6},haystack:{geo:Hy(),mat:m,list:[],pal:[10521184,9337944,8154188],blot:1.6},trough:{geo:Vy(),mat:g,list:[],pal:[9075300,8022614],blot:1},pebble:{geo:Jd(7),mat:m,list:[],pal:[9077364,8024678,10130050,6972506],small:!0},ladder:{geo:Gy(),mat:g,list:[],pal:[10123864,9071176],blot:.5},bench:{geo:Wy(),mat:g,list:[],pal:[10123864,9071176,10518624],blot:.6},coop:{geo:$y(),mat:g,list:[],pal:[10520680,9073752],blot:.9},veg:{geo:Zy(),mat:m,list:[],pal:[16777215,15790304],blot:0},washing:{geo:Jy(),mat:m,list:[],pal:[16777215,16052198],blot:.3},hitch:{geo:e_(),mat:g,list:[],pal:[9075300,8022614],blot:.5},walkway:{geo:n_(),mat:g,list:[],pal:[10126440,9073752,10521712],blot:0},ivy:{geo:Xy(3),mat:m,list:[],pal:[16777215,15266016,14213320],small:!0,noShadow:!0},sign:{geo:t_(),mat:g,list:[],pal:[11567168,9067066,6978186,10107434],small:!0},tuft:{geo:Oy(5),mat:b,list:[],pal:[8029256,6978112,9079376,5925432,8419912],small:!0,noShadow:!0},reed:{geo:qy(9),mat:b,list:[],pal:[10132080,9079392,11051128],small:!0,noShadow:!0},butts:{geo:Yy(),mat:m,list:[],pal:[16777215,15789280],blot:1.4},fire:{geo:Ky(),mat:m,list:[],pal:[16777215,15261912],blot:.9},brazier:{geo:jy(),mat:m,list:[],pal:[16777215],blot:.4},stall:{geo:Qy(),mat:m,list:[],pal:[16777215,15266047,16773336,14745568],blot:1.8}};M.washing.mat=_o(new cn({vertexColors:!0,roughness:.95,side:dn}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); float hang = abs(position.x) < 2.2 ? max(0.0, 2.04 - position.y) : 0.0; float w = sin(uTime * 2.3 + ip.x * 0.7 + position.x * 1.7) * 0.6 + sin(uTime * 4.1 + position.x * 3.1) * 0.25 + 0.5; transformed.z += hang * w * 0.32 * min(uWind, 2.5); transformed.y += hang * abs(w) * 0.06 * min(uWind, 2.5); }"},"wash");let v=(U,K,E=.6)=>f(U,K,6)&&!t.at(U,K)&&!t.at(U+E,K)&&!t.at(U-E,K)&&!t.at(U,K+E)&&!t.at(U,K-E),F=new ii(i.half);for(let U of u)F.stroke(U,9,!0);let T=(U,K,E,Y,nt=1,Q=0)=>{M[U].list.push([K,E,Y,nt,Q])},R=a?.65:1;for(let U of i.lines){if(U.k==="trail"&&n()<.5)continue;let K=n()*8;for(let E=0;E<U.p.length-1;E++){let[Y,nt]=U.p[E],[Q,wt]=U.p[E+1],Pt=Math.hypot(Q-Y,wt-nt),lt=(Q-Y)/Pt,z=(wt-nt)/Pt,pt=Math.atan2(z,lt);for(let V=K;V<Pt;V+=5+n()*9){if(n()>R)continue;let ut=n()<.5?1:-1,Tt=U.w/2+1.2+n()*2.2,I=Y+lt*V-z*ut*Tt,vt=nt+z*V+lt*ut*Tt;if(!v(I,vt,.9))continue;let ft=F.at(I,vt),dt=n();if(!ft){dt<.25?T("rock",I,vt,n()*6.3,.5+n()*.7):dt<.36?T("fence",I,vt,pt+(n()-.5)*.2):dt<.42&&T("haystack",I,vt,n()*6.3,.8+n()*.4);continue}if(dt<.06&&U.k!=="trail")T("cart",I,vt,pt+(n()<.5?0:Math.PI)+(n()-.5)*.4);else if(dt<.3){let L=1+Math.floor(n()*4);for(let Ot=0;Ot<L;Ot++)T("barrel",I+(n()-.5)*1.6,vt+(n()-.5)*1.6,n()*6.3,.9+n()*.25)}else if(dt<.5){let L=1+Math.floor(n()*3);for(let Ot=0;Ot<L;Ot++){let Et=I+(n()-.5)*1.8,Yt=vt+(n()-.5)*1.8,Ht=pt+(n()-.5)*.6;T("crate",Et,Yt,Ht,.85+n()*.35),n()<.35&&T("crate",Et,Yt,Ht+(n()-.5)*.5,.75,.7)}}else if(dt<.62)T("woodpile",I,vt,pt+(n()-.5)*.3,.9+n()*.3);else if(dt<.72){let L=2+Math.floor(n()*4);for(let Ot=0;Ot<L;Ot++)T("sack",I+(n()-.5)*1.4,vt+(n()-.5)*1.4,n()*6.3,.9+n()*.3)}else dt<.78?T("trough",I,vt,pt+(n()-.5)*.2):dt<.92?T("fence",I,vt,pt+(n()-.5)*.15):T("rock",I,vt,n()*6.3,.6+n()*.6)}K=0}}for(let{c:[U,K],u:[E,Y],a:nt,b:Q}of l){let wt=Math.atan2(Y,E),Pt=Math.floor(n()*4);[[nt,Q,0],[Q,nt,Math.PI/2],[nt,Q,Math.PI],[Q,nt,-Math.PI/2]].forEach(([lt,z,pt],V)=>{let ut=Math.cos(wt+pt),Tt=Math.sin(wt+pt),I=-Tt,vt=ut;for(let ft=-lt+1;ft<=lt-1+.001;ft+=2)V===Pt&&Math.abs(ft)<1.1||T("wattle",U+ut*ft-I*z,K+Tt*ft-vt*z,wt+pt+(n()-.5)*.05)})}{let U=nn(91);for(let K of[...i.pools||[],...i.water||[]]){let E=K[0];for(let Y=0;Y<E.length-1;Y++){let[nt,Q]=E[Y],[wt,Pt]=E[Y+1],lt=Math.hypot(wt-nt,Pt-Q);for(let z=U()*1.5;z<lt;z+=.9+U()*1.6){if(U()<.25)continue;let pt=z/lt,V=(U()-.3)*1.2,ut=-(Pt-Q)/lt,Tt=(wt-nt)/lt,I=nt+(wt-nt)*pt+ut*V,vt=Q+(Pt-Q)*pt+Tt*V;f(I,vt,6)&&!e.at(I,vt)&&T("reed",I,vt,U()*6.3,.8+U()*.6)}}}for(let K of i.lawns){if(K.k!=="pitch")continue;let E=K.p[0].slice(0,-1),Y=Math.abs(xi(K.p[0])),nt=Y>300?rs(E,Y):null;if(!nt||!f(nt.c[0],nt.c[1],10))continue;let[Q,wt]=nt.u,Pt=gi(Math.floor(nt.b/6),1,4);for(let lt=0;lt<Pt;lt++){let z=(lt-(Pt-1)/2)*6,pt=nt.c[0]+Q*(nt.a-3)-wt*z,V=nt.c[1]+wt*(nt.a-3)+Q*z;e.at(pt,V)||T("butts",pt,V,Math.atan2(-wt,-Q)+Math.PI/2,1)}}}{let U=nn(77),K=new ii(i.half);for(let E of i.lines)(E.k==="main"||E.k==="road")&&K.stroke(E.p,E.w/2+6);for(let E of u){let Y=E.length-1;if(Y<3)continue;let nt=0;for(let Pt=0;Pt<Y;Pt++)nt+=E[Pt][0]*E[Pt+1][1]-E[Pt+1][0]*E[Pt][1];if(Math.abs(nt/2)>700||Math.abs(nt/2)<25)continue;let Q=nt>0?1:-1,wt=U()<.3;for(let Pt=0;Pt<Y;Pt++){let[lt,z]=E[Pt],[pt,V]=E[Pt+1],ut=Math.hypot(pt-lt,V-z);if(ut<3)continue;let Tt=(pt-lt)/ut,I=(V-z)/ut,vt=I*Q,ft=-Tt*Q,dt=Math.atan2(ft,vt)+Math.PI/2;for(let L=.9+U()*1.5;L<ut-.8;L+=2.2+U()*2.5){let Ot=lt+Tt*L+vt*.05,Et=z+I*L+ft*.05,Yt=Ot+vt*.8,Ht=Et+ft*.8;if(e.at(Yt,Ht)||!f(Yt,Ht,4))continue;let bt=U();wt&&bt<.4?T("ivy",Ot,Et,dt,.8+U()*.6):bt<.07?T("ladder",Ot,Et,dt,1):bt<.17?T("bench",Ot,Et,dt,1):bt<.27?T("barrel",Ot+vt*.4,Et+ft*.4,U()*6.3,.95):bt<.36&&K.at(Yt,Ht)&&T("sign",Ot,Et,dt,1)}}}for(let E=0;E<(a?900:2200);E++){let Y=(U()-.5)*2*i.half,nt=(U()-.5)*2*i.half;if(!F.at(Y,nt)||!v(Y,nt,2.2))continue;let Q=U(),wt=U()*6.3;Q<.035&&v(Y,nt,3)?T("fire",Y,nt,wt,.9+U()*.2):Q<.25?T("coop",Y,nt,wt,.9+U()*.2):Q<.6?T("veg",Y,nt,wt,.8+U()*.4):Q<.85?T("washing",Y,nt,wt,.9+U()*.2):T("hitch",Y,nt,wt,1)}for(let E of i.lines)if(E.k!=="trail")for(let Y=1;Y<E.p.length;Y++){let[nt,Q]=E.p[Y-1],[wt,Pt]=E.p[Y],lt=Math.hypot(wt-nt,Pt-Q),z=(wt-nt)/lt,pt=(Pt-Q)/lt;for(let V=U()*20;V<lt;V+=18+U()*30){let ut=U()<.5?1:-1,Tt=E.w/2-.6,I=nt+z*V-pt*ut*Tt,vt=Q+pt*V+z*ut*Tt;F.at(I,vt)&&!e.at(I,vt)&&T("walkway",I,vt,Math.atan2(pt,z)+(U()-.5)*.15,1)}}}for(let U of i.lines)for(let K=0;K<U.p.length-1;K++){let[E,Y]=U.p[K],[nt,Q]=U.p[K+1],wt=Math.hypot(nt-E,Q-Y),Pt=(nt-E)/wt,lt=(Q-Y)/wt;for(let z=n()*2;z<wt;z+=(a?2.6:1.5)+n()*2){let pt=(n()-.5)*(U.w+4),V=E+Pt*z-lt*pt,ut=Y+lt*z+Pt*pt;e.at(V,ut)||!f(V,ut,6)||o&&la(o.yard,V,ut)||T("pebble",V,ut,n()*6.3,.22+n()*.4)}for(let z=n()*3;z<wt;z+=(a?2.2:1.1)+n()*1.5){let pt=n()<.5?1:-1,V=U.w/2+.2+n()*1.8,ut=E+Pt*z-lt*pt*V,Tt=Y+lt*z+Pt*pt*V;if(t.at(ut,Tt)||!f(ut,Tt,6))continue;let I=1+Math.floor(n()*3);for(let vt=0;vt<I;vt++)T("tuft",ut+(n()-.5)*.8,Tt+(n()-.5)*.8,n()*6.3,.7+n()*.8)}}{let U=nn(91),K=a?3500:9e3;for(let E=0;E<K;E++){let Y=(U()-.5)*2*i.half,nt=(U()-.5)*2*i.half;if(!F.at(Y,nt)||t.at(Y,nt)||!f(Y,nt,6))continue;let Q=U();Q<.4?T("pebble",Y,nt,U()*6.3,.25+U()*.45):Q<.75?T("tuft",Y,nt,U()*6.3,.7+U()*.9):Q<.84?T("rock",Y,nt,U()*6.3,.4+U()*.5):Q<.9?T("barrel",Y,nt,U()*6.3,.9+U()*.2):Q<.95?T("crate",Y,nt,U()*6.3,.8+U()*.3):Q<.98?T("sack",Y,nt,U()*6.3,1):T("haystack",Y,nt,U()*6.3,.7+U()*.3)}}let D=new _n,w=new Cn,_=new be,A=[],$=[],k=0;for(let U of d){let[K,E]=[U.x,U.y],Y=(U.r||8)+2.5,nt=0;for(let Q=0;Q<40&&nt<(a?4:7);Q++){let wt=Q*2.399%(Math.PI*2),Pt=Y+Q%3*2.2,lt=K+Math.cos(wt)*Pt,z=E+Math.sin(wt)*Pt;if(v(lt,z,1.9)&&(T("stall",lt,z,Math.atan2(E-z,K-lt)+Math.PI/2,1),t.fill([[[lt-1.6,z-1.6],[lt+1.6,z-1.6],[lt+1.6,z+1.6],[lt-1.6,z+1.6]]]),nt++,nt%3===1)){let pt=lt+Math.cos(wt+.5)*2.4,V=z+Math.sin(wt+.5)*2.4;v(pt,V,.6)&&T("brazier",pt,V,0,1)}}}for(let U of p)for(let K of[-1,1]){let E=U.x+K*(U.w/2+2.2),Y=U.y+3;v(E,Y,.5)&&T("brazier",E,Y,0,1)}let Z={};for(let[U,K]of Object.entries(M)){let E=K.small?0:48;if(!K.list.length&&!E)continue;let Y=new di(K.geo,K.mat,K.list.length+E);Y.userData.items=[],K.list.forEach(([nt,Q,wt,Pt,lt],z)=>{let pt=c(nt,Q);if(w.position.set(nt,pt+lt-.03,-Q),w.rotation.set(U==="rock"||U==="pebble"?n()*.5:0,wt,0),w.scale.setScalar(Pt),w.updateMatrix(),Y.setMatrixAt(z,w.matrix),Y.setColorAt(z,_.setHex(K.pal[Math.floor(n()*K.pal.length)]).multiplyScalar(.85+n()*.3)),!K.small){let V={id:`p${U}${z}`,type:"prop",kind:U,x:nt,y:Q,z:pt,r:(K.blot||.6)*Pt*1.3,blot:lt?0:K.blot*Pt,inst:[Y,z]};A.push(V),Y.userData.items[z]=V}}),Y.count=K.list.length,Y.instanceColor||Y.setColorAt(0,_.set(1,1,1)),Y.castShadow=!K.noShadow&&U!=="pebble",Y.receiveShadow=!0,Y.computeBoundingSphere(),D.add(Y),Z[U]=Y,K.small||$.push(Y),k+=K.list.length}let G=0;return{group:D,count:k,items:A,pickables:$,add(U,K,E,Y){let nt=Y?Y.kind:U,Q=Z[nt];if(!Q||Q.count>=Q.instanceMatrix.count)return null;let wt=Q.count++,Pt=c(K,E);if(Y){let z=new Ze;Y.inst[0].getMatrixAt(Y.inst[1],z),z.elements[12]=K,z.elements[13]=Pt-.03,z.elements[14]=-E,Q.setMatrixAt(wt,z),Y.inst[0].getColorAt(Y.inst[1],_)}else w.position.set(K,Pt-.03,-E),w.rotation.set(0,n()*6.3,0),w.scale.setScalar(1),w.updateMatrix(),Q.setMatrixAt(wt,w.matrix),_.setHex(M[nt].pal[0]);Q.setColorAt(wt,_),Q.instanceMatrix.needsUpdate=!0,Q.instanceColor.needsUpdate=!0,Q.userData.dirty=!0;let lt={id:`pa${G++}`,type:"prop",kind:nt,x:K,y:E,z:Pt,r:M[nt].blot*1.3,blot:M[nt].blot,inst:[Q,wt]};return Q.userData.items[wt]=lt,A.push(lt),lt}}}function s_(i,{art:t,size:e,noiseTex:n,church:s,half:r,plots:o=[],hAt:a,phone:l,U:c,rings:h,trees:f,blots:u}){let d=e,p=d/(2*r),y=bt=>(bt+r)*p,g=bt=>(r-bt)*p,m=ws(d),b=m.getContext("2d"),M=ws(d),v=M.getContext("2d"),F=Math.min(d,2048),T=F/(2*r),R=ws(F),D=R.getContext("2d"),w=bt=>(bt+r)*T,_=bt=>(r-bt)*T,A=(bt,Gt,C=y,S=g)=>{bt.beginPath();for(let mt of Gt)for(let j of mt)j.forEach(([yt,ct],At)=>At?bt.lineTo(C(yt),S(ct)):bt.moveTo(C(yt),S(ct))),bt.closePath()},$=(bt,Gt)=>{bt.beginPath(),Gt.forEach(([C,S],mt)=>mt?bt.lineTo(y(C),g(S)):bt.moveTo(y(C),g(S)))},k=(bt,Gt)=>{let C=Math.ceil(d/bt),S=ws(C),mt=S.getContext("2d");mt.lineCap=mt.lineJoin="round",mt.scale(1/bt,1/bt),Gt(mt),v.imageSmoothingEnabled=!0,v.drawImage(S,0,0,d,d)},Z=bt=>{v.globalCompositeOperation="multiply",v.fillStyle=bt,v.fillRect(0,0,d,d),v.globalCompositeOperation="source-over",b.globalCompositeOperation="lighter",b.drawImage(M,0,0),b.globalCompositeOperation="source-over",v.fillStyle="#000",v.fillRect(0,0,d,d)},G=i.lines.filter(bt=>bt.k!=="trail"),U=i.lines.filter(bt=>bt.k==="trail"),K=i.waterLines||[],E=(bt,Gt,C,S)=>{let mt=nn(S),j=[],yt=0;for(let ct=0;ct<bt.length;ct++){let At=bt[Math.max(0,ct-1)],Dt=bt[Math.min(bt.length-1,ct+1)],Xt=Math.hypot(Dt[0]-At[0],Dt[1]-At[1])||1,ee=-(Dt[1]-At[1])/Xt,zt=(Dt[0]-At[0])/Xt;ct&&(yt+=Math.hypot(bt[ct][0]-bt[ct-1][0],bt[ct][1]-bt[ct-1][1]));let se=Gt+Math.sin(yt/9+S)*C+(mt()-.5)*C*.5;j.push([bt[ct][0]+ee*se,bt[ct][1]+zt*se])}return j},Y=(bt,Gt=2.5)=>{let C=[bt[0]];for(let S=1;S<bt.length;S++){let[mt,j]=bt[S-1],[yt,ct]=bt[S],At=Math.max(1,Math.ceil(Math.hypot(yt-mt,ct-j)/Gt));for(let Dt=1;Dt<=At;Dt++)C.push([mt+(yt-mt)*Dt/At,j+(ct-j)*Dt/At])}return C},nt=(bt,Gt,C,S,mt)=>{let j=Y(Gt.p,3),yt=nn(S);bt.strokeStyle=`rgba(255,255,255,${mt})`;for(let ct=0;ct<j.length-1;ct++){let At=(Gt.w+C)*(.8+.5*yt())*(1+.3*Math.sin(ct*.7+S));bt.lineWidth=Math.max(1,At*p),bt.beginPath(),bt.moveTo(y(j[ct][0]),g(j[ct][1])),bt.lineTo(y(j[ct+1][0]),g(j[ct+1][1])),bt.stroke()}},Q=(bt,Gt=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,S])=>[bt.c[0]+bt.u[0]*C*(bt.a-Gt)-bt.u[1]*S*(bt.b-Gt),bt.c[1]+bt.u[1]*C*(bt.a-Gt)+bt.u[0]*S*(bt.b-Gt)]),wt=null,Pt=null;function lt({rings:bt,trees:Gt,blots:C}){let S=nn(77);b.globalCompositeOperation="source-over",b.fillStyle="#000",b.fillRect(0,0,d,d),v.lineCap=v.lineJoin="round",v.fillStyle="rgb(165,165,165)",v.fillRect(0,0,d,d),v.fillStyle="#fff",A(v,i.wood),v.fill("evenodd");for(let j of i.lawns)v.fillStyle=j.k==="play"?"rgb(120,120,120)":j.k==="pitch"?"rgb(200,200,200)":"rgb(175,175,175)",A(v,[j.p]),v.fill("evenodd");k(6,j=>{j.strokeStyle="rgba(0,0,0,0.9)";for(let yt of G)j.lineWidth=(yt.w+4)*p,$(j,yt.p),j.stroke();for(let yt of U)j.lineWidth=(yt.w+1.5)*p,$(j,yt.p),j.stroke();j.lineWidth=3*p,j.fillStyle="rgba(0,0,0,0.85)",A(j,bt.map(yt=>[yt])),j.stroke(),j.fill();for(let yt of o)A(j,[[Q(yt)]]),j.fill();s&&(j.fillStyle="#000",A(j,[[s.yard]]),j.fill())}),Z("#00ff00"),k(4,j=>{j.strokeStyle="rgba(255,255,255,0.35)";for(let yt of G)j.lineWidth=(yt.w+6)*p,$(j,yt.p),j.stroke();j.strokeStyle="rgba(255,255,255,0.4)",j.lineWidth=5*p,A(j,bt.map(yt=>[yt])),j.stroke(),s&&(j.fillStyle="rgba(255,255,255,0.55)",A(j,[[s.yard]]),j.fill());for(let yt of G)for(let ct of[yt.p[0],yt.p[yt.p.length-1]]){let At=(yt.w+4)*p,Dt=j.createRadialGradient(y(ct[0]),g(ct[1]),0,y(ct[0]),g(ct[1]),At);Dt.addColorStop(0,"rgba(255,255,255,0.7)"),Dt.addColorStop(1,"rgba(255,255,255,0)"),j.fillStyle=Dt,j.fillRect(y(ct[0])-At,g(ct[1])-At,2*At,2*At)}}),G.forEach((j,yt)=>nt(v,j,.8,yt*13+1,1)),k(2,j=>{j.strokeStyle="rgba(255,255,255,0.55)",j.lineWidth=1.5*p;for(let yt of bt){let[ct,At]=yo(yt),Dt=null;for(let zt of G)for(let se=1;se<zt.p.length;se++){let[ie,ve]=zt.p[se-1],[oe,Le]=zt.p[se],Ee=oe-ie,Be=Le-ve,xt=Ee*Ee+Be*Be||1,ae=gi(((ct-ie)*Ee+(At-ve)*Be)/xt,0,1),kt=ie+Ee*ae,jt=ve+Be*ae,pe=Math.hypot(kt-ct,jt-At);pe<30&&(!Dt||pe<Dt.d)&&(Dt={d:pe,px:kt,py:jt})}if(!Dt)continue;let Xt=(ct+Dt.px)/2+(Wt(ct)-.5)*2,ee=(At+Dt.py)/2+(Wt(At)-.5)*2;j.beginPath(),j.moveTo(y(ct),g(At)),j.quadraticCurveTo(y(Xt),g(ee),y(Dt.px),g(Dt.py)),j.stroke()}}),U.forEach((j,yt)=>nt(v,j,.2,yt*7+3,.75)),v.fillStyle="rgba(255,255,255,0.9)";for(let j of o)A(v,[[Q(j,.3)]]),v.fill();Z("#ff0000");let mt=[];i.lines.forEach((j,yt)=>{let ct=Y(j.p),At=j.k==="trail"?.45:Math.min(j.w/2-.3,.9);if((j.k==="trail"?[-At,At]:[-At,At,(S()-.5)*2.4,(S()-.5)*1.6]).forEach((Xt,ee)=>{v.strokeStyle=`rgba(255,255,255,${(j.k==="trail"?.3:.5)*(ee<2?1:.6)})`,v.lineWidth=(ee<2?.45:.32)*p,ee>=2&&(v.setLineDash([(6+S()*14)*p,(1+S()*6)*p]),v.lineDashOffset=S()*50*p),$(v,E(ct,Xt,ee<2?.22:.8,yt*7+ee)),v.stroke(),v.setLineDash([])}),j.k!=="trail")for(let Xt=0;Xt<ct.length;Xt++){if(S()>.14)continue;let ee=ct[Math.max(0,Xt-1)],zt=ct[Math.min(ct.length-1,Xt+1)],se=Math.hypot(zt[0]-ee[0],zt[1]-ee[1])||1;if(a(ct[Xt][0],ct[Xt][1])-(a(ee[0],ee[1])+a(zt[0],zt[1]))/2>.05&&S()<.6)continue;let ve=Math.atan2(zt[1]-ee[1],zt[0]-ee[0]),oe=-(zt[1]-ee[1])/se,Le=(zt[0]-ee[0])/se,Ee=S()<.6?S()<.5?-At:At:(S()-.5)*j.w*.8;mt.push([ct[Xt][0]+oe*Ee,ct[Xt][1]+Le*Ee,.8+S()*2.8,.4+S()*.8,ve])}});for(let[j,yt,ct,At,Dt]of mt){v.save(),v.translate(y(j),g(yt)),v.rotate(-Dt);let Xt=3+Math.floor(S()*5),ee=-ct*.8*p;for(let zt=0;zt<Xt;zt++){ee+=(.25+S()*.5)*ct*.55*p;let se=(S()-.5)*At*.5*p,ie=(.3+S()*.6)*p*Math.min(1.4,ct*.5),ve=(.18+S()*.3)*p*Math.min(1.3,At*1.1),oe=v.createRadialGradient(ee,se,0,ee,se,ie);oe.addColorStop(0,"rgba(255,255,255,1)"),oe.addColorStop(.7,"rgba(255,255,255,0.9)"),oe.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=oe,v.save(),v.translate(ee,se),v.scale(1,ve/ie),v.translate(-ee,-se),v.beginPath(),v.arc(ee,se,ie,0,7),v.fill(),v.restore()}v.restore()}v.strokeStyle="rgba(255,255,255,0.35)",v.lineWidth=.25*p;for(let j of o)for(let yt=-j.b+.6;yt<j.b-.4;yt+=.7){let ct=j.a-.5;$(v,[[j.c[0]-j.u[0]*ct-j.u[1]*yt,j.c[1]-j.u[1]*ct+j.u[0]*yt],[j.c[0]+j.u[0]*ct-j.u[1]*yt,j.c[1]+j.u[1]*ct+j.u[0]*yt]]),v.stroke()}k(4,j=>{j.strokeStyle="rgba(255,255,255,0.5)";for(let yt of K)j.lineWidth=(yt.w+6)*p,$(j,yt.p),j.stroke()}),v.strokeStyle="#fff";for(let j of K)v.lineWidth=(j.w+.6)*p,$(v,j.p),v.stroke();v.fillStyle="#fff",A(v,i.water),v.fill("evenodd"),A(v,i.pools),v.fill("evenodd"),Z("#0000ff"),D.fillStyle="#fff",D.fillRect(0,0,F,F);{let yt=Math.ceil(F/3),ct=ws(yt),At=ct.getContext("2d");At.fillStyle="#fff",At.fillRect(0,0,yt,yt),At.scale(1/3,1/3),At.strokeStyle="rgba(40,30,20,0.6)",At.fillStyle="rgba(40,30,20,0.85)",At.lineWidth=2.4*T,At.lineJoin="round",A(At,bt.map(Dt=>[Dt]),w,_),At.stroke(),At.fill(),D.drawImage(ct,0,0,F,F)}for(let[j,yt,ct]of Gt){let At=Math.max(2,ct*.55*T),Dt=D.createRadialGradient(w(j),_(yt),0,w(j),_(yt),At);Dt.addColorStop(0,"rgba(30,26,16,0.5)"),Dt.addColorStop(1,"rgba(30,26,16,0)"),D.fillStyle=Dt,D.fillRect(w(j)-At,_(yt)-At,2*At,2*At)}for(let[j,yt,ct]of C){let At=Math.max(1.2,ct*1.7*T),Dt=D.createRadialGradient(w(j),_(yt),0,w(j),_(yt),At);Dt.addColorStop(0,"rgba(30,22,14,0.6)"),Dt.addColorStop(1,"rgba(30,22,14,0)"),D.fillStyle=Dt,D.fillRect(w(j)-At,_(yt)-At,2*At,2*At)}wt&&(wt.needsUpdate=!0,Pt.needsUpdate=!0)}lt({rings:h,trees:f,blots:u}),wt=os(m,{repeat:!1,srgb:!1,aniso:4}),Pt=os(R,{repeat:!1,srgb:!1,aniso:4});let z=bt=>t[bt]?os(t[bt]):null,pt={tMask:{value:wt},tAO:{value:Pt},tNoise:{value:n},uHalf:{value:r},tRoad:{value:z("road")},tYard:{value:z("yard")},tGrass:{value:z("grass")},tMeadow:{value:z("meadow")},tRock:{value:z("stone")},uRoad:{value:new be(11573888)},uYard:{value:new be(8745056)},uSky:{value:new be(13157564)},...c},V=_o(new cn({roughness:.95,color:16777215}),pt,{head:"uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow, tRock; uniform float uHalf, uWet, uRain, uTime; uniform vec3 uRoad, uYard, uSky, uSkyC; uniform float uNight; float gWet, gPud, gRut = 0.0;"+jd,map_fragment:`{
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
      col = mix(col, col * vec3(0.42, 0.34, 0.27), rut * 0.9);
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
        float det = dot(sx, R1); normal = normalize(abs(det) * normal + sign(det) * (g2.x * R1 + g2.y * R2) * 0.1 * (1.0 - gPud)); }
    }`,emissivemap_fragment:`{
      // Still water holds the sky: more of it the more grazing the view, and a hot glint where
      // it faces the low sun (the sun's own highlight comes from the light).
      vec3 vd = normalize(vViewPosition);
      float fres = pow(1.0 - clamp(dot(normal, vd), 0.0, 1.0), 4.0);
      totalEmissiveRadiance += uSkyC * (0.008 + 0.5 * fres) * gPud * (1.0 - uNight * 0.85);
    }`},"ground"),ut=l?4:2.5,Tt=Math.round(2*r/ut),I=140,vt=10,ft=[];for(let bt=0;bt<vt;bt++)ft.push(-r-I+I*bt/vt);for(let bt=0;bt<=Tt;bt++)ft.push(-r+2*r*bt/Tt);for(let bt=1;bt<=vt;bt++)ft.push(r+I*bt/vt);let dt=ft.length,L=new Float32Array(dt*dt*3),Ot=[];for(let bt=0;bt<dt;bt++)for(let Gt=0;Gt<dt;Gt++){let C=(bt*dt+Gt)*3,S=ft[Gt],mt=-ft[bt];L[C]=S,L[C+1]=a(S,mt),L[C+2]=-mt}for(let bt=0;bt<dt-1;bt++)for(let Gt=0;Gt<dt-1;Gt++){let C=bt*dt+Gt,S=C+dt;Ot.push(C,S,C+1,C+1,S,S+1)}let Et=new Je;Et.setAttribute("position",new pn(L,3)),Et.setIndex(dt*dt>65535?new jr(Ot,1):new Kr(Ot,1)),Et.computeVertexNormals(),Et.computeBoundingSphere(),Et.computeBoundingBox();let Yt=new We(Et,V);Yt.receiveShadow=!0;let Ht=null;if(K.length||i.water.length||i.pools.length){let bt=new Bl,Gt=[1,1,1];for(let S of K){let mt=Y(S.p,3),j=S.w*.45,yt=mt.map(([At,Dt])=>a(At,Dt)),ct=yt.map((At,Dt)=>{let Xt=1e9;for(let ee=Math.max(0,Dt-4);ee<=Math.min(yt.length-1,Dt+4);ee++)Xt=Math.min(Xt,yt[ee]);return Xt+.35});for(let At=0;At<mt.length-1;At++){let[Dt,Xt]=mt[At],[ee,zt]=mt[At+1],se=Math.hypot(ee-Dt,zt-Xt)||1,ie=-(zt-Xt)/se,ve=(ee-Dt)/se;if(yt[At]<-40||yt[At+1]<-40)continue;let oe=j*(.85+.3*Wt(At+Dt)),Le=j*(.85+.3*Wt(At+1+ee)),Ee=ct[At],Be=ct[At+1];bt.quad(Jt(Dt-ie*oe,Xt-ve*oe,Ee),Jt(Dt+ie*oe,Xt+ve*oe,Ee),Jt(ee+ie*Le,zt+ve*Le,Be),Jt(ee-ie*Le,zt-ve*Le,Be),[0,1,0],[0,0],[1,0],[1,1],[0,1],Gt);for(let xt=0;xt<6;xt++){let ae=xt/6*Math.PI*2,kt=(xt+1)/6*Math.PI*2;bt.tri(Jt(ee,zt,Be),Jt(ee+Math.cos(ae)*Le,zt+Math.sin(ae)*Le,Be),Jt(ee+Math.cos(kt)*Le,zt+Math.sin(kt)*Le,Be),[0,1,0],[0,0],[0,0],[0,0],Gt)}}}for(let S of[...i.water,...i.pools]){let mt=1e9;for(let[Dt,Xt]of S[0]){let ee=a(Dt,Xt);ee>-40&&(mt=Math.min(mt,ee))}if(mt>1e8)continue;let j=new Li(S[0].map(([Dt,Xt])=>new Kt(Dt,Xt))),yt=new bs(j),ct=yt.getAttribute("position"),At=yt.getIndex();for(let Dt=0;Dt<At.count;Dt+=3){let Xt=[0,1,2].map(ee=>{let zt=At.getX(Dt+ee);return Jt(ct.getX(zt),ct.getY(zt),mt-.15)});bt.tri(Xt[0],Xt[1],Xt[2],[0,1,0],[0,0],[0,0],[0,0],Gt)}}let C=_o(new cn({color:1844768,roughness:.04,metalness:0,envMapIntensity:1.7}),c,{head:"uniform float uTime, uRain;",normal_fragment_maps:"{ vec2 w = vWorld.xz; vec2 rip = vec2(sin(w.x * 1.7 + w.y * 0.6 + uTime * 1.9) + sin(w.x * 4.1 - uTime * 2.7), cos(w.y * 1.9 - w.x * 0.4 + uTime * 1.6) + cos(w.y * 4.7 + uTime * 3.1)) * (0.03 + uRain * 0.06); normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz); }"},"water");Ht=new We(bt.geometry(),C),Ht.receiveShadow=!0}return{mesh:Yt,water:Ht,repaint:lt,material:V}}var wu="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ol=class{constructor(t,{samples:e=4,rays:n=!0}={}){this.renderer=t,this.rays=n,this.target=new Rn(4,4,{type:ni,samples:e,depthBuffer:!0}),this.small=[0,1].map(()=>new Rn(4,4,{type:ni,depthBuffer:!1})),this.quad=new We(new li(2,2)),this.quad.frustumCulled=!1,this.flat=new zs,this.flat.add(this.quad),this.cam=new ss(-1,1,1,-1,0,1),this.sunUV=new Kt(.2,1.4),this.bright=new gn({uniforms:{tScene:{value:null}},vertexShader:wu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.3, 1.2, l) * (0.35 + 0.65 * vUv.y) + c * smoothstep(1.6, 4.0, l), 1.0); }`}),this.smear=new gn({uniforms:{tSrc:{value:null},uSun:{value:this.sunUV},uAspect:{value:1}},vertexShader:wu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = (uSun - vUv); float L = length(d * vec2(uAspect, 1.0)); d *= min(1.0, 0.55 / max(L, 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 24; i++) { s += texture2D(tSrc, p).rgb * w; tot += w; w *= 0.93; p += d / 24.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`}),this.final=new gn({uniforms:{tScene:{value:null},tRays:{value:null},uRays:{value:n?1:0},uSun:{value:this.sunUV},uAspect:{value:1},uExposure:{value:1.45},uTop:{value:1},uGrain:{value:.012},uHaze:{value:new be(1,.78,.5)},uRaysK:{value:1},uRain:{value:0},uTime:{value:0},uNight:{value:0},uDim:{value:0},tBright:{value:null},uPx:{value:new Kt(1,1)}},vertexShader:wu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene, tRays, tBright; uniform float uRays, uAspect, uExposure, uTop, uGrain, uRaysK, uRain, uTime, uNight, uDim; uniform vec2 uSun, uPx; uniform vec3 uHaze; varying vec2 vUv;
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
        }`})}setSize(t,e){this.target.setSize(t,e);for(let n of this.small)n.setSize(Math.max(4,Math.round(t/4)),Math.max(4,Math.round(e/4)));this.final.uniforms.uAspect.value=this.smear.uniforms.uAspect.value=t/e,this.final.uniforms.uPx.value.set(4/t,4/e)}aim(t,e){let n=t.position.clone().addScaledVector(e,5e3).project(t),s=t.getWorldDirection(new ht).dot(e)<-.2;this.sunUV.set(n.x*.5+.5,n.y*.5+.5),(s||!isFinite(n.x))&&this.sunUV.set(.5,3),this.final.uniforms.uTop.value=Md.clamp((t.getWorldDirection(new ht).y+.98)*6,0,1)}mood({exposure:t,haze:e,rays:n,rain:s,night:r}){let o=this.final.uniforms;o.uExposure.value=t,o.uHaze.value.copy(e),o.uRaysK.value=n,o.uRain.value=s,o.uNight.value=r}render(t,e,n=0){let s=this.renderer;this.final.uniforms.uTime.value=n,s.setRenderTarget(this.target),s.render(t,e),this.quad.material=this.bright,this.bright.uniforms.tScene.value=this.target.texture,s.setRenderTarget(this.small[0]),s.render(this.flat,this.cam),this.rays&&(this.quad.material=this.smear,this.smear.uniforms.tSrc.value=this.small[0].texture,s.setRenderTarget(this.small[1]),s.render(this.flat,this.cam)),this.quad.material=this.final,this.final.uniforms.tScene.value=this.target.texture,this.final.uniforms.tRays.value=this.small[1].texture,this.final.uniforms.tBright.value=this.small[0].texture,s.setRenderTarget(null),s.render(this.flat,this.cam)}dispose(){this.target.dispose();for(let t of this.small)t.dispose();this.quad.geometry.dispose();for(let t of[this.bright,this.smear,this.final])t.dispose()}};var r_=12,o_=32,ep=new TextDecoder,a_=0,l_=1,tp=2,c_=5,kl=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,h_(s,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?r_:o_)?ep.decode(this.buf.subarray(e,t)):u_(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd(),s=this.buf,r=this.pos;for(;r<n;){let o=s[r];if(o<128){t.push(o),r++;continue}let a=s[r+1];if(a<128){t.push(o&127|a<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===tp?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===a_)for(;this.buf[this.pos++]>127;);else if(e===tp)this.pos=this.readVarint()+this.pos;else if(e===c_)this.pos+=4;else if(e===l_)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function h_(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return Mo(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function Mo(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function u_(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){let o=i[s+1]^128,a=i[s+2]^128;if(r>=194&&r<224&&o<64&&s+1<e)r=(r&31)<<6|o,s++;else if((r&240)===224&&o<64&&a<64&&s+2<e&&(r=(r&15)<<12|o<<6|a)>=2048&&(r<55296||r>57343))s+=2;else return ep.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}function $i(i,t){this.x=i,this.y=t}$i.prototype={clone(){return new $i(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:$i};$i.convert=function(i){if(i instanceof $i)return i;if(Array.isArray(i))return new $i(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new $i(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var zl=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new $i(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new $i(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let f=t.readVarint();if(n=f&7,s=f>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(u){return[(u.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(u.y+o)*2/s)*Math.PI))-90]}function c(u){return u.map(l)}let h;if(this.type===1){let u=[];for(let p of a)u.push(p[0]);let d=c(u);h=u.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let u=a.map(c);h=u.length===1?{type:"LineString",coordinates:u[0]}:{type:"MultiLineString",coordinates:u}}else if(this.type===3){let u=f_(a),d=[];for(let p of u)d.push(p.map(c));h=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let f={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(f.id=this.id),f}};zl.types=["Unknown","Point","LineString","Polygon"];function f_(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=d_(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function d_(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var Su=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(p_(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new zl(this._pbf,e,this.extent,this._keys,this._values)}};function p_(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var Hl=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new Su(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var m_="https://tiles.openfreemap.org/planet",sp="\xA9 OpenStreetMap contributors \xB7 OpenMapTiles \xB7 OpenFreeMap",Vl=14,bo=6371e3,Ni=Math.PI/180,Eu=["building","transportation","water","waterway","landcover","landuse","park"],np=i=>(i+180)/360*2**Vl,ip=i=>(1-Math.log(Math.tan(i*Ni)+1/Math.cos(i*Ni))/Math.PI)/2*2**Vl;function g_(i,t,e){let n=e/bo/Ni,s=e/(bo*Math.cos(t*Ni))/Ni,r=Math.floor(np(i-s)),o=Math.floor(np(i+s)),a=Math.floor(ip(t+n)),l=Math.floor(ip(t-n)),c=[];for(let h=r;h<=o;h++)for(let f=a;f<=l;f++)c.push({z:Vl,x:h,y:f});return c}function x_(i,t,e){let n=i;for(let[s,r,o]of[[0,t,!1],[0,e,!0],[1,t,!1],[1,e,!0]]){let a=[],l=c=>o?c[s]<=r:c[s]>=r;for(let c=0;c<n.length;c++){let h=n[c],f=n[(c+1)%n.length],u=l(h),d=l(f);if(u&&a.push(h),u!==d){let p=(r-h[s])/(f[s]-h[s]);a.push([h[0]+(f[0]-h[0])*p,h[1]+(f[1]-h[1])*p])}}if(n=a,n.length<3)return[]}return n}function Gl(i,t,e,n,s){let r=[],o=null;for(let a=0;a<i.length-1;a++){let l=i[a],c=i[a+1],h=c[0]-l[0],f=c[1]-l[1],u=0,d=1,p=!0;for(let[m,b]of[[-h,l[0]-t],[h,n-l[0]],[-f,l[1]-e],[f,s-l[1]]])if(m===0)b<0&&(p=!1);else{let M=b/m;m<0?M>d?p=!1:M>u&&(u=M):M<u?p=!1:M<d&&(d=M)}if(!p||u>=d){o=null;continue}let y=[l[0]+h*u,l[1]+f*u],g=[l[0]+h*d,l[1]+f*d];o&&u===0?o.push(g):(o=[y,g],r.push(o)),d<1&&(o=null)}return r}var v_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2};function y_(i,{x:t,y:e},n,s=[0,0]){let r=new Hl(new kl(new Uint8Array(i))),o=bo*Ni*Math.cos(n.lat*Ni),a=bo*Ni,l=2**Vl,c={};for(let h of Eu){let f=r.layers[h],u=c[h]=[];if(!f)continue;let d=f.extent,p=([y,g])=>{let m=(t+y/d)/l*360-180,b=Math.atan(Math.sinh(Math.PI*(1-2*(e+g/d)/l)))/Ni;return[(m-n.lng)*o-s[0],(b-n.lat)*a-s[1]]};for(let y=0;y<f.length;y++){let g=f.feature(y),m=g.loadGeometry().map(b=>b.map(M=>[M.x,M.y]));if(g.type===2)for(let b of m)for(let M of Gl(b,0,0,d,d))u.push({line:M.map(p),props:g.properties});else if(g.type===3){let b=0,M=null;for(let v of m){v.length>1&&v[0][0]===v[v.length-1][0]&&v[0][1]===v[v.length-1][1]&&v.pop();let F=v_(v);b||(b=Math.sign(F));let T=x_(v,0,d).map(p);Math.sign(F)===b?(M=T.length?[T]:null,M&&u.push({poly:M,props:g.properties})):M&&T.length&&M.push(T)}}}}return c}async function Tu(i,t,e=fetch,n=[0,0]){let s={lat:i.lat+n[1]/bo/Ni,lng:i.lng+n[0]/(bo*Math.cos(i.lat*Ni))/Ni},o=(await(await e(m_)).json()).tiles[0],a=g_(s.lng,s.lat,t),l=await Promise.all(a.map(async h=>{let f=await e(o.replace("{z}",h.z).replace("{x}",h.x).replace("{y}",h.y));if(f.status===204||f.status===404)return null;if(!f.ok)throw new Error(`map data: ${f.status}`);return y_(await f.arrayBuffer(),h,i,n)})),c=Object.fromEntries(Eu.map(h=>[h,[]]));for(let h of l)if(h)for(let f of Eu)c[f].push(...h[f]);return c}var Tn=(i,t=2)=>Math.round(i*10**t)/10**t,__=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},ca=i=>{let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i)r<t&&(t=r),r>n&&(n=r),o<e&&(e=o),o>s&&(s=o);return[t,e,n,s]};function M_(i){let t=[];for(let e=0;e<i.length;e++){let n=t.length?t[t.length-1]:i[(e+i.length-1)%i.length],s=i[e],r=i[(e+1)%i.length];Math.hypot(s[0]-n[0],s[1]-n[1])<.12||Xn(s[0],s[1],n[0],n[1],r[0],r[1])<.12&&(s[0]-n[0])*(r[0]-s[0])+(s[1]-n[1])*(r[1]-s[1])>0||t.push(s)}return t}var b_={motorway:["main",16],trunk:["main",14],primary:["main",13],secondary:["main",10],tertiary:["main",8.5],minor:["road",6.5],busway:["road",6.5],raceway:["road",6.5],service:["road",3.8],track:["trail",2.6],path:["trail",1.7]};function Au(i,t=400,{canopy:e=null}={}){let n=nn(7),s=(_,A=0)=>_[2]>-t-A&&_[0]<t+A&&_[3]>-t-A&&_[1]<t+A,r=_=>_.map(([A,$])=>[Tn(A),Tn($)]),o=[];for(let _ of i.transportation){if(!_.line||_.props.brunnel==="tunnel")continue;let A=b_[_.props.class];if(!A)continue;let[$,k]=A;_.props.class==="path"&&_.props.subclass==="pedestrian"&&(k=3),_.props.class==="path"&&_.props.subclass==="cycleway"&&(k=2.2);for(let Z of Gl(_.line,-t,-t,t,t)){let G=0;for(let U=1;U<Z.length;U++)G+=Math.hypot(Z[U][0]-Z[U-1][0],Z[U][1]-Z[U-1][1]);G>4&&o.push({k:$,w:k,p:r(Z)})}}let a=[],l=[],c=[];for(let _ of i.water)!_.poly||_.props.brunnel==="tunnel"||!s(ca(_.poly[0]))||(_.props.class==="swimming_pool"?l:a).push(_.poly.map(r));for(let _ of i.waterway)if(!(!_.line||_.props.brunnel==="tunnel"))for(let A of Gl(_.line,-t,-t,t,t))c.push({w:_.props.class==="river"?6.4:4.4,p:r(A)});let h=[];for(let _ of i.building){if(!_.poly||_.props.hide_3d)continue;let A=M_(_.poly[0]),$=Math.abs(__(A));if(A.length<3||$<6)continue;let k=ca(A);if(!s([(k[0]+k[2])/2,(k[1]+k[3])/2,(k[0]+k[2])/2,(k[1]+k[3])/2]))continue;let Z=+_.props.render_height;h.push({ring:A,A:$,b:k,h:Z&&Z!==5?Z:0})}let f=h.map((_,A)=>A),u=_=>{for(;f[_]!==_;)f[_]=f[f[_]],_=f[_];return _};{let A=new Map;h.forEach((k,Z)=>{for(let G=Math.floor((k.b[0]-1)/40);G<=Math.floor((k.b[2]+1)/40);G++)for(let U=Math.floor((k.b[1]-1)/40);U<=Math.floor((k.b[3]+1)/40);U++){let K=G*100003+U;A.has(K)||A.set(K,[]),A.get(K).push(Z)}});let $=(k,Z)=>{if(k.b[0]>Z.b[2]+.45||Z.b[0]>k.b[2]+.45||k.b[1]>Z.b[3]+.45||Z.b[1]>k.b[3]+.45)return!1;for(let[G,U]of[[k.ring,Z.ring],[Z.ring,k.ring]])for(let[K,E]of G)for(let Y=0;Y<U.length;Y++){let nt=U[Y],Q=U[(Y+1)%U.length];if(Xn(K,E,nt[0],nt[1],Q[0],Q[1])<.45)return!0}return!1};for(let k of A.values())for(let Z=0;Z<k.length;Z++)for(let G=Z+1;G<k.length;G++){let U=u(k[Z]),K=u(k[G]);U!==K&&$(h[k[Z]],h[k[G]])&&(f[Math.max(U,K)]=Math.min(U,K))}}let d=new Map;h.forEach((_,A)=>{let $=u(A);d.has($)||d.set($,[]),d.get($).push(_)});let p=[],y=[],g=[],m=0;for(let _ of d.values()){let A=_.map(Q=>Q.h).filter(Boolean).sort((Q,wt)=>Q-wt),$=_.reduce((Q,wt)=>Q+wt.A,0),k=_.every(Q=>Q.A<28),Z=$>900||A.length&&A[A.length>>1]>13,G=Math.max(2.4,A.length?A[A.length>>1]:k?2.6:Z?9.5:6.4+n()*1.6),U=n(),K=Z?null:rs(_.flatMap(Q=>Q.ring),$),E=!!K&&K.fill>.72&&K.b<9,Y=0,nt=0;E&&(Y=Math.min(4.2,Math.max(1.2,K.b*.62)),nt=Math.max(2.2,G-Y*.55)),_.forEach((Q,wt)=>{let Pt=E||Z?null:rs(Q.ring,Q.A),lt=!!Pt&&Pt.fill>.7&&Pt.b<9,z=E?nt:G,pt=m*64+wt%64;if(E){let ut=1e9,Tt=-1e9;for(let[I,vt]of Q.ring){let ft=(I-K.c[0])*K.u[0]+(vt-K.c[1])*K.u[1];ft<ut&&(ut=ft),ft>Tt&&(Tt=ft)}if(ut=Math.max(-K.a,ut),Tt=Math.min(K.a,Tt),Tt-ut>1){let I=(ut+Tt)/2;z=nt+(n()-.5)*1.1;let vt=n()<.8?U:n();y.push({c:[Tn(K.c[0]+K.u[0]*I),Tn(K.c[1]+K.u[1]*I)],u:K.u,a:Tn((Tt-ut)/2),b:K.b,h:Tn(z),r:Tn(Y*(.9+n()*.25)),t:Tn(vt,3),g:pt,row:1})}}if(lt){let ut=Math.min(4.2,Math.max(1,Pt.b*.62));z=Math.max(2.2,G-ut*.55),y.push({c:Pt.c,u:Pt.u,a:Pt.a,b:Pt.b,h:Tn(z),r:Tn(ut),t:Tn(U,3),g:pt})}let V=r([...Q.ring,Q.ring[0]]);p.push({p:V,h:Tn(z),t:Tn((U+n()*.25)%1,3),s:k?1:0,g:pt}),!E&&!lt&&g.push({p:V,h:Tn(z),t:Tn(U,3),g:m})}),m++}let b=[],M=[];for(let _ of i.landcover)!_.poly||!s(ca(_.poly[0]))||(_.props.class==="wood"?b.push(_.poly.map(r)):_.props.class==="grass"&&M.push({k:"lawn",p:_.poly.map(r)}));for(let _ of i.landuse){if(!_.poly||!s(ca(_.poly[0])))continue;let A=_.props.class==="pitch"||_.props.class==="stadium"?"pitch":_.props.class==="playground"?"play":_.props.class==="cemetery"?"lawn":null;A&&M.push({k:A,p:_.poly.map(r)})}for(let _ of i.park)_.poly&&s(ca(_.poly[0]))&&M.push({k:"lawn",p:_.poly.map(r)});let v=new ii(t),F=new ii(t),T=new ii(t);for(let _ of o)v.stroke(_.p,_.w/2+(_.k==="trail"?.6:2));for(let _ of p)v.fill([_.p]),v.stroke(_.p,3.2),T.stroke(_.p,18);for(let _ of a)v.fill(_),v.stroke(_[0],.8,!0);for(let _ of c)v.stroke(_.p,_.w/2+.8);for(let _ of l)v.fill(_);for(let _ of M)_.k!=="lawn"&&v.fill(_.p);for(let _ of b)F.fill(_);let R=[],D=6.5,w=Math.floor(2*t/D);for(let _=0;_<w;_++)for(let A=0;A<w;A++){let $=-t+(_+.5+(n()-.5)*.9)*D,k=-t+(A+.5+(n()-.5)*.9)*D,Z=n(),G=n();if(v.at($,k))continue;let U=F.at($,k);e?e($,k)&&Z<.9&&R.push([Tn($,1),Tn(k,1),Tn((U?5.5:4.5)+G*4.5,1),U?0:1]):U?Z<.86&&R.push([Tn($,1),Tn(k,1),Tn(5.5+G*4.5,1),0]):Z<(T.at($,k)?.17:.06)&&R.push([Tn($,1),Tn(k,1),Tn(4+G*3.5,1),1])}return{half:t,walls:p,roofs:y,flats:g,lines:o,water:a,waterLines:c,pools:l,wood:b,lawns:M,trees:R}}var w_="https://nominatim.openstreetmap.org/search",ap="Search \xA9 OpenStreetMap contributors (Nominatim)",S_="https://s3.amazonaws.com/elevation-tiles-prod/terrarium",rp=6371e3,ha=Math.PI/180;function E_(i){let t=String(i).trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(!t)return null;let e=+t[1],n=+t[2];return Math.abs(e)<=85&&Math.abs(n)<=180?{lat:e,lng:n,name:`${e.toFixed(4)}, ${n.toFixed(4)}`}:null}var op=0;async function lp(i,t=fetch){let e=E_(i);if(e)return e;let n=op+1100-Date.now();n>0&&await new Promise(l=>setTimeout(l,n)),op=Date.now();let s=`${w_}?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,r=await t(s,{headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`search: ${r.status}`);let o=await r.json();if(!o.length)return null;let a=o.find(l=>l.category==="place")||o.find(l=>l.category!=="boundary")||o[0];return{lat:+a.lat,lng:+a.lon,name:T_(a.display_name||i)}}var T_=i=>i.split(",").slice(0,3).map(t=>t.trim()).join(", ");async function cp(i,t,e=fetch,n=8){let o=rp*ha*Math.cos(i.lat*ha),a=rp*ha,l=G=>(G+180)/360*8388608,c=G=>(1-Math.log(Math.tan(G*ha)+1/Math.cos(G*ha))/Math.PI)/2*8388608,h=l(i.lng-t/o),f=l(i.lng+t/o),u=c(i.lat+t/a),d=c(i.lat-t/a),p=Math.floor(h/256),y=Math.floor(f/256),g=Math.floor(u/256),m=Math.floor(d/256),b=(y-p+1)*256,M=(m-g+1)*256,F=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(b,M):Object.assign(document.createElement("canvas"),{width:b,height:M})).getContext("2d",{willReadFrequently:!0}),T=[];for(let G=p;G<=y;G++)for(let U=g;U<=m;U++)T.push((async()=>{let K=await e(`${S_}/15/${G}/${U}.png`,{mode:"cors"});if(!K.ok)throw new Error(`heights: ${K.status}`);let E=await createImageBitmap(await K.blob());F.drawImage(E,(G-p)*256,(U-g)*256)})());try{await Promise.all(T)}catch{return null}let R;try{R=F.getImageData(0,0,b,M).data}catch{return null}let D=(G,U)=>{let K=(Math.min(M-1,Math.max(0,U))*b+Math.min(b-1,Math.max(0,G)))*4;return R[K]*256+R[K+1]+R[K+2]/256-32768},w=Math.floor(2*t/n)+1,_=new Array(w*w);for(let G=0;G<w;G++)for(let U=0;U<w;U++){let K=-t+U*n,E=-t+G*n,Y=l(i.lng+K/o)-p*256,nt=c(i.lat+E/a)-g*256,Q=Math.floor(Y),wt=Math.floor(nt),Pt=Y-Q,lt=nt-wt;_[G*w+U]=(D(Q,wt)*(1-Pt)+D(Q+1,wt)*Pt)*(1-lt)+(D(Q,wt+1)*(1-Pt)+D(Q+1,wt+1)*Pt)*lt}let A=_.filter(G=>G>-100);if(!A.length)return null;let $=Math.min(...A);for(let G=0;G<_.length;G++)_[G]<$&&(_[G]=$);let k=$,Z=.1;return{n:w,step:n,min:Math.round(k*10)/10,q:Z,d:_.map(G=>Math.round((G-k)/Z))}}var Du=400,A_=230,Lu=i=>i!=="waste",fa={high:{ground:4096,shadow:4096,ratio:2,bloom:!0,trees:"near",rays:!0},mid:{ground:2048,shadow:2048,ratio:1.5,bloom:!0,trees:1,rays:!0},low:{ground:2048,shadow:2048,ratio:1.25,bloom:!1,trees:1,rays:!1}},R_=[{dist:150,pitch:62,ahead:16},{dist:330,pitch:52,ahead:40}],Uu=38,Yl=i=>{try{window.webkit.messageHandlers.layr.postMessage(i)}catch{(window.__said||=[]).push(i)}},ua=i=>i*Math.PI/180,qs=(i,t=1)=>new be(i).multiplyScalar(t),Ln,Ji,ql,vi,Bi,mr,Wl,Xs=null,Jn=null,Dn=null,Nu=[0,0],Fu=!1,Bu=!1,pr=null,hp="",gr=0,Ou=!1,je={x:0,y:0,h:0,dist:150,pitch:62,ahead:16,top:0,set:!1},yi={pins:new Map,rings:new Map,lines:new Map},wo=new Map,Oi,Fi,Zi;function mp(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,Wl.ratio);if(Ln.setPixelRatio(e),Ln.setSize(i,t),Ji&&(Ji.setPixelRatio(e),Ji.setSize(i,t)),Xs){let n=Ln.getDrawingBufferSize(new Kt);Xs.setSize(n.x,n.y)}Bi.aspect=i/t,Bi.updateProjectionMatrix(),gr=performance.now()+500}function ku(i){mr=i,Wl=fa[i],Ji=null,Xs&&(Xs.dispose(),Xs=null),Jn&&Lu(Jn.theme)?Xs=new Ol(Ln,{samples:i==="low"?0:2,rays:Wl.rays}):Wl.bloom&&(Ji=new Il(Ln,new Rn(4,4,{type:ni,samples:4})),Ji.addPass(new Dl(vi,Bi)),ql=new uo(new Kt(256,256),Dn?Dn.theme.bloom:.5,.7,.9),Ji.addPass(ql),Ji.addPass(new Ll),Ji.addPass(new ho({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.9, 0.3, length(d * vec2(0.9, 1.0)));
          c.rgb *= mix(0.8, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.02; gl_FragColor = c; }`}))),mp(),Yl({t:"tier",tier:i})}function C_(){Ln||(Ln=new ll({canvas:document.getElementById("world"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__keep}),Ln.info.autoReset=!1,Ln.shadowMap.enabled=!0,Ln.shadowMap.type=Kh,Ln.shadowMap.autoUpdate=!1,Ln.toneMapping=oo,vi=new zs,Bi=new ai(Uu,1,2,6e3),Oi=new _n,vi.add(Oi),Ln.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),gp("The graphics were taken away.")}),addEventListener("resize",mp),requestAnimationFrame(bp))}function gp(i){Bu||(Bu=!0,Yl({t:"failed",why:String(i)}))}var P_=["ash","mud","cracked","asphalt","stained","rust"],up=null,fp=null,xp=!1;function I_(){let i={};return Promise.all(P_.map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{i[t]=n,e()},n.onerror=()=>e(),n.src=`${t}.jpg`}))).then(()=>i)}function D_(i,t){let n=Math.PI/180,s={lat:i.lat+t[1]/6371e3/n,lng:i.lng+t[0]/(6371e3*Math.cos(i.lat*n))/n};return cp(s,Du).catch(()=>null)}async function Ru(i){Fu=!0;let t=performance.now();try{let e=Jn.scene;if(!e){let[o,a]=await Promise.all([Tu(Jn.origin,Du,fetch,i),Lu(Jn.theme)?D_(Jn.origin,i):null]);e=Au(o,Du),a&&(e.height=a)}let n=Lu(Jn.theme);n?fp||=await Kd():up||=await I_();let s=performance.now(),r=null;for(let o of Object.keys(fa).slice(Object.keys(fa).indexOf(mr)))try{let a=fa[o];if(n){let l=Qd(e,{art:fp,tier:"phone",groundSize:a.ground,shadowSize:a.shadow,sunAzimuth:235,centre:[0,0]});r={root:l.root,fog:l.fog,town:l,theme:{fog:Ui.fog,exposure:1,bloom:0}}}else r=kd(e,"apocalypse",{groundSize:a.ground,shadowSize:a.shadow,treeDetail:a.trees,chunk:130,art:up});o!==mr&&ku(o);break}catch(a){if(o==="low")throw a}if(Dn&&(vi.remove(Dn.root),aa(Dn.root)),Dn=r,Nu=i,Dn.root.position.set(i[0],0,-i[1]),vi.add(Dn.root),vi.fog=Dn.fog,vi.background=new be(Dn.theme.fog),Ln.toneMappingExposure=Dn.theme.exposure,Ln.toneMapping=n?Ii:oo,n){let o=new to(Ln);vi.environment&&vi.environment.dispose(),vi.environment=o.fromEquirectangular(Dn.town.sky).texture,vi.environmentIntensity=Ui.envPower,o.dispose(),Dn.town.trees.bake(Ln)}else vi.environment=null;ql&&(ql.strength=Dn.theme.bloom),Ln.shadowMap.needsUpdate=!0,gr=performance.now()+1500,Yl({t:"ready",fetch:Math.round(s-t),build:Math.round(performance.now()-s),houses:e.walls.length,trees:e.trees.length,tier:mr,credit:`${sp} \xB7 Heights: Mapzen / USGS${xp?` \xB7 ${ap}`:""}`})}catch(e){Dn||gp(e&&e.message?e.message:e)}Fu=!1}function vp(){let i=document.createElement("canvas");i.width=4,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,128,0,0);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.12,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,4,128);let n=new pi(i);return n.colorSpace=Sn,n}var yp;function _p(i,t,e,n,s=1){let r=[],o=[],a=[],l=n?i.length:i.length-1;for(let h=0;h<l;h++){let f=i[h],u=i[(h+1)%i.length],d=r.length/3;r.push(f[0],0,-f[1],u[0],0,-u[1],u[0],t,-u[1],f[0],t,-f[1]),o.push(0,0,1,0,1,1,0,1),a.push(d,d+1,d+2,d,d+2,d+3)}let c=new Je;return c.setAttribute("position",new Se(r,3)),c.setAttribute("uv",new Se(o,2)),c.setIndex(a),new We(c,new On({map:yp||=vp(),color:qs(e,1.6*s),transparent:!0,blending:Fs,side:dn,depthWrite:!1,toneMapped:!1,fog:!1}))}function Xl(i,t,e,n,s=1){let r=[],o=[],a=n?i.length:i.length-1;for(let h=0;h<a;h++){let f=i[h],u=i[(h+1)%i.length],d=Math.hypot(u[0]-f[0],u[1]-f[1])||1,p=-(u[1]-f[1])/d*t/2,y=(u[0]-f[0])/d*t/2,g=r.length/3;r.push(f[0]-p,0,-(f[1]-y),f[0]+p,0,-(f[1]+y),u[0]+p,0,-(u[1]+y),u[0]-p,0,-(u[1]-y)),o.push(g,g+1,g+2,g,g+2,g+3)}let l=new Je;l.setAttribute("position",new Se(r,3)),l.setIndex(o);let c=new We(l,new On({color:qs(e,1.5),transparent:!0,opacity:s,side:dn,depthWrite:!1,toneMapped:!1}));return c.position.y=.3,c}function L_(){Zi&&(Oi.remove(Zi),aa(Zi)),Zi=new _n;let i=Jn.field;if(i&&i.boundary&&i.boundary.length>2){(i.lands||[]).forEach((e,n)=>{let s=new Li(e.map(([a,l])=>new Kt(a,l))),r=new bs(s);r.rotateX(-Math.PI/2);let o=new We(r,new On({color:qs(i.colors[n]??16777215,.7),transparent:!0,opacity:.045,depthWrite:!1}));o.position.y=.14,Zi.add(o,Xl(e,.45,i.colors[n]??16777215,!0,.4))});let t=Xl(i.boundary,4,i.edge??15779434,!0);Zi.userData.wide=t,Zi.add(_p(i.boundary,9,i.edge??15779434,!0),Xl(i.boundary,.7,i.edge??15779434,!0),t)}Oi.add(Zi)}function U_(){let i=new _n,t=new Li;t.moveTo(0,1.25),t.lineTo(.85,-.9),t.lineTo(0,-.42),t.lineTo(-.85,-.9),t.closePath();let e=new We(new vl(t,{depth:.28,bevelEnabled:!1}),new On({color:16777215,toneMapped:!1,transparent:!0}));e.rotation.x=-Math.PI/2,e.position.y=1.4;let n=new We(new lr(2.05,2.3,64),new On({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:dn}));n.rotation.x=-Math.PI/2,n.position.y=.35;let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,0.55)"),o.addColorStop(.5,"rgba(255,255,255,0.16)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new We(new Hs(5,48),new On({map:new pi(s),transparent:!0,depthWrite:!1,toneMapped:!1,blending:Fs}));return a.rotation.x=-Math.PI/2,a.position.y=.3,i.add(a,n,e),i.userData={arrow:e,halo:n,pool:a},i.visible=!1,i}function N_(i,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),s="#"+new be(i).getHexString();if(t==="ping"){let o=n.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,s),o.addColorStop(.25,s),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,96,96)}else n.translate(48,48),n.rotate(Math.PI/4),n.fillStyle="rgba(10,9,8,0.85)",n.fillRect(-30,-30,60,60),n.strokeStyle=s,n.lineWidth=5,n.strokeRect(-30,-30,60,60),n.fillStyle=s,n.fillRect(-9,-9,18,18);let r=new pi(e);return r.colorSpace=Sn,r}function F_(){let i=new In(.1,.32,1,10,1,!0);return i.translate(0,.5,0),i}var B_;function dp(i){let t=new Set;for(let e of i){t.add(e.id);let n=yi.pins.get(e.id);if(!n){let r=new hl(new jo({depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1,transparent:!0}));r.renderOrder=10;let o=new We(B_||=F_(),new On({map:yp||=vp(),transparent:!0,blending:Fs,depthWrite:!1,toneMapped:!1,side:dn,fog:!1}));n={group:new _n,sprite:r,beam:o,art:null},n.group.add(o,r),Oi.add(n.group),yi.pins.set(e.id,n)}n.group.position.set(e.x,0,-e.y);let s=wo.has(e.art)?e.art:`plain:${e.kind}:${e.tint}`;n.art!==s&&(wo.has(s)||wo.set(s,{tex:N_(e.tint,e.kind),w:e.kind==="ping"?26:e.size,h:e.kind==="ping"?26:e.size,plain:!0}),n.art=s,n.sprite.material.map=wo.get(s).tex,n.sprite.material.needsUpdate=!0),n.pin=e,n.sprite.material.opacity=e.faded?.45:1,n.beam.material.color.copy(qs(e.tint,e.faded?.5:1.3)),n.beam.visible=e.kind!=="ping",n.sprite.center.set(.5,e.kind==="ping"?.5:0)}for(let[e,n]of yi.pins)t.has(e)||(Oi.remove(n.group),n.sprite.material.dispose(),n.beam.material.dispose(),yi.pins.delete(e))}var O_,k_;function z_(i){let t=new Set;for(let e of i){t.add(e.id);let n=yi.rings.get(e.id);if(!n){let s=new We(O_||=new Hs(1,64),new On({transparent:!0,depthWrite:!1,toneMapped:!1,side:dn})),r=new We(k_||=new lr(.955,1,96),new On({transparent:!0,depthWrite:!1,toneMapped:!1,side:dn}));n=new _n,n.add(s,r),n.rotation.x=-Math.PI/2,n.userData={disc:s,rim:r},Oi.add(n),yi.rings.set(e.id,n)}n.position.set(e.x,.22,-e.y),n.scale.setScalar(e.r),n.userData.disc.material.color.copy(qs(e.tint)),n.userData.disc.material.opacity=e.fill,n.userData.rim.material.color.copy(qs(e.tint,1.5)),n.userData.rim.material.opacity=.9}for(let[e,n]of yi.rings)t.has(e)||(Oi.remove(n),n.userData.disc.material.dispose(),n.userData.rim.material.dispose(),yi.rings.delete(e))}function H_(i){let t=new Set;for(let e of i){let n=e.id+JSON.stringify(e.pts)+e.tint;t.add(e.id);let s=yi.lines.get(e.id);if(s&&s.key===n)continue;s&&(Oi.remove(s.group),aa(s.group));let r=new _n;r.add(Xl(e.pts,Math.max(.35,e.w*.16),e.tint,!1,.9)),e.tall&&r.add(_p(e.pts,2.4,e.tint,!1,1.4)),Oi.add(r),yi.lines.set(e.id,{key:n,group:r})}for(let[e,n]of yi.lines)t.has(e)||(Oi.remove(n.group),aa(n.group),yi.lines.delete(e))}var Cu=0,Pu=0,Iu=0,pp=0,Mp=0;function bp(i){requestAnimationFrame(bp);let t=Math.min(.1,(i-Cu)/1e3);if(i-pp<30||Ou||!Dn||!pr){(Ou||!Dn||!pr)&&(Cu=i);return}Cu=i;let e=pr.me,n=pr.zoom|0,s=n===2&&Jn.field?1:0,r=R_[Math.min(n,1)],o=je.set?1-Math.exp(-t*5):1,a=je.set?1-Math.exp(-t*3.2):1,l=s?0:e.x,c=s?0:e.y,f=(((s?0:e.h)-je.h)%360+540)%360-180,u=je.x+je.y+je.h+je.dist+je.pitch;je.x+=(l-je.x)*o,je.y+=(c-je.y)*o,je.h+=f*o;let p=(Jn.field?Jn.field.radius*2.7:300)/(2*Math.tan(ua(Uu)/2)*Math.min(1,Bi.aspect));if(je.dist+=((s?p:r.dist)-je.dist)*a,je.pitch+=((s?.5:r.pitch)-je.pitch)*a,je.ahead+=((s?0:r.ahead)-je.ahead)*a,je.set=!0,Math.abs(je.x+je.y+je.h+je.dist+je.pitch-u)>.002&&(gr=Math.max(gr,i+250)),i>gr&&!window.__keep)return;pp=i;let y=ua(je.h),g=Math.sin(y),m=-Math.cos(y),b=ua(je.pitch),M=je.x+g*je.ahead,v=-je.y+m*je.ahead;Bi.position.set(M-g*je.dist*Math.sin(b),je.dist*Math.cos(b),v-m*je.dist*Math.sin(b)),Bi.up.set(g,0,m),Bi.lookAt(M,0,v),Zi&&Zi.userData.wide&&(Zi.userData.wide.visible=je.dist>420);let F=je.dist/150;if(Fi.visible=!!e.show,e.show){Fi.position.set(e.x,0,-e.y),Fi.rotation.y=-ua(e.h),Fi.scale.setScalar(Math.max(1.5,F*1.5));let R=qs(e.tint,1.9);Fi.userData.arrow.material.color.copy(R),Fi.userData.halo.material.color.copy(R),Fi.userData.pool.material.color.copy(qs(e.tint)),Fi.userData.arrow.material.opacity=e.faded?.4:1,Fi.userData.halo.material.opacity=e.faded?.3:.8}let T=2*Math.tan(ua(Uu)/2)/innerHeight;for(let R of yi.pins.values()){let D=wo.get(R.art),w=R.pin.kind==="ping"?1.5:7*F;R.sprite.position.y=w,R.sprite.scale.set(D.w*T,D.h*T,1),R.beam.scale.set(F,w,F)}if(Ln.info.reset(),Mp++,Dn.town){let R=Dn.town,D=Bi.clone();D.position.x-=Dn.root.position.x,D.position.z-=Dn.root.position.z,D.updateMatrixWorld(),R.update(D)&&(Ln.shadowMap.needsUpdate=!0),Xs.aim(Bi,R.sunDir),Xs.render(vi,Bi)}else Ji?Ji.render():Ln.render(vi,Bi);Iu++,t>.055&&Pu++,Iu>=90&&(Pu>55&&mr!=="low"&&!window.__keep&&ku(mr==="high"?"mid":"low"),Iu=Pu=0)}window.LayrWorld={async goTo(i){return!Jn||!i||!isFinite(i.lat)||!isFinite(i.lng)?null:(Jn={...Jn,origin:{lat:+i.lat,lng:+i.lng},scene:null},await Ru([0,0]),i)},async goToAddress(i){xp=!0;let t=await lp(i);return t?this.goTo(t):null},start(i){Jn=i,Bu=!1,C_(),Fi||(Fi=U_(),Oi.add(Fi)),ku(fa[i.tier]?i.tier:"mid"),L_(),Ru(i.centre||[0,0])},update(i){if(!Jn)return;let t=JSON.stringify(i);t!==hp&&(hp=t,pr=i,Ou=!!i.hidden,dp(i.pins||[]),z_(i.rings||[]),H_(i.lines||[]),gr=performance.now()+400,!Jn.scene&&Dn&&!Fu&&Math.hypot(i.me.x-Nu[0],i.me.y-Nu[1])>A_&&Ru([i.me.x,i.me.y]))},stats(){let i=Ln.info;return{triangles:i.render.triangles,calls:i.render.calls,textures:i.memory.textures,geometries:i.memory.geometries,tier:mr,frames:Mp}},art(i,t,e,n){new Ml().load(t,s=>{s.colorSpace=Sn,wo.set(i,{tex:s,w:e,h:n});for(let r of yi.pins.values())r.pin.art===i&&(r.art=null);pr&&dp(pr.pins||[]),gr=performance.now()+400})}};Yl({t:"loaded"});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
