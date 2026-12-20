(()=>{var wp=0,Vu=1,Sp=2;var id=1,Zh=2,ds=3,Us=0,ci=1,fn=2,ts=0,Or=1,Ns=2,Gu=3,Wu=4,Ep=5,tr=100,Tp=101,Ap=102,Rp=103,Cp=104,Pp=200,Ip=201,Dp=202,Lp=203,Tc=204,Ac=205,Up=206,Np=207,Fp=208,Bp=209,Op=210,kp=211,zp=212,Hp=213,Vp=214,Rc=0,Cc=1,Pc=2,Vr=3,Ic=4,Dc=5,Lc=6,Uc=7,sd=0,Gp=1,Wp=2,Ci=0,Jh=1,Kh=2,jh=3,eo=4,Xp=5,Qh=6,tu=7;var rd=300,Gr=301,Wr=302,zo=303,Nc=304,bl=306,Fs=1e3,nr=1001,Fc=1002,_i=1003,qp=1004;var ma=1005;var Ri=1006,Yl=1007;var ps=1008;var xs=1009,od=1010,ad=1011,Ho=1012,eu=1013,ir=1014,Qi=1015,jn=1016,nu=1017,iu=1018,Xr=1020,ld=35902,cd=1021,hd=1022,Wi=1023,ud=1024,fd=1025,kr=1026,qr=1027,su=1028,ru=1029,dd=1030,ou=1031;var au=1033,Xa=33776,qa=33777,Ya=33778,$a=33779,Bc=35840,Oc=35841,kc=35842,zc=35843,Hc=36196,Vc=37492,Gc=37496,Wc=37808,Xc=37809,qc=37810,Yc=37811,$c=37812,Zc=37813,Jc=37814,Kc=37815,jc=37816,Qc=37817,th=37818,eh=37819,nh=37820,ih=37821,Za=36492,sh=36494,rh=36495,pd=36283,oh=36284,ah=36285,lh=36286;var Ja=2300,ch=2301,$l=2302,Xu=2400,qu=2401,Yu=2402;var Yp=3200,lu=3201;var md=0,$p=1,Is="",Mn="srgb",no="srgb-linear",wl="linear",an="srgb";var xr=7680;var $u=519,Zp=512,Jp=513,Kp=514,gd=515,jp=516,Qp=517,t0=518,e0=519,hh=35044;var Zu="300 es",ms=2e3,Ka=2001,Bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ju=1234567,No=Math.PI/180,Vo=180/Math.PI;function es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function qn(i,t,e){return Math.max(t,Math.min(e,i))}function cu(i,t){return(i%t+t)%t}function n0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function i0(i,t,e){return i!==t?(e-i)/(t-i):0}function Fo(i,t,e){return(1-e)*i+e*t}function s0(i,t,e,n){return Fo(i,t,1-Math.exp(-e*n))}function r0(i,t=1){return t-Math.abs(cu(i,t*2)-t)}function o0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function a0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function l0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function c0(i,t){return i+Math.random()*(t-i)}function h0(i){return i*(.5-Math.random())}function u0(i){i!==void 0&&(Ju=i);let t=Ju+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function f0(i){return i*No}function d0(i){return i*Vo}function p0(i){return(i&i-1)===0&&i!==0}function m0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function g0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function x0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xd={DEG2RAD:No,RAD2DEG:Vo,generateUUID:es,clamp:qn,euclideanModulo:cu,mapLinear:n0,inverseLerp:i0,lerp:Fo,damp:s0,pingpong:r0,smoothstep:o0,smootherstep:a0,randInt:l0,randFloat:c0,randFloatSpread:h0,seededRandom:u0,degToRad:f0,radToDeg:d0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:g0,setQuaternionFromProperEuler:x0,normalize:hn,denormalize:Gi},Jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],b=s[1],M=s[4],x=s[7],N=s[2],P=s[5],T=s[8];return r[0]=o*v+a*b+l*N,r[3]=o*g+a*M+l*P,r[6]=o*m+a*x+l*T,r[1]=c*v+h*b+f*N,r[4]=c*g+h*M+f*P,r[7]=c*m+h*x+f*T,r[2]=u*v+d*b+p*N,r[5]=u*g+d*M+p*P,r[8]=u*m+d*x+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new qe;function vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function v0(){let i=Go("canvas");return i.style.display="block",i}var Ku={};function Lo(i){i in Ku||(Ku[i]=!0,console.warn(i))}function y0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function M0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var en={enabled:!0,workingColorSpace:no,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===an&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===an&&(i.r=zr(i.r),i.g=zr(i.g),i.b=zr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Is?wl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ju=[.64,.33,.3,.6,.15,.06],Qu=[.2126,.7152,.0722],tf=[.3127,.329],ef=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);en.define({[no]:{primaries:ju,whitePoint:tf,transfer:wl,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:Qu,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:ju,whitePoint:tf,transfer:an,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:Qu,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}});var vr,uh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vr===void 0&&(vr=Go("canvas")),vr.width=t.width,vr.height=t.height;let n=vr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Go("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},b0=0,ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jl(s[o].image)):r.push(Jl(s[o]))}else r=Jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w0=0,On=class i extends Bs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=nr,s=nr,r=Ri,o=ps,a=Wi,l=xs,c=i.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=es(),this.name="",this.source=new ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case Fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case Fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=rd;On.DEFAULT_ANISOTROPY=1;var bn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(d+1)/2,N=(m+1)/2,P=(h+u)/4,T=(f+v)/4,C=(p+g)/4;return M>x&&M>N?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=P/n,r=T/n):x>N?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=P/s,r=C/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=T/r,s=C/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fh=class extends Bs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new bn(0,0,t,e),this.scissorTest=!1,this.viewport=new bn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new On(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends fh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qa=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dh=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(f!==v||l!==u||c!==d||h!==p){let g=1-a,m=l*u+c*d+h*p+f*v,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let N=Math.sqrt(M),P=Math.atan2(N,m*b);g=Math.sin(g*P)/N,a=Math.sin(a*P)/N}let x=a*b;if(l=l*g+u*x,c=c*g+d*x,h=h*g+p*x,f=f*g+v*x,g===1-a){let N=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=N,c*=N,h*=N,f*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ct=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new ct,sf=new ns,vs=class{constructor(t=new ct(1/0,1/0,1/0),e=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ki):ki.fromBufferAttribute(r,o),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(So),xa.subVectors(this.max,So),yr.subVectors(t.a,So),_r.subVectors(t.b,So),Mr.subVectors(t.c,So),Es.subVectors(_r,yr),Ts.subVectors(Mr,_r),Ys.subVectors(yr,Mr);let e=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-Ys.z,Ys.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,Ys.z,0,-Ys.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-Ys.y,Ys.x,0];return!jl(e,yr,_r,Mr,xa)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,yr,_r,Mr,xa))?!1:(va.crossVectors(Es,Ts),e=[va.x,va.y,va.z],jl(e,yr,_r,Mr,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ls=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],ki=new ct,ga=new vs,yr=new ct,_r=new ct,Mr=new ct,Es=new ct,Ts=new ct,Ys=new ct,So=new ct,xa=new ct,va=new ct,$s=new ct;function jl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),h=n.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var S0=new vs,Eo=new ct,Ql=new ct,ys=class{constructor(t=new ct,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):S0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Eo.subVectors(t,this.center);let e=Eo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Eo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Eo.copy(t.center).add(Ql)),this.expandByPoint(Eo.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},cs=new ct,tc=new ct,ya=new ct,As=new ct,ec=new ct,_a=new ct,nc=new ct,tl=class{constructor(t=new ct,e=new ct(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tc.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),As.copy(this.origin).sub(tc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ya),a=As.dot(this.direction),l=-As.dot(ya),c=As.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tc).addScaledVector(ya,u),d}intersectSphere(t,e){cs.subVectors(t.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,n,s,r){ec.subVectors(e,t),_a.subVectors(n,t),nc.crossVectors(ec,_a);let o=this.direction.dot(nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,t);let l=a*this.direction.dot(_a.crossVectors(As,_a));if(l<0)return null;let c=a*this.direction.dot(ec.cross(As));if(c<0||l+c>o)return null;let h=-a*As.dot(nc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),o=1/br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E0,t,T0)}lookAt(t,e,n){let s=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Rs.crossVectors(n,vi),Rs.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Rs.crossVectors(n,vi)),Rs.normalize(),Ma.crossVectors(vi,Rs),s[0]=Rs.x,s[4]=Ma.x,s[8]=vi.x,s[1]=Rs.y,s[5]=Ma.y,s[9]=vi.y,s[2]=Rs.z,s[6]=Ma.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],b=n[3],M=n[7],x=n[11],N=n[15],P=s[0],T=s[4],C=s[8],w=s[12],_=s[1],A=s[5],$=s[9],O=s[13],I=s[2],B=s[6],k=s[10],X=s[14],E=s[3],et=s[7],ht=s[11],at=s[15];return r[0]=o*P+a*_+l*I+c*E,r[4]=o*T+a*A+l*B+c*et,r[8]=o*C+a*$+l*k+c*ht,r[12]=o*w+a*O+l*X+c*at,r[1]=h*P+f*_+u*I+d*E,r[5]=h*T+f*A+u*B+d*et,r[9]=h*C+f*$+u*k+d*ht,r[13]=h*w+f*O+u*X+d*at,r[2]=p*P+v*_+g*I+m*E,r[6]=p*T+v*A+g*B+m*et,r[10]=p*C+v*$+g*k+m*ht,r[14]=p*w+v*O+g*X+m*at,r[3]=b*P+M*_+x*I+N*E,r[7]=b*T+M*A+x*B+N*et,r[11]=b*C+M*$+x*k+N*ht,r[15]=b*w+M*O+x*X+N*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+v*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],b=f*g*c-v*u*c+v*l*d-a*g*d-f*l*m+a*u*m,M=p*u*c-h*g*c-p*l*d+o*g*d+h*l*m-o*u*m,x=h*v*c-p*f*c+p*a*d-o*v*d-h*a*m+o*f*m,N=p*f*l-h*v*l-p*a*u+o*v*u+h*a*g-o*f*g,P=e*b+n*M+s*x+r*N;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/P;return t[0]=b*T,t[1]=(v*u*r-f*g*r-v*s*d+n*g*d+f*s*m-n*u*m)*T,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*T,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*T,t[4]=M*T,t[5]=(h*g*r-p*u*r+p*s*d-e*g*d-h*s*m+e*u*m)*T,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*T,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*T,t[8]=x*T,t[9]=(p*f*r-h*v*r-p*n*d+e*v*d+h*n*m-e*f*m)*T,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*T,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*T,t[12]=N*T,t[13]=(h*v*s-p*f*s+p*n*u-e*v*u-h*n*g+e*f*g)*T,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*T,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,v=o*h,g=o*f,m=a*f,b=l*c,M=l*h,x=l*f,N=n.x,P=n.y,T=n.z;return s[0]=(1-(v+m))*N,s[1]=(d+x)*N,s[2]=(p-M)*N,s[3]=0,s[4]=(d-x)*P,s[5]=(1-(u+m))*P,s[6]=(g+b)*P,s[7]=0,s[8]=(p+M)*T,s[9]=(g-b)*T,s[10]=(1-(u+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zi.copy(this);let c=1/r,h=1/o,f=1/a;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=f,zi.elements[9]*=f,zi.elements[10]*=f,e.setFromRotationMatrix(zi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ms){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,p;if(a===ms)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ka)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ms){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,d=(n+s)*h,p,v;if(a===ms)p=(o+r)*f,v=-2*f;else if(a===Ka)p=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},br=new ct,zi=new Ke,E0=new ct(0,0,0),T0=new ct(1,1,1),Rs=new ct,Ma=new ct,vi=new ct,rf=new Ke,of=new ns,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A0=0,af=new ct,wr=new ns,hs=new Ke,ba=new ct,To=new ct,R0=new ct,C0=new ns,lf=new ct(1,0,0),cf=new ct(0,1,0),hf=new ct(0,0,1),uf={type:"added"},P0={type:"removed"},Sr={type:"childadded",child:null},ic={type:"childremoved",child:null},Tn=class i extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ct,e=new is,n=new ns,s=new ct(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new qe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(lf,t)}rotateY(t){return this.rotateOnAxis(cf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lf,t)}translateY(t){return this.translateOnAxis(cf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ba.copy(t):ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(To,ba,this.up):hs.lookAt(ba,To,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(hs),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(P0),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,t,R0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Tn.DEFAULT_UP=new ct(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=new ct,us=new ct,sc=new ct,fs=new ct,Er=new ct,Tr=new ct,ff=new ct,rc=new ct,oc=new ct,ac=new ct,lc=new bn,cc=new bn,hc=new bn,Ds=class i{constructor(t=new ct,e=new ct,n=new ct){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hi.subVectors(t,e),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hi.subVectors(s,e),us.subVectors(n,e),sc.subVectors(t,e);let o=Hi.dot(Hi),a=Hi.dot(us),l=Hi.dot(sc),c=us.dot(us),h=us.dot(sc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(o,fs.y),l.addScaledVector(a,fs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,n),hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(lc,r.x),o.addScaledVector(cc,r.y),o.addScaledVector(hc,r.z),o}static isFrontFacing(t,e,n,s){return Hi.subVectors(n,e),us.subVectors(t,e),Hi.cross(us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Hi.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,n),Tr.subVectors(r,n),rc.subVectors(t,n);let l=Er.dot(rc),c=Tr.dot(rc);if(l<=0&&c<=0)return e.copy(n);oc.subVectors(t,s);let h=Er.dot(oc),f=Tr.dot(oc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Er,o);ac.subVectors(t,r);let d=Er.dot(ac),p=Tr.dot(ac);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Tr,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return ff.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(ff,a);let m=1/(g+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(Er,o).addScaledVector(Tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},wa={h:0,s:0,l:0};function uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,en.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=en.workingColorSpace){return this.r=t,this.g=e,this.b=n,en.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=en.workingColorSpace){if(t=cu(t,1),e=qn(e,0,1),n=qn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uc(o,r,t+1/3),this.g=uc(o,r,t),this.b=uc(o,r,t-1/3)}return en.toWorkingColorSpace(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return en.fromWorkingColorSpace(Kn.copy(this),t),Math.round(qn(Kn.r*255,0,255))*65536+Math.round(qn(Kn.g*255,0,255))*256+Math.round(qn(Kn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=en.workingColorSpace){en.fromWorkingColorSpace(Kn.copy(this),e);let n=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=en.workingColorSpace){return en.fromWorkingColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=Mn){en.fromWorkingColorSpace(Kn.copy(this),t);let e=Kn.r,n=Kn.g,s=Kn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(wa);let n=Fo(Cs.h,wa.h,e),s=Fo(Cs.s,wa.s,e),r=Fo(Cs.l,wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new be;be.NAMES=yd;var I0=0,Os=class extends Bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=es(),this.name="",this.blending=Or,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Or&&(n.blending=this.blending),this.side!==Us&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ac&&(n.blendDst=this.blendDst),this.blendEquation!==tr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Un=class extends Os{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ln=new ct,Sa=new Jt,dn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hh,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix3(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hh&&(t.usage=this.usage),t}};var Yr=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $r=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},D0=0,Ai=new Ke,fc=new Tn,Ar=new ct,yi=new vs,Ao=new vs,Xn=new ct,je=class i extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?$r:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,n){return Ai.makeTranslation(t,e,n),this.applyMatrix4(Ai),this}scale(t,e,n){return Ai.makeScale(t,e,n),this.applyMatrix4(Ai),this}lookAt(t){return fc.lookAt(t),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Xn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Xn),Xn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Xn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(t){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Xn.addVectors(yi.min,Ao.min),yi.expandByPoint(Xn),Xn.addVectors(yi.max,Ao.max),yi.expandByPoint(Xn)):(yi.expandByPoint(Ao.min),yi.expandByPoint(Ao.max))}yi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xn.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(t,c),Xn.add(Ar)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new ct,l[C]=new ct;let c=new ct,h=new ct,f=new ct,u=new Jt,d=new Jt,p=new Jt,v=new ct,g=new ct;function m(C,w,_){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,_),u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,_),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(A),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),a[C].add(v),a[w].add(v),a[_].add(v),l[C].add(g),l[w].add(g),l[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,w=b.length;C<w;++C){let _=b[C],A=_.start,$=_.count;for(let O=A,I=A+$;O<I;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new ct,x=new ct,N=new ct,P=new ct;function T(C){N.fromBufferAttribute(s,C),P.copy(N);let w=a[C];M.copy(w),M.sub(N.multiplyScalar(N.dot(w))).normalize(),x.crossVectors(P,w);let A=x.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,A)}for(let C=0,w=b.length;C<w;++C){let _=b[C],A=_.start,$=_.count;for(let O=A,I=A+$;O<I;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new ct,r=new ct,o=new ct,a=new ct,l=new ct,c=new ct,h=new ct,f=new ct;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new dn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},df=new Ke,Zs=new tl,Ea=new ys,pf=new ct,Ta=new ct,Aa=new ct,Ra=new ct,dc=new ct,Ca=new ct,mf=new ct,Pa=new ct,Xe=class extends Tn{constructor(t=new je,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(dc.fromBufferAttribute(f,t),o?Ca.addScaledVector(dc,h):Ca.addScaledVector(dc.sub(e),h))}e.add(Ca)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(Ea.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Ea,pf)===null||Zs.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(df.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(df),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,N=M;x<N;x+=3){let P=a.getX(x),T=a.getX(x+1),C=a.getX(x+2);s=Ia(this,m,t,n,c,h,f,P,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=Ia(this,o,t,n,c,h,f,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,N=M;x<N;x+=3){let P=x,T=x+1,C=x+2;s=Ia(this,m,t,n,c,h,f,P,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=g,M=g+1,x=g+2;s=Ia(this,o,t,n,c,h,f,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function L0(i,t,e,n,s,r,o,a){let l;if(t.side===ci?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Us,a),l===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:i}}function Ia(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ta),i.getVertexPosition(l,Aa),i.getVertexPosition(c,Ra);let h=L0(i,t,e,n,Ta,Aa,Ra,mf);if(h){let f=new ct;Ds.getBarycoord(mf,Ta,Aa,Ra,f),s&&(h.uv=Ds.getInterpolatedAttribute(s,a,l,c,f,new Jt)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,a,l,c,f,new Jt)),o&&(h.normal=Ds.getInterpolatedAttribute(o,a,l,c,f,new ct),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new ct,materialIndex:0};Ds.getNormal(Ta,Aa,Ra,u.normal),h.face=u,h.barycoord=f}return h}var Rn=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(f,2));function p(v,g,m,b,M,x,N,P,T,C,w){let _=x/T,A=N/C,$=x/2,O=N/2,I=P/2,B=T+1,k=C+1,X=0,E=0,et=new ct;for(let ht=0;ht<k;ht++){let at=ht*A-O;for(let St=0;St<B;St++){let Et=St*_-$;et[v]=Et*b,et[g]=at*M,et[m]=I,c.push(et.x,et.y,et.z),et[v]=0,et[g]=0,et[m]=P>0?1:-1,h.push(et.x,et.y,et.z),f.push(St/T),f.push(1-ht/C),X+=1}}for(let ht=0;ht<C;ht++)for(let at=0;at<T;at++){let St=u+at+B*ht,Et=u+at+B*(ht+1),H=u+(at+1)+B*(ht+1),Q=u+(at+1)+B*ht;l.push(St,Et,Q),l.push(Et,H,Q),E+=6}a.addGroup(d,E,w),d+=E,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ii(i){let t={};for(let e=0;e<i.length;e++){let n=Zr(i[e]);for(let s in n)t[s]=n[s]}return t}function U0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _d(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:en.workingColorSpace}var Vs={clone:Zr,merge:ii},N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Os{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=U0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},el=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=ms}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ps=new ct,gf=new Jt,xf=new Jt,si=class extends el{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,gf,xf),e.subVectors(xf,gf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(No*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rr=-90,Cr=1,ph=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new si(Rr,Cr,t,e);s.layers=this.layers,this.add(s);let r=new si(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let o=new si(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let a=new si(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let l=new si(Rr,Cr,t,e);l.layers=this.layers,this.add(l);let c=new si(Rr,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ms)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nl=class extends On{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Gr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mh=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ri}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ci,blending:ts});r.uniforms.tEquirect.value=e;let o=new Xe(s,r),a=e.minFilter;return e.minFilter===ps&&(e.minFilter=Ri),new ph(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pc=new ct,B0=new ct,O0=new qe,Vi=class{constructor(t=new ct(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pc.subVectors(n,e).cross(B0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||O0.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new ys,Da=new ct,sr=class{constructor(t=new Vi,e=new Vi,n=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ms){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],v=s[10],g=s[11],m=s[12],b=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-r,u-c,g-d,x-m).normalize(),n[1].setComponents(l+r,u+c,g+d,x+m).normalize(),n[2].setComponents(l+o,u+h,g+p,x+b).normalize(),n[3].setComponents(l-o,u-h,g-p,x-b).normalize(),n[4].setComponents(l-a,u-f,g-v,x-M).normalize(),e===ms)n[5].setComponents(l+a,u+f,g+v,x+M).normalize();else if(e===Ka)n[5].setComponents(a,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Md(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function k0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hi=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let b=m*u-o;for(let M=0;M<c;M++){let x=M*f-r;p.push(x,-b,0),v.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let M=b+c*m,x=b+c*(m+1),N=b+1+c*(m+1),P=b+1+c*m;d.push(M,x,P),d.push(x,N,P)}this.setIndex(d),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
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
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q0=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cm=`#define PI 3.141592653589793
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
} // validated`,hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Am=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,Om=`struct PhysicalMaterial {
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
}`,km=`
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,Jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,$g=`#define DISTANCE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,sx=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,ax=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,fx=`#define TOON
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
}`,dx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:z0,alphahash_pars_fragment:H0,alphamap_fragment:V0,alphamap_pars_fragment:G0,alphatest_fragment:W0,alphatest_pars_fragment:X0,aomap_fragment:q0,aomap_pars_fragment:Y0,batching_pars_vertex:$0,batching_vertex:Z0,begin_vertex:J0,beginnormal_vertex:K0,bsdfs:j0,iridescence_fragment:Q0,bumpmap_pars_fragment:tm,clipping_planes_fragment:em,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:om,color_pars_vertex:am,color_vertex:lm,common:cm,cube_uv_reflection_fragment:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:dm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:xm,envmap_fragment:vm,envmap_common_pars_fragment:ym,envmap_pars_fragment:_m,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Dm,envmap_vertex:bm,fog_vertex:wm,fog_pars_vertex:Sm,fog_fragment:Em,fog_pars_fragment:Tm,gradientmap_pars_fragment:Am,lightmap_pars_fragment:Rm,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Im,lights_toon_fragment:Lm,lights_toon_pars_fragment:Um,lights_phong_fragment:Nm,lights_phong_pars_fragment:Fm,lights_physical_fragment:Bm,lights_physical_pars_fragment:Om,lights_fragment_begin:km,lights_fragment_maps:zm,lights_fragment_end:Hm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Xm,map_fragment:qm,map_pars_fragment:Ym,map_particle_fragment:$m,map_particle_pars_fragment:Zm,metalnessmap_fragment:Jm,metalnessmap_pars_fragment:Km,morphinstance_vertex:jm,morphcolor_vertex:Qm,morphnormal_vertex:tg,morphtarget_pars_vertex:eg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:og,normal_vertex:ag,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:vg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:bg,shadowmap_vertex:wg,shadowmask_pars_fragment:Sg,skinbase_vertex:Eg,skinning_pars_vertex:Tg,skinning_vertex:Ag,skinnormal_vertex:Rg,specularmap_fragment:Cg,specularmap_pars_fragment:Pg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Dg,transmission_fragment:Lg,transmission_pars_fragment:Ug,uv_pars_fragment:Ng,uv_pars_vertex:Fg,uv_vertex:Bg,worldpos_vertex:Og,background_vert:kg,background_frag:zg,backgroundCube_vert:Hg,backgroundCube_frag:Vg,cube_vert:Gg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distanceRGBA_vert:Yg,distanceRGBA_frag:$g,equirect_vert:Zg,equirect_frag:Jg,linedashed_vert:Kg,linedashed_frag:jg,meshbasic_vert:Qg,meshbasic_frag:tx,meshlambert_vert:ex,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ox,meshphong_vert:ax,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:fx,points_vert:dx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:vx},pe={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ji={basic:{uniforms:ii([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:ii([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:ii([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:ii([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:ii([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:ii([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:ii([pe.points,pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:ii([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:ii([pe.common,pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:ii([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:ii([pe.sprite,pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:ii([pe.common,pe.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:ii([pe.lights,pe.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ji.physical={uniforms:ii([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var La={r:0,b:0,g:0},Ks=new is,yx=new Ke;function _x(i,t,e,n,s,r,o){let a=new be(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function v(b){let M=!1,x=p(b);x===null?m(a,l):x&&x.isColor&&(m(x,1),M=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let x=p(M);x&&(x.isCubeTexture||x.mapping===bl)?(h===void 0&&(h=new Xe(new Rn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Zr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ks.copy(M.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(Ks)),h.material.toneMapped=en.getTransfer(x.colorSpace)!==an,(f!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Xe(new hi(2,2),new gn({name:"BackgroundMaterial",uniforms:Zr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=en.getTransfer(x.colorSpace)!==an,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(La,_d(i)),n.buffers.color.setClear(La.r,La.g,La.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:v,addToRenderList:g}}function Mx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,A,$,O,I){let B=!1,k=f(O,$,A);r!==k&&(r=k,c(r.object)),B=d(_,O,$,I),B&&p(_,O,$,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(_,A,$,O),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function f(_,A,$){let O=$.wireframe===!0,I=n[_.id];I===void 0&&(I={},n[_.id]=I);let B=I[A.id];B===void 0&&(B={},I[A.id]=B);let k=B[O];return k===void 0&&(k=u(l()),B[O]=k),k}function u(_){let A=[],$=[],O=[];for(let I=0;I<e;I++)A[I]=0,$[I]=0,O[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:$,attributeDivisors:O,object:_,attributes:{},index:null}}function d(_,A,$,O){let I=r.attributes,B=A.attributes,k=0,X=$.getAttributes();for(let E in X)if(X[E].location>=0){let ht=I[E],at=B[E];if(at===void 0&&(E==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),E==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),ht===void 0||ht.attribute!==at||at&&ht.data!==at.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function p(_,A,$,O){let I={},B=A.attributes,k=0,X=$.getAttributes();for(let E in X)if(X[E].location>=0){let ht=B[E];ht===void 0&&(E==="instanceMatrix"&&_.instanceMatrix&&(ht=_.instanceMatrix),E==="instanceColor"&&_.instanceColor&&(ht=_.instanceColor));let at={};at.attribute=ht,ht&&ht.data&&(at.data=ht.data),I[E]=at,k++}r.attributes=I,r.attributesNum=k,r.index=O}function v(){let _=r.newAttributes;for(let A=0,$=_.length;A<$;A++)_[A]=0}function g(_){m(_,0)}function m(_,A){let $=r.newAttributes,O=r.enabledAttributes,I=r.attributeDivisors;$[_]=1,O[_]===0&&(i.enableVertexAttribArray(_),O[_]=1),I[_]!==A&&(i.vertexAttribDivisor(_,A),I[_]=A)}function b(){let _=r.newAttributes,A=r.enabledAttributes;for(let $=0,O=A.length;$<O;$++)A[$]!==_[$]&&(i.disableVertexAttribArray($),A[$]=0)}function M(_,A,$,O,I,B,k){k===!0?i.vertexAttribIPointer(_,A,$,I,B):i.vertexAttribPointer(_,A,$,O,I,B)}function x(_,A,$,O){v();let I=O.attributes,B=$.getAttributes(),k=A.defaultAttributeValues;for(let X in B){let E=B[X];if(E.location>=0){let et=I[X];if(et===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(et=_.instanceColor)),et!==void 0){let ht=et.normalized,at=et.itemSize,St=t.get(et);if(St===void 0)continue;let Et=St.buffer,H=St.type,Q=St.bytesPerElement,At=H===i.INT||H===i.UNSIGNED_INT||et.gpuType===eu;if(et.isInterleavedBufferAttribute){let Y=et.data,pt=Y.stride,D=et.offset;if(Y.isInstancedInterleavedBuffer){for(let yt=0;yt<E.locationSize;yt++)m(E.location+yt,Y.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let yt=0;yt<E.locationSize;yt++)g(E.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let yt=0;yt<E.locationSize;yt++)M(E.location+yt,at/E.locationSize,H,ht,pt*Q,(D+at/E.locationSize*yt)*Q,At)}else{if(et.isInstancedBufferAttribute){for(let Y=0;Y<E.locationSize;Y++)m(E.location+Y,et.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Y=0;Y<E.locationSize;Y++)g(E.location+Y);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let Y=0;Y<E.locationSize;Y++)M(E.location+Y,at/E.locationSize,H,ht,at*Q,at/E.locationSize*Y*Q,At)}}else if(k!==void 0){let ht=k[X];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(E.location,ht);break;case 3:i.vertexAttrib3fv(E.location,ht);break;case 4:i.vertexAttrib4fv(E.location,ht);break;default:i.vertexAttrib1fv(E.location,ht)}}}}b()}function N(){C();for(let _ in n){let A=n[_];for(let $ in A){let O=A[$];for(let I in O)h(O[I].object),delete O[I];delete A[$]}delete n[_]}}function P(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let $ in A){let O=A[$];for(let I in O)h(O[I].object),delete O[I];delete A[$]}delete n[_.id]}function T(_){for(let A in n){let $=n[A];if($[_.id]===void 0)continue;let O=$[_.id];for(let I in O)h(O[I].object),delete O[I];delete $[_.id]}}function C(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function bx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Wi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==xs&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Qi&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=p>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:N,maxSamples:P}}function Sx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Vi,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,x=m.clippingState||null;l.value=x,x=h(p,u,M,d);for(let N=0;N!==M;++N)x[N]=e[N];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,x=d;M!==v;++M,x+=4)o.copy(f[M]).applyMatrix4(b,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Ex(i){let t=new WeakMap;function e(o,a){return a===zo?o.mapping=Gr:a===Nc&&(o.mapping=Wr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zo||a===Nc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ss=class extends el{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fr=4,vf=[.125,.215,.35,.446,.526,.582],er=20,mc=new ss,yf=new be,gc=null,xc=0,vc=0,yc=!1,Qs=(1+Math.sqrt(5))/2,Pr=1/Qs,_f=[new ct(-Qs,Pr,0),new ct(Qs,Pr,0),new ct(-Pr,0,Qs),new ct(Pr,0,Qs),new ct(0,Qs,-Pr),new ct(0,Qs,Pr),new ct(-1,1,-1),new ct(1,1,-1),new ct(-1,1,1),new ct(1,1,1)],Jr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gc,xc,vc),this._renderer.xr.enabled=yc,t.scissorTest=!1,Ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gr||t.mapping===Wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:jn,format:Wi,colorSpace:no,depthBuffer:!1},s=Mf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tx(r)),this._blurMaterial=Ax(r,t,e)}return s}_compileMaterial(t){let e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,mc)}_sceneToCubeUV(t,e,n,s){let a=new si(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(yf),h.toneMapping=Ci,h.autoClear=!1;let d=new Un({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1}),p=new Xe(new Rn,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(yf),v=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;Ua(s,b*M,m>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Gr||t.mapping===Wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ua(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_f[(s-r-1)%_f.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Xe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*er-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):er;g>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${er}`);let m=[],b=0;for(let T=0;T<er;++T){let C=T/v,w=Math.exp(-C*C/2);m.push(w),T===0?b+=w:T<g&&(b+=2*w)}for(let T=0;T<m.length;T++)m[T]=m[T]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let x=this._sizeLods[s],N=3*x*(s>M-Fr?s-M+Fr:0),P=4*(this._cubeSize-x);Ua(e,N,P,3*x,2*x),l.setRenderTarget(e),l.render(f,mc)}};function Tx(i){let t=[],e=[],n=[],s=i,r=i-Fr+1+vf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Fr?l=vf[o-i+Fr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,g=2,m=1,b=new Float32Array(v*p*d),M=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let P=0;P<d;P++){let T=P%3*2/3-1,C=P>2?0:-1,w=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];b.set(w,v*p*P),M.set(u,g*p*P);let _=[P,P,P,P,P,P];x.set(_,m*p*P)}let N=new je;N.setAttribute("position",new dn(b,v)),N.setAttribute("uv",new dn(M,g)),N.setAttribute("faceIndex",new dn(x,m)),t.push(N),s>Fr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mf(i,t,e){let n=new En(i,t,e);return n.texture.mapping=bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ua(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ax(i,t,e){let n=new Float32Array(er),s=new ct(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function bf(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function wf(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function hu(){return`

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
	`}function Rx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===zo||l===Nc,h=l===Gr||l===Wr;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Jr(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Jr(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Cx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Lo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let v=u.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let v=d[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let M=0,x=b.length;M<x;M+=3){let N=b[M+0],P=b[M+1],T=b[M+2];u.push(N,P,P,T,T,N)}}else if(p!==void 0){let b=p.array;v=p.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let N=M+0,P=M+1,T=M+2;u.push(N,P,P,T,T,N)}}else return;let g=new(vd(u)?$r:Yr)(u,1);g.version=v;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Ix(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function f(u,d,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,p);let m=0;for(let b=0;b<p;b++)m+=d[b]*v[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Dx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Lx(i,t,e){let n=new WeakMap,s=new bn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,N=1;x>t.maxTextureSize&&(N=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let P=new Float32Array(x*N*4*f),T=new Qa(P,x,N,f);T.type=Qi,T.needsUpdate=!0;let C=M*4;for(let _=0;_<f;_++){let A=g[_],$=m[_],O=b[_],I=x*N*4*_;for(let B=0;B<A.count;B++){let k=B*C;d===!0&&(s.fromBufferAttribute(A,B),P[I+k+0]=s.x,P[I+k+1]=s.y,P[I+k+2]=s.z,P[I+k+3]=0),p===!0&&(s.fromBufferAttribute($,B),P[I+k+4]=s.x,P[I+k+5]=s.y,P[I+k+6]=s.z,P[I+k+7]=0),v===!0&&(s.fromBufferAttribute(O,B),P[I+k+8]=s.x,P[I+k+9]=s.y,P[I+k+10]=s.z,P[I+k+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new Jt(x,N)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ux(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var il=class extends On{constructor(t,e,n,s,r,o,a,l,c,h=kr){if(h!==kr&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===kr&&(n=ir),n===void 0&&h===qr&&(n=Xr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_i,this.minFilter=l!==void 0?l:_i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bd=new On,Sf=new il(1,1),wd=new Qa,Sd=new dh,Ed=new nl,Ef=[],Tf=[],Af=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function io(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function kn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function zn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sl(i,t){let e=Tf[t];e===void 0&&(e=new Int32Array(t),Tf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2fv(this.addr,t),zn(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;i.uniform3fv(this.addr,t),zn(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4fv(this.addr,t),zn(e,t)}}function kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),zn(e,n)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;Rf.set(n),i.uniformMatrix3fv(this.addr,!1,Rf),zn(e,n)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),zn(e,n)}}function Vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2iv(this.addr,t),zn(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3iv(this.addr,t),zn(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4iv(this.addr,t),zn(e,t)}}function qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2uiv(this.addr,t),zn(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3uiv(this.addr,t),zn(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4uiv(this.addr,t),zn(e,t)}}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sf.compareFunction=gd,r=Sf):r=bd,e.setTexture2D(t||r,s)}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sd,s)}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ed,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wd,s)}function t1(i){switch(i){case 5126:return Nx;case 35664:return Fx;case 35665:return Bx;case 35666:return Ox;case 35674:return kx;case 35675:return zx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return $x;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Qx}}function e1(i,t){i.uniform1fv(this.addr,t)}function n1(i,t){let e=io(t,this.size,2);i.uniform2fv(this.addr,e)}function i1(i,t){let e=io(t,this.size,3);i.uniform3fv(this.addr,e)}function s1(i,t){let e=io(t,this.size,4);i.uniform4fv(this.addr,e)}function r1(i,t){let e=io(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function o1(i,t){let e=io(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function a1(i,t){let e=io(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l1(i,t){i.uniform1iv(this.addr,t)}function c1(i,t){i.uniform2iv(this.addr,t)}function h1(i,t){i.uniform3iv(this.addr,t)}function u1(i,t){i.uniform4iv(this.addr,t)}function f1(i,t){i.uniform1uiv(this.addr,t)}function d1(i,t){i.uniform2uiv(this.addr,t)}function p1(i,t){i.uniform3uiv(this.addr,t)}function m1(i,t){i.uniform4uiv(this.addr,t)}function g1(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bd,r[o])}function x1(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sd,r[o])}function v1(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ed,r[o])}function y1(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wd,r[o])}function _1(i){switch(i){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return d1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return y1}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t1(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_1(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_c=/(\w+)(\])?(\[|\.)?/g;function Pf(i,t){i.seq.push(t),i.map[t.id]=t}function M1(i,t,e){let n=i.name,s=n.length;for(_c.lastIndex=0;;){let r=_c.exec(n),o=_c.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pf(e,c===void 0?new gh(a,i,t):new xh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new vh(a),Pf(e,f)),e=f}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);M1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function If(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var b1=37297,w1=0;function S1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Df=new qe;function E1(i){en._getMatrix(Df,en.workingColorSpace,i);let t=`mat3( ${Df.elements.map(e=>e.toFixed(4))} )`;switch(en.getTransfer(i)){case wl:return[t,"LinearTransferOETF"];case an:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+S1(i.getShaderSource(t),o)}else return s}function T1(i,t){let e=E1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function A1(i,t){let e;switch(t){case Jh:e="Linear";break;case Kh:e="Reinhard";break;case jh:e="Cineon";break;case eo:e="ACESFilmic";break;case Qh:e="AgX";break;case tu:e="Neutral";break;case Xp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Na=new ct;function R1(){en.getLuminanceCoefficients(Na);let i=Na.x.toFixed(4),t=Na.y.toFixed(4),e=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function P1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function I1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Uo(i){return i!==""}function Uf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(D1,U1)}var L1=new Map;function U1(i,t){let e=Ye[t];if(e===void 0){let n=L1.get(t);if(n!==void 0)e=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yh(e)}var N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(N1,F1)}function F1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function B1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===id?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ds&&(t="SHADOWMAP_TYPE_VSM"),t}function O1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gr:case Wr:t="ENVMAP_TYPE_CUBE";break;case bl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function k1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Wr&&(t="ENVMAP_MODE_REFRACTION"),t}function z1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sd:t="ENVMAP_BLENDING_MULTIPLY";break;case Gp:t="ENVMAP_BLENDING_MIX";break;case Wp:t="ENVMAP_BLENDING_ADD";break}return t}function H1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function V1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=B1(e),c=O1(e),h=k1(e),f=z1(e),u=H1(e),d=C1(e),p=P1(r),v=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Uo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Uo).join(`
`),m.length>0&&(m+=`
`)):(g=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),m=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Ye.tonemapping_pars_fragment:"",e.toneMapping!==Ci?A1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,T1("linearToOutputTexel",e.outputColorSpace),R1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),o=yh(o),o=Uf(o,e),o=Nf(o,e),a=yh(a),a=Uf(a,e),a=Nf(a,e),o=Ff(o),a=Ff(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+g+o,x=b+m+a,N=If(s,s.VERTEX_SHADER,M),P=If(s,s.FRAGMENT_SHADER,x);s.attachShader(v,N),s.attachShader(v,P),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(A){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(N).trim(),I=s.getShaderInfoLog(P).trim(),B=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,N,P);else{let X=Lf(s,N,"vertex"),E=Lf(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+$+`
`+X+`
`+E)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(O===""||I==="")&&(k=!1);k&&(A.diagnostics={runnable:B,programLog:$,vertexShader:{log:O,prefix:g},fragmentShader:{log:I,prefix:m}})}s.deleteShader(N),s.deleteShader(P),C=new Hr(s,v),w=I1(s,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,b1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=N,this.fragmentShader=P,this}var G1=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=G1++,this.code=t,this.usedTimes=0}};function W1(i,t,e,n,s,r,o){let a=new Wo,l=new _h,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,_,A,$,O){let I=$.fog,B=O.geometry,k=w.isMeshStandardMaterial?$.environment:null,X=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),E=X&&X.mapping===bl?X.image.height:null,et=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ht=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,at=ht!==void 0?ht.length:0,St=0;B.morphAttributes.position!==void 0&&(St=1),B.morphAttributes.normal!==void 0&&(St=2),B.morphAttributes.color!==void 0&&(St=3);let Et,H,Q,At;if(et){let nn=ji[et];Et=nn.vertexShader,H=nn.fragmentShader}else Et=w.vertexShader,H=w.fragmentShader,l.update(w),Q=l.getVertexShaderID(w),At=l.getFragmentShaderID(w);let Y=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),D=O.isInstancedMesh===!0,yt=O.isBatchedMesh===!0,Ut=!!w.map,ut=!!w.matcap,mt=!!X,U=!!w.aoMap,Ht=!!w.lightMap,Tt=!!w.bumpMap,Xt=!!w.normalMap,Vt=!!w.displacementMap,wt=!!w.emissiveMap,kt=!!w.metalnessMap,R=!!w.roughnessMap,S=w.anisotropy>0,ft=w.clearcoat>0,J=w.dispersion>0,gt=w.iridescence>0,lt=w.sheen>0,Mt=w.transmission>0,It=S&&!!w.anisotropyMap,Wt=ft&&!!w.clearcoatMap,ie=ft&&!!w.clearcoatNormalMap,zt=ft&&!!w.clearcoatRoughnessMap,qt=gt&&!!w.iridescenceMap,ye=gt&&!!w.iridescenceThicknessMap,xe=lt&&!!w.sheenColorMap,se=lt&&!!w.sheenRoughnessMap,De=!!w.specularMap,Ee=!!w.specularColorMap,Ve=!!w.specularIntensityMap,dt=Mt&&!!w.transmissionMap,oe=Mt&&!!w.thicknessMap,Ot=!!w.gradientMap,Zt=!!w.alphaMap,de=w.alphaTest>0,he=!!w.alphaHash,Ge=!!w.extensions,pn=Ci;w.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(pn=i.toneMapping);let Vn={shaderID:et,shaderType:w.type,shaderName:w.name,vertexShader:Et,fragmentShader:H,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:At,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:yt,batchingColor:yt&&O._colorsTexture!==null,instancing:D,instancingColor:D&&O.instanceColor!==null,instancingMorph:D&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:no,alphaToCoverage:!!w.alphaToCoverage,map:Ut,matcap:ut,envMap:mt,envMapMode:mt&&X.mapping,envMapCubeUVHeight:E,aoMap:U,lightMap:Ht,bumpMap:Tt,normalMap:Xt,displacementMap:u&&Vt,emissiveMap:wt,normalMapObjectSpace:Xt&&w.normalMapType===$p,normalMapTangentSpace:Xt&&w.normalMapType===md,metalnessMap:kt,roughnessMap:R,anisotropy:S,anisotropyMap:It,clearcoat:ft,clearcoatMap:Wt,clearcoatNormalMap:ie,clearcoatRoughnessMap:zt,dispersion:J,iridescence:gt,iridescenceMap:qt,iridescenceThicknessMap:ye,sheen:lt,sheenColorMap:xe,sheenRoughnessMap:se,specularMap:De,specularColorMap:Ee,specularIntensityMap:Ve,transmission:Mt,transmissionMap:dt,thicknessMap:oe,gradientMap:Ot,opaque:w.transparent===!1&&w.blending===Or&&w.alphaToCoverage===!1,alphaMap:Zt,alphaTest:de,alphaHash:he,combine:w.combine,mapUv:Ut&&v(w.map.channel),aoMapUv:U&&v(w.aoMap.channel),lightMapUv:Ht&&v(w.lightMap.channel),bumpMapUv:Tt&&v(w.bumpMap.channel),normalMapUv:Xt&&v(w.normalMap.channel),displacementMapUv:Vt&&v(w.displacementMap.channel),emissiveMapUv:wt&&v(w.emissiveMap.channel),metalnessMapUv:kt&&v(w.metalnessMap.channel),roughnessMapUv:R&&v(w.roughnessMap.channel),anisotropyMapUv:It&&v(w.anisotropyMap.channel),clearcoatMapUv:Wt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:se&&v(w.sheenRoughnessMap.channel),specularMapUv:De&&v(w.specularMap.channel),specularColorMapUv:Ee&&v(w.specularColorMap.channel),specularIntensityMapUv:Ve&&v(w.specularIntensityMap.channel),transmissionMapUv:dt&&v(w.transmissionMap.channel),thicknessMapUv:oe&&v(w.thicknessMap.channel),alphaMapUv:Zt&&v(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Xt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(Ut||Zt),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:pt,skinning:O.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:St,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:pn,decodeVideoTexture:Ut&&w.map.isVideoTexture===!0&&en.getTransfer(w.map.colorSpace)===an,decodeVideoTextureEmissive:wt&&w.emissiveMap.isVideoTexture===!0&&en.getTransfer(w.emissiveMap.colorSpace)===an,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===fn,flipSided:w.side===ci,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ge&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&w.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Vn.vertexUv1s=c.has(1),Vn.vertexUv2s=c.has(2),Vn.vertexUv3s=c.has(3),c.clear(),Vn}function m(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)_.push(A),_.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(b(_,w),M(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function b(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function M(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let _=p[w.type],A;if(_){let $=ji[_];A=Vs.clone($.uniforms)}else A=w.uniforms;return A}function N(w,_){let A;for(let $=0,O=h.length;$<O;$++){let I=h[$];if(I.cacheKey===_){A=I,++A.usedTimes;break}}return A===void 0&&(A=new V1(i,_,w,r),h.push(A)),A}function P(w){if(--w.usedTimes===0){let _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:N,releaseProgram:P,releaseShaderCache:T,programs:h,dispose:C}}function X1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function q1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,p,v,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:v,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=v,m.group=g),t++,m}function a(f,u,d,p,v,g){let m=o(f,u,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,u,d,p,v,g){let m=o(f,u,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,u){e.length>1&&e.sort(f||q1),n.length>1&&n.sort(u||Of),s.length>1&&s.sort(u||Of)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Y1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new kf,i.set(n,[o])):s>=r.length?(o=new kf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ct,color:new be};break;case"SpotLight":e={position:new ct,direction:new ct,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ct,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ct,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return i[t.id]=e,e}}}function Z1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var J1=0;function K1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function j1(i){let t=new $1,e=Z1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ct);let s=new ct,r=new Ke,o=new Ke;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,b=0,M=0,x=0,N=0,P=0,T=0;c.sort(K1);for(let w=0,_=c.length;w<_;w++){let A=c[w],$=A.color,O=A.intensity,I=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=$.r*O,f+=$.g*O,u+=$.b*O;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],O);T++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let X=A.shadow,E=e.get(A);E.shadowIntensity=X.intensity,E.shadowBias=X.bias,E.shadowNormalBias=X.normalBias,E.shadowRadius=X.radius,E.shadowMapSize=X.mapSize,n.directionalShadow[d]=E,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=A.shadow.matrix,b++}n.directional[d]=k,d++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy($).multiplyScalar(O),k.distance=I,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[v]=k;let X=A.shadow;if(A.map&&(n.spotLightMap[N]=A.map,N++,X.updateMatrices(A),A.castShadow&&P++),n.spotLightMatrix[v]=X.matrix,A.castShadow){let E=e.get(A);E.shadowIntensity=X.intensity,E.shadowBias=X.bias,E.shadowNormalBias=X.normalBias,E.shadowRadius=X.radius,E.shadowMapSize=X.mapSize,n.spotShadow[v]=E,n.spotShadowMap[v]=B,x++}v++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy($).multiplyScalar(O),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=k,g++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let X=A.shadow,E=e.get(A);E.shadowIntensity=X.intensity,E.shadowBias=X.bias,E.shadowNormalBias=X.normalBias,E.shadowRadius=X.radius,E.shadowMapSize=X.mapSize,E.shadowCameraNear=X.camera.near,E.shadowCameraFar=X.camera.far,n.pointShadow[p]=E,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=A.shadow.matrix,M++}n.point[p]=k,p++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(O),k.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[m]=k,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==b||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==N||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+N-P,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=T,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=b,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=N,C.numLightProbes=T,n.version=J1++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function zf(i){let t=new j1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Q1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zf(i),t.set(s,[a])):r>=o.length?(a=new zf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xo=class extends Os{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bh=class extends Os{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`;function nv(i,t,e){let n=new sr,s=new Jt,r=new Jt,o=new bn,a=new Xo({depthPacking:lu}),l=new bh,c={},h=e.maxTextureSize,f={[Us]:ci,[ci]:Us,[fn]:fn},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:tv,fragmentShader:ev}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=id;let m=this.type;this.render=function(P,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;let w=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),$=i.state;$.setBlending(ts),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let O=m!==ds&&this.type===ds,I=m===ds&&this.type!==ds;for(let B=0,k=P.length;B<k;B++){let X=P[B],E=X.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let et=E.getFrameExtents();if(s.multiply(et),r.copy(E.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,E.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,E.mapSize.y=r.y)),E.map===null||O===!0||I===!0){let at=this.type!==ds?{minFilter:_i,magFilter:_i}:{};E.map!==null&&E.map.dispose(),E.map=new En(s.x,s.y,at),E.map.texture.name=X.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();let ht=E.getViewportCount();for(let at=0;at<ht;at++){let St=E.getViewport(at);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),$.viewport(o),E.updateMatrices(X,at),n=E.getFrustum(),x(T,C,E.camera,X,this.type)}E.isPointLightShadow!==!0&&this.type===ds&&b(E,C),E.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,_,A)};function b(P,T){let C=t.update(v);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new En(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(T,null,C,u,v,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(T,null,C,d,v,null)}function M(P,T,C,w){let _=null,A=C.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(A!==void 0)_=A;else if(_=C.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let $=_.uuid,O=T.uuid,I=c[$];I===void 0&&(I={},c[$]=I);let B=I[O];B===void 0&&(B=_.clone(),I[O]=B,T.addEventListener("dispose",N)),_=B}if(_.visible=T.visible,_.wireframe=T.wireframe,w===ds?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:f[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let $=i.properties.get(_);$.light=C}return _}function x(P,T,C,w,_){if(P.visible===!1)return;if(P.layers.test(T.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&_===ds)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,P.matrixWorld);let O=t.update(P),I=P.material;if(Array.isArray(I)){let B=O.groups;for(let k=0,X=B.length;k<X;k++){let E=B[k],et=I[E.materialIndex];if(et&&et.visible){let ht=M(P,et,w,_);P.onBeforeShadow(i,P,T,C,O,ht,E),i.renderBufferDirect(C,null,O,ht,P,E),P.onAfterShadow(i,P,T,C,O,ht,E)}}}else if(I.visible){let B=M(P,I,w,_);P.onBeforeShadow(i,P,T,C,O,B,null),i.renderBufferDirect(C,null,O,B,P,null),P.onAfterShadow(i,P,T,C,O,B,null)}}let $=P.children;for(let O=0,I=$.length;O<I;O++)x($[O],T,C,w,_)}function N(P){P.target.removeEventListener("dispose",N);for(let C in c){let w=c[C],_=P.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var iv={[Rc]:Cc,[Pc]:Lc,[Ic]:Uc,[Vr]:Dc,[Cc]:Rc,[Lc]:Pc,[Uc]:Ic,[Dc]:Vr};function sv(i,t){function e(){let dt=!1,oe=new bn,Ot=null,Zt=new bn(0,0,0,0);return{setMask:function(de){Ot!==de&&!dt&&(i.colorMask(de,de,de,de),Ot=de)},setLocked:function(de){dt=de},setClear:function(de,he,Ge,pn,Vn){Vn===!0&&(de*=pn,he*=pn,Ge*=pn),oe.set(de,he,Ge,pn),Zt.equals(oe)===!1&&(i.clearColor(de,he,Ge,pn),Zt.copy(oe))},reset:function(){dt=!1,Ot=null,Zt.set(-1,0,0,0)}}}function n(){let dt=!1,oe=!1,Ot=null,Zt=null,de=null;return{setReversed:function(he){if(oe!==he){let Ge=t.get("EXT_clip_control");oe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let pn=de;de=null,this.setClear(pn)}oe=he},getReversed:function(){return oe},setTest:function(he){he?Y(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(he){Ot!==he&&!dt&&(i.depthMask(he),Ot=he)},setFunc:function(he){if(oe&&(he=iv[he]),Zt!==he){switch(he){case Rc:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case Ic:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Lc:i.depthFunc(i.GREATER);break;case Uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Zt=he}},setLocked:function(he){dt=he},setClear:function(he){de!==he&&(oe&&(he=1-he),i.clearDepth(he),de=he)},reset:function(){dt=!1,Ot=null,Zt=null,de=null,oe=!1}}}function s(){let dt=!1,oe=null,Ot=null,Zt=null,de=null,he=null,Ge=null,pn=null,Vn=null;return{setTest:function(nn){dt||(nn?Y(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(nn){oe!==nn&&!dt&&(i.stencilMask(nn),oe=nn)},setFunc:function(nn,$n,wi){(Ot!==nn||Zt!==$n||de!==wi)&&(i.stencilFunc(nn,$n,wi),Ot=nn,Zt=$n,de=wi)},setOp:function(nn,$n,wi){(he!==nn||Ge!==$n||pn!==wi)&&(i.stencilOp(nn,$n,wi),he=nn,Ge=$n,pn=wi)},setLocked:function(nn){dt=nn},setClear:function(nn){Vn!==nn&&(i.clearStencil(nn),Vn=nn)},reset:function(){dt=!1,oe=null,Ot=null,Zt=null,de=null,he=null,Ge=null,pn=null,Vn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,b=null,M=null,x=null,N=null,P=null,T=new be(0,0,0),C=0,w=!1,_=null,A=null,$=null,O=null,I=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(E)[1]),k=X>=1):E.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),k=X>=2);let et=null,ht={},at=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),Et=new bn().fromArray(at),H=new bn().fromArray(St);function Q(dt,oe,Ot,Zt){let de=new Uint8Array(4),he=i.createTexture();i.bindTexture(dt,he),i.texParameteri(dt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(dt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<Ot;Ge++)dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Zt,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(oe+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return he}let At={};At[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Vr),Tt(!1),Xt(Vu),Y(i.CULL_FACE),U(ts);function Y(dt){h[dt]!==!0&&(i.enable(dt),h[dt]=!0)}function pt(dt){h[dt]!==!1&&(i.disable(dt),h[dt]=!1)}function D(dt,oe){return f[dt]!==oe?(i.bindFramebuffer(dt,oe),f[dt]=oe,dt===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=oe),dt===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function yt(dt,oe){let Ot=d,Zt=!1;if(dt){Ot=u.get(oe),Ot===void 0&&(Ot=[],u.set(oe,Ot));let de=dt.textures;if(Ot.length!==de.length||Ot[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ge=de.length;he<Ge;he++)Ot[he]=i.COLOR_ATTACHMENT0+he;Ot.length=de.length,Zt=!0}}else Ot[0]!==i.BACK&&(Ot[0]=i.BACK,Zt=!0);Zt&&i.drawBuffers(Ot)}function Ut(dt){return p!==dt?(i.useProgram(dt),p=dt,!0):!1}let ut={[tr]:i.FUNC_ADD,[Tp]:i.FUNC_SUBTRACT,[Ap]:i.FUNC_REVERSE_SUBTRACT};ut[Rp]=i.MIN,ut[Cp]=i.MAX;let mt={[Pp]:i.ZERO,[Ip]:i.ONE,[Dp]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[Op]:i.SRC_ALPHA_SATURATE,[Fp]:i.DST_COLOR,[Up]:i.DST_ALPHA,[Lp]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[Bp]:i.ONE_MINUS_DST_COLOR,[Np]:i.ONE_MINUS_DST_ALPHA,[kp]:i.CONSTANT_COLOR,[zp]:i.ONE_MINUS_CONSTANT_COLOR,[Hp]:i.CONSTANT_ALPHA,[Vp]:i.ONE_MINUS_CONSTANT_ALPHA};function U(dt,oe,Ot,Zt,de,he,Ge,pn,Vn,nn){if(dt===ts){v===!0&&(pt(i.BLEND),v=!1);return}if(v===!1&&(Y(i.BLEND),v=!0),dt!==Ep){if(dt!==g||nn!==w){if((m!==tr||x!==tr)&&(i.blendEquation(i.FUNC_ADD),m=tr,x=tr),nn)switch(dt){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",dt);break}else switch(dt){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",dt);break}b=null,M=null,N=null,P=null,T.set(0,0,0),C=0,g=dt,w=nn}return}de=de||oe,he=he||Ot,Ge=Ge||Zt,(oe!==m||de!==x)&&(i.blendEquationSeparate(ut[oe],ut[de]),m=oe,x=de),(Ot!==b||Zt!==M||he!==N||Ge!==P)&&(i.blendFuncSeparate(mt[Ot],mt[Zt],mt[he],mt[Ge]),b=Ot,M=Zt,N=he,P=Ge),(pn.equals(T)===!1||Vn!==C)&&(i.blendColor(pn.r,pn.g,pn.b,Vn),T.copy(pn),C=Vn),g=dt,w=!1}function Ht(dt,oe){dt.side===fn?pt(i.CULL_FACE):Y(i.CULL_FACE);let Ot=dt.side===ci;oe&&(Ot=!Ot),Tt(Ot),dt.blending===Or&&dt.transparent===!1?U(ts):U(dt.blending,dt.blendEquation,dt.blendSrc,dt.blendDst,dt.blendEquationAlpha,dt.blendSrcAlpha,dt.blendDstAlpha,dt.blendColor,dt.blendAlpha,dt.premultipliedAlpha),o.setFunc(dt.depthFunc),o.setTest(dt.depthTest),o.setMask(dt.depthWrite),r.setMask(dt.colorWrite);let Zt=dt.stencilWrite;a.setTest(Zt),Zt&&(a.setMask(dt.stencilWriteMask),a.setFunc(dt.stencilFunc,dt.stencilRef,dt.stencilFuncMask),a.setOp(dt.stencilFail,dt.stencilZFail,dt.stencilZPass)),wt(dt.polygonOffset,dt.polygonOffsetFactor,dt.polygonOffsetUnits),dt.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(dt){_!==dt&&(dt?i.frontFace(i.CW):i.frontFace(i.CCW),_=dt)}function Xt(dt){dt!==wp?(Y(i.CULL_FACE),dt!==A&&(dt===Vu?i.cullFace(i.BACK):dt===Sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),A=dt}function Vt(dt){dt!==$&&(k&&i.lineWidth(dt),$=dt)}function wt(dt,oe,Ot){dt?(Y(i.POLYGON_OFFSET_FILL),(O!==oe||I!==Ot)&&(i.polygonOffset(oe,Ot),O=oe,I=Ot)):pt(i.POLYGON_OFFSET_FILL)}function kt(dt){dt?Y(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function R(dt){dt===void 0&&(dt=i.TEXTURE0+B-1),et!==dt&&(i.activeTexture(dt),et=dt)}function S(dt,oe,Ot){Ot===void 0&&(et===null?Ot=i.TEXTURE0+B-1:Ot=et);let Zt=ht[Ot];Zt===void 0&&(Zt={type:void 0,texture:void 0},ht[Ot]=Zt),(Zt.type!==dt||Zt.texture!==oe)&&(et!==Ot&&(i.activeTexture(Ot),et=Ot),i.bindTexture(dt,oe||At[dt]),Zt.type=dt,Zt.texture=oe)}function ft(){let dt=ht[et];dt!==void 0&&dt.type!==void 0&&(i.bindTexture(dt.type,null),dt.type=void 0,dt.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function gt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function It(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function Wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function zt(){try{i.texStorage3D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function qt(){try{i.texImage2D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function ye(){try{i.texImage3D.apply(i,arguments)}catch(dt){console.error("THREE.WebGLState:",dt)}}function xe(dt){Et.equals(dt)===!1&&(i.scissor(dt.x,dt.y,dt.z,dt.w),Et.copy(dt))}function se(dt){H.equals(dt)===!1&&(i.viewport(dt.x,dt.y,dt.z,dt.w),H.copy(dt))}function De(dt,oe){let Ot=c.get(oe);Ot===void 0&&(Ot=new WeakMap,c.set(oe,Ot));let Zt=Ot.get(dt);Zt===void 0&&(Zt=i.getUniformBlockIndex(oe,dt.name),Ot.set(dt,Zt))}function Ee(dt,oe){let Zt=c.get(oe).get(dt);l.get(oe)!==Zt&&(i.uniformBlockBinding(oe,Zt,dt.__bindingPointIndex),l.set(oe,Zt))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,ht={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,b=null,M=null,x=null,N=null,P=null,T=new be(0,0,0),C=0,w=!1,_=null,A=null,$=null,O=null,I=null,Et.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:pt,bindFramebuffer:D,drawBuffers:yt,useProgram:Ut,setBlending:U,setMaterial:Ht,setFlipSided:Tt,setCullFace:Xt,setLineWidth:Vt,setPolygonOffset:wt,setScissorTest:kt,activeTexture:R,bindTexture:S,unbindTexture:ft,compressedTexImage2D:J,compressedTexImage3D:gt,texImage2D:qt,texImage3D:ye,updateUBOMapping:De,uniformBlockBinding:Ee,texStorage2D:ie,texStorage3D:zt,texSubImage2D:lt,texSubImage3D:Mt,compressedTexSubImage2D:It,compressedTexSubImage3D:Wt,scissor:xe,viewport:se,reset:Ve}}function Hf(i,t,e,n){let s=rv(n);switch(e){case cd:return i*t;case ud:return i*t;case fd:return i*t*2;case su:return i*t/s.components*s.byteLength;case ru:return i*t/s.components*s.byteLength;case dd:return i*t*2/s.components*s.byteLength;case ou:return i*t*2/s.components*s.byteLength;case hd:return i*t*3/s.components*s.byteLength;case Wi:return i*t*4/s.components*s.byteLength;case au:return i*t*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:case zc:return Math.max(i,16)*Math.max(t,8)/4;case Bc:case kc:return Math.max(i,8)*Math.max(t,8)/2;case Hc:case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Za:case sh:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pd:case oh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ah:case lh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rv(i){switch(i){case xs:case od:return{byteLength:1,components:1};case Ho:case ad:case jn:return{byteLength:2,components:1};case nu:case iu:return{byteLength:2,components:4};case ir:case eu:case Qi:return{byteLength:4,components:1};case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ov(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return d?new OffscreenCanvas(R,S):Go("canvas")}function v(R,S,ft){let J=1,gt=kt(R);if((gt.width>ft||gt.height>ft)&&(J=ft/Math.max(gt.width,gt.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let lt=Math.floor(J*gt.width),Mt=Math.floor(J*gt.height);f===void 0&&(f=p(lt,Mt));let It=S?p(lt,Mt):f;return It.width=lt,It.height=Mt,It.getContext("2d").drawImage(R,0,0,lt,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+lt+"x"+Mt+")."),It}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,S,ft,J,gt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let lt=S;if(S===i.RED&&(ft===i.FLOAT&&(lt=i.R32F),ft===i.HALF_FLOAT&&(lt=i.R16F),ft===i.UNSIGNED_BYTE&&(lt=i.R8)),S===i.RED_INTEGER&&(ft===i.UNSIGNED_BYTE&&(lt=i.R8UI),ft===i.UNSIGNED_SHORT&&(lt=i.R16UI),ft===i.UNSIGNED_INT&&(lt=i.R32UI),ft===i.BYTE&&(lt=i.R8I),ft===i.SHORT&&(lt=i.R16I),ft===i.INT&&(lt=i.R32I)),S===i.RG&&(ft===i.FLOAT&&(lt=i.RG32F),ft===i.HALF_FLOAT&&(lt=i.RG16F),ft===i.UNSIGNED_BYTE&&(lt=i.RG8)),S===i.RG_INTEGER&&(ft===i.UNSIGNED_BYTE&&(lt=i.RG8UI),ft===i.UNSIGNED_SHORT&&(lt=i.RG16UI),ft===i.UNSIGNED_INT&&(lt=i.RG32UI),ft===i.BYTE&&(lt=i.RG8I),ft===i.SHORT&&(lt=i.RG16I),ft===i.INT&&(lt=i.RG32I)),S===i.RGB_INTEGER&&(ft===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),ft===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),ft===i.UNSIGNED_INT&&(lt=i.RGB32UI),ft===i.BYTE&&(lt=i.RGB8I),ft===i.SHORT&&(lt=i.RGB16I),ft===i.INT&&(lt=i.RGB32I)),S===i.RGBA_INTEGER&&(ft===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),ft===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),ft===i.UNSIGNED_INT&&(lt=i.RGBA32UI),ft===i.BYTE&&(lt=i.RGBA8I),ft===i.SHORT&&(lt=i.RGBA16I),ft===i.INT&&(lt=i.RGBA32I)),S===i.RGB&&ft===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),S===i.RGBA){let Mt=gt?wl:en.getTransfer(J);ft===i.FLOAT&&(lt=i.RGBA32F),ft===i.HALF_FLOAT&&(lt=i.RGBA16F),ft===i.UNSIGNED_BYTE&&(lt=Mt===an?i.SRGB8_ALPHA8:i.RGBA8),ft===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),ft===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(R,S){let ft;return R?S===null||S===ir||S===Xr?ft=i.DEPTH24_STENCIL8:S===Qi?ft=i.DEPTH32F_STENCIL8:S===Ho&&(ft=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ir||S===Xr?ft=i.DEPTH_COMPONENT24:S===Qi?ft=i.DEPTH_COMPONENT32F:S===Ho&&(ft=i.DEPTH_COMPONENT16),ft}function N(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==_i&&R.minFilter!==Ri?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){let S=R.target;S.removeEventListener("dispose",P),C(S),S.isVideoTexture&&h.delete(S)}function T(R){let S=R.target;S.removeEventListener("dispose",T),_(S)}function C(R){let S=n.get(R);if(S.__webglInit===void 0)return;let ft=R.source,J=u.get(ft);if(J){let gt=J[S.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&w(R),Object.keys(J).length===0&&u.delete(ft)}n.remove(R)}function w(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let ft=R.source,J=u.get(ft);delete J[S.__cacheKey],o.memory.textures--}function _(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let gt=0;gt<S.__webglFramebuffer[J].length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[J][gt]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ft=R.textures;for(let J=0,gt=ft.length;J<gt;J++){let lt=n.get(ft[J]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(ft[J])}n.remove(R)}let A=0;function $(){A=0}function O(){let R=A;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),A+=1,R}function I(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function B(R,S){let ft=n.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.version>0&&ft.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(ft,R,S);return}}e.bindTexture(i.TEXTURE_2D,ft.__webglTexture,i.TEXTURE0+S)}function k(R,S){let ft=n.get(R);if(R.version>0&&ft.__version!==R.version){H(ft,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,ft.__webglTexture,i.TEXTURE0+S)}function X(R,S){let ft=n.get(R);if(R.version>0&&ft.__version!==R.version){H(ft,R,S);return}e.bindTexture(i.TEXTURE_3D,ft.__webglTexture,i.TEXTURE0+S)}function E(R,S){let ft=n.get(R);if(R.version>0&&ft.__version!==R.version){Q(ft,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture,i.TEXTURE0+S)}let et={[Fs]:i.REPEAT,[nr]:i.CLAMP_TO_EDGE,[Fc]:i.MIRRORED_REPEAT},ht={[_i]:i.NEAREST,[qp]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[Ri]:i.LINEAR,[Yl]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},at={[Zp]:i.NEVER,[e0]:i.ALWAYS,[Jp]:i.LESS,[gd]:i.LEQUAL,[Kp]:i.EQUAL,[t0]:i.GEQUAL,[jp]:i.GREATER,[Qp]:i.NOTEQUAL};function St(R,S){if(S.type===Qi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ri||S.magFilter===Yl||S.magFilter===ma||S.magFilter===ps||S.minFilter===Ri||S.minFilter===Yl||S.minFilter===ma||S.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,et[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,et[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,et[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ht[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ht[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_i||S.minFilter!==ma&&S.minFilter!==ps||S.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Et(R,S){let ft=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",P));let J=S.source,gt=u.get(J);gt===void 0&&(gt={},u.set(J,gt));let lt=I(S);if(lt!==R.__cacheKey){gt[lt]===void 0&&(gt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ft=!0),gt[lt].usedTimes++;let Mt=gt[R.__cacheKey];Mt!==void 0&&(gt[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&w(S)),R.__cacheKey=lt,R.__webglTexture=gt[lt].texture}return ft}function H(R,S,ft){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let gt=Et(R,S),lt=S.source;e.bindTexture(J,R.__webglTexture,i.TEXTURE0+ft);let Mt=n.get(lt);if(lt.version!==Mt.__version||gt===!0){e.activeTexture(i.TEXTURE0+ft);let It=en.getPrimaries(en.workingColorSpace),Wt=S.colorSpace===Is?null:en.getPrimaries(S.colorSpace),ie=S.colorSpace===Is||It===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let zt=v(S.image,!1,s.maxTextureSize);zt=wt(S,zt);let qt=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),xe=M(S.internalFormat,qt,ye,S.colorSpace,S.isVideoTexture);St(J,S);let se,De=S.mipmaps,Ee=S.isVideoTexture!==!0,Ve=Mt.__version===void 0||gt===!0,dt=lt.dataReady,oe=N(S,zt);if(S.isDepthTexture)xe=x(S.format===qr,S.type),Ve&&(Ee?e.texStorage2D(i.TEXTURE_2D,1,xe,zt.width,zt.height):e.texImage2D(i.TEXTURE_2D,0,xe,zt.width,zt.height,0,qt,ye,null));else if(S.isDataTexture)if(De.length>0){Ee&&Ve&&e.texStorage2D(i.TEXTURE_2D,oe,xe,De[0].width,De[0].height);for(let Ot=0,Zt=De.length;Ot<Zt;Ot++)se=De[Ot],Ee?dt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,se.width,se.height,qt,ye,se.data):e.texImage2D(i.TEXTURE_2D,Ot,xe,se.width,se.height,0,qt,ye,se.data);S.generateMipmaps=!1}else Ee?(Ve&&e.texStorage2D(i.TEXTURE_2D,oe,xe,zt.width,zt.height),dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt.width,zt.height,qt,ye,zt.data)):e.texImage2D(i.TEXTURE_2D,0,xe,zt.width,zt.height,0,qt,ye,zt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ee&&Ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,xe,De[0].width,De[0].height,zt.depth);for(let Ot=0,Zt=De.length;Ot<Zt;Ot++)if(se=De[Ot],S.format!==Wi)if(qt!==null)if(Ee){if(dt)if(S.layerUpdates.size>0){let de=Hf(se.width,se.height,S.format,S.type);for(let he of S.layerUpdates){let Ge=se.data.subarray(he*de/se.data.BYTES_PER_ELEMENT,(he+1)*de/se.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,he,se.width,se.height,1,qt,Ge)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,se.width,se.height,zt.depth,qt,se.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ot,xe,se.width,se.height,zt.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,se.width,se.height,zt.depth,qt,ye,se.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ot,xe,se.width,se.height,zt.depth,0,qt,ye,se.data)}else{Ee&&Ve&&e.texStorage2D(i.TEXTURE_2D,oe,xe,De[0].width,De[0].height);for(let Ot=0,Zt=De.length;Ot<Zt;Ot++)se=De[Ot],S.format!==Wi?qt!==null?Ee?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ot,0,0,se.width,se.height,qt,se.data):e.compressedTexImage2D(i.TEXTURE_2D,Ot,xe,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?dt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,se.width,se.height,qt,ye,se.data):e.texImage2D(i.TEXTURE_2D,Ot,xe,se.width,se.height,0,qt,ye,se.data)}else if(S.isDataArrayTexture)if(Ee){if(Ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,xe,zt.width,zt.height,zt.depth),dt)if(S.layerUpdates.size>0){let Ot=Hf(zt.width,zt.height,S.format,S.type);for(let Zt of S.layerUpdates){let de=zt.data.subarray(Zt*Ot/zt.data.BYTES_PER_ELEMENT,(Zt+1)*Ot/zt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,zt.width,zt.height,1,qt,ye,de)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,zt.width,zt.height,zt.depth,qt,ye,zt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,zt.width,zt.height,zt.depth,0,qt,ye,zt.data);else if(S.isData3DTexture)Ee?(Ve&&e.texStorage3D(i.TEXTURE_3D,oe,xe,zt.width,zt.height,zt.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,zt.width,zt.height,zt.depth,qt,ye,zt.data)):e.texImage3D(i.TEXTURE_3D,0,xe,zt.width,zt.height,zt.depth,0,qt,ye,zt.data);else if(S.isFramebufferTexture){if(Ve)if(Ee)e.texStorage2D(i.TEXTURE_2D,oe,xe,zt.width,zt.height);else{let Ot=zt.width,Zt=zt.height;for(let de=0;de<oe;de++)e.texImage2D(i.TEXTURE_2D,de,xe,Ot,Zt,0,qt,ye,null),Ot>>=1,Zt>>=1}}else if(De.length>0){if(Ee&&Ve){let Ot=kt(De[0]);e.texStorage2D(i.TEXTURE_2D,oe,xe,Ot.width,Ot.height)}for(let Ot=0,Zt=De.length;Ot<Zt;Ot++)se=De[Ot],Ee?dt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,qt,ye,se):e.texImage2D(i.TEXTURE_2D,Ot,xe,qt,ye,se);S.generateMipmaps=!1}else if(Ee){if(Ve){let Ot=kt(zt);e.texStorage2D(i.TEXTURE_2D,oe,xe,Ot.width,Ot.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,ye,zt)}else e.texImage2D(i.TEXTURE_2D,0,xe,qt,ye,zt);g(S)&&m(J),Mt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Q(R,S,ft){if(S.image.length!==6)return;let J=Et(R,S),gt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+ft);let lt=n.get(gt);if(gt.version!==lt.__version||J===!0){e.activeTexture(i.TEXTURE0+ft);let Mt=en.getPrimaries(en.workingColorSpace),It=S.colorSpace===Is?null:en.getPrimaries(S.colorSpace),Wt=S.colorSpace===Is||Mt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let ie=S.isCompressedTexture||S.image[0].isCompressedTexture,zt=S.image[0]&&S.image[0].isDataTexture,qt=[];for(let Zt=0;Zt<6;Zt++)!ie&&!zt?qt[Zt]=v(S.image[Zt],!0,s.maxCubemapSize):qt[Zt]=zt?S.image[Zt].image:S.image[Zt],qt[Zt]=wt(S,qt[Zt]);let ye=qt[0],xe=r.convert(S.format,S.colorSpace),se=r.convert(S.type),De=M(S.internalFormat,xe,se,S.colorSpace),Ee=S.isVideoTexture!==!0,Ve=lt.__version===void 0||J===!0,dt=gt.dataReady,oe=N(S,ye);St(i.TEXTURE_CUBE_MAP,S);let Ot;if(ie){Ee&&Ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,De,ye.width,ye.height);for(let Zt=0;Zt<6;Zt++){Ot=qt[Zt].mipmaps;for(let de=0;de<Ot.length;de++){let he=Ot[de];S.format!==Wi?xe!==null?Ee?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,de,0,0,he.width,he.height,xe,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,de,De,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,de,0,0,he.width,he.height,xe,se,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,de,De,he.width,he.height,0,xe,se,he.data)}}}else{if(Ot=S.mipmaps,Ee&&Ve){Ot.length>0&&oe++;let Zt=kt(qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,De,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(zt){Ee?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,qt[Zt].width,qt[Zt].height,xe,se,qt[Zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,De,qt[Zt].width,qt[Zt].height,0,xe,se,qt[Zt].data);for(let de=0;de<Ot.length;de++){let Ge=Ot[de].image[Zt].image;Ee?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,de+1,0,0,Ge.width,Ge.height,xe,se,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,de+1,De,Ge.width,Ge.height,0,xe,se,Ge.data)}}else{Ee?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,xe,se,qt[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,De,xe,se,qt[Zt]);for(let de=0;de<Ot.length;de++){let he=Ot[de];Ee?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,de+1,0,0,xe,se,he.image[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,de+1,De,xe,se,he.image[Zt])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),lt.__version=gt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function At(R,S,ft,J,gt,lt){let Mt=r.convert(ft.format,ft.colorSpace),It=r.convert(ft.type),Wt=M(ft.internalFormat,Mt,It,ft.colorSpace),ie=n.get(S),zt=n.get(ft);if(zt.__renderTarget=S,!ie.__hasExternalTextures){let qt=Math.max(1,S.width>>lt),ye=Math.max(1,S.height>>lt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,lt,Wt,qt,ye,S.depth,0,Mt,It,null):e.texImage2D(gt,lt,Wt,qt,ye,0,Mt,It,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Xt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,gt,zt.__webglTexture,0,Tt(S)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,gt,zt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(R,S,ft){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let J=S.depthTexture,gt=J&&J.isDepthTexture?J.type:null,lt=x(S.stencilBuffer,gt),Mt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=Tt(S);Xt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,lt,S.width,S.height):ft?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,lt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{let J=S.textures;for(let gt=0;gt<J.length;gt++){let lt=J[gt],Mt=r.convert(lt.format,lt.colorSpace),It=r.convert(lt.type),Wt=M(lt.internalFormat,Mt,It,lt.colorSpace),ie=Tt(S);ft&&Xt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Wt,S.width,S.height):Xt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,Wt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let gt=J.__webglTexture,lt=Tt(S);if(S.depthTexture.format===kr)Xt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(S.depthTexture.format===qr)Xt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function D(R){let S=n.get(R),ft=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let gt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",gt)};J.addEventListener("dispose",gt),S.__depthDisposeCallback=gt}S.__boundDepthTexture=J}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(ft)throw new Error("target.depthTexture not supported in Cube render targets");pt(S.__webglFramebuffer,R)}else if(ft){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),Y(S.__webglDepthbuffer[J],R,!1);else{let gt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Y(S.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(R,S,ft){let J=n.get(R);S!==void 0&&At(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ft!==void 0&&D(R)}function Ut(R){let S=R.texture,ft=n.get(R),J=n.get(S);R.addEventListener("dispose",T);let gt=R.textures,lt=R.isWebGLCubeRenderTarget===!0,Mt=gt.length>1;if(Mt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,o.memory.textures++),lt){ft.__webglFramebuffer=[];for(let It=0;It<6;It++)if(S.mipmaps&&S.mipmaps.length>0){ft.__webglFramebuffer[It]=[];for(let Wt=0;Wt<S.mipmaps.length;Wt++)ft.__webglFramebuffer[It][Wt]=i.createFramebuffer()}else ft.__webglFramebuffer[It]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){ft.__webglFramebuffer=[];for(let It=0;It<S.mipmaps.length;It++)ft.__webglFramebuffer[It]=i.createFramebuffer()}else ft.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let It=0,Wt=gt.length;It<Wt;It++){let ie=n.get(gt[It]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Xt(R)===!1){ft.__webglMultisampledFramebuffer=i.createFramebuffer(),ft.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer);for(let It=0;It<gt.length;It++){let Wt=gt[It];ft.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ft.__webglColorRenderbuffer[It]);let ie=r.convert(Wt.format,Wt.colorSpace),zt=r.convert(Wt.type),qt=M(Wt.internalFormat,ie,zt,Wt.colorSpace,R.isXRRenderTarget===!0),ye=Tt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,qt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,ft.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(ft.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(ft.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),St(i.TEXTURE_CUBE_MAP,S);for(let It=0;It<6;It++)if(S.mipmaps&&S.mipmaps.length>0)for(let Wt=0;Wt<S.mipmaps.length;Wt++)At(ft.__webglFramebuffer[It][Wt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Wt);else At(ft.__webglFramebuffer[It],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let It=0,Wt=gt.length;It<Wt;It++){let ie=gt[It],zt=n.get(ie);e.bindTexture(i.TEXTURE_2D,zt.__webglTexture),St(i.TEXTURE_2D,ie),At(ft.__webglFramebuffer,R,ie,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,0),g(ie)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let It=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(It=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,J.__webglTexture),St(It,S),S.mipmaps&&S.mipmaps.length>0)for(let Wt=0;Wt<S.mipmaps.length;Wt++)At(ft.__webglFramebuffer[Wt],R,S,i.COLOR_ATTACHMENT0,It,Wt);else At(ft.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,It,0);g(S)&&m(It),e.unbindTexture()}R.depthBuffer&&D(R)}function ut(R){let S=R.textures;for(let ft=0,J=S.length;ft<J;ft++){let gt=S[ft];if(g(gt)){let lt=b(R),Mt=n.get(gt).__webglTexture;e.bindTexture(lt,Mt),m(lt),e.unbindTexture()}}}let mt=[],U=[];function Ht(R){if(R.samples>0){if(Xt(R)===!1){let S=R.textures,ft=R.width,J=R.height,gt=i.COLOR_BUFFER_BIT,lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),It=S.length>1;if(It)for(let Wt=0;Wt<S.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Wt=0;Wt<S.length;Wt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),It){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Wt]);let ie=n.get(S[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,ft,J,0,0,ft,J,gt,i.NEAREST),l===!0&&(mt.length=0,U.length=0,mt.push(i.COLOR_ATTACHMENT0+Wt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(mt.push(lt),U.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let Wt=0;Wt<S.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Wt]);let ie=n.get(S[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Tt(R){return Math.min(s.maxSamples,R.samples)}function Xt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Vt(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function wt(R,S){let ft=R.colorSpace,J=R.format,gt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||ft!==no&&ft!==Is&&(en.getTransfer(ft)===an?(J!==Wi||gt!==xs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ft)),S}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=$,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=X,this.setTextureCube=E,this.rebindTextures=yt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=D,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Xt}function av(i,t){function e(n,s=Is){let r,o=en.getTransfer(s);if(n===xs)return i.UNSIGNED_BYTE;if(n===nu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===iu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.BYTE;if(n===ad)return i.SHORT;if(n===Ho)return i.UNSIGNED_SHORT;if(n===eu)return i.INT;if(n===ir)return i.UNSIGNED_INT;if(n===Qi)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===cd)return i.ALPHA;if(n===hd)return i.RGB;if(n===Wi)return i.RGBA;if(n===ud)return i.LUMINANCE;if(n===fd)return i.LUMINANCE_ALPHA;if(n===kr)return i.DEPTH_COMPONENT;if(n===qr)return i.DEPTH_STENCIL;if(n===su)return i.RED;if(n===ru)return i.RED_INTEGER;if(n===dd)return i.RG;if(n===ou)return i.RG_INTEGER;if(n===au)return i.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===$a)if(o===an)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===Oc||n===kc||n===zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Vc||n===Gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Vc)return o===an?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===Jc||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zc)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===th)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ih)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Za||n===sh||n===rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Za)return o===an?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pd||n===oh||n===ah||n===lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ah)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wh=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},yn=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lv={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new On,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:cv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends Bs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=new Sh,g=e.getContextAttributes(),m=null,b=null,M=[],x=[],N=new Jt,P=null,T=new si;T.viewport=new bn;let C=new si;C.viewport=new bn;let w=[T,C],_=new wh,A=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Q=M[H];return Q===void 0&&(Q=new Bo,M[H]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(H){let Q=M[H];return Q===void 0&&(Q=new Bo,M[H]=Q),Q.getGripSpace()},this.getHand=function(H){let Q=M[H];return Q===void 0&&(Q=new Bo,M[H]=Q),Q.getHandSpace()};function O(H){let Q=x.indexOf(H.inputSource);if(Q===-1)return;let At=M[Q];At!==void 0&&(At.update(H.inputSource,H.frame,c||o),At.dispatchEvent({type:H.type,data:H.inputSource}))}function I(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",B);for(let H=0;H<M.length;H++){let Q=x[H];Q!==null&&(x[H]=null,M[H].disconnect(Q))}A=null,$=null,v.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,b=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",I),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new En(d.framebufferWidth,d.framebufferHeight,{format:Wi,type:xs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,At=null,Y=null;g.depth&&(Y=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?qr:kr,At=g.stencil?Xr:ir);let pt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new En(u.textureWidth,u.textureHeight,{format:Wi,type:xs,depthTexture:new il(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(H){for(let Q=0;Q<H.removed.length;Q++){let At=H.removed[Q],Y=x.indexOf(At);Y>=0&&(x[Y]=null,M[Y].disconnect(At))}for(let Q=0;Q<H.added.length;Q++){let At=H.added[Q],Y=x.indexOf(At);if(Y===-1){for(let D=0;D<M.length;D++)if(D>=x.length){x.push(At),Y=D;break}else if(x[D]===null){x[D]=At,Y=D;break}if(Y===-1)break}let pt=M[Y];pt&&pt.connect(At)}}let k=new ct,X=new ct;function E(H,Q,At){k.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(At.matrixWorld);let Y=k.distanceTo(X),pt=Q.projectionMatrix.elements,D=At.projectionMatrix.elements,yt=pt[14]/(pt[10]-1),Ut=pt[14]/(pt[10]+1),ut=(pt[9]+1)/pt[5],mt=(pt[9]-1)/pt[5],U=(pt[8]-1)/pt[0],Ht=(D[8]+1)/D[0],Tt=yt*U,Xt=yt*Ht,Vt=Y/(-U+Ht),wt=Vt*-U;if(Q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(wt),H.translateZ(Vt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),pt[10]===-1)H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let kt=yt+Vt,R=Ut+Vt,S=Tt-wt,ft=Xt+(Y-wt),J=ut*Ut/R*kt,gt=mt*Ut/R*kt;H.projectionMatrix.makePerspective(S,ft,J,gt,kt,R),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function et(H,Q){Q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Q=H.near,At=H.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(At=v.depthFar)),_.near=C.near=T.near=Q,_.far=C.far=T.far=At,(A!==_.near||$!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,$=_.far),T.layers.mask=H.layers.mask|2,C.layers.mask=H.layers.mask|4,_.layers.mask=T.layers.mask|C.layers.mask;let Y=H.parent,pt=_.cameras;et(_,Y);for(let D=0;D<pt.length;D++)et(pt[D],Y);pt.length===2?E(_,T,C):_.projectionMatrix.copy(T.projectionMatrix),ht(H,_,Y)};function ht(H,Q,At){At===null?H.matrix.copy(Q.matrixWorld):(H.matrix.copy(At.matrixWorld),H.matrix.invert(),H.matrix.multiply(Q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Vo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let at=null;function St(H,Q){if(h=Q.getViewerPose(c||o),p=Q,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Y=!1;At.length!==_.cameras.length&&(_.cameras.length=0,Y=!0);for(let D=0;D<At.length;D++){let yt=At[D],Ut=null;if(d!==null)Ut=d.getViewport(yt);else{let mt=f.getViewSubImage(u,yt);Ut=mt.viewport,D===0&&(t.setRenderTargetTextures(b,mt.colorTexture,u.ignoreDepthValues?void 0:mt.depthStencilTexture),t.setRenderTarget(b))}let ut=w[D];ut===void 0&&(ut=new si,ut.layers.enable(D),ut.viewport=new bn,w[D]=ut),ut.matrix.fromArray(yt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(yt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),D===0&&(_.matrix.copy(ut.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Y===!0&&_.cameras.push(ut)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){let D=f.getDepthInformation(At[0]);D&&D.isValid&&D.texture&&v.init(t,D,s.renderState)}}for(let At=0;At<M.length;At++){let Y=x[At],pt=M[At];Y!==null&&pt!==void 0&&pt.update(Y,Q,c||o)}at&&at(H,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let Et=new Md;Et.setAnimationLoop(St),this.setAnimationLoop=function(H){at=H},this.dispose=function(){}}},js=new is,uv=new Ke;function fv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,_d(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,M,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ci&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ci&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),M=b.envMap,x=b.envMapRotation;M&&(g.envMap.value=M,js.copy(x),js.x*=-1,js.y*=-1,js.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),g.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(js)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ci&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let x=M.program;n.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(p(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",g));let N=M.program;n.updateUBOMapping(b,N);let P=t.render.frame;r[b.id]!==P&&(u(b),r[b.id]=P)}function h(b){let M=f();b.__bindingPointIndex=M;let x=i.createBuffer(),N=b.__size,P=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,N,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],x=b.uniforms,N=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,T=x.length;P<T;P++){let C=Array.isArray(x[P])?x[P]:[x[P]];for(let w=0,_=C.length;w<_;w++){let A=C[w];if(d(A,P,w,N)===!0){let $=A.__offset,O=Array.isArray(A.value)?A.value:[A.value],I=0;for(let B=0;B<O.length;B++){let k=O[B],X=v(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,$+I,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,I),I+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,x,N){let P=b.value,T=M+"_"+x;if(N[T]===void 0)return typeof P=="number"||typeof P=="boolean"?N[T]=P:N[T]=P.clone(),!0;{let C=N[T];if(typeof P=="number"||typeof P=="boolean"){if(C!==P)return N[T]=P,!0}else if(C.equals(P)===!1)return C.copy(P),!0}return!1}function p(b){let M=b.uniforms,x=0,N=16;for(let T=0,C=M.length;T<C;T++){let w=Array.isArray(M[T])?M[T]:[M[T]];for(let _=0,A=w.length;_<A;_++){let $=w[_],O=Array.isArray($.value)?$.value:[$.value];for(let I=0,B=O.length;I<B;I++){let k=O[I],X=v(k),E=x%N,et=E%X.boundary,ht=E+et;x+=et,ht!==0&&N-ht<X.storage&&(x+=N-ht),$.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=x,x+=X.storage}}}let P=x%N;return P>0&&(x+=N-P),b.__size=x,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var sl=class{constructor(t={}){let{canvas:e=v0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=Ci,this.toneMappingExposure=1;let x=this,N=!1,P=0,T=0,C=null,w=-1,_=null,A=new bn,$=new bn,O=null,I=new be(0),B=0,k=e.width,X=e.height,E=1,et=null,ht=null,at=new bn(0,0,k,X),St=new bn(0,0,k,X),Et=!1,H=new sr,Q=!1,At=!1,Y=new Ke,pt=new Ke,D=new ct,yt=new bn,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function mt(){return C===null?E:1}let U=n;function Ht(L,_t){return e.getContext(L,_t)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",de,!1),e.addEventListener("webglcontextcreationerror",he,!1),U===null){let _t="webgl2";if(U=Ht(_t,L),U===null)throw Ht(_t)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Tt,Xt,Vt,wt,kt,R,S,ft,J,gt,lt,Mt,It,Wt,ie,zt,qt,ye,xe,se,De,Ee,Ve,dt;function oe(){Tt=new Cx(U),Tt.init(),Ee=new av(U,Tt),Xt=new wx(U,Tt,t,Ee),Vt=new sv(U,Tt),Xt.reverseDepthBuffer&&u&&Vt.buffers.depth.setReversed(!0),wt=new Dx(U),kt=new X1,R=new ov(U,Tt,Vt,kt,Xt,Ee,wt),S=new Ex(x),ft=new Rx(x),J=new k0(U),Ve=new Mx(U,J),gt=new Px(U,J,wt,Ve),lt=new Ux(U,gt,J,wt),xe=new Lx(U,Xt,R),zt=new Sx(kt),Mt=new W1(x,S,ft,Tt,Xt,Ve,zt),It=new fv(x,kt),Wt=new Y1,ie=new Q1(Tt),ye=new _x(x,S,ft,Vt,lt,d,l),qt=new nv(x,lt,Xt),dt=new dv(U,wt,Xt,Vt),se=new bx(U,Tt,wt),De=new Ix(U,Tt,wt),wt.programs=Mt.programs,x.capabilities=Xt,x.extensions=Tt,x.properties=kt,x.renderLists=Wt,x.shadowMap=qt,x.state=Vt,x.info=wt}oe();let Ot=new Eh(x,U);this.xr=Ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let L=Tt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Tt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(L){L!==void 0&&(E=L,this.setSize(k,X,!1))},this.getSize=function(L){return L.set(k,X)},this.setSize=function(L,_t,Pt=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=L,X=_t,e.width=Math.floor(L*E),e.height=Math.floor(_t*E),Pt===!0&&(e.style.width=L+"px",e.style.height=_t+"px"),this.setViewport(0,0,L,_t)},this.getDrawingBufferSize=function(L){return L.set(k*E,X*E).floor()},this.setDrawingBufferSize=function(L,_t,Pt){k=L,X=_t,E=Pt,e.width=Math.floor(L*Pt),e.height=Math.floor(_t*Pt),this.setViewport(0,0,L,_t)},this.getCurrentViewport=function(L){return L.copy(A)},this.getViewport=function(L){return L.copy(at)},this.setViewport=function(L,_t,Pt,Nt){L.isVector4?at.set(L.x,L.y,L.z,L.w):at.set(L,_t,Pt,Nt),Vt.viewport(A.copy(at).multiplyScalar(E).round())},this.getScissor=function(L){return L.copy(St)},this.setScissor=function(L,_t,Pt,Nt){L.isVector4?St.set(L.x,L.y,L.z,L.w):St.set(L,_t,Pt,Nt),Vt.scissor($.copy(St).multiplyScalar(E).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(L){Vt.setScissorTest(Et=L)},this.setOpaqueSort=function(L){et=L},this.setTransparentSort=function(L){ht=L},this.getClearColor=function(L){return L.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor.apply(ye,arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha.apply(ye,arguments)},this.clear=function(L=!0,_t=!0,Pt=!0){let Nt=0;if(L){let xt=!1;if(C!==null){let re=C.texture.format;xt=re===au||re===ou||re===ru}if(xt){let re=C.texture.type,me=re===xs||re===ir||re===Ho||re===Xr||re===nu||re===iu,Ae=ye.getClearColor(),Te=ye.getClearAlpha(),ke=Ae.r,We=Ae.g,Re=Ae.b;me?(p[0]=ke,p[1]=We,p[2]=Re,p[3]=Te,U.clearBufferuiv(U.COLOR,0,p)):(v[0]=ke,v[1]=We,v[2]=Re,v[3]=Te,U.clearBufferiv(U.COLOR,0,v))}else Nt|=U.COLOR_BUFFER_BIT}_t&&(Nt|=U.DEPTH_BUFFER_BIT),Pt&&(Nt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",he,!1),Wt.dispose(),ie.dispose(),kt.dispose(),S.dispose(),ft.dispose(),lt.dispose(),Ve.dispose(),dt.dispose(),Mt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",ca),Ot.removeEventListener("sessionend",vo),Si.stop()};function Zt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let L=wt.autoReset,_t=qt.enabled,Pt=qt.autoUpdate,Nt=qt.needsUpdate,xt=qt.type;oe(),wt.autoReset=L,qt.enabled=_t,qt.autoUpdate=Pt,qt.needsUpdate=Nt,qt.type=xt}function he(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ge(L){let _t=L.target;_t.removeEventListener("dispose",Ge),pn(_t)}function pn(L){Vn(L),kt.remove(L)}function Vn(L){let _t=kt.get(L).programs;_t!==void 0&&(_t.forEach(function(Pt){Mt.releaseProgram(Pt)}),L.isShaderMaterial&&Mt.releaseShaderCache(L))}this.renderBufferDirect=function(L,_t,Pt,Nt,xt,re){_t===null&&(_t=Ut);let me=xt.isMesh&&xt.matrixWorld.determinant()<0,Ae=ua(L,_t,Pt,Nt,xt);Vt.setMaterial(Nt,me);let Te=Pt.index,ke=1;if(Nt.wireframe===!0){if(Te=gt.getWireframeAttribute(Pt),Te===void 0)return;ke=2}let We=Pt.drawRange,Re=Pt.attributes.position,Ze=We.start*ke,un=(We.start+We.count)*ke;re!==null&&(Ze=Math.max(Ze,re.start*ke),un=Math.min(un,(re.start+re.count)*ke)),Te!==null?(Ze=Math.max(Ze,0),un=Math.min(un,Te.count)):Re!=null&&(Ze=Math.max(Ze,0),un=Math.min(un,Re.count));let mn=un-Ze;if(mn<0||mn===1/0)return;Ve.setup(xt,Nt,Ae,Pt,Te);let vn,Je=se;if(Te!==null&&(vn=J.get(Te),Je=De,Je.setIndex(vn)),xt.isMesh)Nt.wireframe===!0?(Vt.setLineWidth(Nt.wireframeLinewidth*mt()),Je.setMode(U.LINES)):Je.setMode(U.TRIANGLES);else if(xt.isLine){let Ce=Nt.linewidth;Ce===void 0&&(Ce=1),Vt.setLineWidth(Ce*mt()),xt.isLineSegments?Je.setMode(U.LINES):xt.isLineLoop?Je.setMode(U.LINE_LOOP):Je.setMode(U.LINE_STRIP)}else xt.isPoints?Je.setMode(U.POINTS):xt.isSprite&&Je.setMode(U.TRIANGLES);if(xt.isBatchedMesh)if(xt._multiDrawInstances!==null)Je.renderMultiDrawInstances(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount,xt._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))Je.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let Ce=xt._multiDrawStarts,Gn=xt._multiDrawCounts,ze=xt._multiDrawCount,ti=Te?J.get(Te).bytesPerElement:1,as=kt.get(Nt).currentProgram.getUniforms();for(let Zn=0;Zn<ze;Zn++)as.setValue(U,"_gl_DrawID",Zn),Je.render(Ce[Zn]/ti,Gn[Zn])}else if(xt.isInstancedMesh)Je.renderInstances(Ze,mn,xt.count);else if(Pt.isInstancedBufferGeometry){let Ce=Pt._maxInstanceCount!==void 0?Pt._maxInstanceCount:1/0,Gn=Math.min(Pt.instanceCount,Ce);Je.renderInstances(Ze,mn,Gn)}else Je.render(Ze,mn)};function nn(L,_t,Pt){L.transparent===!0&&L.side===fn&&L.forceSinglePass===!1?(L.side=ci,L.needsUpdate=!0,mr(L,_t,Pt),L.side=Us,L.needsUpdate=!0,mr(L,_t,Pt),L.side=fn):mr(L,_t,Pt)}this.compile=function(L,_t,Pt=null){Pt===null&&(Pt=L),m=ie.get(Pt),m.init(_t),M.push(m),Pt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(_t.layers)&&(m.pushLight(xt),xt.castShadow&&m.pushShadow(xt))}),L!==Pt&&L.traverseVisible(function(xt){xt.isLight&&xt.layers.test(_t.layers)&&(m.pushLight(xt),xt.castShadow&&m.pushShadow(xt))}),m.setupLights();let Nt=new Set;return L.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let re=xt.material;if(re)if(Array.isArray(re))for(let me=0;me<re.length;me++){let Ae=re[me];nn(Ae,Pt,xt),Nt.add(Ae)}else nn(re,Pt,xt),Nt.add(re)}),M.pop(),m=null,Nt},this.compileAsync=function(L,_t,Pt=null){let Nt=this.compile(L,_t,Pt);return new Promise(xt=>{function re(){if(Nt.forEach(function(me){kt.get(me).currentProgram.isReady()&&Nt.delete(me)}),Nt.size===0){xt(L);return}setTimeout(re,10)}Tt.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let $n=null;function wi(L){$n&&$n(L)}function ca(){Si.stop()}function vo(){Si.start()}let Si=new Md;Si.setAnimationLoop(wi),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(L){$n=L,Ot.setAnimationLoop(L),L===null?Si.stop():Si.start()},Ot.addEventListener("sessionstart",ca),Ot.addEventListener("sessionend",vo),this.render=function(L,_t){if(_t!==void 0&&_t.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),_t.parent===null&&_t.matrixWorldAutoUpdate===!0&&_t.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(_t),_t=Ot.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,_t,C),m=ie.get(L,M.length),m.init(_t),M.push(m),pt.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse),H.setFromProjectionMatrix(pt),At=this.localClippingEnabled,Q=zt.init(this.clippingPlanes,At),g=Wt.get(L,b.length),g.init(),b.push(g),Ot.enabled===!0&&Ot.isPresenting===!0){let re=x.xr.getDepthSensingMesh();re!==null&&yo(re,_t,-1/0,x.sortObjects)}yo(L,_t,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(et,ht),ut=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,ut&&ye.addToRenderList(g,L),this.info.render.frame++,Q===!0&&zt.beginShadows();let Pt=m.state.shadowsArray;qt.render(Pt,L,_t),Q===!0&&zt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Nt=g.opaque,xt=g.transmissive;if(m.setupLights(),_t.isArrayCamera){let re=_t.cameras;if(xt.length>0)for(let me=0,Ae=re.length;me<Ae;me++){let Te=re[me];oi(Nt,xt,L,Te)}ut&&ye.render(L);for(let me=0,Ae=re.length;me<Ae;me++){let Te=re[me];_o(g,L,Te,Te.viewport)}}else xt.length>0&&oi(Nt,xt,L,_t),ut&&ye.render(L),_o(g,L,_t);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(x,L,_t),Ve.resetDefaultState(),w=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],Q===!0&&zt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function yo(L,_t,Pt,Nt){if(L.visible===!1)return;if(L.layers.test(_t.layers)){if(L.isGroup)Pt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(_t);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||H.intersectsSprite(L)){Nt&&yt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(pt);let me=lt.update(L),Ae=L.material;Ae.visible&&g.push(L,me,Ae,Pt,yt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||H.intersectsObject(L))){let me=lt.update(L),Ae=L.material;if(Nt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),yt.copy(L.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),yt.copy(me.boundingSphere.center)),yt.applyMatrix4(L.matrixWorld).applyMatrix4(pt)),Array.isArray(Ae)){let Te=me.groups;for(let ke=0,We=Te.length;ke<We;ke++){let Re=Te[ke],Ze=Ae[Re.materialIndex];Ze&&Ze.visible&&g.push(L,me,Ze,Pt,yt.z,Re)}}else Ae.visible&&g.push(L,me,Ae,Pt,yt.z,null)}}let re=L.children;for(let me=0,Ae=re.length;me<Ae;me++)yo(re[me],_t,Pt,Nt)}function _o(L,_t,Pt,Nt){let xt=L.opaque,re=L.transmissive,me=L.transparent;m.setupLightsView(Pt),Q===!0&&zt.setGlobalState(x.clippingPlanes,Pt),Nt&&Vt.viewport(A.copy(Nt)),xt.length>0&&qs(xt,_t,Pt),re.length>0&&qs(re,_t,Pt),me.length>0&&qs(me,_t,Pt),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function oi(L,_t,Pt,Nt){if((Pt.isScene===!0?Pt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Nt.id]===void 0&&(m.state.transmissionRenderTarget[Nt.id]=new En(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?jn:xs,minFilter:ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:en.workingColorSpace}));let re=m.state.transmissionRenderTarget[Nt.id],me=Nt.viewport||A;re.setSize(me.z,me.w);let Ae=x.getRenderTarget();x.setRenderTarget(re),x.getClearColor(I),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),ut&&ye.render(Pt);let Te=x.toneMapping;x.toneMapping=Ci;let ke=Nt.viewport;if(Nt.viewport!==void 0&&(Nt.viewport=void 0),m.setupLightsView(Nt),Q===!0&&zt.setGlobalState(x.clippingPlanes,Nt),qs(L,Pt,Nt),R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Re=0,Ze=_t.length;Re<Ze;Re++){let un=_t[Re],mn=un.object,vn=un.geometry,Je=un.material,Ce=un.group;if(Je.side===fn&&mn.layers.test(Nt.layers)){let Gn=Je.side;Je.side=ci,Je.needsUpdate=!0,ha(mn,Pt,Nt,vn,Je,Ce),Je.side=Gn,Je.needsUpdate=!0,We=!0}}We===!0&&(R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re))}x.setRenderTarget(Ae),x.setClearColor(I,B),ke!==void 0&&(Nt.viewport=ke),x.toneMapping=Te}function qs(L,_t,Pt){let Nt=_t.isScene===!0?_t.overrideMaterial:null;for(let xt=0,re=L.length;xt<re;xt++){let me=L[xt],Ae=me.object,Te=me.geometry,ke=Nt===null?me.material:Nt,We=me.group;Ae.layers.test(Pt.layers)&&ha(Ae,_t,Pt,Te,ke,We)}}function ha(L,_t,Pt,Nt,xt,re){L.onBeforeRender(x,_t,Pt,Nt,xt,re),L.modelViewMatrix.multiplyMatrices(Pt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),xt.onBeforeRender(x,_t,Pt,Nt,L,re),xt.transparent===!0&&xt.side===fn&&xt.forceSinglePass===!1?(xt.side=ci,xt.needsUpdate=!0,x.renderBufferDirect(Pt,_t,Nt,xt,L,re),xt.side=Us,xt.needsUpdate=!0,x.renderBufferDirect(Pt,_t,Nt,xt,L,re),xt.side=fn):x.renderBufferDirect(Pt,_t,Nt,xt,L,re),L.onAfterRender(x,_t,Pt,Nt,xt,re)}function mr(L,_t,Pt){_t.isScene!==!0&&(_t=Ut);let Nt=kt.get(L),xt=m.state.lights,re=m.state.shadowsArray,me=xt.state.version,Ae=Mt.getParameters(L,xt.state,re,_t,Pt),Te=Mt.getProgramCacheKey(Ae),ke=Nt.programs;Nt.environment=L.isMeshStandardMaterial?_t.environment:null,Nt.fog=_t.fog,Nt.envMap=(L.isMeshStandardMaterial?ft:S).get(L.envMap||Nt.environment),Nt.envMapRotation=Nt.environment!==null&&L.envMap===null?_t.environmentRotation:L.envMapRotation,ke===void 0&&(L.addEventListener("dispose",Ge),ke=new Map,Nt.programs=ke);let We=ke.get(Te);if(We!==void 0){if(Nt.currentProgram===We&&Nt.lightsStateVersion===me)return bo(L,Ae),We}else Ae.uniforms=Mt.getUniforms(L),L.onBeforeCompile(Ae,x),We=Mt.acquireProgram(Ae,Te),ke.set(Te,We),Nt.uniforms=Ae.uniforms;let Re=Nt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Re.clippingPlanes=zt.uniform),bo(L,Ae),Nt.needsLights=da(L),Nt.lightsStateVersion=me,Nt.needsLights&&(Re.ambientLightColor.value=xt.state.ambient,Re.lightProbe.value=xt.state.probe,Re.directionalLights.value=xt.state.directional,Re.directionalLightShadows.value=xt.state.directionalShadow,Re.spotLights.value=xt.state.spot,Re.spotLightShadows.value=xt.state.spotShadow,Re.rectAreaLights.value=xt.state.rectArea,Re.ltc_1.value=xt.state.rectAreaLTC1,Re.ltc_2.value=xt.state.rectAreaLTC2,Re.pointLights.value=xt.state.point,Re.pointLightShadows.value=xt.state.pointShadow,Re.hemisphereLights.value=xt.state.hemi,Re.directionalShadowMap.value=xt.state.directionalShadowMap,Re.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,Re.spotShadowMap.value=xt.state.spotShadowMap,Re.spotLightMatrix.value=xt.state.spotLightMatrix,Re.spotLightMap.value=xt.state.spotLightMap,Re.pointShadowMap.value=xt.state.pointShadowMap,Re.pointShadowMatrix.value=xt.state.pointShadowMatrix),Nt.currentProgram=We,Nt.uniformsList=null,We}function Mo(L){if(L.uniformsList===null){let _t=L.currentProgram.getUniforms();L.uniformsList=Hr.seqWithValue(_t.seq,L.uniforms)}return L.uniformsList}function bo(L,_t){let Pt=kt.get(L);Pt.outputColorSpace=_t.outputColorSpace,Pt.batching=_t.batching,Pt.batchingColor=_t.batchingColor,Pt.instancing=_t.instancing,Pt.instancingColor=_t.instancingColor,Pt.instancingMorph=_t.instancingMorph,Pt.skinning=_t.skinning,Pt.morphTargets=_t.morphTargets,Pt.morphNormals=_t.morphNormals,Pt.morphColors=_t.morphColors,Pt.morphTargetsCount=_t.morphTargetsCount,Pt.numClippingPlanes=_t.numClippingPlanes,Pt.numIntersection=_t.numClipIntersection,Pt.vertexAlphas=_t.vertexAlphas,Pt.vertexTangents=_t.vertexTangents,Pt.toneMapping=_t.toneMapping}function ua(L,_t,Pt,Nt,xt){_t.isScene!==!0&&(_t=Ut),R.resetTextureUnits();let re=_t.fog,me=Nt.isMeshStandardMaterial?_t.environment:null,Ae=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:no,Te=(Nt.isMeshStandardMaterial?ft:S).get(Nt.envMap||me),ke=Nt.vertexColors===!0&&!!Pt.attributes.color&&Pt.attributes.color.itemSize===4,We=!!Pt.attributes.tangent&&(!!Nt.normalMap||Nt.anisotropy>0),Re=!!Pt.morphAttributes.position,Ze=!!Pt.morphAttributes.normal,un=!!Pt.morphAttributes.color,mn=Ci;Nt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(mn=x.toneMapping);let vn=Pt.morphAttributes.position||Pt.morphAttributes.normal||Pt.morphAttributes.color,Je=vn!==void 0?vn.length:0,Ce=kt.get(Nt),Gn=m.state.lights;if(Q===!0&&(At===!0||L!==_)){let ai=L===_&&Nt.id===w;zt.setState(Nt,L,ai)}let ze=!1;Nt.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Gn.state.version||Ce.outputColorSpace!==Ae||xt.isBatchedMesh&&Ce.batching===!1||!xt.isBatchedMesh&&Ce.batching===!0||xt.isBatchedMesh&&Ce.batchingColor===!0&&xt.colorTexture===null||xt.isBatchedMesh&&Ce.batchingColor===!1&&xt.colorTexture!==null||xt.isInstancedMesh&&Ce.instancing===!1||!xt.isInstancedMesh&&Ce.instancing===!0||xt.isSkinnedMesh&&Ce.skinning===!1||!xt.isSkinnedMesh&&Ce.skinning===!0||xt.isInstancedMesh&&Ce.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&Ce.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&Ce.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&Ce.instancingMorph===!1&&xt.morphTexture!==null||Ce.envMap!==Te||Nt.fog===!0&&Ce.fog!==re||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==zt.numPlanes||Ce.numIntersection!==zt.numIntersection)||Ce.vertexAlphas!==ke||Ce.vertexTangents!==We||Ce.morphTargets!==Re||Ce.morphNormals!==Ze||Ce.morphColors!==un||Ce.toneMapping!==mn||Ce.morphTargetsCount!==Je)&&(ze=!0):(ze=!0,Ce.__version=Nt.version);let ti=Ce.currentProgram;ze===!0&&(ti=mr(Nt,_t,xt));let as=!1,Zn=!1,Wn=!1,rn=ti.getUniforms(),Ei=Ce.uniforms;if(Vt.useProgram(ti.program)&&(as=!0,Zn=!0,Wn=!0),Nt.id!==w&&(w=Nt.id,Zn=!0),as||_!==L){Vt.buffers.depth.getReversed()?(Y.copy(L.projectionMatrix),_0(Y),M0(Y),rn.setValue(U,"projectionMatrix",Y)):rn.setValue(U,"projectionMatrix",L.projectionMatrix),rn.setValue(U,"viewMatrix",L.matrixWorldInverse);let Ji=rn.map.cameraPosition;Ji!==void 0&&Ji.setValue(U,D.setFromMatrixPosition(L.matrixWorld)),Xt.logarithmicDepthBuffer&&rn.setValue(U,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Nt.isMeshPhongMaterial||Nt.isMeshToonMaterial||Nt.isMeshLambertMaterial||Nt.isMeshBasicMaterial||Nt.isMeshStandardMaterial||Nt.isShaderMaterial)&&rn.setValue(U,"isOrthographic",L.isOrthographicCamera===!0),_!==L&&(_=L,Zn=!0,Wn=!0)}if(xt.isSkinnedMesh){rn.setOptional(U,xt,"bindMatrix"),rn.setOptional(U,xt,"bindMatrixInverse");let ai=xt.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),rn.setValue(U,"boneTexture",ai.boneTexture,R))}xt.isBatchedMesh&&(rn.setOptional(U,xt,"batchingTexture"),rn.setValue(U,"batchingTexture",xt._matricesTexture,R),rn.setOptional(U,xt,"batchingIdTexture"),rn.setValue(U,"batchingIdTexture",xt._indirectTexture,R),rn.setOptional(U,xt,"batchingColorTexture"),xt._colorsTexture!==null&&rn.setValue(U,"batchingColorTexture",xt._colorsTexture,R));let ws=Pt.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&xe.update(xt,Pt,ti),(Zn||Ce.receiveShadow!==xt.receiveShadow)&&(Ce.receiveShadow=xt.receiveShadow,rn.setValue(U,"receiveShadow",xt.receiveShadow)),Nt.isMeshGouraudMaterial&&Nt.envMap!==null&&(Ei.envMap.value=Te,Ei.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),Nt.isMeshStandardMaterial&&Nt.envMap===null&&_t.environment!==null&&(Ei.envMapIntensity.value=_t.environmentIntensity),Zn&&(rn.setValue(U,"toneMappingExposure",x.toneMappingExposure),Ce.needsLights&&fa(Ei,Wn),re&&Nt.fog===!0&&It.refreshFogUniforms(Ei,re),It.refreshMaterialUniforms(Ei,Nt,E,X,m.state.transmissionRenderTarget[L.id]),Hr.upload(U,Mo(Ce),Ei,R)),Nt.isShaderMaterial&&Nt.uniformsNeedUpdate===!0&&(Hr.upload(U,Mo(Ce),Ei,R),Nt.uniformsNeedUpdate=!1),Nt.isSpriteMaterial&&rn.setValue(U,"center",xt.center),rn.setValue(U,"modelViewMatrix",xt.modelViewMatrix),rn.setValue(U,"normalMatrix",xt.normalMatrix),rn.setValue(U,"modelMatrix",xt.matrixWorld),Nt.isShaderMaterial||Nt.isRawShaderMaterial){let ai=Nt.uniformsGroups;for(let Ji=0,Ki=ai.length;Ji<Ki;Ji++){let pa=ai[Ji];dt.update(pa,ti),dt.bind(pa,ti)}}return ti}function fa(L,_t){L.ambientLightColor.needsUpdate=_t,L.lightProbe.needsUpdate=_t,L.directionalLights.needsUpdate=_t,L.directionalLightShadows.needsUpdate=_t,L.pointLights.needsUpdate=_t,L.pointLightShadows.needsUpdate=_t,L.spotLights.needsUpdate=_t,L.spotLightShadows.needsUpdate=_t,L.rectAreaLights.needsUpdate=_t,L.hemisphereLights.needsUpdate=_t}function da(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,_t,Pt){kt.get(L.texture).__webglTexture=_t,kt.get(L.depthTexture).__webglTexture=Pt;let Nt=kt.get(L);Nt.__hasExternalTextures=!0,Nt.__autoAllocateDepthBuffer=Pt===void 0,Nt.__autoAllocateDepthBuffer||Tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,_t){let Pt=kt.get(L);Pt.__webglFramebuffer=_t,Pt.__useDefaultFramebuffer=_t===void 0},this.setRenderTarget=function(L,_t=0,Pt=0){C=L,P=_t,T=Pt;let Nt=!0,xt=null,re=!1,me=!1;if(L){let Te=kt.get(L);if(Te.__useDefaultFramebuffer!==void 0)Vt.bindFramebuffer(U.FRAMEBUFFER,null),Nt=!1;else if(Te.__webglFramebuffer===void 0)R.setupRenderTarget(L);else if(Te.__hasExternalTextures)R.rebindTextures(L,kt.get(L.texture).__webglTexture,kt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Re=L.depthTexture;if(Te.__boundDepthTexture!==Re){if(Re!==null&&kt.has(Re)&&(L.width!==Re.image.width||L.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(L)}}let ke=L.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(me=!0);let We=kt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(We[_t])?xt=We[_t][Pt]:xt=We[_t],re=!0):L.samples>0&&R.useMultisampledRTT(L)===!1?xt=kt.get(L).__webglMultisampledFramebuffer:Array.isArray(We)?xt=We[Pt]:xt=We,A.copy(L.viewport),$.copy(L.scissor),O=L.scissorTest}else A.copy(at).multiplyScalar(E).floor(),$.copy(St).multiplyScalar(E).floor(),O=Et;if(Vt.bindFramebuffer(U.FRAMEBUFFER,xt)&&Nt&&Vt.drawBuffers(L,xt),Vt.viewport(A),Vt.scissor($),Vt.setScissorTest(O),re){let Te=kt.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Te.__webglTexture,Pt)}else if(me){let Te=kt.get(L.texture),ke=_t||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.__webglTexture,Pt||0,ke)}w=-1},this.readRenderTargetPixels=function(L,_t,Pt,Nt,xt,re,me){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=kt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&me!==void 0&&(Ae=Ae[me]),Ae){Vt.bindFramebuffer(U.FRAMEBUFFER,Ae);try{let Te=L.texture,ke=Te.format,We=Te.type;if(!Xt.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_t>=0&&_t<=L.width-Nt&&Pt>=0&&Pt<=L.height-xt&&U.readPixels(_t,Pt,Nt,xt,Ee.convert(ke),Ee.convert(We),re)}finally{let Te=C!==null?kt.get(C).__webglFramebuffer:null;Vt.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(L,_t,Pt,Nt,xt,re,me){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=kt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&me!==void 0&&(Ae=Ae[me]),Ae){let Te=L.texture,ke=Te.format,We=Te.type;if(!Xt.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(_t>=0&&_t<=L.width-Nt&&Pt>=0&&Pt<=L.height-xt){Vt.bindFramebuffer(U.FRAMEBUFFER,Ae);let Re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.bufferData(U.PIXEL_PACK_BUFFER,re.byteLength,U.STREAM_READ),U.readPixels(_t,Pt,Nt,xt,Ee.convert(ke),Ee.convert(We),0);let Ze=C!==null?kt.get(C).__webglFramebuffer:null;Vt.bindFramebuffer(U.FRAMEBUFFER,Ze);let un=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await y0(U,un,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,re),U.deleteBuffer(Re),U.deleteSync(un),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,_t=null,Pt=0){L.isTexture!==!0&&(Lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),_t=arguments[0]||null,L=arguments[1]);let Nt=Math.pow(2,-Pt),xt=Math.floor(L.image.width*Nt),re=Math.floor(L.image.height*Nt),me=_t!==null?_t.x:0,Ae=_t!==null?_t.y:0;R.setTexture2D(L,0),U.copyTexSubImage2D(U.TEXTURE_2D,Pt,0,0,me,Ae,xt,re),Vt.unbindTexture()},this.copyTextureToTexture=function(L,_t,Pt=null,Nt=null,xt=0){L.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture function signature has changed."),Nt=arguments[0]||null,L=arguments[1],_t=arguments[2],xt=arguments[3]||0,Pt=null);let re,me,Ae,Te,ke,We,Re,Ze,un,mn=L.isCompressedTexture?L.mipmaps[xt]:L.image;Pt!==null?(re=Pt.max.x-Pt.min.x,me=Pt.max.y-Pt.min.y,Ae=Pt.isBox3?Pt.max.z-Pt.min.z:1,Te=Pt.min.x,ke=Pt.min.y,We=Pt.isBox3?Pt.min.z:0):(re=mn.width,me=mn.height,Ae=mn.depth||1,Te=0,ke=0,We=0),Nt!==null?(Re=Nt.x,Ze=Nt.y,un=Nt.z):(Re=0,Ze=0,un=0);let vn=Ee.convert(_t.format),Je=Ee.convert(_t.type),Ce;_t.isData3DTexture?(R.setTexture3D(_t,0),Ce=U.TEXTURE_3D):_t.isDataArrayTexture||_t.isCompressedArrayTexture?(R.setTexture2DArray(_t,0),Ce=U.TEXTURE_2D_ARRAY):(R.setTexture2D(_t,0),Ce=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,_t.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_t.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,_t.unpackAlignment);let Gn=U.getParameter(U.UNPACK_ROW_LENGTH),ze=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ti=U.getParameter(U.UNPACK_SKIP_PIXELS),as=U.getParameter(U.UNPACK_SKIP_ROWS),Zn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,mn.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mn.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Te),U.pixelStorei(U.UNPACK_SKIP_ROWS,ke),U.pixelStorei(U.UNPACK_SKIP_IMAGES,We);let Wn=L.isDataArrayTexture||L.isData3DTexture,rn=_t.isDataArrayTexture||_t.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Ei=kt.get(L),ws=kt.get(_t),ai=kt.get(Ei.__renderTarget),Ji=kt.get(ws.__renderTarget);Vt.bindFramebuffer(U.READ_FRAMEBUFFER,ai.__webglFramebuffer),Vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ji.__webglFramebuffer);for(let Ki=0;Ki<Ae;Ki++)Wn&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(L).__webglTexture,xt,We+Ki),L.isDepthTexture?(rn&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(_t).__webglTexture,xt,un+Ki),U.blitFramebuffer(Te,ke,re,me,Re,Ze,re,me,U.DEPTH_BUFFER_BIT,U.NEAREST)):rn?U.copyTexSubImage3D(Ce,xt,Re,Ze,un+Ki,Te,ke,re,me):U.copyTexSubImage2D(Ce,xt,Re,Ze,un+Ki,Te,ke,re,me);Vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else rn?L.isDataTexture||L.isData3DTexture?U.texSubImage3D(Ce,xt,Re,Ze,un,re,me,Ae,vn,Je,mn.data):_t.isCompressedArrayTexture?U.compressedTexSubImage3D(Ce,xt,Re,Ze,un,re,me,Ae,vn,mn.data):U.texSubImage3D(Ce,xt,Re,Ze,un,re,me,Ae,vn,Je,mn):L.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xt,Re,Ze,re,me,vn,Je,mn.data):L.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xt,Re,Ze,mn.width,mn.height,vn,mn.data):U.texSubImage2D(U.TEXTURE_2D,xt,Re,Ze,re,me,vn,Je,mn);U.pixelStorei(U.UNPACK_ROW_LENGTH,Gn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ze),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ti),U.pixelStorei(U.UNPACK_SKIP_ROWS,as),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Zn),xt===0&&_t.generateMipmaps&&U.generateMipmap(Ce),Vt.unbindTexture()},this.copyTextureToTexture3D=function(L,_t,Pt=null,Nt=null,xt=0){return L.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Pt=arguments[0]||null,Nt=arguments[1]||null,L=arguments[2],_t=arguments[3],xt=arguments[4]||0),Lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,_t,Pt,Nt,xt)},this.initRenderTarget=function(L){kt.get(L).__webglFramebuffer===void 0&&R.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?R.setTextureCube(L,0):L.isData3DTexture?R.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?R.setTexture2DArray(L,0):R.setTexture2D(L,0),Vt.unbindTexture()},this.resetState=function(){P=0,T=0,C=null,Vt.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ms}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=en._getDrawingBufferColorSpace(t),e.unpackColorSpace=en._getUnpackColorSpace()}},Kr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},rl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hh,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ni=new ct,qo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yo=class extends Os{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ir,Ro=new ct,Dr=new ct,Lr=new ct,Ur=new Jt,Co=new Jt,Td=new Ke,Fa=new ct,Po=new ct,Ba=new ct,Vf=new Jt,Mc=new Jt,Gf=new Jt,ol=class extends Tn{constructor(t=new Yo){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rl(e,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new qo(n,3,0,!1)),Ir.setAttribute("uv",new qo(n,2,3,!1))}this.geometry=Ir,this.material=t,this.center=new Jt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),Td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Lr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Oa(Fa.set(-.5,-.5,0),Lr,o,Dr,s,r),Oa(Po.set(.5,-.5,0),Lr,o,Dr,s,r),Oa(Ba.set(.5,.5,0),Lr,o,Dr,s,r),Vf.set(0,0),Mc.set(1,0),Gf.set(1,1);let a=t.ray.intersectTriangle(Fa,Po,Ba,!1,Ro);if(a===null&&(Oa(Po.set(-.5,.5,0),Lr,o,Dr,s,r),Mc.set(0,1),a=t.ray.intersectTriangle(Fa,Ba,Po,!1,Ro),a===null))return;let l=t.ray.origin.distanceTo(Ro);l<t.near||l>t.far||e.push({distance:l,point:Ro.clone(),uv:Ds.getInterpolation(Ro,Fa,Po,Ba,Vf,Mc,Gf,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Oa(i,t,e,n,s,r){Ur.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Co.x=r*Ur.x-s*Ur.y,Co.y=s*Ur.x+r*Ur.y):Co.copy(Ur),i.copy(t),i.x+=Co.x,i.y+=Co.y,i.applyMatrix4(Td)}var ka=new ct,Wf=new ct,al=class extends Tn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){ka.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(ka);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){ka.setFromMatrixPosition(t.matrixWorld),Wf.setFromMatrixPosition(this.matrixWorld);let n=ka.distanceTo(Wf)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var Th=class extends On{constructor(t=null,e=1,n=1,s,r,o,a,l,c=_i,h=_i,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new Ke,Xf=new Ke,za=[],qf=new vs,pv=new Ke,Io=new Xe,Do=new ys,ui=class extends Xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),qf.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),Do.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Do)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(n),t.ray.intersectsSphere(Do)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),Xf.multiplyMatrices(n,Nr),Io.matrixWorld=Xf,Io.raycast(t,za);for(let o=0,a=za.length;o<a;o++){let l=za[o];l.instanceId=r,l.object=this,e.push(l)}za.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Th(new Float32Array(s*this.count),s,this.count,su,Qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var fi=class extends On{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Jt:new ct);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new ct,s=[],r=[],o=[],a=new ct,l=new Ke;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new ct)}r[0]=new ct,o[0]=new ct;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(qn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},$o=class extends Pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ah=class extends $o{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ha=new ct,bc=new uu,wc=new uu,Sc=new uu,Rh=class extends Pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ct){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ha.subVectors(s[0],s[1]).add(s[0]),c=Ha);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),bc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),wc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),Sc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),wc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Sc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(bc.calc(l),wc.calc(l),Sc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function mv(i,t){let e=1-i;return e*e*t}function gv(i,t){return 2*(1-i)*i*t}function xv(i,t){return i*i*t}function Oo(i,t,e,n){return mv(i,t)+gv(i,e)+xv(i,n)}function vv(i,t){let e=1-i;return e*e*e*t}function yv(i,t){let e=1-i;return 3*e*e*i*t}function _v(i,t){return 3*(1-i)*i*i*t}function Mv(i,t){return i*i*i*t}function ko(i,t,e,n,s){return vv(i,t)+yv(i,e)+_v(i,n)+Mv(i,s)}var ll=class extends Pi{constructor(t=new Jt,e=new Jt,n=new Jt,s=new Jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(t,s.x,r.x,o.x,a.x),ko(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ch=class extends Pi{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(t,s.x,r.x,o.x,a.x),ko(t,s.y,r.y,o.y,a.y),ko(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends Pi{constructor(t=new Jt,e=new Jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ph=class extends Pi{constructor(t=new ct,e=new ct){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Pi{constructor(t=new Jt,e=new Jt,n=new Jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(t,s.x,r.x,o.x),Oo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ih=class extends Pi{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(t,s.x,r.x,o.x),Oo(t,s.y,r.y,o.y),Oo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Jt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Yf(a,l.x,c.x,h.x,f.x),Yf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Jt().fromArray(s))}return this}},Dh=Object.freeze({__proto__:null,ArcCurve:Ah,CatmullRomCurve3:Rh,CubicBezierCurve:ll,CubicBezierCurve3:Ch,EllipseCurve:$o,LineCurve:cl,LineCurve3:Ph,QuadraticBezierCurve:hl,QuadraticBezierCurve3:Ih,SplineCurve:ul}),Lh=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Dh[s.type]().fromJSON(s))}return this}},fl=class extends Lh{constructor(t){super(),this.type="Path",this.currentPoint=new Jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new cl(this.currentPoint.clone(),new Jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new hl(this.currentPoint.clone(),new Jt(t,e),new Jt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ll(this.currentPoint.clone(),new Jt(t,e),new Jt(n,s),new Jt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ul(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new $o(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var zs=class i extends je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ct,h=new Jt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},di=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],g=n/2,m=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(d,2));function b(){let x=new ct,N=new ct,P=0,T=(e-t)/n;for(let C=0;C<=r;C++){let w=[],_=C/r,A=_*(e-t)+t;for(let $=0;$<=s;$++){let O=$/s,I=O*l+a,B=Math.sin(I),k=Math.cos(I);N.x=A*B,N.y=-_*n+g,N.z=A*k,f.push(N.x,N.y,N.z),x.set(B,T,k).normalize(),u.push(x.x,x.y,x.z),d.push(O,1-_),w.push(p++)}v.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let _=v[w][C],A=v[w+1][C],$=v[w+1][C+1],O=v[w][C+1];(t>0||w!==0)&&(h.push(_,A,O),P+=3),(e>0||w!==r-1)&&(h.push(A,$,O),P+=3)}c.addGroup(m,P,0),m+=P}function M(x){let N=p,P=new Jt,T=new ct,C=0,w=x===!0?t:e,_=x===!0?1:-1;for(let $=1;$<=s;$++)f.push(0,g*_,0),u.push(0,_,0),d.push(.5,.5),p++;let A=p;for(let $=0;$<=s;$++){let I=$/s*l+a,B=Math.cos(I),k=Math.sin(I);T.x=w*k,T.y=g*_,T.z=w*B,f.push(T.x,T.y,T.z),u.push(0,_,0),P.x=B*.5+.5,P.y=k*.5*_+.5,d.push(P.x,P.y),p++}for(let $=0;$<s;$++){let O=N+$,I=A+$;x===!0?h.push(I,I+1,O):h.push(I+1,I,O),C+=3}c.addGroup(m,C,x===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var dl=class i extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new ct,x=new ct,N=new ct;for(let P=0;P<e.length;P+=3)d(e[P+0],M),d(e[P+1],x),d(e[P+2],N),l(M,x,N,b)}function l(b,M,x,N){let P=N+1,T=[];for(let C=0;C<=P;C++){T[C]=[];let w=b.clone().lerp(x,C/P),_=M.clone().lerp(x,C/P),A=P-C;for(let $=0;$<=A;$++)$===0&&C===P?T[C][$]=w:T[C][$]=w.clone().lerp(_,$/A)}for(let C=0;C<P;C++)for(let w=0;w<2*(P-C)-1;w++){let _=Math.floor(w/2);w%2===0?(u(T[C][_+1]),u(T[C+1][_]),u(T[C][_])):(u(T[C][_+1]),u(T[C+1][_+1]),u(T[C+1][_]))}}function c(b){let M=new ct;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(b),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let b=new ct;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let x=g(b)/2/Math.PI+.5,N=m(b)/Math.PI+.5;o.push(x,1-N)}p(),f()}function f(){for(let b=0;b<o.length;b+=6){let M=o[b+0],x=o[b+2],N=o[b+4],P=Math.max(M,x,N),T=Math.min(M,x,N);P>.9&&T<.1&&(M<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),N<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,M){let x=b*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function p(){let b=new ct,M=new ct,x=new ct,N=new ct,P=new Jt,T=new Jt,C=new Jt;for(let w=0,_=0;w<r.length;w+=9,_+=6){b.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),P.set(o[_+0],o[_+1]),T.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),N.copy(b).add(M).add(x).divideScalar(3);let A=g(N);v(P,_+0,b,A),v(T,_+2,M,A),v(C,_+4,x,A)}}function v(b,M,x,N){N<0&&b.x===1&&(o[M]=b.x-1),x.x===0&&x.z===0&&(o[M]=N/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},pl=class i extends dl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ii=class extends fl{constructor(t){super(t),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new fl().fromJSON(s))}return this}},bv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ad(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=Av(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)f=i[p],u=i[p+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Zo(r,o,e,a,l,d,0),o}};function Ad(i,t,e,n,s){let r,o;if(s===Ov(i,t,e,n)>0)for(r=t;r<e;r+=n)o=$f(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=$f(r,i[r],i[r+1],o);return o&&El(o,o.next)&&(Ko(o),o=o.next),o}function rr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(El(e,e.next)||Sn(e.prev,e,e.next)===0)){if(Ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Dv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Sv(i,n,s,r):wv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ko(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ev(rr(i),t,e),Zo(i,t,e,n,s,r,2)):o===2&&Tv(i,t,e,n,s,r):Zo(rr(i),t,e,n,s,r,1);break}}}function wv(i){let t=i.prev,e=i,n=i.next;if(Sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Br(s,a,r,l,o,c,p.x,p.y)&&Sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<f?h<u?h:u:f<u?f:u,v=a>l?a>c?a:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,m=Uh(d,p,t,e,n),b=Uh(v,g,t,e,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=m&&x&&x.z<=b;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Br(a,h,l,f,c,u,M.x,M.y)&&Sn(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Br(a,h,l,f,c,u,x.x,x.y)&&Sn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Br(a,h,l,f,c,u,M.x,M.y)&&Sn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Br(a,h,l,f,c,u,x.x,x.y)&&Sn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ev(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!El(s,r)&&Rd(s,n,n.next,r)&&Jo(s,r)&&Jo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ko(n),Ko(n.next),n=i=r),n=n.next}while(n!==i);return rr(n)}function Tv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nv(o,a)){let l=Cd(o,a);o=rr(o,o.next),l=rr(l,l.next),Zo(o,t,e,n,s,r,0),Zo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Av(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ad(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Uv(c));for(s.sort(Rv),r=0;r<s.length;r++)e=Cv(s[r],e);return e}function Rv(i,t){return i.x-t.x}function Cv(i,t){let e=Pv(i,t);if(!e)return t;let n=Cd(e,i);return rr(n,n.next),rr(e,e.next)}function Pv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Br(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Jo(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Iv(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Iv(i,t){return Sn(i.prev,i,t.prev)<0&&Sn(t.next,i,i.next)<0}function Dv(i,t,e,n){let s=i;do s.z===0&&(s.z=Uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lv(s)}function Lv(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Uv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Br(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Nv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fv(i,t)&&(Jo(i,t)&&Jo(t,i)&&Bv(i,t)&&(Sn(i.prev,i,t.prev)||Sn(i,t.prev,t))||El(i,t)&&Sn(i.prev,i,i.next)>0&&Sn(t.prev,t,t.next)>0)}function Sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function El(i,t){return i.x===t.x&&i.y===t.y}function Rd(i,t,e,n){let s=Ga(Sn(i,t,e)),r=Ga(Sn(i,t,n)),o=Ga(Sn(e,n,i)),a=Ga(Sn(e,n,t));return!!(s!==r&&o!==a||s===0&&Va(i,e,t)||r===0&&Va(i,n,t)||o===0&&Va(e,i,n)||a===0&&Va(e,t,n))}function Va(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ga(i){return i>0?1:i<0?-1:0}function Fv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jo(i,t){return Sn(i.prev,i,i.next)<0?Sn(i,t,i.next)>=0&&Sn(i,i.prev,t)>=0:Sn(i,t,i.prev)<0||Sn(i,i.next,t)<0}function Bv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cd(i,t){let e=new Nh(i.i,i.x,i.y),n=new Nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $f(i,t,e,n){let s=new Nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ov(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zf(t),Jf(n,t);let o=t.length;e.forEach(Zf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Jf(n,e[l]);let a=bv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ml=class i extends je{constructor(t=new Ii([new Jt(.5,.5),new Jt(-.5,.5),new Jt(-.5,-.5),new Jt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:kv,M,x=!1,N,P,T,C;m&&(M=m.getSpacedPoints(h),x=!0,u=!1,N=m.computeFrenetFrames(h,!1),P=new ct,T=new ct,C=new ct),u||(g=0,d=0,p=0,v=0);let w=a.extractPoints(c),_=w.shape,A=w.holes;if(!Ls.isClockWise(_)){_=_.reverse();for(let ut=0,mt=A.length;ut<mt;ut++){let U=A[ut];Ls.isClockWise(U)&&(A[ut]=U.reverse())}}let O=Ls.triangulateShape(_,A),I=_;for(let ut=0,mt=A.length;ut<mt;ut++){let U=A[ut];_=_.concat(U)}function B(ut,mt,U){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(mt,U)}let k=_.length,X=O.length;function E(ut,mt,U){let Ht,Tt,Xt,Vt=ut.x-mt.x,wt=ut.y-mt.y,kt=U.x-ut.x,R=U.y-ut.y,S=Vt*Vt+wt*wt,ft=Vt*R-wt*kt;if(Math.abs(ft)>Number.EPSILON){let J=Math.sqrt(S),gt=Math.sqrt(kt*kt+R*R),lt=mt.x-wt/J,Mt=mt.y+Vt/J,It=U.x-R/gt,Wt=U.y+kt/gt,ie=((It-lt)*R-(Wt-Mt)*kt)/(Vt*R-wt*kt);Ht=lt+Vt*ie-ut.x,Tt=Mt+wt*ie-ut.y;let zt=Ht*Ht+Tt*Tt;if(zt<=2)return new Jt(Ht,Tt);Xt=Math.sqrt(zt/2)}else{let J=!1;Vt>Number.EPSILON?kt>Number.EPSILON&&(J=!0):Vt<-Number.EPSILON?kt<-Number.EPSILON&&(J=!0):Math.sign(wt)===Math.sign(R)&&(J=!0),J?(Ht=-wt,Tt=Vt,Xt=Math.sqrt(S)):(Ht=Vt,Tt=wt,Xt=Math.sqrt(S/2))}return new Jt(Ht/Xt,Tt/Xt)}let et=[];for(let ut=0,mt=I.length,U=mt-1,Ht=ut+1;ut<mt;ut++,U++,Ht++)U===mt&&(U=0),Ht===mt&&(Ht=0),et[ut]=E(I[ut],I[U],I[Ht]);let ht=[],at,St=et.concat();for(let ut=0,mt=A.length;ut<mt;ut++){let U=A[ut];at=[];for(let Ht=0,Tt=U.length,Xt=Tt-1,Vt=Ht+1;Ht<Tt;Ht++,Xt++,Vt++)Xt===Tt&&(Xt=0),Vt===Tt&&(Vt=0),at[Ht]=E(U[Ht],U[Xt],U[Vt]);ht.push(at),St=St.concat(at)}for(let ut=0;ut<g;ut++){let mt=ut/g,U=d*Math.cos(mt*Math.PI/2),Ht=p*Math.sin(mt*Math.PI/2)+v;for(let Tt=0,Xt=I.length;Tt<Xt;Tt++){let Vt=B(I[Tt],et[Tt],Ht);Y(Vt.x,Vt.y,-U)}for(let Tt=0,Xt=A.length;Tt<Xt;Tt++){let Vt=A[Tt];at=ht[Tt];for(let wt=0,kt=Vt.length;wt<kt;wt++){let R=B(Vt[wt],at[wt],Ht);Y(R.x,R.y,-U)}}}let Et=p+v;for(let ut=0;ut<k;ut++){let mt=u?B(_[ut],St[ut],Et):_[ut];x?(T.copy(N.normals[0]).multiplyScalar(mt.x),P.copy(N.binormals[0]).multiplyScalar(mt.y),C.copy(M[0]).add(T).add(P),Y(C.x,C.y,C.z)):Y(mt.x,mt.y,0)}for(let ut=1;ut<=h;ut++)for(let mt=0;mt<k;mt++){let U=u?B(_[mt],St[mt],Et):_[mt];x?(T.copy(N.normals[ut]).multiplyScalar(U.x),P.copy(N.binormals[ut]).multiplyScalar(U.y),C.copy(M[ut]).add(T).add(P),Y(C.x,C.y,C.z)):Y(U.x,U.y,f/h*ut)}for(let ut=g-1;ut>=0;ut--){let mt=ut/g,U=d*Math.cos(mt*Math.PI/2),Ht=p*Math.sin(mt*Math.PI/2)+v;for(let Tt=0,Xt=I.length;Tt<Xt;Tt++){let Vt=B(I[Tt],et[Tt],Ht);Y(Vt.x,Vt.y,f+U)}for(let Tt=0,Xt=A.length;Tt<Xt;Tt++){let Vt=A[Tt];at=ht[Tt];for(let wt=0,kt=Vt.length;wt<kt;wt++){let R=B(Vt[wt],at[wt],Ht);x?Y(R.x,R.y+M[h-1].y,M[h-1].x+U):Y(R.x,R.y,f+U)}}}H(),Q();function H(){let ut=s.length/3;if(u){let mt=0,U=k*mt;for(let Ht=0;Ht<X;Ht++){let Tt=O[Ht];pt(Tt[2]+U,Tt[1]+U,Tt[0]+U)}mt=h+g*2,U=k*mt;for(let Ht=0;Ht<X;Ht++){let Tt=O[Ht];pt(Tt[0]+U,Tt[1]+U,Tt[2]+U)}}else{for(let mt=0;mt<X;mt++){let U=O[mt];pt(U[2],U[1],U[0])}for(let mt=0;mt<X;mt++){let U=O[mt];pt(U[0]+k*h,U[1]+k*h,U[2]+k*h)}}n.addGroup(ut,s.length/3-ut,0)}function Q(){let ut=s.length/3,mt=0;At(I,mt),mt+=I.length;for(let U=0,Ht=A.length;U<Ht;U++){let Tt=A[U];At(Tt,mt),mt+=Tt.length}n.addGroup(ut,s.length/3-ut,1)}function At(ut,mt){let U=ut.length;for(;--U>=0;){let Ht=U,Tt=U-1;Tt<0&&(Tt=ut.length-1);for(let Xt=0,Vt=h+g*2;Xt<Vt;Xt++){let wt=k*Xt,kt=k*(Xt+1),R=mt+Ht+wt,S=mt+Tt+wt,ft=mt+Tt+kt,J=mt+Ht+kt;D(R,S,ft,J)}}}function Y(ut,mt,U){l.push(ut),l.push(mt),l.push(U)}function pt(ut,mt,U){yt(ut),yt(mt),yt(U);let Ht=s.length/3,Tt=b.generateTopUV(n,s,Ht-3,Ht-2,Ht-1);Ut(Tt[0]),Ut(Tt[1]),Ut(Tt[2])}function D(ut,mt,U,Ht){yt(ut),yt(mt),yt(Ht),yt(mt),yt(U),yt(Ht);let Tt=s.length/3,Xt=b.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);Ut(Xt[0]),Ut(Xt[1]),Ut(Xt[3]),Ut(Xt[1]),Ut(Xt[2]),Ut(Xt[3])}function yt(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function Ut(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dh[s.type]().fromJSON(s)),new i(n,t.options)}},kv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Jt(r,o),new Jt(a,l),new Jt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Jt(o,1-l),new Jt(c,1-f),new Jt(u,1-p),new Jt(v,1-m)]:[new Jt(a,1-l),new Jt(h,1-f),new Jt(d,1-p),new Jt(g,1-m)]}};function zv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var or=class i extends dl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ar=class i extends je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new ct,p=new Jt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let b=m+g,M=b,x=b+n+1,N=b+n+2,P=b+1;a.push(M,x,P),a.push(x,N,P)}}this.setIndex(a),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ms=class i extends je{constructor(t=new Ii([new Jt(0,.5),new Jt(-.5,-.5),new Jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;Ls.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];Ls.isClockWise(b)===!0&&(p[g]=b.reverse())}let v=Ls.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];d=d.concat(b)}for(let g=0,m=d.length;g<m;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,m=v.length;g<m;g++){let b=v[g],M=b[0]+f,x=b[1]+f,N=b[2]+f;n.push(M,x,N),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Hv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Hv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Hs=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new ct,u=new ct,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let N=0;N<=e;N++){let P=N/e;f.x=-t*Math.cos(s+P*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+P*r)*Math.sin(o+M*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(P+x,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let M=h[m][b+1],x=h[m][b],N=h[m+1][b],P=h[m+1][b+1];(m!==0||o>0)&&d.push(M,x,P),(m!==n-1||l<Math.PI)&&d.push(x,N,P)}this.setIndex(d),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gl=class extends gn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},ln=class extends Os{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=md,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var jr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fh=class extends jr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xu,endingEnd:Xu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qu:r=t,a=2*e-n;break;case Yu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qu:o=t,l=2*n-e;break;case Yu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let N=0;N!==a;++N)r[N]=m*o[h+N]+b*o[c+N]+M*o[l+N]+x*o[f+N];return r}},Bh=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Oh=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wa(e,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wa(t.times,Array),values:Wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ja:e=this.InterpolantFactoryMethodDiscrete;break;case ch:e=this.InterpolantFactoryMethodLinear;break;case $l:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return ch;case this.InterpolantFactoryMethodSmooth:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Vv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$l,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=ch;var lr=class extends Xi{constructor(t,e,n){super(t,e,n)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Ja;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends Xi{};kh.prototype.ValueTypeName="color";var zh=class extends Xi{};zh.prototype.ValueTypeName="number";var Hh=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ns.slerpFlat(r,0,o,c-a,o,c,l);return r}},xl=class extends Xi{InterpolantFactoryMethodLinear(t){return new Hh(this.times,this.values,this.getValueSize(),t)}};xl.prototype.ValueTypeName="quaternion";xl.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Xi{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Ja;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends Xi{};Vh.prototype.ValueTypeName="vector";var Kf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Gh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Gv=new Gh,jo=class{constructor(t){this.manager=t!==void 0?t:Gv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wh=class extends jo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Kf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Go("img");function l(){h(),Kf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var vl=class extends jo{constructor(t){super(t)}load(t,e,n,s){let r=new On,o=new Wh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},yl=class extends Tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new be(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qr=class extends yl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ec=new Ke,jf=new ct,Qf=new ct,Xh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;jf.setFromMatrixPosition(t.matrixWorld),e.position.copy(jf),Qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qf),e.updateMatrixWorld(),Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qh=class extends Xh{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends yl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new qh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _l=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=td(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=td();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function td(){return performance.now()}var fu="\\[\\]\\.:\\/",Wv=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",Xv="[^"+fu.replace("\\.","")+"]",qv=/((?:WC+[\/:])*)/.source.replace("WC",du),Yv=/(WCOD+)?/.source.replace("WCOD",Xv),$v=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),Zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),Jv=new RegExp("^"+qv+Yv+$v+Zv+"$"),Kv=["material","materials","bones","map"],Yh=class{constructor(t,e,n){let s=n||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_n=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wv,"")}static parseTrackName(t){let e=Jv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=Yh;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P_=new Float32Array(1);var ed=new Ke,Ml=class{constructor(t,e,n=0,s=1/0){this.ray=new tl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ed.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(t,e=!0,n=[]){return $h(t,this,n,e),n.sort(nd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$h(t[s],this,n,e);return n.sort(nd),n}};function nd(i,t){return i.distance-t.distance}function $h(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)$h(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Tl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},jv=new ss(-1,1,1,-1,0,1),pu=class extends je{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}},Qv=new pu,Gs=class{constructor(t){this._mesh=new Xe(Qv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,jv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ro=class extends Mi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof gn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vs.clone(t.uniforms),this.material=new gn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Gs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Qo=class extends Mi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Al=class extends Mi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Rl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Jt);this._width=n.width,this._height=n.height,e=new En(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ro(Tl),this.copyPass.material.blending=ts,this.clock=new _l}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qo!==void 0&&(o instanceof Qo?n=!0:o instanceof Al&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Jt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cl=class extends Mi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new be}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Pd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var oo=class i extends Mi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Jt(t.x,t.y):new Jt(256,256),this.clearColor=new be(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new En(r,o,{type:jn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new En(r,o,{type:jn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new En(r,o,{type:jn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Pd;this.highPassUniforms=Vs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Jt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ct(1,1,1),new ct(1,1,1),new ct(1,1,1),new ct(1,1,1),new ct(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Tl;this.copyUniforms=Vs.clone(h.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ns,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new be,this.oldClearAlpha=1,this.basic=new Un,this.fsQuad=new Gs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Jt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new gn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Jt(.5,.5)},direction:{value:new Jt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}};oo.BlurDirectionX=new Jt(1,0);oo.BlurDirectionY=new Jt(0,1);var Id={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Pl=class extends Mi{constructor(){super();let t=Id;this.uniforms=Vs.clone(t.uniforms),this.material=new gl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Gs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},en.getTransfer(this._outputColorSpace)===an&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===eo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function ri(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new je,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Dd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let p=Dd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Dd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new dn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);a.setComponent(u+f,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ta(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,M=a.length;b<M;b++){let x=a[b],N=i.attributes[x];l[x]=new N.constructor(new N.array.constructor(N.count*N.itemSize),N.itemSize,N.normalized);let P=i.morphAttributes[x];P&&(c[x]||(c[x]=[]),P.forEach((T,C)=>{let w=new T.array.constructor(T.count*T.itemSize);c[x][C]=new T.constructor(w,T.itemSize,T.normalized)}))}let d=t*.5,p=Math.log10(1/t),v=Math.pow(10,p),g=d*v;for(let b=0;b<r;b++){let M=n?n.getX(b):b,x="";for(let N=0,P=a.length;N<P;N++){let T=a[N],C=i.getAttribute(T),w=C.itemSize;for(let _=0;_<w;_++)x+=`${~~(C[f[_]](M)*v+g)},`}if(x in e)h.push(e[x]);else{for(let N=0,P=a.length;N<P;N++){let T=a[N],C=i.getAttribute(T),w=i.morphAttributes[T],_=C.itemSize,A=l[T],$=c[T];for(let O=0;O<_;O++){let I=f[O],B=u[O];if(A[B](o,C[I](M)),w)for(let k=0,X=w.length;k<X;k++)$[k][B](o,w[k][I](M))}}e[x]=o,h.push(o),o++}}let m=i.clone();for(let b in i.attributes){let M=l[b];if(m.setAttribute(b,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),b in c)for(let x=0;x<c[b].length;x++){let N=c[b][x];m.morphAttributes[b][x]=new N.constructor(N.array.slice(0,o*N.itemSize),N.itemSize,N.normalized)}}return m.setIndex(h),m}function sn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var ao=(i,t=2)=>Math.round(i*10**t)/10**t;function Hn(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l?Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)):0;return Math.hypot(i-e-o*c,t-n-a*c)}function rs(i,t){let e=[...i].sort((x,N)=>x[0]-N[0]||x[1]-N[1]),n=(x,N,P)=>(N[0]-x[0])*(P[1]-x[1])-(N[1]-x[1])*(P[0]-x[0]),s=[],r=[];for(let x of e){for(;s.length>=2&&n(s[s.length-2],s[s.length-1],x)<=0;)s.pop();s.push(x)}for(let x of e.reverse()){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],x)<=0;)r.pop();r.push(x)}let o=s.slice(0,-1).concat(r.slice(0,-1)),a=null;for(let x=0;x<o.length;x++){let N=o[x],P=o[(x+1)%o.length],T=Math.hypot(P[0]-N[0],P[1]-N[1]);if(T<1e-6)continue;let C=(P[0]-N[0])/T,w=(P[1]-N[1])/T,_=1e9,A=-1e9,$=1e9,O=-1e9;for(let[B,k]of o){let X=B*C+k*w,E=-B*w+k*C;X<_&&(_=X),X>A&&(A=X),E<$&&($=E),E>O&&(O=E)}let I=(A-_)*(O-$);(!a||I<a.A)&&(a={A:I,ux:C,uy:w,s0:_,s1:A,t0:$,t1:O})}if(!a)return null;let{ux:l,uy:c,s0:h,s1:f,t0:u,t1:d}=a,p=f-h,v=d-u,g=(h+f)/2,m=(u+d)/2,b=g*l-m*c,M=g*c+m*l;return p<v&&([l,c]=[-c,l],[p,v]=[v,p]),p<.5||v<.5?null:{c:[ao(b),ao(M)],u:[ao(l,4),ao(c,4)],a:ao(p/2),b:ao(v/2),fill:t/Math.max(1,p*v)}}var Qn=class{constructor(t){this.half=t,this.n=Math.ceil(2*t),this.d=new Uint8Array(this.n*this.n)}at(t,e){let n=Math.floor(t+this.half),s=Math.floor(e+this.half);return n>=0&&s>=0&&n<this.n&&s<this.n?this.d[s*this.n+n]:0}fill(t){let{n:e,half:n,d:s}=this,r=1e9,o=-1e9;for(let a of t)for(let l of a)l[1]<r&&(r=l[1]),l[1]>o&&(o=l[1]);for(let a=Math.max(0,Math.floor(r+n));a<=Math.min(e-1,Math.floor(o+n));a++){let l=a-n+.5,c=[];for(let h of t)for(let f=0;f<h.length;f++){let u=h[f],d=h[(f+1)%h.length];u[1]>l!=d[1]>l&&c.push(u[0]+(l-u[1])/(d[1]-u[1])*(d[0]-u[0]))}c.sort((h,f)=>h-f);for(let h=0;h+1<c.length;h+=2)for(let f=Math.max(0,Math.round(c[h]+n));f<Math.min(e,Math.round(c[h+1]+n));f++)s[a*e+f]=1}}stroke(t,e,n=!1){let{n:s,half:r,d:o}=this,a=n?t.length:t.length-1;for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%t.length],f=Math.max(1,Math.ceil(Math.hypot(h[0]-c[0],h[1]-c[1])/8));for(let u=0;u<f;u++){let d=c[0]+(h[0]-c[0])*u/f,p=c[1]+(h[1]-c[1])*u/f,v=c[0]+(h[0]-c[0])*(u+1)/f,g=c[1]+(h[1]-c[1])*(u+1)/f,m=Math.max(0,Math.floor(Math.min(d,v)-e+r)),b=Math.min(s-1,Math.floor(Math.max(d,v)+e+r)),M=Math.max(0,Math.floor(Math.min(p,g)-e+r)),x=Math.min(s-1,Math.floor(Math.max(p,g)+e+r));for(let N=M;N<=x;N++)for(let P=m;P<=b;P++)!o[N*s+P]&&Hn(P-r+.5,N-r+.5,d,p,v,g)<=e&&(o[N*s+P]=1)}}}};var lo=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},qi=(i,t,e)=>i+(t-i)*e,Ud=i=>[i>>16&255,i>>8&255,i&255],Nn=(i,t=1)=>`rgba(${Ud(i).join(",")},${t})`;function Ld(i){let t=sn(i),e=256,n=new Float32Array(e*e);for(let o=0;o<n.length;o++)n[o]=t();let s=(o,a)=>n[(a&255)<<8|o&255],r=(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,f=a-c,u=h*h*(3-2*h),d=f*f*(3-2*f);return qi(qi(s(l,c),s(l+1,c),u),qi(s(l,c+1),s(l+1,c+1),u),d)};return(o,a,l=4)=>{let c=0,h=.5,f=0;for(let u=0;u<l;u++)c+=r(o,a)*h,f+=h,o*=2.03,a*=2.03,h*=.5;return c/f}}var ty={apocalypse:{sun:15786672,sunPower:3.6,sunDir:[-.45,.66,.42],skyLight:11186320,groundLight:3814698,ambient:2.1,fog:9277807,fogDensity:.0012,exposure:1.25,ground:[6051655,8024665,9537636,2762274],woodFloor:3815215,pitch:6772794,play:6112822,trail:5524797,trailEdge:2499357,road:3355442,roadEdge:1776152,main:3815992,mainEdge:1907738,water:4155938,waterRim:10935356,waterGlow:5213978,wall:[9407616,8025964,10130564,7104348,8747626],roof:[3815734,5913900,4473404,3026219,5064248],trunk:2827810,leaf:[5065260,5919282,4144424],accent:[6965802],accentShare:.1,glow:16742954,bloom:.45,detail:{grass:["ash",11],wood:["mud",10],trail:["cracked",7],road:["asphalt",13]}}};function ey(i,t,e,n,s={}){let r=n,o=i.half,a=r/(2*o),l=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=E=>(E+o)*a,f=E=>(o-E)*a,u=Ld(11),d=Ld(29),p=sn(5),v=e==="apocalypse";{let et=c.createImageData(1024,1024),ht=t.ground.map(Ud);for(let St=0;St<1024;St++)for(let Et=0;Et<1024;Et++){let H=u(Et/90,St/90,5),Q=d(Et/28,St/28,4),At=d(Et/260+9,St/260+3,3),Y=Math.min(1,Math.max(0,(H-.3)*2.2)),pt=Y<.5?ht[0].map((ut,mt)=>qi(ut,ht[1][mt],Y*2)):ht[1].map((ut,mt)=>qi(ut,ht[2][mt],(Y-.5)*2)),D=Math.min(1,Math.max(0,(At-(v?.5:.58))*6));pt=pt.map((ut,mt)=>qi(ut,ht[3][mt],D*(v?.85:.55)));let yt=.86+Q*.28,Ut=(St*1024+Et)*4;et.data[Ut]=pt[0]*yt,et.data[Ut+1]=pt[1]*yt,et.data[Ut+2]=pt[2]*yt,et.data[Ut+3]=255}let at=document.createElement("canvas");at.width=at.height=1024,at.getContext("2d").putImageData(et,0,0),c.imageSmoothingQuality="high",c.drawImage(at,0,0,r,r)}let g=E=>{c.beginPath();for(let et of E)for(let ht of et)ht.forEach(([at,St],Et)=>Et?c.lineTo(h(at),f(St)):c.moveTo(h(at),f(St))),c.closePath()},m=(E,et)=>{let ht=Math.max(2,E),at=Math.ceil(r/ht),St=document.createElement("canvas");St.width=St.height=at;let Et=St.getContext("2d");Et.scale(1/ht,1/ht);let H=[c.beginPath,c.moveTo,c.lineTo,c.closePath];et(Et),c.imageSmoothingEnabled=!0,c.drawImage(St,0,0,r,r)},b=(E,et)=>{E.beginPath();for(let ht of et)for(let at of ht)at.forEach(([St,Et],H)=>H?E.lineTo(h(St),f(Et)):E.moveTo(h(St),f(Et))),E.closePath()};{let E=v?[1841686,8024400,2762272,9077864]:[8824906,3103274,11124060,4091440];for(let ht=0;ht<9e4;ht++){let at=p()*r,St=p()*r,Et=(.25+p()*.5)*a;c.strokeStyle=Nn(E[Math.floor(p()*E.length)],.28+p()*.3),c.lineWidth=.09*a,c.beginPath(),c.moveTo(at,St),c.lineTo(at+(p()-.5)*Et,St-Et),c.stroke()}let et=v?[]:[15919824,15254090,11832024,14711402];for(let ht=0;ht<(v?0:420);ht++){let at=p()*r,St=p()*r,Et=et[Math.floor(p()*et.length)];if(!(u(at/300,St/300,2)<.5))for(let H=0;H<26;H++)c.fillStyle=Nn(Et,.5+p()*.4),c.beginPath(),c.arc(at+(p()-.5)*7*a,St+(p()-.5)*7*a,(.09+p()*.1)*a,0,7),c.fill()}}m(10,E=>{b(E,i.wood),E.fillStyle=Nn(t.woodFloor,.78),E.fill("evenodd")});for(let E of i.lawns){let et=E.k==="pitch"?t.pitch:E.k==="play"?t.play:t.ground[2];if(m(4,ht=>{b(ht,[E.p]),ht.fillStyle=Nn(et,E.k==="lawn"?.45:.95),ht.fill("evenodd")}),E.k==="pitch"){c.save(),g([E.p]),c.clip("evenodd"),c.fillStyle=Nn(v?0:16777215,.05);for(let ht=-r;ht<r*2;ht+=14*a)c.save(),c.translate(ht,0),c.rotate(.5),c.fillRect(0,-r,7*a,r*3),c.restore();c.restore(),c.strokeStyle=Nn(v?9077350:15787720,v?.35:.6),c.lineWidth=.5*a,g([E.p]),c.stroke()}}m(8,E=>{E.fillStyle="rgba(0,0,0,0.55)",E.strokeStyle="rgba(0,0,0,0.5)",E.lineWidth=5*a,b(E,i.walls.map(et=>[et.p])),E.fill(),E.stroke()});let M=document.createElement("canvas");M.width=M.height=r;let x=M.getContext("2d");x.lineCap=x.lineJoin=c.lineCap=c.lineJoin="round";let N=(E,et)=>{E.beginPath(),et.p.forEach(([ht,at],St)=>St?E.lineTo(h(ht),f(at)):E.moveTo(h(ht),f(at)))},P=(E,et,ht=0)=>{for(let at of et)E.lineWidth=Math.max(.2,at.w+ht)*a,N(E,at),E.stroke()},T=(E,et)=>{x.globalCompositeOperation="source-over",x.clearRect(0,0,r,r),x.fillStyle=x.strokeStyle="#fff",E(x),x.globalCompositeOperation="source-atop",et(x),x.globalCompositeOperation="source-over",c.drawImage(M,0,0)},C=(E,et,ht,at,St,Et)=>{for(let H=0;H<et;H++)E.fillStyle=Nn(ht[Math.floor(p()*ht.length)],Et*(.4+p()*.6)),E.beginPath(),E.ellipse(p()*r,p()*r,at+p()*(St-at),at+p()*(St-at),p()*3,0,7),E.fill()},w=E=>i.lines.filter(et=>et.k===E),_=w("trail");m(3,E=>{E.lineCap=E.lineJoin="round",E.strokeStyle=Nn(t.trailEdge,.6),P(E,_,1.6)}),T(E=>P(E,_),E=>{E.fillStyle=Nn(t.trail,.95),E.fillRect(0,0,r,r),C(E,9e3,[t.trailEdge,t.ground[2]],.15*a,.5*a,.5)});let A=()=>{let E=.85*a,et=Math.max(8,Math.round(60/.85)),ht=Math.round(et*E),at=document.createElement("canvas");at.width=at.height=ht;let St=at.getContext("2d"),Et=sn(17);for(let H=0;H<et;H++)for(let Q=0;Q<et;Q++){let At=Et(),Y=(Q+H%2*.5)*(ht/et),pt=(H+.5)*(ht/et);St.fillStyle=At<.5?`rgba(255,244,220,${.05+At*.16})`:`rgba(30,22,12,${(At-.5)*.3})`;for(let D of[0,-ht])St.beginPath(),St.ellipse(Y+D+(Et()-.5)*2,pt+(Et()-.5)*2,E*.36,E*.3,0,0,7),St.fill()}return c.createPattern(at,"repeat")},$=w("main"),O=[];for(let[E,et,ht]of[[w("road"),t.road,t.roadEdge],[$,t.main,t.mainEdge]])E.length&&(m(6,at=>{at.lineCap=at.lineJoin="round",at.strokeStyle=Nn(ht,.75),P(at,E,4.5)}),c.strokeStyle=Nn(ht,.9),P(c,E,.45),T(at=>P(at,E),at=>{if(at.fillStyle=Nn(et),at.fillRect(0,0,r,r),v){C(at,26e3,[1710617,4473664,3814699],.2*a,1.6*a,.55),at.strokeStyle="rgba(8,8,8,0.75)",at.lineWidth=.16*a;for(let St=0;St<5200;St++){let Et=p()*r,H=p()*r,Q=p()*7;at.beginPath(),at.moveTo(Et,H);for(let At=0;At<6;At++)Q+=(p()-.5)*1.6,Et+=Math.cos(Q)*a*1.6,H+=Math.sin(Q)*a*1.6,at.lineTo(Et,H);at.stroke()}C(at,5e3,[4868650,5920306],.3*a,1.1*a,.5)}else s.cobbles||(at.fillStyle=A(),at.fillRect(0,0,r,r))}));if(v){c.strokeStyle=Nn(10130034,.42),c.lineWidth=.18*a,c.lineCap="butt";for(let E of i.lines)E.k==="trail"||E.w<6||(c.setLineDash([3*a,4.5*a+p()*8*a]),c.lineDashOffset=p()*40,N(c,E),c.stroke());c.setLineDash([]),c.lineCap="round"}let I=[...i.waterLines||[],...O],B=(E,et=0)=>{i.water.length&&(b(E,i.water),E.fill("evenodd"),et&&(E.globalCompositeOperation="destination-out",E.lineWidth=2*et*a,E.stroke(),E.globalCompositeOperation="source-over")),P(E,I,-2*et)};m(5,E=>{E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle=Nn(v?1842962:2306076,.8),b(E,i.water),E.lineWidth=4*a,E.stroke(),P(E,I,4)}),T(E=>B(E),E=>{E.fillStyle=Nn(t.waterRim),E.fillRect(0,0,r,r)}),T(E=>B(E,.55),E=>{E.fillStyle=Nn(t.water),E.fillRect(0,0,r,r)}),g(i.pools),c.fillStyle=Nn(v?2832924:4165530),c.fill("evenodd");let k=document.createElement("canvas");k.width=k.height=Math.min(r,2048);{let E=k.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,k.width,k.height),E.scale(k.width/r,k.width/r),E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle="#fff",B(E,.2)}let X=document.createElement("canvas");X.width=X.height=1024;{let E=X.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,1024,1024),E.scale(1024/r,1024/r),E.lineCap=E.lineJoin="round",E.fillStyle="#00f",b(E,i.wood),E.fill("evenodd"),E.strokeStyle="#0f0",P(E,_),E.strokeStyle="#f00",P(E,w("road")),P(E,$),E.fillStyle=E.strokeStyle="#fff",B(E)}M.width=M.height=1;for(let[E,et,ht,at]of i.trees){let St=ht*(v?.22:.42)*a,Et=c.createRadialGradient(h(E),f(et),0,h(E),f(et),St);Et.addColorStop(0,`rgba(0,0,0,${at?.42:.3})`),Et.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=Et,c.fillRect(h(E)-St,f(et)-St,St*2,St*2)}return{canvas:l,X:h,Y:f,k:a,ctx:c,wetMask:k,kinds:X,wet:i.water.length+I.length>0}}function ny(i,t={}){let s=document.createElement("canvas"),r=document.createElement("canvas");s.width=r.width=512,s.height=r.height=256;let o=s.getContext("2d"),a=r.getContext("2d"),l=sn(3);a.fillStyle="#000",a.fillRect(0,0,512,256);{o.fillStyle="#e8e6de",o.fillRect(0,0,512,256),t.stained&&(o.drawImage(t.stained,0,0,256,256),o.drawImage(t.stained,256,0,256,256),o.fillStyle="rgba(232,230,222,0.3)",o.fillRect(0,0,512,256));for(let h=0;h<256;h+=16)o.fillStyle=`rgba(0,0,0,${.06+l()*.08})`,o.fillRect(0,h,512,2);for(let h=0;h<90;h++){let f=l()*512,u=3+l()*22,d=o.createLinearGradient(0,0,0,120+l()*136);d.addColorStop(0,`rgba(${30+l()*50},${22+l()*25},10,${.25+l()*.3})`),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(f,0,u,256)}for(let h=0;h<1800;h++)o.fillStyle=`rgba(0,0,0,${l()*.16})`,o.fillRect(l()*512,l()*256,1+l()*9,1+l()*9);let c=o.createLinearGradient(0,166,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(18,16,12,0.75)"),o.fillStyle=c,o.fillRect(0,166,512,90);for(let[h,f]of[[90,!1],[346,!0]]){if(o.fillStyle="#1b1a18",o.fillRect(h-5,96,86,96),o.fillStyle="#050505",o.fillRect(h,101,76,86),f){o.fillStyle="#5a4a36";for(let d=0;d<4;d++)o.save(),o.translate(h+38,112+d*22),o.rotate((l()-.5)*.25),o.fillRect(-46,-7,92,13),o.restore()}else o.strokeStyle="rgba(190,200,200,0.35)",o.lineWidth=2,o.beginPath(),o.moveTo(h,187),o.lineTo(h+22,150),o.lineTo(h+40,176),o.lineTo(h+60,140),o.lineTo(h+76,187),o.stroke();let u=o.createLinearGradient(0,30,0,100);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=u,o.fillRect(h-12,30,100,70)}}return[s,r]}function iy(i,t={}){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=sn(8);{s.fillStyle="#b8b4aa",s.fillRect(0,0,256,256),t.rust&&(s.drawImage(t.rust,0,0,256,256),s.fillStyle="rgba(210,200,185,0.45)",s.fillRect(0,0,256,256));for(let o=0;o<256;o+=32)s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(o,0,3,256),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+3,0,3,256);for(let o=0;o<500;o++)s.fillStyle=`rgba(${90+r()*70},${40+r()*30},${15+r()*15},${r()*.4})`,s.beginPath(),s.ellipse(r()*256,r()*256,2+r()*22,2+r()*12,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";for(let o=0;o<7;o++){let a=r()*256,l=r()*256;s.beginPath();for(let c=0;c<7;c+=.5){let h=10+r()*26;s.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h*.8)}s.closePath(),s.fill()}s.globalCompositeOperation="source-over"}return n}function Il(i,t=!0){let e=new fi(i);return e.colorSpace=Mn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Fs),e}var ea=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2];(u*g-d*v)*s[0]+(d*p-f*g)*s[1]+(f*v-u*p)*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}mesh(t){let e=new je;e.setAttribute("position",new Se(this.pos,3)),e.setAttribute("normal",new Se(this.nor,3)),e.setAttribute("uv",new Se(this.uv,2)),e.setAttribute("color",new Se(this.col,3));let n=new Xe(e,t);return n.castShadow=n.receiveShadow=!0,n}},co=(i,t=1)=>{let e=new be(i);return[e.r*t,e.g*t,e.b*t]},ho=(i,t,e)=>[i,e,-t];function Nd(i,t,e={}){let n=ty.apocalypse,s=!0,r=new yn,o=sn(21),a=i.half,l=e.art||{},c=ey(i,n,t,e.groundSize||4096,l),h=[],f=3.2,u=3,[d,p]=ny(t,l),v=new ln({map:Il(d),vertexColors:!0,roughness:.92,side:fn});s||(v.emissiveMap=Il(p),v.emissive=new be(16757338),v.emissiveIntensity=2.6);let g=new ln({map:Il(iy(t,l)),vertexColors:!0,roughness:s?.8:.72,metalness:s?.25:0,side:fn,alphaTest:s?.5:0}),m=new ea,b=new ea,M=new ea,x=[],N=Y=>s&&lo(Y*3.7+1)<.32;for(let Y of i.walls){let pt=Y.p,D=pt.length-1,yt=0;for(let Tt=0;Tt<D;Tt++)yt+=pt[Tt][0]*pt[Tt+1][1]-pt[Tt+1][0]*pt[Tt][1];let Ut=yt>0?1:-1,ut=co(n.wall[Math.floor(Y.t*n.wall.length)%n.wall.length],Y.s?.75:1),mt=ut.map(Tt=>Tt*(s?.5:.62)),U=N(Y.g),Ht=Math.floor(lo(Y.g+.5)*2)*f;for(let Tt=0;Tt<D;Tt++){let[Xt,Vt]=pt[Tt],[wt,kt]=pt[Tt+1],R=Math.hypot(wt-Xt,kt-Vt);if(R<.15)continue;let S=(kt-Vt)/R*Ut,ft=-(wt-Xt)/R*Ut,J=[S,0,-ft];for(let Mt=1+o()*3;Mt<R-.5;Mt+=2.2+o()*5)o()<(U?.9:.42)&&x.push([Xt+(wt-Xt)*Mt/R+S*(.9+o()*1.4),Vt+(kt-Vt)*Mt/R+ft*(.9+o()*1.4),U]);let gt=U?Math.max(1,Math.round(R/1.3)):1,lt=U?Y.h*(.3+.7*lo(Xt*13.1+Vt*7.3)):Y.h;for(let Mt=0;Mt<gt;Mt++){let It=Mt/gt,Wt=(Mt+1)/gt,ie=qi(Xt,wt,It),zt=qi(Vt,kt,It),qt=qi(Xt,wt,Wt),ye=qi(Vt,kt,Wt),xe=U?Mt===gt-1?Y.h*(.3+.7*lo(wt*13.1+kt*7.3)):Y.h*(.25+.75*o()):Y.h,se=(Ht+R*It)/f,De=(Ht+R*Wt)/f,Ee=Ve=>ut.map((dt,oe)=>qi(mt[oe],dt,Math.min(1,Ve/2.2)));m.quad(ho(ie,zt,0),ho(qt,ye,0),ho(qt,ye,xe),ho(ie,zt,lt),J,[se,0],[De,0],[De,xe/u],[se,lt/u],mt,mt,Ee(xe),Ee(lt)),lt=xe}Ht+=R}}for(let Y of i.roofs){if(N(Y.g))continue;let[pt,D]=Y.c,[yt,Ut]=Y.u,ut=-Ut,mt=yt,U=.45,Ht=(lt,Mt,It)=>ho(pt+yt*lt+ut*Mt,D+Ut*lt+mt*Mt,It),Tt=s?.82:1,Xt=Y.h+Y.r*Tt,Vt=Y.a+(Y.row?.1:U),wt=Y.b+U,kt=Y.h-.22,R=co(n.roof[Math.floor(Y.t*n.roof.length)%n.roof.length]),S=R.map(lt=>lt*.8),ft=Math.hypot(wt,Xt-kt),J=!s&&l.tiles?4.6:2.4;for(let lt of[1,-1]){let Mt=Math.hypot(Xt-kt,wt),It=[ut*lt*(Xt-kt)/Mt,wt/Mt,-mt*lt*(Xt-kt)/Mt];b.quad(Ht(-Vt,lt*wt,kt),Ht(Vt,lt*wt,kt),Ht(Vt,0,Xt),Ht(-Vt,0,Xt),It,[0,0],[2*Vt/J,0],[2*Vt/J,ft/J],[0,ft/J],S,S,R,R)}let gt=co(n.wall[Math.floor(Y.t*7.3*n.wall.length)%n.wall.length],.9);for(let lt of[1,-1]){let Mt=[yt*lt,0,-Ut*lt];m.tri(Ht(lt*Y.a,-Y.b,Y.h),Ht(lt*Y.a,Y.b,Y.h),Ht(lt*Y.a,0,Y.h+Y.r*Tt),Mt,[.5-Y.b/f+.5,.02],[.5+Y.b/f+.5,.02],[1,.02+Y.r*Tt/u],gt)}if(!s&&Y.a>3&&lo(Y.g*9.1)<.7){let lt=(lo(Y.g*2.3)-.5)*Y.a*1.2,Mt=Y.b*.35,It=Y.h+Y.r*.4,Wt=Xt+.9,ie=.42,zt=co(8222316),qt=co(5920078),ye=[[-ie,-ie],[ie,-ie],[ie,ie],[-ie,ie]];for(let xe=0;xe<4;xe++){let[se,De]=ye[xe],[Ee,Ve]=ye[(xe+1)%4],dt=(se+Ee)/2,oe=(De+Ve)/2,Ot=Math.hypot(dt,oe),Zt=[(yt*dt+ut*oe)/Ot,0,-(Ut*dt+mt*oe)/Ot];b.quad(Ht(lt+se,Mt+De,It),Ht(lt+Ee,Mt+Ve,It),Ht(lt+Ee,Mt+Ve,Wt),Ht(lt+se,Mt+De,Wt),Zt,[.5,.5],[.5,.5],[.5,.5],[.5,.5],zt,zt,qt,qt)}}}for(let Y of i.flats){let pt=new Ii(Y.p.map(([mt,U])=>new Jt(mt,U))),D=new Ms(pt),yt=D.getAttribute("position"),Ut=D.getIndex(),ut=co(s?3486510:7038556);for(let mt=0;mt<Ut.count;mt+=3){let U=[0,1,2].map(Ht=>{let Tt=Ut.getX(mt+Ht);return ho(yt.getX(Tt),yt.getY(Tt),Y.h-(s?.4:.15))});M.tri(U[0],U[1],U[2],[0,1,0],[.5,.5],[.5,.5],[.5,.5],ut)}}r.add(m.mesh(v),b.mesh(g)),r.add(M.mesh(new ln({vertexColors:!0,roughness:1,side:fn})));let P=(Y,pt,D=e.treeDetail===1?1:2)=>{let yt=sn(Y),Ut=[];for(let Ht=0;Ht<pt;Ht++){let Tt=new or(1,D),Xt=Tt.getAttribute("position");for(let R=0;R<Xt.count;R++){let S=Xt.getX(R),ft=Xt.getY(R),J=Xt.getZ(R),gt=1+.16*Math.sin(S*5.1+Y+Ht)*Math.sin(ft*4.3+Ht*2)+.1*Math.sin(J*7.3+Y*3);Xt.setXYZ(R,S*gt,ft*gt*.85,J*gt)}let Vt=Ht===0?.5:.28+yt()*.16,wt=yt()*6.3,kt=Ht===0?0:.2+yt()*.22;Tt.scale(Vt,Vt,Vt),Tt.translate(Math.cos(wt)*kt,.62+(Ht===0?0:(yt()-.35)*.3),Math.sin(wt)*kt),Ut.push(Tt)}let ut=ta(mu(Ut),.001);ut.computeVertexNormals();let mt=ut.getAttribute("position"),U=new Float32Array(mt.count*3);for(let Ht=0;Ht<mt.count;Ht++){let Tt=.5+Math.min(1,Math.max(0,(mt.getY(Ht)-.25)/.7))*.62;U[Ht*3]=U[Ht*3+1]=U[Ht*3+2]=Tt}return ut.setAttribute("color",new dn(U,3)),ut},T=new di(.035,.06,.5,6);T.translate(0,.25,0);let C=Y=>{let pt=sn(Y),D=[],yt=new di(.018,.06,.8,5);yt.translate(0,.4,0),D.push(yt);for(let ut=0;ut<6;ut++){let mt=.2+pt()*.26,U=new di(.006,.02,mt,4);U.translate(0,mt/2,0),U.rotateZ(.5+pt()*.7),U.rotateY(pt()*6.3),U.translate(0,.32+pt()*.4,0),D.push(U)}let Ut=mu(D);return Ut.computeVertexNormals(),Ut},w=new ln({vertexColors:!0,roughness:.95,flatShading:!1}),_=new ln({color:n.trunk,roughness:1}),A=(Y,pt,D,yt={})=>({geo:P(Y,pt),far:e.treeDetail==="near"?P(Y,pt,1):null,mat:w,share:D,leafy:!0,...yt}),$=s?[{geo:C(1),mat:_,share:.4},{geo:C(2),mat:_,share:.35},A(4,2,.25,{thin:!0})]:[A(1,4,.4),A(2,5,.35),A(3,3,.25)],O=e.chunk||1e6,I=new Map;for(let Y of i.trees){if(s&&o()<.42)continue;let pt=o(),D=0;for(;D<$.length-1&&pt>$[D].share;)pt-=$[D].share,D++;let yt=`${D}:${Math.floor(Y[0]/O)}:${Math.floor(Y[1]/O)}`;I.has(yt)||I.set(yt,{kind:$[D],list:[],mid:e.chunk?[(Math.floor(Y[0]/O)+.5)*O,(Math.floor(Y[1]/O)+.5)*O]:[0,0]}),I.get(yt).list.push(Y)}let B=new Tn,k=new be;for(let{kind:Y,list:pt,mid:D}of I.values()){let yt=new ui(Y.geo,Y.mat,pt.length),Ut=Y.leafy?new ui(T,_,pt.length):null;pt.forEach(([mt,U,Ht],Tt)=>{let Xt=s&&!Y.leafy?(o()-.5)*.5:(o()-.5)*.08;B.position.set(mt-D[0],0,-(U-D[1])),B.rotation.set(Xt,o()*6.3,Xt*.6);let Vt=Ht*(Y.thin?.6:1);if(B.scale.set(Vt*(.85+o()*.3),Vt,Vt*(.85+o()*.3)),B.updateMatrix(),yt.setMatrixAt(Tt,B.matrix),Y.leafy){let wt=o()<n.accentShare,kt=wt?n.accent:n.leaf;k.setHex(kt[Math.floor(o()*kt.length)]).multiplyScalar(.8+o()*.4),yt.setColorAt(Tt,k),Ut.setMatrixAt(Tt,B.matrix)}}),yt.castShadow=yt.receiveShadow=!0;let ut=new yn;if(ut.position.set(D[0],0,-D[1]),Y.far){let mt=new ui(Y.far,Y.mat,pt.length);mt.instanceMatrix=yt.instanceMatrix,mt.instanceColor=yt.instanceColor,mt.castShadow=mt.receiveShadow=!0;let U=new al;U.addLevel(yt,0),U.addLevel(mt,e.nearTrees||300),ut.add(U)}else ut.add(yt);Ut&&(Ut.castShadow=!0,ut.add(Ut)),r.add(ut)}{let Y=s?new pl(.5,0):ta(new or(.5,1),.001);Y.computeVertexNormals();let pt=new ui(Y,new ln({roughness:1,flatShading:s}),x.length),D=s?[4867904,6051660,3749167,6971474]:[2906666,4027444,2377770,5933628,8014442];x.forEach(([yt,Ut,ut],mt)=>{let U=s?ut?.8+o()*1.8:.4+o()*.7:1.1+o()*1.5;B.position.set(yt,s?U*.12:U*.3,-Ut),B.rotation.set(o()*6,o()*6,o()*6),B.scale.set(U*(.8+o()*.6),U*(s?.5+o()*.5:.75),U*(.8+o()*.6)),B.updateMatrix(),pt.setMatrixAt(mt,B.matrix),pt.setColorAt(mt,k.setHex(D[Math.floor(o()*D.length)]).multiplyScalar(.8+o()*.4))}),pt.castShadow=pt.receiveShadow=!0,r.add(pt)}let X=[];for(let Y of i.lines){if(Y.k==="trail")continue;let pt=o()*20;for(let D=0;D<Y.p.length-1;D++){let[yt,Ut]=Y.p[D],[ut,mt]=Y.p[D+1],U=Math.hypot(ut-yt,mt-Ut),Ht=(ut-yt)/U,Tt=(mt-Ut)/U,Xt=30;for(let Vt=pt;Vt<U;Vt+=Xt){let wt=o()<.5?1:-1;o()<.55&&X.push([yt+Ht*Vt-Tt*wt*Y.w*.22,Ut+Tt*Vt+Ht*wt*Y.w*.22,Math.atan2(Tt,Ht)+(o()-.5)*.9])}pt=(pt-U)%Xt,pt<0&&(pt+=Xt)}}let E=([Y,pt])=>Math.abs(Y)<a-4&&Math.abs(pt)<a-4;{let Y=X.filter(E),pt=new Rn(4.6,.85,1.95);pt.translate(0,.68,0);let D=new Rn(2.4,.7,1.75);D.translate(-.25,1.42,0);let yt=mu([pt,D]);yt.computeVertexNormals();let Ut=new ui(yt,new ln({roughness:.75,metalness:.35}),Y.length),ut=[9062956,5591628,10117688,3815477,6715500,10239786,11569738];Y.forEach(([Ht,Tt,Xt],Vt)=>{B.position.set(Ht,-.12,-Tt),B.rotation.set((o()-.5)*.12,Xt,(o()-.5)*.16),B.scale.set(1,1,1),B.updateMatrix(),Ut.setMatrixAt(Vt,B.matrix),Ut.setColorAt(Vt,k.setHex(ut[Math.floor(o()*ut.length)])),o()<.1&&h.push([Ht,Tt,7,.75,!0])}),Ut.castShadow=Ut.receiveShadow=!0,r.add(Ut);let mt=h.filter(Ht=>Ht[4]),U=new ui(new Hs(.55,8,6),new Un({color:new be(n.glow).multiplyScalar(5),toneMapped:!1}),mt.length);mt.forEach(([Ht,Tt],Xt)=>{B.rotation.set(0,0,0),B.scale.set(1,1.5,1),B.position.set(Ht,1.5,-Tt),B.updateMatrix(),U.setMatrixAt(Xt,B.matrix)}),r.add(U)}{let Y=c.ctx,{X:pt,Y:D,k:yt}=c;for(let[Ut,ut,mt,U,Ht]of h){if(Ht){let Xt=Y.createRadialGradient(pt(Ut),D(ut),0,pt(Ut),D(ut),6*yt);Xt.addColorStop(0,"rgba(0,0,0,0.8)"),Xt.addColorStop(1,"rgba(0,0,0,0)"),Y.fillStyle=Xt,Y.fillRect(pt(Ut)-6*yt,D(ut)-6*yt,12*yt,12*yt)}Y.globalCompositeOperation="lighter";let Tt=Y.createRadialGradient(pt(Ut),D(ut),0,pt(Ut),D(ut),mt*yt);Tt.addColorStop(0,Nn(n.glow,U)),Tt.addColorStop(.4,Nn(n.glow,U*.3)),Tt.addColorStop(1,Nn(n.glow,0)),Y.fillStyle=Tt,Y.fillRect(pt(Ut)-mt*yt,D(ut)-mt*yt,2*mt*yt,2*mt*yt),Y.globalCompositeOperation="source-over"}}let et=Il(c.canvas,!1),ht=new ln({map:et,roughness:1});sy(ht,n,l,c.kinds,2*a);let at=new Xe(new hi(2*a,2*a),ht);at.rotation.x=-Math.PI/2,at.receiveShadow=!0,r.add(at);let St=new Xe(new hi(9e3,9e3),new ln({color:n.ground[1],roughness:1}));if(St.rotation.x=-Math.PI/2,St.position.y=-.05,St.receiveShadow=!0,r.add(St),c.wet){let Y=new fi(c.wetMask),pt=new Xe(new hi(2*a,2*a),new ln({color:n.water,roughness:.12,metalness:.1,transparent:!0,opacity:.7,alphaMap:Y,depthWrite:!1,emissive:n.waterGlow,emissiveIntensity:s?1.6:0}));pt.rotation.x=-Math.PI/2,pt.position.y=.06,pt.receiveShadow=!0,r.add(pt)}let Et=new to(n.sun,n.sunPower),H=new ct(...n.sunDir).normalize();Et.position.copy(H.multiplyScalar(900)),Et.castShadow=!0,Et.shadow.mapSize.set(e.shadowSize||4096,e.shadowSize||4096);let Q=Et.shadow.camera,At=e.shadowReach||a*1.05;return Q.left=-At,Q.right=At,Q.top=At,Q.bottom=-At,Q.near=100,Q.far=2e3,Et.shadow.bias=-4e-4,Et.shadow.normalBias=.35,Et.shadow.radius=s?6:2.5,r.add(Et,Et.target,new Qr(n.skyLight,n.groundLight,n.ambient)),{root:r,theme:n,fog:new Kr(n.fog,n.fogDensity)}}function sy(i,t,e,n,s){let r=Object.entries(t.detail||{}).map(([a,[l,c]])=>[a,e[l],c]);if(r.some(([,a])=>!a))return;let o={dKinds:{value:new fi(n)},dSize:{value:s}};for(let[a,l,c]of r){let h=new On(l);h.colorSpace=Mn,h.wrapS=h.wrapT=Fs,h.anisotropy=4,h.needsUpdate=!0;let f=document.createElement("canvas");f.width=f.height=16;let u=f.getContext("2d");u.drawImage(l,0,0,16,16);let d=u.getImageData(0,0,16,16).data,p=g=>Math.pow(g/255,2.2),v=[0,0,0];for(let g=0;g<d.length;g+=4)for(let m=0;m<3;m++)v[m]+=p(d[g+m])/256;o[`d_${a}`]={value:h},o[`m_${a}`]={value:new ct(...v)},o[`s_${a}`]={value:c}}i.userData.detail=o,i.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)}}function na(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n of Object.values(e))n&&n.isTexture&&n.dispose();e.dispose()}t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}function mu(i){let t=[],e=[],n=0;for(let r of i){let o=r.getAttribute("position"),a=r.getIndex();for(let l=0;l<o.count;l++)t.push(o.getX(l),o.getY(l),o.getZ(l));if(a)for(let l=0;l<a.count;l++)e.push(n+a.getX(l));else for(let l=0;l<o.count;l++)e.push(n+l);n+=o.count}let s=new je;return s.setAttribute("position",new Se(t,3)),s.setIndex(e),s}var uo=(i,t,e)=>Math.max(t,Math.min(e,i)),Fd=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function ry(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=sn(17),r=(a,l,c,h,f,u)=>{e.save(),e.translate(a,l),e.rotate(f),e.fillStyle=`hsl(${86+s()*30}, ${22+s()*18}%, ${u*.82}%)`,e.beginPath(),e.moveTo(-c/2,0),e.quadraticCurveTo(0,-h,c/2,0),e.quadraticCurveTo(0,h,-c/2,0),e.fill(),e.strokeStyle="rgba(30,40,10,0.35)",e.lineWidth=Math.max(1,h*.12),e.beginPath(),e.moveTo(-c/2,0),e.lineTo(c/2,0),e.stroke(),e.restore()},o=(a,l,c,h,f)=>{let u=a+n/2,d=l+n/2;e.save(),e.beginPath(),e.rect(a+2,l+2,n-4,n-4),e.clip(),e.strokeStyle="#3a2a1c",e.lineWidth=i/300;for(let p=0;p<7;p++){let v=s()*6.28;e.beginPath(),e.moveTo(u,d+n*.25),e.lineTo(u+Math.cos(v)*n*.38,d+Math.sin(v)*n*.38),e.stroke()}for(let p=0;p<c;p++){let v=s()*6.28,g=Math.sqrt(s())*n*.43,m=u+Math.cos(v)*g,b=d+Math.sin(v)*g*.9,M=30+g/(n*.43)*26-(b-d)/n*22+s()*12;r(m,b,h*(.7+s()*.6),f*(.7+s()*.5),v+(s()-.5)*1.4,uo(M,18,64))}e.restore()};e.clearRect(0,0,i,i),o(0,0,650,i*.034,i*.015),o(n,0,1e3,i*.021,i*.01);{let l=n,c=0+n/2,h=l+n/2;e.save(),e.beginPath(),e.rect(2,l+2,n-4,n-4),e.clip();for(let f=0;f<40;f++){let u=s()*6.28,d=n*(.2+s()*.22),p=c+Math.cos(u)*d,v=h+Math.sin(u)*d*.7;e.strokeStyle="#2a2016",e.lineWidth=i/400,e.beginPath(),e.moveTo(c,h),e.lineTo(p,v),e.stroke();for(let g=0;g<40;g++){let m=s(),b=c+(p-c)*m,M=h+(v-h)*m,x=u+(s()<.5?1:-1)*(.5+s()*.6),N=n*.05*(1-m*.5);e.strokeStyle=`hsl(${120+s()*30}, ${22+s()*15}%, ${16+s()*22}%)`,e.lineWidth=i/500,e.beginPath(),e.moveTo(b,M),e.lineTo(b+Math.cos(x)*N,M+Math.sin(x)*N),e.stroke()}}e.restore()}{let a=n,l=n;e.fillStyle="#6e6458",e.fillRect(a,l,n,n);for(let c=0;c<900;c++){let h=a+s()*n,f=l+s()*n,u=8+s()*60,d=50+s()*80;e.fillStyle=`rgba(${d},${d*.9},${d*.78},${.25+s()*.4})`,e.fillRect(h,f,1+s()*4,u)}for(let c=0;c<160;c++)e.fillStyle=`rgba(20,16,12,${.3+s()*.4})`,e.fillRect(a+s()*n,l+s()*n,1+s()*2,20+s()*90)}return t}var Bd={broad:[0,.5],small:[.5,.5],needle:[0,0],bark:[.5,0]},gu={oak:{cell:"broad",cards:120,far:16,bark:[.24,.2,.17],tint:[.29,.33,.14],spread:.62,base:.34,top:.98,lumps:6},beech:{cell:"broad",cards:100,far:14,bark:[.4,.39,.37],tint:[.34,.37,.14],spread:.42,base:.3,top:1,lumps:5},birch:{cell:"small",cards:44,far:10,bark:[.85,.83,.78],tint:[.42,.45,.2],spread:.3,base:.42,top:1,lumps:4},pine:{cell:"needle",cards:54,far:12,bark:[.3,.21,.16],tint:[.15,.2,.14],spread:.3,base:.22,top:1,lumps:0},willow:{cell:"small",cards:100,far:14,bark:[.26,.23,.19],tint:[.37,.41,.21],spread:.6,base:.3,top:.85,lumps:6},dead:{cell:"broad",cards:8,far:4,bark:[.36,.33,.29],tint:[.42,.4,.22],spread:.55,base:.3,top:.95,lumps:5},bush:{cell:"broad",cards:26,far:8,bark:[.3,.26,.22],tint:[.25,.29,.12],spread:1,base:0,top:1,lumps:3}},gM=Object.keys(gu);function Od(i,t,e,n){let s=gu[i],r=sn(t*7+(e?1:0)*0+3),o=[],a=[],l=[],c=[],h=[],f=[],u=(w,_,A,$,O,I)=>{o.push(...w),a.push(..._),l.push(...A),c.push(...$),h.push(O),f.push(I)},d=(w,_,A,$,O,I,B,k,X,E,et,ht,at,St,Et,H)=>{u(w,$,B,E,at,H),u(_,O,k,et,St,H),u(A,I,X,ht,Et,H)},[p,v]=Bd.bark,g=(w,_,A,$,O,I,B)=>{let k=[_[0]-w[0],_[1]-w[1],_[2]-w[2]],X=Math.hypot(...k)||1,E=k.map(Q=>Q/X),et=Math.abs(E[1])<.9?[0,1,0]:[1,0,0],ht=[E[1]*et[2]-E[2]*et[1],E[2]*et[0]-E[0]*et[2],E[0]*et[1]-E[1]*et[0]],at=Math.hypot(...ht);for(let Q=0;Q<3;Q++)ht[Q]/=at;let St=[E[1]*ht[2]-E[2]*ht[1],E[2]*ht[0]-E[0]*ht[2],E[0]*ht[1]-E[1]*ht[0]],Et=(Q,At,Y)=>{let pt=Y/O*Math.PI*2,D=Math.cos(pt),yt=Math.sin(pt),Ut=[ht[0]*D+St[0]*yt,ht[1]*D+St[1]*yt,ht[2]*D+St[2]*yt];return[[Q[0]+Ut[0]*At,Q[1]+Ut[1]*At,Q[2]+Ut[2]*At],Ut]},H=s.bark;for(let Q=0;Q<O;Q++){let[At,Y]=Et(w,A,Q),[pt,D]=Et(w,A,Q+1),[yt,Ut]=Et(_,$,Q+1),[ut,mt]=Et(_,$,Q),U=p+.02+Q/O*.46,Ht=p+.02+(Q+1)/O*.46,Tt=H.map(Vt=>Vt*.55),Xt=H;d(At,pt,yt,Y,D,Ut,[U,v+.02],[Ht,v+.02],[Ht,v+.48],Tt,Tt,Xt,I,I,B,0),d(At,yt,ut,Y,Ut,mt,[U,v+.02],[Ht,v+.48],[U,v+.48],Tt,Xt,Xt,I,B,B,0)}},[m,b]=Bd[s.cell],M=[0,(s.base+s.top)/2+.02,0],x=(w,_,A,$=1,O=0)=>{let I=Math.abs(_[1])<.85?[0,1,0]:[1,0,0],B=[_[1]*I[2]-_[2]*I[1],_[2]*I[0]-_[0]*I[2],_[0]*I[1]-_[1]*I[0]],k=Math.hypot(...B);B=B.map(Ut=>Ut/k);let X=[_[1]*B[2]-_[2]*B[1],_[2]*B[0]-_[0]*B[2],_[0]*B[1]-_[1]*B[0]],E=r()*6.28,et=Math.cos(E),ht=Math.sin(E),at=[B[0]*et+X[0]*ht,B[1]*et+X[1]*ht,B[2]*et+X[2]*ht],St=[X[0]*et-B[0]*ht,X[1]*et-B[1]*ht,X[2]*et-B[2]*ht];if(O){X=[0,-1,0],B=[_[2],0,-_[0]];let Ut=Math.hypot(...B)||1;B=B.map(ut=>ut/Ut),at.splice(0,3,...B),St.splice(0,3,...X)}let Et=A/2,H=A*$/2,Q=(Ut,ut)=>[w[0]+at[0]*Et*Ut+St[0]*H*ut,w[1]+at[1]*Et*Ut+St[1]*H*ut,w[2]+at[2]*Et*Ut+St[2]*H*ut],At=[Q(-1,-1),Q(1,-1),Q(1,1),Q(-1,1)],Y=At.map(Ut=>{let ut=[Ut[0]-M[0],(Ut[1]-M[1])*1.3,Ut[2]-M[2]],mt=Math.hypot(...ut)||1,U=[ut[0]/mt*.75+_[0]*.25,ut[1]/mt*.75+_[1]*.25,ut[2]/mt*.75+_[2]*.25],Ht=Math.hypot(...U);return U.map(Tt=>Tt/Ht)}),pt=At.map(Ut=>{let ut=Math.hypot(Ut[0]-M[0],(Ut[1]-M[1])*1.2,Ut[2]-M[2])/(s.spread+.05),mt=uo((Ut[1]-s.base)/(s.top-s.base),0,1),U=uo(.14+.86*Math.pow(.55*uo(ut,0,1)+.45*mt,1.35),.12,1)*(.62+.38*(_[1]*.5+.5));return[U,U*.98,U*.94]}),D=[[m+.01,b+.01],[m+.49,b+.01],[m+.49,b+.49],[m+.01,b+.49]],yt=At.map(Ut=>uo(Ut[1],.2,1));d(At[0],At[1],At[2],Y[0],Y[1],Y[2],D[0],D[1],D[2],pt[0],pt[1],pt[2],yt[0],yt[1],yt[2],1),d(At[0],At[2],At[3],Y[0],Y[2],Y[3],D[0],D[2],D[3],pt[0],pt[2],pt[3],yt[0],yt[2],yt[3],1)},N=Math.max(4,Math.round((e?s.far:s.cards)*(n&&!e?.62:1))),P=e?4:6,T=[(r()-.5)*.06,0,(r()-.5)*.06];if(i==="pine"){g([0,0,0],[T[0],1,T[2]],.016,.003,P,0,.6);for(let w=0;w<N;w++){let _=w/N,A=s.base+(s.top-s.base)*(1-Math.pow(1-_,1.2))*.95,$=(1-(A-s.base)/(s.top-s.base))*.27+.03,O=w*2.4+r()*.6,I=$*(.5+r()*.5),B=[Math.cos(O)*I+T[0]*A,A,Math.sin(O)*I+T[2]*A];x(B,[Math.cos(O)*.5,.85,Math.sin(O)*.5],(e?.3:.17)*(.8+$*2),1)}}else if(i==="bush")for(let w=0;w<N;w++){let _=r()*6.28,A=r()*1.3,$=.35+r()*.2,O=[Math.cos(_)*Math.cos(A),Math.sin(A),Math.sin(_)*Math.cos(A)];x([O[0]*$,.35+O[1]*$*.7,O[2]*$],O,e?.75:.5,1)}else{let w=s.base+.04+r()*.06,_=[T[0],w,T[2]],A=i==="birch"?.011:i==="dead"?.026:.02;g([0,-.05,0],_,A*1.35,A,P,0,.15);let $=[],O=s.lumps+Math.floor(r()*2);for(let I=0;I<O;I++){let B=I/O*6.28+r()*.8,k=r(),X=s.spread*(.45+r()*.4)*(i==="beech"||i==="birch"?.75:1),E=s.base+.12+(s.top-s.base-.2)*(i==="beech"?k:.25+k*.6);$.push([Math.cos(B)*X*.7+T[0],E,Math.sin(B)*X*.7+T[2],s.spread*(.3+r()*.16)])}$.push([T[0],s.top-s.spread*.3,T[2],s.spread*.38]);for(let[I,B,k]of $){let X=[_[0]+(I-_[0])*.5+(r()-.5)*.05,_[1]+(B-_[1])*.55,_[2]+(k-_[2])*.5+(r()-.5)*.05];g(_,X,A*.75,A*.5,Math.max(4,P-2),.15,.4),e||g(X,[I*.92,B-.02,k*.92],A*.5,A*.22,4,.4,.7),i==="dead"&&g([I*.92,B-.02,k*.92],[I*1.25+(r()-.5)*.1,B+.1,k*1.25],A*.22,.003,4,.7,.9)}for(let I=0;I<N;I++){let B=$[I%$.length],k=r()*6.28,X=(r()-.3)*1.6,E=B[3]*(.45+.55*Math.sqrt(r())),et=[Math.cos(k)*Math.cos(X),Math.sin(X),Math.sin(k)*Math.cos(X)],ht=[B[0]+et[0]*E,B[1]+et[1]*E*.8,B[2]+et[2]*E],at=(e?.42:.19)*(i==="birch"?.8:1)*(.85+r()*.3);i==="willow"?x([ht[0]*1.08,ht[1]-.06,ht[2]*1.08],et,at*.7,2.4,1):x(ht,et,at,1)}}let C=new je;return C.setAttribute("position",new Se(o,3)),C.setAttribute("normal",new Se(a,3)),C.setAttribute("uv",new Se(l,2)),C.setAttribute("color",new Se(c,3)),C.setAttribute("wind",new Se(h,1)),C.setAttribute("leaf",new Se(f,1)),C.computeBoundingSphere(),C}function oy(i,t,e){let n=new ln({map:i,vertexColors:!0,roughness:.62,side:fn,alphaTest:.42,envMapIntensity:.5});return n.alphaToCoverage=!0,n.customProgramCacheKey=()=>"forest",n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{uSunView:e,uSun:{value:new be(16767144)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}var xu=["oak","beech","birch","pine","willow","dead","bush"],fo=4,zd=2,ay=(i,t)=>{let e=i*2-1,n=t*2-1,s=(e+n)/2,r=(e-n)/2;return new ct(s,Math.max(0,1-Math.abs(s)-Math.abs(r)),r).normalize()},ly=`
  vec2 hemiEnc(vec3 d) {
    d.y = max(d.y, 0.0);
    d /= abs(d.x) + abs(d.y) + abs(d.z);
    return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
  }
  vec3 impRight(vec3 v) { vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;function kd(i,t,e,n,s,r){let o={tImpA:{value:i},tImpN:{value:t},uBox:{value:n},uN:{value:e},uTime:s.uTime,uWind:s.uWind},a=r?new Xo({depthPacking:lu}):new ln({roughness:.8,envMapIntensity:.45,alphaTest:.5,side:fn});return r||(a.alphaToCoverage=!0),a.customProgramCacheKey=()=>r?"imp-depth":"imp",a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 tint; attribute float fam; attribute float fade;
      uniform vec4 uBox[${xu.length}]; uniform float uN, uTime, uWind;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      ${ly}`).replace("#include <begin_vertex>",`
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
      vCell = vec2(mod(float(fi), ${fo}.0), floor(float(fi) / ${fo}.0));
      vTint = tint; vFade = fade;
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uN;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      vec2 impUV(vec2 f) { return (vCell * uN + f + clamp(vQ, 0.01, 0.99)) / vec2(${fo}.0 * uN, ${zd}.0 * uN); }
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
            normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>")},a}function cy(i,t,{N:e,F:n}){let s=fo*e*n,r=zd*e*n,o={generateMipmaps:!0,minFilter:ps,magFilter:Ri,depthBuffer:!0},a=new En(s,r,{...o,colorSpace:Mn}),l=new En(s,r,o),c=`attribute float leaf; varying vec2 vUv; varying vec3 vCol; varying vec3 vN; varying float vLeaf;
    void main() { vUv = uv; vCol = color; vN = normal; vLeaf = leaf; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,h=(M,x)=>new gn({uniforms:{map:{value:x}},vertexColors:!0,side:fn,vertexShader:c,fragmentShader:M}),f=t[0].map,u=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vCol; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(t.rgb * vCol * mix(1.0, 0.85, vLeaf), 1.0); }`,f),d=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vLeaf); }`,f),p=new ks,v=new ss(-1,1,1,-1,.01,10),g=[],m={rt:i.getRenderTarget(),color:i.getClearColor(new be),alpha:i.getClearAlpha(),auto:i.autoClear,tone:i.toneMapping};i.autoClear=!1,i.toneMapping=Ci;let b=performance.now();for(let[M,x,N]of[[a,u,[0,0,0]],[l,d,[.5,1,.5]]])i.setRenderTarget(M),i.setClearColor(new be(...N),0),i.clear(),xu.forEach((P,T)=>{let w=t.find(k=>k.fam===P).hi;w.computeBoundingSphere();let _=w.boundingSphere,A=_.radius*1.02,$=_.center;g[T]=new bn($.x,$.y,$.z,A);let O=new Xe(w,x);p.add(O),v.left=-A,v.right=A,v.top=A,v.bottom=-A,v.near=.01,v.far=A*6,v.updateProjectionMatrix();let I=T%fo,B=Math.floor(T/fo);for(let k=0;k<e;k++)for(let X=0;X<e;X++){let E=ay(X/(e-1),k/(e-1)),et=new ct(E.z,0,-E.x);et.length()<1e-4&&et.set(1,0,0),et.normalize(),v.up.copy(new ct().crossVectors(E,et)),v.position.copy($).addScaledVector(E,A*3),v.lookAt($),M.viewport.set((I*e+X)*n,(B*e+k)*n,n,n),M.scissor.copy(M.viewport),M.scissorTest=!0,i.setRenderTarget(M),i.render(p,v)}p.remove(O)}),M.scissorTest=!1,M.viewport.set(0,0,s,r),M.scissor.set(0,0,s,r);return i.setRenderTarget(m.rt),i.setClearColor(m.color,m.alpha),i.autoClear=m.auto,i.toneMapping=m.tone,u.dispose(),d.dispose(),{atlasA:a.texture,atlasN:l.texture,boxes:g,ms:performance.now()-b,bytes:s*r*4*2*4/3,size:[s,r]}}function Hd(i,{phone:t,sunDir:e,bushes:n=[],hAt:s,U:r,nearWater:o,wild:a=null,impostors:l=!0}){let c=new fi(ry(t?512:1024));c.colorSpace=Mn,c.anisotropy=4;let h={value:new ct},f=oy(c,r,h),u=new yn,d=[],p=["oak","beech","birch","pine","willow","dead","bush"];for(let H of p)for(let Q=0;Q<(H==="dead"||H==="bush"?2:3);Q++){let At=p.indexOf(H)*10+Q;d.push({fam:H,map:c,hi:Od(H,At,!1,t),lo:Od(H,At,!0,t)})}let v=H=>d.map((Q,At)=>Q.fam===H?At:-1).filter(Q=>Q>=0),g=[],m=new Tn,b=sn(29),M=H=>{let Q=gu[H].tint,At=.78+b()*.42,Y=(b()-.5)*.18,pt=b()<.06?1:0;return[Q[0]*At*(1+Y+pt*.6),Q[1]*At*(1-pt*.15),Q[2]*At*(1-Y)]};function x(H,Q,At,Y,pt,D=s){let yt=v(H),Ut=yt[Math.floor(b()*yt.length)],ut=H==="bush"?Y:uo(Y*1.55+2.5,5,19)*(H==="pine"?1.25:H==="birch"?1.1:1)*(.85+b()*.3),mt=D(Q,At);m.position.set(Q,mt-.05,-At),m.rotation.set((b()-.5)*.08,b()*6.3,(b()-.5)*.08);let U=H==="bush"?1.6+b()*.8:.9+b()*.3;return m.scale.set(ut*U,ut*(H==="bush"?.8:1),ut*U*(.9+b()*.2)),m.updateMatrix(),{id:pt,type:"tree",fam:H,kind:Ut,x:Q,y:At,size:Y,H:ut,z:mt,matrix:m.matrix.clone(),tint:M(H),r:ut*.35,blot:0}}i.forEach(([H,Q,At,Y],pt)=>{let D=Fd(H*.37+Q*1.13),yt;o(H,Q)&&D<.55?yt="willow":D<.03?yt="dead":Y?yt=D<.42?"oak":D<.64?"beech":D<.84?"birch":"pine":yt=D<.45?"oak":D<.75?"beech":D<.9?"pine":"birch",g.push(x(yt,H,Q,At,`t${pt}`))}),n.forEach(([H,Q,At],Y)=>g.push(x("bush",H,Q,At*1.6,`b${Y}`)));let N=[];a&&a.list.forEach(([H,Q,At],Y)=>{let pt=Fd(H*.11+Q*.7);N.push(x(pt<.4?"pine":pt<.75?"oak":"beech",H,Q,At,`w${Y}`,a.at))});let P=(H,Q)=>(H.geometry.setAttribute("tint",new _s(new Float32Array(Q*3),3)),H.geometry.setAttribute("fade",new _s(new Float32Array(Q).fill(1),1)),H.count=0,H.frustumCulled=!1,H.userData.items=[],u.add(H),H),T=H=>g.filter(Q=>Q.kind===H).length+64,C=d.map((H,Q)=>{let At=Y=>{let pt=T(Q),D=P(new ui(Y,f,pt),pt);return D.castShadow=!0,D.receiveShadow=!0,D};return{hi:At(H.hi.clone()),lo:At(H.lo.clone())}}),w=null,_=null,A=t?150:230,$=t?260:420,O=30,I=new sr,B=new Ke,k=new ys,X={p:new ct(1e9,0,0),q:new ns},E=!0,et=l,ht=(H,Q,At)=>{let Y=H.count++;H.instanceMatrix.array.set(Q.matrix.elements,Y*16),H.geometry.attributes.tint.array.set(Q.tint,Y*3),H.geometry.attributes.fade.array[Y]=At,H.geometry.attributes.fam&&(H.geometry.attributes.fam.array[Y]=xu.indexOf(Q.fam)),H.userData.items.push(Q)};function at(H){B.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),I.setFromProjectionMatrix(B);let Q=[...C.flatMap(D=>[D.hi,D.lo]),...w?[w]:[]];for(let D of Q)D.count=0,D.userData.items.length=0;let At=H.position,Y=w&&et,pt=(D,yt)=>{if(D.edit?.del)return;let Ut=D.matrix.elements;if(k.center.set(Ut[12],Ut[13]+D.H*.5,Ut[14]),k.radius=D.H*.7+10,!I.intersectsSphere(k))return;let ut=At.distanceTo(k.center);if(yt){Y&&ht(w,D,1);return}ut<A?ht(C[D.kind].hi,D,1):(!Y||ut<$)&&ht(C[D.kind].lo,D,Y&&ut>$-O?($-ut)/O:1),Y&&ut>$-O&&ht(w,D,ut<$?1-($-ut)/O:1)};for(let D of g)pt(D,!1);for(let D of N)pt(D,!0);for(let D of Q){D.instanceMatrix.needsUpdate=!0;for(let yt of["tint","fade","fam"])D.geometry.attributes[yt]&&(D.geometry.attributes[yt].needsUpdate=!0);D.visible=D.count>0}X.p.copy(At),X.q.copy(H.quaternion),E=!1}let St=0,Et={impostorMs:0,impostorBytes:0,atlas:null};return{group:u,count:g.length,items:g,material:f,stats:Et,lod(H){h.value.copy(e).transformDirection(H.matrixWorldInverse);let Q=H.position.distanceTo(X.p)>Math.max(4,H.position.y*.04)||1-Math.abs(H.quaternion.dot(X.q))>4e-4;(E||Q)&&at(H)},bake(H){if(_||!l)return;_=cy(H,d,t?{N:8,F:64}:{N:8,F:96});let Q=g.length+N.length+64;w=P(new ui(new hi(1,1),kd(_.atlasA,_.atlasN,8,_.boxes,r,!1),Q),Q),w.geometry.setAttribute("fam",new _s(new Float32Array(Q),1)),w.customDepthMaterial=kd(_.atlasA,_.atlasN,8,_.boxes,r,!0),w.castShadow=!0,w.receiveShadow=!0,Et.impostorMs=Math.round(_.ms),Et.impostorBytes=Math.round(_.bytes),Et.atlas=_.size,E=!0},setImpostors(H){et=H,E=!0},get baked(){return!!_},dirty(){E=!0},pickables(){return C.flatMap(H=>[H.hi,H.lo]).filter(H=>H.count>0)},add(H,Q,At,Y){let pt=Y?Y.fam:H.startsWith("tree:")?H.slice(5):H==="bush"?"bush":["oak","beech","birch","pine"][Math.floor(b()*4)],D=x(pt,Q,At,Y?Y.size:pt==="bush"?2:6,`ta${St++}`);return Y&&(D.kind=Y.kind,D.tint=Y.tint.slice()),g.filter(yt=>yt.kind===D.kind).length+1>=C[D.kind].hi.instanceMatrix.count?null:(g.push(D),E=!0,D)}}}var vu=i=>i*i*(3-2*i),hy=(i,t,e)=>vu(Math.min(1,Math.max(0,(e-i)/(t-i))));function uy(i,t,e=0){let n=(l,c)=>{let h=Math.sin(l*127.1+c*311.7+e*74.7)*43758.5453;return h-Math.floor(h)},s=Math.floor(i),r=Math.floor(t),o=vu(i-s),a=vu(t-r);return(n(s,r)*(1-o)+n(s+1,r)*o)*(1-a)+(n(s,r+1)*(1-o)+n(s+1,r+1)*o)*a}var Dl=(i,t,e=5)=>{let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*uy(i*r,t*r,o),r*=2.03,s*=.5;return n};function Vd({half:i,phone:t,noiseTex:e,U:n,floor:s=-150}){let r=new yn,o=i*.92,a=9e3,l=t?56:96,c=t?112:192,h=T=>o*2.1+Math.sin(T*3)*160+Math.sin(T*7+1.3)*70,f=(T,C)=>{let w=Math.hypot(T,C),_=Dl(T/900,C/900)*150+Dl(T/230+7,C/230)*40,A=Math.max(0,(w-1500)/6e3)*380,$=Math.abs(w-h(Math.atan2(C,T))),O=Math.exp(-(($/260)**2))*70,I=Math.min(1,Math.max(0,(w-o)/300));return s-30+(_-60-O)*(.35+.65*I)+A},u=(T,C)=>{let w=Math.hypot(T,C),_=Math.abs(w-h(Math.atan2(C,T))),A=6,$=Math.hypot(f(T+A,C)-f(T-A,C),f(T,C+A)-f(T,C-A))/(2*A),O=Dl(T/1300+3.1,C/1300-1.7,4)*.9+Dl(T/330,C/330,3)*.35+$*1.6;return O+=(f(T,C)-s)/900,O-=Math.exp(-((_/650)**2))*.32,O+=Math.exp(-(((w-o)/220)**2))*.5,hy(.55,.63,O)},d=[],p=[],v=[];for(let T=0;T<=l;T++){let C=T/l,w=o*.35,_=w*Math.pow(a/w,C*C*.4+C*.6);for(let A=0;A<=c;A++){let $=A/c*Math.PI*2,O=Math.cos($)*_,I=Math.sin($)*_;d.push(O,f(O,I),-I),v.push(_<o?1:u(O,I))}}for(let T=0;T<l;T++)for(let C=0;C<c;C++){let w=T*(c+1)+C,_=w+c+1;p.push(w,_,w+1,w+1,_,_+1)}let g=new je;g.setAttribute("position",new Se(d,3)),g.setAttribute("wood",new Se(v,1)),g.setIndex(p),g.computeVertexNormals();let m={tNoise:{value:e},uR0:{value:o},...n},b=new ln({roughness:1,color:16777215});b.customProgramCacheKey=()=>"wild2",b.onBeforeCompile=T=>{Object.assign(T.uniforms,m),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
attribute float wood; varying vec3 vW; varying vec3 vN; varying float vWood;`).replace("#include <project_vertex>",`#include <project_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = normal; vWood = wood;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vW; varying vec3 vN; varying float vWood; uniform sampler2D tNoise; uniform float uR0;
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
      }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {
        float pxw = length(fwidth(vW.xz)), fine = 1.0 - smoothstep(1.2, 5.0, pxw);
        float hb = (texture2D(tNoise, vW.xz / 17.0 + 0.3).g * 0.7 * fine + texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * vW.xz / 53.0).r * 0.6) * 9.0 * gWk * (1.0 - smoothstep(1.2, 5.0, pxw));
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx);
        float det = dot(sx, R1);
        vec3 grad = sign(det) * (dFdx(hb) * R1 + dFdy(hb) * R2);
        normal = normalize(abs(det) * normal - grad);
      }`)};let M=new Xe(g,b);M.receiveShadow=!1,r.add(M);let x=[];{let T=sn(55),C=t?3e3:9e3;for(let w=0;w<C*4&&x.length<C;w++){let _=T()*Math.PI*2,A=o+20+Math.pow(T(),1.8)*950,$=Math.cos(_)*A,O=Math.sin(_)*A;u($,O)<.55+T()*.3||x.push([$,O,7+T()*7])}for(let w=0;w<(t?120:360);w++){let _=T()*Math.PI*2,A=o+200+T()*900,$=Math.cos(_)*A,O=Math.sin(_)*A;u($,O)>.3||x.push([$,O,8+T()*6])}}{let T=[];for(let O=0;O<=360;O++){let I=O/360*Math.PI*2,B=h(I);T.push([Math.cos(I)*B,Math.sin(I)*B])}let w=[];for(let O=0;O<T.length-1;O++){let[I,B]=T[O],[k,X]=T[O+1],E=Math.hypot(k-I,X-B),et=-(X-B)/E,ht=(k-I)/E,at=14*(.8+.4*Math.sin(O*.37)),St=14*(.8+.4*Math.sin((O+1)*.37)),Et=f(I,B)+3,H=f(k,X)+3,Q=[[I-et*at,B-ht*at,Et],[I+et*at,B+ht*at,Et],[k+et*St,X+ht*St,H],[k-et*St,X-ht*St,H]];for(let At of[0,2,1,0,3,2])w.push(Q[At][0],Q[At][2],-Q[At][1])}let _=new je;_.setAttribute("position",new Se(w,3));let A=new Float32Array(w.length);for(let O=1;O<A.length;O+=3)A[O]=1;_.setAttribute("normal",new dn(A,3));let $=new ln({color:1713190,roughness:.06,metalness:0,envMapIntensity:2.2,side:fn});r.add(new Xe(_,$))}let N={tNoise:{value:e},uTime:n.uTime,uColor:{value:new be(14208962)},uFog:{value:1},uR0:{value:o}},P=new gn({uniforms:N,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1900.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 700.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w), ang = atan(-w.y, w.x);
        float riv = uR0 * 2.1 + sin(ang * 3.0) * 160.0 + sin(ang * 7.0 + 1.3) * 70.0;
        float valley = exp(-pow((r - riv) / 520.0, 2.0));
        float a = smoothstep(0.32, 0.8, n) * (0.25 + 0.75 * valley) * smoothstep(uR0 * 1.02, uR0 * 1.4, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.18 * uFog);
      }`});for(let T of[s-55,s-25]){let C=new Xe(new ar(o,a*.95,96,1),P);C.rotation.x=-Math.PI/2,C.position.y=T,C.renderOrder=2,r.add(C)}return{group:r,height:f,trees:x,mist:N}}var Qt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},pi=(i,t,e)=>Math.max(t,Math.min(e,i)),ur=(i,t,e)=>i+(t-i)*e,Di=i=>i*Math.PI/180,bi=0,$t=(i,t,e)=>[i,e+bi,-t],ee=(i,t=1)=>{let e=new be(i);return[e.r*t,e.g*t,e.b*t]},fy=(i,t,e)=>[ur(i[0],t[0],e),ur(i[1],t[1],e),ur(i[2],t[2],e)],fe=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],mi=i=>{let t=0;for(let e=0;e<i.length-1;e++)t+=i[e][0]*i[e+1][1]-i[e+1][0]*i[e][1];return t/2},po=i=>{let t=0,e=0,n=i.length-1;for(let s=0;s<n;s++)t+=i[s][0],e+=i[s][1];return[t/n,e/n]},dy={clay:"town-clay.jpg",clayN:"town-clay-n.jpg",slate:"town-slate.jpg",slateN:"town-slate-n.jpg",road:"town-road.jpg",yard:"town-yard.jpg",grass:"town-grass.jpg",meadow:"town-meadow.jpg",stone:"town-stone.jpg",wood:"town-wood.jpg",plaster:"plaster.jpg"};function Yd(i=""){let t={};return Promise.all(Object.entries(dy).map(([e,n])=>new Promise(s=>{let r=new Image;r.onload=()=>{t[e]=r,s()},r.onerror=()=>s(),r.src=i+n}))).then(()=>t)}var Li={sun:16765858,sunPower:3.6,elevation:22,sky:11056320,horizon:15912856,below:6114102,envPower:.62,fog:13217416,fogDensity:.0011};function py(i,t=[0,0]){if(Number.isInteger(i.landmark)&&i.walls[i.landmark])return Math.floor(i.walls[i.landmark].g/64);let e=new Map,n=new Set;for(let o of i.walls){let a=Math.floor(o.g/64);e.has(a)||e.set(a,{pts:[],A:0});let l=e.get(a);l.pts.push(...o.p.slice(0,-1)),l.A+=Math.abs(mi(o.p));for(let c=0;c<o.p.length-1;c++)Hn(t[0],t[1],...o.p[c],...o.p[c+1])<10&&n.add(a)}let s=-1,r=-1;for(let[o,a]of e){if(a.A<180||n.has(o))continue;let l=rs(a.pts,a.A);if(!l||l.fill<.6||l.a>32||l.b<4)continue;let c=Math.hypot(l.c[0]-t[0],l.c[1]-t[1]),h=Math.min(a.A,600)*Math.exp(-c/70)*(.8+.4*Qt(o*1.37+.2));h>r&&(r=h,s=o)}return s}function Gd(i,t){let e=[],n=0;for(let s of i.walls)Math.floor(s.g/64)===t&&(e.push(...s.p.slice(0,-1)),n+=Math.abs(mi(s.p)));return e.length?rs(e,n):null}function my(i,{exaggerate:t=1,area:e=null}={}){let n=i.height,s=i.half,r=2,o=Math.ceil(2*s/r)+1,a=new Float32Array(o*o),l=(p,v,g,m)=>{g=pi(g,0,v-1.001),m=pi(m,0,v-1.001);let b=Math.floor(g),M=Math.floor(m),x=g-b,N=m-M,P=M*v+b;return(p[P]*(1-x)+p[P+1]*x)*(1-N)+(p[P+v]*(1-x)+p[P+v+1]*x)*N},c=()=>0;if(n){let p=n.n,v=n.step,g=new Float32Array(p*p),m=new Float32Array(p*p);for(let M=0;M<p*p;M++)g[M]=n.min+n.d[M]*n.q;for(let M=0;M<2;M++){for(let x=0;x<p;x++)for(let N=0;N<p;N++){let P=0,T=0;for(let C=-1;C<=1;C++)for(let w=-1;w<=1;w++){let _=N+w,A=x+C;_>=0&&A>=0&&_<p&&A<p&&(P+=g[A*p+_],T++)}m[x*p+N]=P/T}[g,m]=[m,g]}let b=l(g,p,(p-1)/2,(p-1)/2);c=(M,x)=>(l(g,p,(M+s)/v,(x+s)/v)-b)*t}let h=(p,v,g,m)=>{for(let b=0;b<p.length-1;b++){let[M,x]=p[b],[N,P]=p[b+1],T=v/2+m,C=Math.max(0,Math.floor((Math.min(M,N)-T+s)/r)),w=Math.min(o-1,Math.ceil((Math.max(M,N)+T+s)/r)),_=Math.max(0,Math.floor((Math.min(x,P)-T+s)/r)),A=Math.min(o-1,Math.ceil((Math.max(x,P)+T+s)/r));for(let $=_;$<=A;$++)for(let O=C;O<=w;O++){let I=Hn(-s+O*r,-s+$*r,M,x,N,P);if(I>=T)continue;let B=I<v/2?1:1-(I-v/2)/m,k=B*B*(3-2*B),X=$*o+O;g*k>a[X]&&(a[X]=g*k)}}};for(let p of i.waterLines||[])h(p.p,p.w+1,1.5,6);for(let p of[...i.water||[],...i.pools||[]])for(let v of p){h(v,1,.9,3);let g=1e9,m=1e9,b=-1e9,M=-1e9;for(let[x,N]of v)g=Math.min(g,x),b=Math.max(b,x),m=Math.min(m,N),M=Math.max(M,N);for(let x=m;x<=M;x+=r)for(let N=g;N<=b;N+=r)if(ia(v,N,x)){let P=Math.round((x+s)/r)*o+Math.round((N+s)/r);P>=0&&P<a.length&&(a[P]=Math.max(a[P],1.2))}}for(let p of i.lines)p.k!=="trail"&&h(p.p,p.w,.12,1.5);let f=(p,v)=>c(p,v)-l(a,o,(p+s)/r,(v+s)/r);if(!e)return{at:f,flat:!n};let u=1e9;for(let p=0;p<e.length;p++)u=Math.min(u,Hn(0,0,...e[p],...e[(p+1)%e.length]));return{at:(p,v)=>{let g=f(p,v);if(Math.hypot(p,v)<u-8)return g;let m=_u(e,p,v);if(m>-5)return g;let b=Math.sin(p*.031+v*.017)*Math.sin(v*.027-p*.013),M=(Ll(p*.06+1,v*.055+2)-.5)*2,x=Math.max(0,-m-5+b*10+M*4),N=Math.min(1,x/60),P=Math.sin(p*.0041+v*.0027)*.9+Math.sin(v*.011-p*.007)*.35,T=Ul(.55,.85,Math.sin(p*.057+v*.021+b*2)*Math.sin(v*.049-p*.033)*.5+.5),C=N*5+P+M*.3,w=C-Math.floor(C),_=(Math.floor(C)-P+ur(Ul(.5,1,w),w,T))/5,A=pi(_*.7+N*.3,0,1),$=Ul(0,.08,N)*A,O=((Ll(p*.045+v*.012,v*.05-p*.01)-.5)*1.6+(Ll(p*.17+3.1,v*.15-p*.06)-.5)*.9+(Ll(p*.43-v*.2,v*.39+5.7)-.5)*.4)*6;return g-$*(150+O*2)-Math.min(x,4)*.6+O*$-Math.min(140,Math.max(0,x-58)*1.5)},flat:!n,floor:-150}}function Ll(i,t){let e=(c,h)=>{let f=Math.sin(c*127.1+h*311.7)*43758.5453;return f-Math.floor(f)},n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o);return(e(n,s)*(1-a)+e(n+1,s)*a)*(1-l)+(e(n,s+1)*(1-a)+e(n+1,s+1)*a)*l}var Ul=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function bs(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function os(i,{repeat:t=!0,srgb:e=!0,aniso:n=8}={}){let s=i instanceof HTMLCanvasElement?new fi(i):new On(i);return e&&(s.colorSpace=Mn),t&&(s.wrapS=s.wrapT=Fs),s.anisotropy=n,s.needsUpdate=!0,s}function gy(i=256,t=9){let e=bs(i),n=e.getContext("2d"),s=n.createImageData(i,i),r=sn(t),o=l=>{let c=new Float32Array(l*l);for(let h=0;h<c.length;h++)c[h]=r();return(h,f)=>{let u=h/i*l,d=f/i*l,p=Math.floor(u),v=Math.floor(d),g=u-p,m=d-v,b=(N,P)=>c[(P%l+l)%l*l+(N%l+l)%l],M=g*g*(3-2*g),x=m*m*(3-2*m);return ur(ur(b(p,v),b(p+1,v),M),ur(b(p,v+1),b(p+1,v+1),M),x)}},a=[[o(4),o(8),o(16)],[o(8),o(16),o(32)],[o(16),o(32),o(64)]];for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(l*i+c)*4;for(let f=0;f<3;f++){let[u,d,p]=a[f];s.data[h+f]=pi((u(c,l)*.55+d(c,l)*.3+p(c,l)*.15)*255,0,255)}s.data[h+3]=255}return n.putImageData(s,0,0),e}var xy=(()=>{let t=(n,s,r,o,a={})=>({x:n/512,y:1-s/512,w:r/512,h:o/512,...a}),e=(n,s,r)=>({x:n/512,y:r/2/512,w:s/512,h:r/512,door:!0});return{timber:[t(66,88,48,56),t(320,88,48,56),t(192,214,44,46),t(448,214,44,46),t(66,344,48,56),t(448,344,48,56),e(260,46,150)],stone:[t(128,110,34,64,{arch:!0}),t(384,110,34,64,{arch:!0}),t(100,370,34,64,{arch:!0}),e(330,52,150)],plank:[t(150,100,40,40),t(400,110,40,40),t(120,360,40,40),e(330,60,160)]}})();function vy(i,t){let s=bs(512,512),r=s.getContext("2d"),o=sn(i.length*7+3),a=(u,d,p,v=1)=>{if(u){r.globalAlpha=v;for(let g=0;g<512;g+=p)for(let m=0;m<512;m+=d)r.drawImage(u,m,g,d,p);r.globalAlpha=1}},l=[],c=(u,d,p,v,g=!1)=>{if(r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-p/2-4,d-v/2-4,p+8,v+8),r.fillStyle="#0e0c0b",r.beginPath(),g?(r.moveTo(u-p/2,d+v/2),r.lineTo(u-p/2,d-v/2+p/2),r.arc(u,d-v/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+v/2)):r.rect(u-p/2,d-v/2,p,v),r.fill(),r.fillStyle="rgba(70,52,36,0.9)",r.fillRect(u-1.5,d-v/2,3,v),r.fillRect(u-p/2,d-1.5,p,3),r.fillStyle="rgba(150,140,120,0.55)",r.fillRect(u-p/2-6,d+v/2+2,p+12,5),!g&&o()<.7){let m=["#3f5a4a","#5a3f30","#44505e","#6a5a3a","#4a3a2a"][Math.floor(o()*5)];r.fillStyle=m,r.fillRect(u-p/2-4-p*.48,d-v/2-2,p*.46,v+4),r.fillRect(u+p/2+4,d-v/2-2,p*.46,v+4),r.fillStyle="rgba(0,0,0,0.25)";for(let b of[u-p/2-4-p*.48,u+p/2+4])for(let M=1;M<4;M++)r.fillRect(b,d-v/2+M*v/4,p*.46,2)}l.push([u,d,p,v,g])},h=(u,d,p)=>{r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-d/2-4,512-p-4,d+8,p+4),r.fillStyle="#4a3424",r.fillRect(u-d/2,512-p,d,p),r.fillStyle="rgba(0,0,0,0.3)";for(let v=1;v<4;v++)r.fillRect(u-d/2+v*d/4,512-p,2,p);r.fillStyle="#1c1814",r.fillRect(u+d/4,512-p/2,4,4)};if(i==="timber"){r.fillStyle="#e9e2d2",r.fillRect(0,0,512,512),a(t.plaster,256,256,.75);for(let d=0;d<1800;d++)r.fillStyle=`rgba(${80+o()*50},${62+o()*40},${40+o()*30},${o()*.08})`,r.fillRect(o()*512,o()*512,3+o()*30,2+o()*12);let u=(d,p,v,g,m)=>{r.strokeStyle="#2e2219",r.lineWidth=m,r.beginPath(),r.moveTo(d,p),r.lineTo(v,g),r.stroke()};for(let d of[0,256]){for(let v of[5,128,256,384,507])u(v,d,v,d+256,10);u(0,d+5,512,d+5,11),u(0,d+168,512,d+168,9),u(0,d+251,512,d+251,11);let p=d?1:-1;for(let[v,g]of[[5,128],[256,384]])u(p>0?v:g,d+168,p>0?g:v,d+8,7);for(let[v,g]of[[128,256],[507,384]])u(v,d+168,g,d+8,7)}t.wood&&(r.save(),r.globalCompositeOperation="multiply",r.globalAlpha=.35,a(t.wood,128,128),r.restore()),c(66,88,48,56),c(320,88,48,56),c(192,214,44,46),c(448,214,44,46),c(66,344,48,56),c(448,344,48,56),h(260,46,150)}else if(i==="stone")r.fillStyle="#b8ab98",r.fillRect(0,0,512,512),a(t.stone,256,256),c(128,110,34,64,!0),c(384,110,34,64,!0),c(100,370,34,64,!0),h(330,52,150);else{if(r.fillStyle="#7a6650",r.fillRect(0,0,512,512),t.wood){r.save(),r.translate(512,0),r.rotate(Math.PI/2);for(let u=0;u<512;u+=256)for(let d=0;d<768;d+=256)r.drawImage(t.wood,d-128,u,256,256);r.restore()}r.fillStyle="rgba(255,235,200,0.16)",r.fillRect(0,0,512,512),c(150,100,40,40),c(400,110,40,40),c(120,360,40,40),h(330,60,160)}for(let u=0;u<120;u++){let d=o()*512,p=4+o()*26,v=o()<.5?0:256,g=r.createLinearGradient(0,v,0,v+60+o()*120);g.addColorStop(0,`rgba(40,30,20,${.08+o()*.15})`),g.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=g,r.fillRect(d,v,p,200)}let f=r.createLinearGradient(0,422,0,512);f.addColorStop(0,"rgba(40,32,22,0)"),f.addColorStop(1,"rgba(40,32,22,0.35)"),r.fillStyle=f,r.fillRect(0,422,512,90),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="rgba(0,0,0,0.55)";for(let[u,d,p,v,g]of l)r.beginPath(),g?(r.moveTo(u-p/2,d+v/2),r.lineTo(u-p/2,d-v/2+p/2),r.arc(u,d-v/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+v/2)):r.rect(u-p/2+2,d-v/2+2,p-4,v-4),r.fill();return r.restore(),s}function yy(i){let t=bs(256),e=t.getContext("2d");return e.fillStyle="#6a5440",e.fillRect(0,0,256,256),i.wood&&e.drawImage(i.wood,0,0,256,256),t}function _y(i,t){let s=bs(256,128),r=s.getContext("2d"),o=h=>`#${new be(h).getHexString()}`,a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,o(Li.sky)),a.addColorStop(.42,o(14206632)),a.addColorStop(.5,o(Li.horizon)),a.addColorStop(.52,o(9074008)),a.addColorStop(1,o(Li.below)),r.fillStyle=a,r.fillRect(0,0,256,128);let l=((-i+90)/360%1+1)%1,c=.5-t/180;for(let h of[-256,0,256]){let f=r.createRadialGradient(l*256+h,c*128,0,l*256+h,c*128,56.32);f.addColorStop(0,"rgba(255,236,190,1)"),f.addColorStop(.08,"rgba(255,214,150,0.85)"),f.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=f,r.fillRect(0,0,256,128)}return s}var Nl=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}get count(){return this.pos.length/9}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2],m=u*g-d*v,b=d*p-f*g,M=f*v-u*p;if(!s){let x=Math.hypot(m,b,M)||1;s=[m/x,b/x,M/x],s[1]<-.01&&(s=s.map(N=>-N))}m*s[0]+b*s[1]+M*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}box(t,e,n,s,r,o,a,l,c=l,h=1){let f=Math.cos(a),u=Math.sin(a),d=-u,p=f,v=(m,b,M)=>$t(t+f*m+d*b,e+u*m+p*b,M),g=[[-r,-o],[r,-o],[r,o],[-r,o]];for(let m=0;m<4;m++){let[b,M]=g[m],[x,N]=g[(m+1)%4],P=(b+x)/2,T=(M+N)/2,C=Math.hypot(P,T),w=[(f*P+d*T)/C,0,-(u*P+p*T)/C],_=Math.hypot(x-b,N-M)/h,A=(s-n)/h;this.quad(v(b,M,n),v(x,N,n),v(x,N,s),v(b,M,s),w,[0,0],[_,0],[_,A],[0,A],fe(l,.8),fe(l,.8),l,l)}this.quad(v(-r,-o,s),v(r,-o,s),v(r,o,s),v(-r,o,s),[0,1,0],[0,0],[2*r/h,0],[2*r/h,2*o/h],[0,2*o/h],c)}geometry(){let t=new je;return t.setAttribute("position",new Se(this.pos,3)),t.setAttribute("normal",new Se(this.nor,3)),t.setAttribute("uv",new Se(this.uv,2)),t.setAttribute("color",new Se(this.col,3)),t}mesh(t){let e=new Xe(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},My=["#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;`],yu=["#include <project_vertex>",`#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
    vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
    vWorld = (modelMatrix * wp).xyz; vWorldN = normalize(mat3(modelMatrix) * wn); }`];function sa(i,t,e,n){return i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace(...My).replace(yu[0],i.isMeshBasicMaterial?yu[1].replace("objectNormal","vec3(0.0, 1.0, 0.0)"):yu[1]),e.vhead&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+e.vhead)),e.vertex&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.vertex)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;
`+(e.head||""));for(let[r,o]of Object.entries(e))r==="head"||r==="vhead"||r==="vertex"||(r[0]==="="?s.fragmentShader=s.fragmentShader.replace(`#include <${r.slice(1)}>`,o):s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,`#include <${r}>
${o}`))},i}var $d=`
  vec4 noTile(sampler2D t, vec2 uv, vec2 w, float scale) {
    float k = texture2D(tNoise, w / scale).r * 8.0;
    float i = floor(k), f = fract(k);
    vec2 oa = sin(vec2(3.0, 7.0) * i), ob = sin(vec2(3.0, 7.0) * (i + 1.0));
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec4 a = textureGrad(t, uv + oa, dx, dy), b = textureGrad(t, uv + ob, dx, dy);
    return mix(a, b, smoothstep(0.2, 0.8, f - 0.1 * dot(a.rgb - b.rgb, vec3(1.0))));
  }`;function hr(i,t,{roof:e=!1,tiles:n=8,key:s,windows:r=!1,U:o={},noTile:a=!1}){return sa(i,{tNoise:{value:t},...o},{head:"uniform sampler2D tNoise; uniform float uNight, uWet; float gWin; float gThatch = 0.0;"+$d,[a?"=map_fragment":"map_fragment"]:(a?`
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
      float lich = smoothstep(0.66, 0.74, texture2D(tNoise, vWorld.xz / 2.3 + vWorld.y * 0.07).g);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.19, 0.14), lich * 0.45);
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
    }`:""},s+(a?"-nt":"")+(r?"-w":""))}function by(i,t){let e=t||i.boundary;if(e&&e.length>2)return mi([...e,e[0]])<0?[...e].reverse():e.slice();let n=i.half-58,s=4.2,r=[];for(let o=0;o<112;o++){let a=o/112*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=n/Math.pow(Math.abs(l)**s+Math.abs(c)**s,1/s);r.push([Math.round(l*h*10)/10,Math.round(c*h*10)/10])}return r}function _u(i,t,e){let n=1e9,s=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[r],[c,h]=i[o];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s),n=Math.min(n,Hn(t,e,a,l,c,h))}return s?n:-n}function wy(i,t={},e=[]){let n=[],s=(i.waterLines||[]).map(u=>({...u})),r=[...i.water||[]],o=(u,d)=>{let p=t[d];if(!p?.del){if(p?.k==="water"){s.push({p:u.p,w:Math.max(2.5,(p.w??u.w)*.7),i:d});return}n.push({...u,w:p?.w??u.w,i:d})}};i.lines.forEach(o),e.forEach((u,d)=>{!u?.p||u.p.length<2||(u.k==="road"?o({k:"road",w:u.w||5,p:u.p,drawn:d},`d${d}`):u.k==="river"?s.push({p:u.p,w:u.w||6,i:`d${d}`,drawn:d}):u.k==="lake"&&u.p.length>2&&r.push([[...u.p,u.p[0]]]))});let a=n.filter(u=>u.k!=="trail").map(u=>{let d=1e9,p=1e9,v=-1e9,g=-1e9;for(let[m,b]of u.p)d=Math.min(d,m),v=Math.max(v,m),p=Math.min(p,b),g=Math.max(g,b);return{l:u,x0:d,y0:p,x1:v,y1:g,m:u.w/2+8}}),l=u=>{let d=0,p=0;for(let v=1;v<u.p.length;v++){let[g,m]=u.p[v-1],[b,M]=u.p[v],x=Math.max(1,Math.ceil(Math.hypot(b-g,M-m)/3));for(let N=0;N<x;N++){let P=g+(b-g)*N/x,T=m+(M-m)*N/x;d++,a.some(C=>P>C.x0-C.m&&P<C.x1+C.m&&T>C.y0-C.m&&T<C.y1+C.m&&C.l.p.some((w,_)=>_>0&&Hn(P,T,...C.l.p[_-1],...w)<C.m))&&p++}}return d>0&&p/d>.7},c=n.filter(u=>u.k!=="trail"||u.drawn!==void 0||!l(u)),h=u=>{let d=u.slice(0,-1);for(let p=0;p<2;p++){let v=[];for(let g=0;g<d.length;g++){let m=d[g],b=d[(g+1)%d.length];v.push([m[0]*.75+b[0]*.25,m[1]*.75+b[1]*.25],[m[0]*.25+b[0]*.75,m[1]*.25+b[1]*.75])}d=v}return[...d,d[0]]},f=(i.pools||[]).map(u=>[h(u[0]),...u.slice(1)]);return{...i,lines:c,waterLines:s,water:r,pools:f}}function Zd(i,t={}){let e=t.art||{},n=t.tier==="phone",s=!n,r=t.edits||{},o=wy(i,r.roads,r.drawn),a=o.half,l=new yn,c=sn(21),h=by(o,t.boundary),f=my(o,{exaggerate:t.exaggerate??1,area:h}),u=f.at,d=(y,F,V=0)=>_u(h,y,F)>V,p=t.landmark??py(o,t.centre||[0,0]),v=t.sunAzimuth??235,g=t.sunElevation??Li.elevation,m=new ct(Math.sin(Di(v))*Math.cos(Di(g)),Math.sin(Di(g)),-Math.cos(Di(v))*Math.cos(Di(g))).normalize(),b={buildings:0,trees:0,clutter:0,infill:0,types:{}},M=os(gy(),{srgb:!1,aniso:1}),x=new Qn(a),N=new Qn(a),P=[],T=[],C=[],w=[],_=[],A=new Qn(a);for(let y of o.wood)A.fill(y);{let y=new Qn(a);y.fill([h]);for(let F=0;F<x.d.length;F++)y.d[F]||(x.d[F]=1);x.stroke(h,11,!0)}let $=(y,F=!0)=>e[y]?os(e[y],{repeat:F}):null,O=y=>e[y]?os(e[y],{srgb:!1}):null,I={uNight:{value:0},uWet:{value:0},uRain:{value:0},uTime:{value:0},uWind:{value:1},uSkyC:{value:new be(9414082)}},B={};for(let y of["timber","stone","plank"])B[y]=hr(new ln({map:os(vy(y,e)),vertexColors:!0,roughness:.93}),M,{key:"wall",windows:!0,U:I});let k={clay:hr(new ln({map:$("clay"),normalMap:O("clayN"),normalScale:new Jt(2.4,2.4),vertexColors:!0,roughness:.78}),M,{roof:!0,tiles:8,key:"clay",U:I,noTile:!0}),slate:hr(new ln({map:$("slate"),normalMap:O("slateN"),normalScale:new Jt(1.3,1.3),vertexColors:!0,roughness:.7}),M,{roof:!0,tiles:24,key:"slate",U:I,noTile:!0})},X=hr(new ln({map:os(yy(e)),vertexColors:!0,roughness:.9}),M,{key:"trim",U:I}),E=hr(new ln({map:$("stone"),vertexColors:!0,roughness:.95}),M,{key:"stone",U:I,noTile:!0}),et=sa(new Un({vertexColors:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),I,{head:"uniform float uNight;",color_fragment:"diffuseColor.rgb = mix(vec3(0.03, 0.026, 0.022), diffuseColor.rgb * 2.2, uNight) + diffuseColor.rgb * 0.06;"},"glow"),ht=["timber","stone","plank","clay","slate","trim","masonry","glow","detail"],at=y=>y in B?B[y]:y in k?k[y]:y==="trim"||y==="detail"?X:y==="glow"?et:E,St=128,Et=new Map,H=[],Q=new Map,At=[.035,.03,.026],Y=()=>{let y=Object.fromEntries(ht.map(V=>[V,new Nl])),F=y.glow.tri.bind(y.glow);return y.glow.tri=(V,G,rt,tt,it,Z,bt,z,j,K)=>{F(V,G,rt,tt,it,Z,bt,z,j,K),y.trim.tri(V,G,rt,tt,it,Z,bt,At)},y},pt=(y,F)=>{let V=`${Math.floor(y/St)}:${Math.floor(F/St)}`;return Et.has(V)||Et.set(V,Y()),Et.get(V)},D=null,yt=null;function Ut(y,F,V,G,rt,tt,it){D=it||pt(V,G);let Z=u(V,G),bt=Z;for(let[z,j]of tt||[]){let K=u(z,j);Z=Math.max(Z,K),bt=Math.min(bt,K)}return bi=Z,yt={id:y,type:F,x:V,y:G,r:rt,z:Z,drop:bt-Z,T:D,start:ht.map(z=>D[z].pos.length/3)},b.types[F]=(b.types[F]||0)+1,yt}function ut(y={}){let F=Object.assign(yt,y);return F.end=ht.map(V=>F.T[V].pos.length/3),H.push(F),Q.set(F.id,F),yt=null,bi=0,F}let mt=6.4,U=6.4,Ht=[15853263,15259316,15722972,14468768,15127232,14077368,13615784].map(y=>ee(y,1)),Tt=[16777215,15260875,13682876,15786184,13156532].map(y=>ee(y)),Xt=[16777215,14206124,12101780,10128508].map(y=>ee(y)),Vt=[[1.35,1,.82],[1.2,1.02,.9],[1.05,.86,.74],[1.4,1,.74],[.9,.8,.7],[1.25,.92,.78],[.8,.72,.64],[1.15,.78,.6]],wt=[[.56,.6,.68],[.46,.5,.57],[.52,.52,.55],[.62,.58,.56],[.4,.44,.5]],kt=(y,F)=>y[Math.floor(F*y.length)%y.length],R=ee(13486271),S=ee(1183500),ft=ee(13616046);function J(y,F,V,G,rt=0,tt={}){let it=y.length-1,Z=mi(y)>0?1:-1,bt=D[V],z=tt.jetty?Math.min(3,F-1.4):0,j=z?Wd(y,.42):y,K=vt=>vt/Math.max(U,F+.1),q=Math.min(0,tt.drop??yt?.drop??0)-.25,ot=(vt,Rt,Gt,Dt,Ct,Bt)=>{let Lt=rt;for(let ne=0;ne<it;ne++){let[ve,te]=vt[ne],[Ft,ce]=vt[ne+1],jt=Math.hypot(Ft-ve,ce-te);if(jt<.1)continue;let Yt=(ce-te)/jt*Z,le=-(Ft-ve)/jt*Z,_e=Lt/mt,Ne=(Lt+jt)/mt;if(bt.quad($t(ve,te,Rt),$t(Ft,ce,Rt),$t(Ft,ce,Gt),$t(ve,te,Gt),[Yt,0,-le],[_e,K(Rt)],[Ne,K(Rt)],[Ne,K(Gt)],[_e,K(Gt)],Dt,Dt,Ct,Ct),Bt){let ae=V==="stone"?.02:.07,Kt=V==="stone"?.25:.6;D.masonry.quad($t(ve+Yt*ae,te+le*ae,q),$t(Ft+Yt*ae,ce+le*ae,q),$t(Ft+Yt*ae,ce+le*ae,Kt),$t(ve+Yt*ae,te+le*ae,Kt),[Yt,0,-le],[Lt/2,q/2],[(Lt+jt)/2,q/2],[(Lt+jt)/2,Kt/2],[Lt/2,Kt/2],ee(6971476),ee(6971476),ee(10523780),ee(10523780))}Lt+=jt}},nt=fe(G,.5),W=fe(G,.97),st=fe(G,.78);if(z){ot(y,0,1,nt,W,!0),ot(y,1,z,W,fe(G,.8)),ot(j,z,F,fe(G,.95),st);for(let vt=0;vt<it;vt++){let Rt=y[vt],Gt=y[vt+1],Dt=j[vt],Ct=j[vt+1],Bt=Math.hypot(Gt[0]-Rt[0],Gt[1]-Rt[1]);if(Bt<.1)continue;let Lt=(Gt[1]-Rt[1])/Bt*Z,ne=-(Gt[0]-Rt[0])/Bt*Z;D.trim.quad($t(Rt[0],Rt[1],z),$t(Gt[0],Gt[1],z),$t(Ct[0],Ct[1],z),$t(Dt[0],Dt[1],z),[0,-1,0],[0,0],[Bt/1.5,0],[Bt/1.5,.2],[0,.2],ee(2760728)),D.trim.quad($t(Dt[0]+Lt*.03,Dt[1]+ne*.03,z-.02),$t(Ct[0]+Lt*.03,Ct[1]+ne*.03,z-.02),$t(Ct[0]+Lt*.03,Ct[1]+ne*.03,z+.3),$t(Dt[0]+Lt*.03,Dt[1]+ne*.03,z+.3),[Lt,0,-ne],[0,0],[Bt/1.5,0],[Bt/1.5,.15],[0,.15],ee(4864040))}}else ot(y,0,1,nt,W,!0),ot(y,1,F,W,st);tt.quoins&&lt(y,F,Z),(s||tt.detail)&&gt(z?[[y,0,z],[j,z,F]]:[[y,0,F]],V,rt,Z,F)}function gt(y,F,V,G,rt){let tt=xy[F];if(!tt)return;let it=Math.max(U,rt+.1),Z=D.detail,bt=Math.abs(V*13.7+rt*3.1),z=[ee(11024938),ee(14200896),ee(9067168),ee(15261904),ee(12081770)],j=[ee(3820092),ee(5913130),ee(4081232),ee(5917748),ee(4864554),ee(6960166)];for(let[K,q,ot]of y){let nt=V;for(let W=0;W<K.length-1;W++){let[st,vt]=K[W],[Rt,Gt]=K[W+1],Dt=Math.hypot(Rt-st,Gt-vt);if(Dt<.1)continue;let Ct=(Rt-st)/Dt,Bt=(Gt-vt)/Dt,Lt=Bt*G,ne=-Ct*G;for(let ve of tt){let te=ve.y*it,Ft=te+ve.h*it/2,ce=te-ve.h*it/2;if(!(ce<q+.2||Ft>ot-.15))for(let jt=Math.floor((nt-V)/mt)-1;jt*mt+V<nt+Dt+mt;jt++){let Yt=(jt+ve.x)*mt+V-nt,le=ve.w*mt/2;if(Yt-le<.45||Yt+le>Dt-.45)continue;let _e=Qt(bt+jt*7.1+ve.x*31+W*3.3),Ne=st+Ct*Yt,ae=vt+Bt*Yt,Kt=(Ue,Be,on)=>$t(Ne+Ct*Ue+Lt*Be,ae+Bt*Ue+ne*Be,on),Pe=[Lt,0,-ne];if(ve.door){let Ue=le+.25,Be=Ft+.12,on=.65;Z.quad(Kt(-Ue,.02,Be+.35),Kt(Ue,.02,Be+.35),Kt(Ue,on,Be),Kt(-Ue,on,Be),[Lt*.5,.86,-ne*.5],[0,0],[1,0],[1,.3],[0,.3],ee(6961704));for(let $e of[-1,1])Z.tri(Kt($e*Ue,.02,Be+.35),Kt($e*Ue,on,Be),Kt($e*Ue,.02,Be-.3),[Ct*$e,0,-Bt*$e],[0,0],[.2,0],[0,.2],ee(3811870));continue}{let Ue=F==="stone",Be=ee(Ue?11576462:4863526),on=Math.atan2(Bt,Ct),$e=le+.14,tn=.13;Z.quad(Kt(-$e,tn,ce-.16),Kt($e,tn,ce-.16),Kt($e,tn,ce-.02),Kt(-$e,tn,ce-.02),Pe,[0,0],[.2,0],[.2,.05],[0,.05],fe(Be,.75)),Ue&&Z.quad(Kt(-$e-.06,.05,Ft+.02),Kt($e+.06,.05,Ft+.02),Kt($e+.06,.05,Ft+.2),Kt(-$e-.06,.05,Ft+.2),Pe,[0,0],[.2,0],[.2,.05],[0,.05],fe(Be,.95))}if(!ve.arch){if(_e<.8){let Ue=le*.95,Be=1.2+Qt(_e*9.1)*.9,on=j[Math.floor(Qt(_e*3.7)*6)];for(let $e of[-1,1]){let tn=$e*(le+.04),Ti=Math.cos(Be),ge=Math.sin(Be),He=tn+$e*Ue*Ti,Ie=.04+Ue*ge,Fe=[Ct*$e*ge-Lt*Ti,0,-(Bt*$e*ge-ne*Ti)];for(let we=0;we<2;we++){let Me=we/2+.015,Oe=(we+1)/2-.015,ue=tn+(He-tn)*Me,Le=tn+(He-tn)*Oe,xn=.04+(Ie-.04)*Me+.005,cn=.04+(Ie-.04)*Oe+.005;Z.quad(Kt(ue,xn,ce-.02),Kt(Le,cn,ce-.02),Kt(Le,cn,Ft+.02),Kt(ue,xn,Ft+.02),Fe,[0,0],[.25,0],[.25,.5],[0,.5],fe(on,.62+.22*Qt(_e*11.3+we+$e)))}Z.quad(Kt(He,Ie,ce-.02),Kt(tn,.04,ce-.02),Kt(tn,.04,Ft+.02),Kt(He,Ie,Ft+.02),[-Ct*$e*ge,0,Bt*$e*ge],[0,0],[.25,0],[.25,.5],[0,.5],fe(on,.7))}}if(_e>.45&&ce>1.6){let Ue=le+.05,Be=ce-.05;Z.box(Ne+Lt*.14,ae+ne*.14,Be-.2,Be,Ue,.12,Math.atan2(Bt,Ct),ee(4863012),ee(3811868),.5);let on=z[Math.floor(Qt(_e*5.3)*5)];Z.box(Ne+Lt*.16,ae+ne*.16,Be,Be+.16,Ue*.92,.13,Math.atan2(Bt,Ct),fe(ee(3824170),.9),on,.5)}}}}nt+=Dt}}}function lt(y,F,V){let G=y.length-1;for(let rt=0;rt<G;rt++){let tt=y[rt],it=y[(rt-1+G)%G],Z=y[rt+1],bt=[it[0]-tt[0],it[1]-tt[1]],z=[Z[0]-tt[0],Z[1]-tt[1]],j=Math.hypot(...bt),K=Math.hypot(...z);if(!(j<1.5||K<1.5||Math.abs((bt[0]*z[0]+bt[1]*z[1])/(j*K))>.5))for(let[q,ot,nt,W]of[[bt,j,it,tt],[z,K,tt,Z]]){let st=(W[1]-nt[1])/ot*V,vt=-(W[0]-nt[0])/ot*V,Rt=q[0]/ot,Gt=q[1]/ot,Dt=0;for(let Ct=.6;Ct<F-.3;Ct+=.34,Dt++){let Bt=(Dt%2?.32:.6)*(.9+Qt(rt+Ct)*.2),Lt=tt[0]+st*.035,ne=tt[1]+vt*.035,ve=fe(ee(14866112),.85+Qt(Ct*7+rt)*.25);D.masonry.quad($t(Lt,ne,Ct),$t(Lt+Rt*Bt,ne+Gt*Bt,Ct),$t(Lt+Rt*Bt,ne+Gt*Bt,Ct+.3),$t(Lt,ne,Ct+.3),[st,0,-vt],[0,Ct/2],[Bt/2,Ct/2],[Bt/2,(Ct+.3)/2],[0,(Ct+.3)/2],ve)}}}}function Mt(y){let[F,V]=y.c,[G,rt]=y.u,tt=-rt,it=G,Z=(te,Ft,ce)=>$t(F+G*te+tt*Ft,V+rt*te+it*Ft,ce),bt=D[y.mat],z=y.mat==="clay"?2.6:2.2,j=y.seed??0,K=y.eave+y.rise,q=y.oe??.5,ot=y.og??.3,nt=y.eave-y.rise*q/y.b,W=y.b+q,st=y.a+ot,vt=Math.hypot(W,K-nt),Rt=fe(y.tint,.8),Gt=y.tint,Dt=y.hip?Math.max(0,st-W):st,Ct=Math.max(1,Math.min(6,Math.round(st/2.2))),Bt=y.sag??0,Lt=te=>K-Bt*Math.sin(Math.PI*te),ne=te=>nt-Bt*.35*Math.sin(Math.PI*te);for(let te of[1,-1]){for(let Ft=0;Ft<Ct;Ft++){let ce=Ft/Ct,jt=(Ft+1)/Ct,Yt=-st+2*st*ce,le=-st+2*st*jt,_e=Yt*Dt/st,Ne=le*Dt/st,ae=.86+.28*Qt(j*3.7+Ft*5.1+te),Kt=.94+.12*Qt(j+Ft*1.9-te),Pe=[Rt[0]*ae*Kt,Rt[1]*ae,Rt[2]*ae/Kt],Ue=[Gt[0]*ae*Kt,Gt[1]*ae,Gt[2]*ae/Kt];bt.quad(Z(Yt,te*W,ne(ce)),Z(le,te*W,ne(jt)),Z(Ne,0,Lt(jt)),Z(_e,0,Lt(ce)),null,[Yt/z,0],[le/z,0],[Ne/z,vt/z],[_e/z,vt/z],Pe,Pe,Ue,Ue)}D.trim.quad(Z(-st,te*W,nt),Z(st,te*W,nt),Z(st,te*W,nt-.22),Z(-st,te*W,nt-.22),[tt*te,0,-it*te],[0,0],[2*st/1.5,0],[2*st/1.5,.15],[0,.15],ee(4864556))}if(y.tint[0]>5){let te=fe(y.tint,1),Ft=[y.tint[0],y.tint[1]*.85,y.tint[2]*.85],ce=(jt,Yt)=>[[jt-.55,Yt+(K-nt)*(.55/W)+.04],[jt+.12,Yt+.26],[jt+.3,Yt-.02],[jt+.12,Yt-.32],[jt-.25,Yt-.36]];for(let jt of[1,-1])for(let Yt=0;Yt<Ct;Yt++){let le=Yt/Ct,_e=(Yt+1)/Ct,Ne=-st+2*st*le,ae=-st+2*st*_e,Kt=ce(W,ne(le)),Pe=ce(W,ne(_e));for(let Ue=0;Ue<Kt.length-1;Ue++){let Be=[Z(Ne,jt*Kt[Ue][0],Kt[Ue][1]),Z(ae,jt*Pe[Ue][0],Pe[Ue][1]),Z(ae,jt*Pe[Ue+1][0],Pe[Ue+1][1]),Z(Ne,jt*Kt[Ue+1][0],Kt[Ue+1][1])],on=Kt[Ue+1][0]-Kt[Ue][0],$e=Kt[Ue+1][1]-Kt[Ue][1],tn=Math.hypot(on,$e)||1,Ti=-$e/tn,ge=on/tn;bt.quad(...Be,[tt*jt*Ti,ge,-it*jt*Ti],[Ne/z,0],[ae/z,0],[ae/z,.05],[Ne/z,.05],te)}}if(y.hip)for(let jt of[1,-1]){let Yt=ce(st,nt);for(let le=0;le<Yt.length-1;le++){let _e=Yt[le+1][0]-Yt[le][0],Ne=Yt[le+1][1]-Yt[le][1],ae=Math.hypot(_e,Ne)||1,Kt=-Ne/ae,Pe=_e/ae;bt.quad(Z(jt*Yt[le][0],-W,Yt[le][1]),Z(jt*Yt[le][0],W,Yt[le][1]),Z(jt*Yt[le+1][0],W,Yt[le+1][1]),Z(jt*Yt[le+1][0],-W,Yt[le+1][1]),[G*jt*Kt,Pe,-rt*jt*Kt],[-W/z,0],[W/z,0],[W/z,.05],[-W/z,.05],te)}}if(Dt>.3){let jt=[[-.6,-.28],[-.36,.14],[0,.3],[.36,.14],[.6,-.28]];for(let Yt=0;Yt<Ct;Yt++){let le=Yt/Ct,_e=(Yt+1)/Ct,Ne=(-st+2*st*le)*Dt/st,ae=(-st+2*st*_e)*Dt/st;for(let Kt=0;Kt<jt.length-1;Kt++){let Pe=jt[Kt+1][0]-jt[Kt][0],Ue=jt[Kt+1][1]-jt[Kt][1],Be=Math.hypot(Pe,Ue),on=-Ue/Be,$e=Pe/Be;bt.quad(Z(Ne,jt[Kt+1][0],Lt(le)+jt[Kt+1][1]),Z(ae,jt[Kt+1][0],Lt(_e)+jt[Kt+1][1]),Z(ae,jt[Kt][0],Lt(_e)+jt[Kt][1]),Z(Ne,jt[Kt][0],Lt(le)+jt[Kt][1]),[tt*on,$e,-it*on],[Ne/z,1.2],[ae/z,1.2],[ae/z,1.3],[Ne/z,1.3],Ft)}}}}if(y.hip){let te=Math.hypot(st-Dt,K-nt);for(let ce of[1,-1])bt.tri(Z(ce*st,-W,nt),Z(ce*st,W,nt),Z(ce*Dt,0,K),null,[-W/z,0],[W/z,0],[0,te/z],Rt,Rt,Gt);let Ft=fe(y.tint,.62);if(y.tint[0]<5)for(let ce of[1,-1])for(let jt of[1,-1]){let Yt=Z(ce*Dt,0,K+.08),le=Z(ce*st,jt*W,nt+.06),_e=[tt*.12,0,-it*.12];bt.quad([Yt[0]-_e[0],Yt[1],Yt[2]-_e[2]],[Yt[0]+_e[0],Yt[1],Yt[2]+_e[2]],[le[0]+_e[0],le[1],le[2]+_e[2]],[le[0]-_e[0],le[1],le[2]-_e[2]],null,[0,.1],[.1,.1],[.1,.2],[0,.2],Ft)}}else for(let te of[1,-1]){let Ft=D[y.wall],ce=te*y.a,jt=.56;Ft.tri(Z(ce,-y.b,y.eave),Z(ce,y.b,y.eave),Z(ce,0,K-.05),[G*te,0,-rt*te],[0,jt],[2*y.b/mt,jt],[y.b/mt,Math.min(.98,jt+(K-y.eave)/U)],y.gable,y.gable,fe(y.gable,1.05));for(let Yt of[1,-1])D.trim.quad(Z(te*st,Yt*W,nt),Z(te*st,0,K),Z(te*st,0,K-.25),Z(te*st,Yt*W,nt-.25),[G*te,0,-rt*te],[0,0],[1,0],[1,.1],[0,.1],ee(4075556))}if(Dt>.3){let te=fe(y.tint,.62);for(let Ft=0;Ft<Ct;Ft++){let ce=Ft/Ct,jt=(Ft+1)/Ct,Yt=(-st+2*st*ce)*Dt/st,le=(-st+2*st*jt)*Dt/st;for(let _e of[1,-1])bt.quad(Z(Yt,0,Lt(ce)+.12),Z(le,0,Lt(jt)+.12),Z(le,_e*.22,Lt(jt)-.06),Z(Yt,_e*.22,Lt(ce)-.06),null,[0,.1],[(le-Yt)/z,.1],[(le-Yt)/z,.18],[0,.18],te)}}let ve=te=>K-(K-y.eave)*te/y.b;for(let te of y.dormers||[]){let{s:Ft,side:ce}=te,jt=.75,Yt=y.b*.72,le=ve(Yt)-.1,_e=le+1.15,Ne=_e+.62;if(Ne>K-.3)continue;let ae=(K-Ne)*y.b/(K-y.eave),Kt=(K-_e)*y.b/(K-y.eave),Pe=(Be,on,$e)=>Z(Ft+Be,ce*on,$e),Ue=fy(y.gable,[.3,.25,.2],.25);D.trim.quad(Pe(-jt,Yt,le),Pe(jt,Yt,le),Pe(jt,Yt,_e),Pe(-jt,Yt,_e),[tt*ce,0,-it*ce],[0,0],[1,0],[1,.7],[0,.7],Ue),D.trim.tri(Pe(-jt,Yt,_e),Pe(jt,Yt,_e),Pe(0,Yt,Ne),[tt*ce,0,-it*ce],[0,0],[1,0],[.5,.4],Ue),D.glow.quad(Pe(-jt*.55,Yt+.02,le+.2),Pe(jt*.55,Yt+.02,le+.2),Pe(jt*.55,Yt+.02,_e-.15),Pe(-jt*.55,Yt+.02,_e-.15),[tt*ce,0,-it*ce],[0,0],[.1,0],[.1,.1],[0,.1],[.9,.55,.22]);for(let Be of[1,-1])D.trim.tri(Pe(Be*jt,Yt,le),Pe(Be*jt,Yt,_e),Pe(Be*jt,Kt,_e),[G*Be,0,-rt*Be],[0,0],[0,.5],[.8,.5],fe(Ue,.8));for(let Be of[1,-1])bt.quad(Pe(Be*(jt+.18),Yt+.18,_e-.1),Pe(0,Yt+.18,Ne+.04),Pe(0,ae,Ne+.04),Pe(Be*(jt+.18),ae,_e-.1),null,[0,0],[.4,0],[.4,.6],[0,.6],fe(y.tint,.92))}for(let te of y.chimneys||[]){let Ft=te.t,ce=ve(Math.abs(Ft))-.6,jt=K+.9+te.up,Yt=te.big?.7:.42,le=F+G*te.s+tt*Ft,_e=V+rt*te.s+it*Ft;D.masonry.box(le,_e,ce,jt,Yt,Yt*.8,Math.atan2(rt,G),ee(11839638),ee(3814448),1.6),D.masonry.box(le,_e,jt,jt+.14,Yt+.08,Yt*.8+.08,Math.atan2(rt,G),ee(9076848),ee(2499102),1.6),w.push({x:le,y:_e,z:jt+.2+bi,owner:yt?.id,dark:!!te.big})}}function It(y,F,V,G,rt={}){let tt=rt.sides||14,it=D.masonry,Z=Math.min(0,yt?.drop??0)-.5,bt=rt.tint||R;for(let z=0;z<tt;z++){let j=z/tt*Math.PI*2,K=(z+1)/tt*Math.PI*2,q=(j+K)/2,ot=(W,st,vt=1)=>$t(y+Math.cos(W)*V*vt,F+Math.sin(W)*V*vt,st),nt=V*2*Math.PI/tt/3;if(it.quad(ot(j,Z),ot(K,Z),ot(K,G),ot(j,G),[Math.cos(q),0,-Math.sin(q)],[z*nt,Z/3],[(z+1)*nt,Z/3],[(z+1)*nt,G/3],[z*nt,G/3],fe(bt,.55),fe(bt,.55),bt,bt),rt.slits&&z%3===0)for(let W of rt.slits)D.glow.quad(ot(q-.04,W,1.01),ot(q+.04,W,1.01),ot(q+.04,W+1.1,1.01),ot(q-.04,W+1.1,1.01),[Math.cos(q),0,-Math.sin(q)],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}if(rt.cone){let z=rt.cone,j=1.18,K=rt.coneMat||"slate",q=rt.coneTint||[.6,.6,.66];for(let ot=0;ot<tt;ot++){let nt=ot/tt*Math.PI*2,W=(ot+1)/tt*Math.PI*2;D[K].tri($t(y+Math.cos(nt)*V*j,F+Math.sin(nt)*V*j,G-.3),$t(y+Math.cos(W)*V*j,F+Math.sin(W)*V*j,G-.3),$t(y,F,G+z),null,[ot*.6,0],[(ot+1)*.6,0],[(ot+.5)*.6,z/2],fe(q,.8),fe(q,.8),q)}D.trim.box(y,F,G+z,G+z+1.2,.05,.05,0,ee(2762274))}else{it.box(y,F,G,G+.3,V+.35,V+.35,0,ee(11576464),ee(9076848),1.6);let z=Math.max(8,Math.round(V*2*Math.PI/1.9));for(let j=0;j<z;j+=2){let K=j/z*Math.PI*2;it.box(y+Math.cos(K)*(V+.05),F+Math.sin(K)*(V+.05),G+.3,G+1.5,.45,.35,K+Math.PI/2,fe(bt,.95),fe(bt,.8),1.6)}}}let Wt=(y,F,V,G,rt,tt="lamp")=>_.push({x:y,y:F,z:V+bi,c:G,s:rt,kind:tt,owner:yt?.id});function ie(y,F,V,G){let[rt,tt]=F.u,it=-tt,Z=rt,bt=(j,K)=>[F.c[0]+rt*j+it*K,F.c[1]+tt*j+Z*K],z=Qt(G*2.2)<.5?1:-1;if(y==="tavern"){let[j,K]=bt(F.a*.6,z*(F.b+.1)),[q,ot]=bt(F.a*.6,z*(F.b+1.4));D.trim.quad($t(j,K,3.25),$t(q,ot,3.25),$t(q,ot,3.33),$t(j,K,3.33),[rt,0,-tt],[0,0],[.5,0],[.5,.05],[0,.05],ee(1709844));let[nt,W]=bt(F.a*.6,z*(F.b+1));D.trim.box(nt,W,2.25,3.2,.04,.45,Math.atan2(tt,rt),ee(6965802),ee(6965802),.5),D.glow.box(nt,W,2.4,2.75,.06,.2,Math.atan2(tt,rt),[.8,.6,.15]);let[st,vt]=bt(-F.a*.3,z*(F.b+.35));D.glow.box(st,vt,2.4,2.75,.13,.13,0,[1.4,.9,.4]),Wt(st,vt,2.6,[1,.62,.3],4.5);let[Rt,Gt]=bt(-F.a*.1,z*(F.b+.8));D.trim.box(Rt,Gt,0,.45,1.2,.2,Math.atan2(tt,rt),ee(5914672),ee(8018496),.6)}else if(y==="smithy"){let[j,K]=bt(F.a*.2,z*(F.b+.05)),q=(W,st,vt)=>{let[Rt,Gt]=bt(F.a*.2+W,z*(F.b+st));return $t(Rt,Gt,vt)};D.glow.quad(q(-1.1,.06,.2),q(1.1,.06,.2),q(1.1,.06,1.9),q(-1.1,.06,1.9),[it*z,0,-Z*z],[0,0],[0,0],[0,0],[0,0],[1.6,.55,.12],[1.6,.55,.12],[.5,.15,.03],[.5,.15,.03]),D.clay.quad(q(-2,-.1,2.9),q(2,-.1,2.9),q(2,2.2,2.2),q(-2,2.2,2.2),null,[0,1],[1.5,1],[1.5,0],[0,0],[.9,.75,.62]);for(let W of[-1.9,1.9]){let[st,vt]=bt(F.a*.2+W,z*(F.b+2.1));D.trim.box(st,vt,0,2.25,.09,.09,0,ee(4864040))}let[ot,nt]=bt(F.a*.2+1.2,z*(F.b+1.4));D.masonry.box(ot,nt,0,.55,.3,.2,.3,ee(3814964)),Wt(j,K,1,[1,.45,.12],6,"forge")}else if(y==="mill"){let j=null,K=1e9;for(let Rt of o.waterLines||[])for(let Gt=0;Gt<Rt.p.length-1;Gt++){let Dt=Hn(F.c[0],F.c[1],...Rt.p[Gt],...Rt.p[Gt+1]);Dt<K&&(K=Dt,j=[...Rt.p[Gt],...Rt.p[Gt+1]])}let q=j&&Math.sign(((j[0]+j[2])/2-F.c[0])*it+((j[1]+j[3])/2-F.c[1])*Z)||1,[ot,nt]=bt(0,q*(F.b+.7)),W=2.6,st=Math.atan2(tt,rt),vt=Math.max(1.2,W-.6+Math.min(0,yt.drop));for(let Rt=0;Rt<12;Rt++){let Gt=Rt/12*Math.PI*2,Dt=Math.cos(Gt),Ct=Math.sin(Gt);D.trim.box(ot+rt*Dt*W,nt+tt*Dt*W,vt+Ct*W-.08,vt+Ct*W+.5,.55,.06,st+Math.PI/2,ee(5915696)),D.trim.box(ot+rt*Dt*W*.5,nt+tt*Dt*W*.5,vt+Ct*W*.5-.05,vt+Ct*W*.5+.05,W*.5,.05,st,ee(4864040))}D.trim.box(ot,nt,vt-.3,vt+.3,.3,.6,st,ee(3812384))}else if(y==="manor"){let[j,K]=bt(F.a,z*F.b);It(j,K,2.2,V+3.5,{cone:5.5,sides:12,coneTint:[.55,.56,.62],slits:[3,6]})}else if(y==="hall"||y==="barn"){let j=(K,q,ot)=>{let[nt,W]=bt(K,z*(F.b+q));return $t(nt,W,ot)};D.trim.quad(j(-1.4,.05,0),j(1.4,.05,0),j(1.4,.05,Math.min(3.2,V-.4)),j(-1.4,.05,Math.min(3.2,V-.4)),[it*z,0,-Z*z],[0,0],[1.5,0],[1.5,1.5],[0,1.5],ee(3812384))}}let zt=(y,F)=>y==="timber"?kt(Ht,Qt(F*2.2)):y==="stone"?kt(Tt,Qt(F)):kt(Xt,Qt(F*3.1)),qt=y=>F=>Qt(F*y),ye={cottage:{kind:y=>qt(1)(y)<.62?"timber":qt(1.9)(y)<.6?"stone":"plank",mat:y=>qt(4.4)(y)<.3?"slate":"clay",eave:y=>3.4+qt(5.1)(y)*1.6,pitch:50,hip:y=>qt(7.3)(y)<.2,dormers:!0,chimney:!0},townhouse:{kind:y=>qt(1)(y)<.8?"timber":"stone",mat:y=>qt(4.4)(y)<.35?"slate":"clay",eave:y=>6.2+qt(5.1)(y)*1.2,pitch:56,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},hall:{kind:y=>qt(1)(y)<.5?"plank":"stone",mat:y=>qt(4.4)(y)<.4?"slate":"clay",eave:y=>3.8+qt(5.1)(y)*.8,pitch:54,hip:y=>qt(7.3)(y)<.5},barn:{kind:()=>"plank",mat:y=>qt(4.4)(y)<.3?"slate":"clay",eave:y=>3.2+qt(5.1)(y)*.8,pitch:52,hip:y=>qt(7.3)(y)<.6},manor:{kind:()=>"stone",mat:y=>qt(4.4)(y)<.6?"slate":"clay",eave:y=>6.4+qt(5.1)(y),pitch:52,hip:y=>qt(7.3)(y)<.6,dormers:!0,chimney:!0},tavern:{kind:()=>"timber",mat:()=>"clay",eave:y=>5.8+qt(5.1)(y)*.8,pitch:54,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},smithy:{kind:()=>"stone",mat:y=>qt(4.4)(y)<.5?"slate":"clay",eave:()=>3,pitch:44,hip:()=>!1},mill:{kind:y=>qt(1)(y)<.6?"stone":"timber",mat:()=>"clay",eave:y=>5+qt(5.1)(y),pitch:52,hip:()=>!1},shed:{kind:y=>qt(1)(y)<.6?"plank":qt(1.9)(y)<.6?"timber":"stone",mat:y=>qt(4.4)(y)<.25?"slate":"clay",eave:y=>2.3+qt(5.1)(y),pitch:42,hip:()=>!1}},xe={market(y,F){let[V,G]=y.u,rt=-G,tt=V,it=(z,j)=>[y.c[0]+V*z+rt*j,y.c[1]+G*z+tt*j];D.masonry.box(y.c[0],y.c[1],-.3,.35,y.a+.4,y.b+.4,Math.atan2(G,V),ee(11576464),ee(12629152),2);let Z=2*y.a/Math.max(2,Math.round(y.a/2));for(let z=-y.a;z<=y.a+.01;z+=Z)for(let j of[-y.b,y.b]){let[K,q]=it(z,j);D.trim.box(K,q,.35,3.6,.17,.17,Math.atan2(G,V),ee(4864040))}Mt({c:y.c,u:y.u,a:y.a,b:y.b,eave:3.6,rise:Math.min(y.b*1.3,6),hip:!0,mat:"clay",tint:kt(Vt,Qt(F)),wall:"timber",gable:R,oe:.7,og:.6,seed:F,sag:.1});let bt=[[1.2,.5,.35],[.4,.5,.75],[.9,.8,.45],[.4,.6,.4]];for(let z=0;z<4;z++){let[j,K]=it((z-1.5)*y.a*.45,(Qt(F+z)-.5)*y.b);D.trim.box(j,K,.35,1.2,.8,.45,Math.atan2(G,V),ee(6966324),fe(bt[z],.6))}},windmill(y,F){let[V,G]=y.c,rt=3.2,tt=11;It(V,G,rt,tt,{cone:3.2,sides:10,coneTint:[.62,.5,.42],coneMat:"clay",slits:[3,7]});let it=Qt(F)*6.28,Z=Math.cos(it),bt=Math.sin(it),z=V+Z*(rt+.6),j=G+bt*(rt+.6),K=tt+.9;D.trim.box(z,j,K-.35,K+.35,.4,.35,it,ee(3812384));for(let q=0;q<4;q++){let ot=q*Math.PI/2+.4,nt=Math.cos(ot),W=Math.sin(ot);for(let st=.6;st<8.5;st+=.5)D.trim.box(z-bt*nt*st,j+Z*nt*st,K+W*st-.06,K+W*st+.06,.06,st>2?.8:.08,it,ee(5916726))}},watchtower(y){let[F,V]=y.c,G=Math.atan2(y.u[1],y.u[0]),rt=15;D.masonry.box(F,V,Math.min(0,yt.drop)-.5,rt,2.4,2.4,G,R,ee(9076848),3),D.masonry.box(F,V,rt,rt+.4,2.8,2.8,G,ee(11576464),ee(9076848),3);for(let[tt,it]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]])D.masonry.box(F+Math.cos(G)*tt*2.5-Math.sin(G)*it*2.5,V+Math.sin(G)*tt*2.5+Math.cos(G)*it*2.5,rt+.4,rt+1.6,.4,.4,G,fe(R,.95),fe(R,.8),3);Wt(F,V,rt+1,[1,.6,.3],5)},wizard(y){let[F,V]=y.c;It(F,V,3.4,20,{cone:11,sides:16,coneTint:[.42,.42,.55],slits:[4,9,14,18],tint:ee(13616824)}),It(F+3.2,V+1.2,1.4,14,{cone:5,sides:10,coneTint:[.42,.42,.55]}),Wt(F,V,18.5,[.55,.7,1.4],6,"magic")},well(y){let[F,V]=y.c;for(let G=0;G<10;G++){let rt=G/10*Math.PI*2;D.masonry.box(F+Math.cos(rt)*.95,V+Math.sin(rt)*.95,-.2,.85,.32,.2,rt+Math.PI/2,fe(R,.8+Qt(G)*.3),ee(10129020),1)}for(let G of[-1,1])D.trim.box(F+G*1,V,0,2.3,.08,.08,0,ee(4864040));D.trim.box(F,V,2,2.1,1.1,.05,0,ee(3812384));for(let G of[-1,1])D.clay.quad($t(F-1.3,V+G*.9,2.1),$t(F+1.3,V+G*.9,2.1),$t(F+1.3,V,2.7),$t(F-1.3,V,2.7),null,[0,0],[1,0],[1,.5],[0,.5],[1.1,.85,.7]);D.trim.quad($t(F-.75,V-.75,.6),$t(F+.75,V-.75,.6),$t(F+.75,V+.75,.6),$t(F-.75,V+.75,.6),[0,1,0],[0,0],[0,0],[0,0],[0,0],ee(658444))},stones(y,F){let[V,G]=y.c,rt=9,tt=6.5;for(let it=0;it<rt;it++){let Z=it/rt*Math.PI*2+Qt(F+it)*.2,bt=2.2+Qt(F*3+it)*1.6,z=V+Math.cos(Z)*tt,j=G+Math.sin(Z)*tt;D.masonry.box(z,j,-.4,bt,.55,.32,Z+Math.PI/2+(Qt(it)-.5)*.3,fe(ee(10131084),.8+Qt(it*7)*.3),ee(6973022),1.5),D.glow.box(z-Math.cos(Z)*.34,j-Math.sin(Z)*.34,bt*.4,bt*.7,.12,.02,Z+Math.PI/2,[.15,.3,.6])}D.masonry.box(V,G,-.3,.9,1.4,.7,Qt(F)*3,ee(9078396),ee(6973022),1.5),Wt(V,G,1.2,[.45,.65,1.3],7,"magic")},lantern(y){let[F,V]=y.c;D.trim.box(F,V,0,3.1,.07,.07,0,ee(1973274)),D.trim.box(F+.35,V,3,3.06,.38,.03,0,ee(1973274)),D.glow.box(F+.62,V,2.55,2.9,.11,.11,0,[1.5,1,.45]),Wt(F+.62,V,2.7,[1,.66,.32],5)}},se={shed:[1.6,2.6,1.4,1.3],cottage:[2.8,2.4,2.4,1.2],townhouse:[3.2,1.4,3,1],barn:[5.5,3,4,1.5],hall:[7,4,3.6,1],manor:[7,3,5,1.5],tavern:[5,2,3.4,.8],smithy:[3,1,2.6,.6],mill:[4,1.5,3.2,.8],market:[6,2,3.5,1],windmill:[3.4,0,3.4,0],watchtower:[2.8,0,2.8,0],wizard:[4.5,0,4.5,0],well:[1.3,0,1.3,0],stones:[7.5,0,7.5,0],lantern:[.8,0,.8,0]},De=(y,F,V)=>{let[G,rt,tt,it]=se[y];return[G+F*rt,tt+V*it]};function Ee(y,F,V,G,rt,tt,it,Z){let bt=Math.cos(rt),z=Math.sin(rt),j=Math.abs(V*3.7+G*1.3)+1,K=[[-tt,-it],[tt,-it],[tt,it],[-tt,it],[-tt,-it]].map(([ve,te])=>[V+bt*ve-z*te,G+z*ve+bt*te]),q={c:[V,G],u:[bt,z],a:tt,b:it};if(Ut(y,F,V,G,Math.hypot(tt,it)+(F==="windmill"?7:0),K,Z),xe[F])return xe[F](q,j),ut({rings:[K]});let ot=ye[F]||ye.cottage,nt=ot.kind(j),W=zt(nt,j),st=ot.mat(j),vt=ot.eave(j),Rt=vo(F,V,G,j,st,kt(st==="clay"?Vt:wt,Qt(j*6.6))),Gt=Rt.mat,Dt=Rt.rtint;J(K,vt,nt,W,Qt(j)*mt,{jetty:ot.jetty&&nt==="timber"&&vt>5,quoins:s&&nt==="stone"&&F!=="shed"});let Ct=Di(ot.pitch+Qt(j*6.2)*8+(Rt.thatch?6:0)),Bt=Math.min(it*Math.tan(Ct),7.5),Lt=ot.dormers&&tt>3&&Qt(j*2.1)<.5?[{s:(Qt(j*4.4)-.5)*tt*.6,side:Qt(j*3.3)<.5?1:-1}]:[],ne=F==="smithy"?[{s:-tt+.8,t:0,up:1.2,big:!0}]:ot.chimney&&Qt(j*8.1)<.8?[{s:(Qt(j*9.1)<.5?1:-1)*(tt-.4),t:0,up:Qt(j)*.5}]:[];return Mt({c:[V,G],u:[bt,z],a:tt,b:it,eave:vt,rise:Bt,hip:ot.hip(j)||Rt.thatch&&Qt(j*4.1)<.4,mat:Gt,tint:Dt,wall:nt,gable:W,oe:Rt.thatch?.7:F==="shed"?.3:.45,og:.28,seed:j,sag:s?.05+Qt(j*8.8)*.15:.05,dormers:Lt,chimneys:ne}),ie(F,q,vt,j),ut({rings:[K]})}function Ve(y,F,V,G,rt,tt,it,Z,bt){let z=Qt(bt*6.3)<.5?1:-1,j=pi(y.a*.3,1.5,2.6),K=pi((Qt(bt*7.9)-.5)*2*(y.a-j),-(y.a-j-.3),y.a-j-.3),[q,ot]=y.u,nt=-ot,W=q,st=(Ct,Bt)=>[y.c[0]+q*Ct+nt*Bt,y.c[1]+ot*Ct+W*Bt],vt=1.3+Qt(bt*8.3)*1.9;for(let Ct=K-j-.5;Ct<=K+j+.5&&vt;Ct+=1)for(let Bt=y.b+.6;Bt<=y.b+vt+.8;Bt+=1){let[Lt,ne]=st(Ct,z*Bt);if(x.at(Lt,ne)){vt=0;break}}let Rt=null;vt&&(Rt=[st(K-j,z*(y.b-.3)),st(K+j,z*(y.b-.3)),st(K+j,z*(y.b+vt)),st(K-j,z*(y.b+vt)),st(K-j,z*(y.b-.3))],J(Rt,F,rt,tt,0,{quoins:s&&rt==="stone"}),x.fill([Rt.slice(0,-1)]),N.fill([Rt.slice(0,-1)]));let Gt=Math.min(j*Math.tan(G),V*.82),Dt=(y.b+vt)/2;return Mt({c:st(K,z*Dt),u:[nt*z,W*z],a:Dt,b:j,eave:F,rise:Gt,hip:!1,mat:it,tint:fe(Z,.96),wall:rt,gable:fe(tt,.95),oe:.35,og:vt?.3:.12,seed:bt+5,sag:0}),Rt}function dt(y,F,V,G,rt,tt,it){let Z=Qt(it*2.7)<.5?1:-1,bt=1.9+Qt(it*3.9)*.9,z=y.a*(.4+Qt(it*4.7)*.4),[j,K]=y.u,q=-K,ot=j,nt=(Qt(it*5.3)-.5)*(y.a-z),W=(Bt,Lt)=>[y.c[0]+j*Bt+q*Lt,y.c[1]+K*Bt+ot*Lt];for(let Bt=nt-z;Bt<=nt+z;Bt+=1)for(let Lt=y.b+.6;Lt<=y.b+bt+.6;Lt+=1){let[ne,ve]=W(Bt,Z*Lt);if(x.at(ne,ve))return null}let st=Math.min(F-.35,3.3),vt=Math.max(1.9,st-bt*.6),Rt=[W(nt-z,Z*y.b),W(nt+z,Z*y.b),W(nt+z,Z*(y.b+bt)),W(nt-z,Z*(y.b+bt)),W(nt-z,Z*y.b)];J(Rt,vt,V,G,0);for(let Bt of[-1,1]){let[Lt,ne]=W(nt+Bt*z,Z*y.b),[ve,te]=W(nt+Bt*z,Z*(y.b+bt));D[V].tri($t(Lt,ne,vt),$t(ve,te,vt),$t(Lt,ne,st),[j*Bt,0,-K*Bt],[0,.3],[bt/mt,.3],[0,.3+(st-vt)/U],fe(G,.8))}let Gt=rt==="clay"?2.6:2.2,Dt=Math.hypot(bt+.4,st-vt),Ct=(Bt,Lt,ne)=>{let[ve,te]=W(Bt,Z*Lt);return $t(ve,te,ne)};return D[rt].quad(Ct(nt-z-.2,y.b-.05,st+.12),Ct(nt+z+.2,y.b-.05,st+.12),Ct(nt+z+.2,y.b+bt+.35,vt-.12),Ct(nt-z-.2,y.b+bt+.35,vt-.12),null,[0,Dt/Gt],[2*z/Gt,Dt/Gt],[2*z/Gt,0],[0,0],fe(tt,.95),fe(tt,.95),fe(tt,.78),fe(tt,.78)),x.fill([Rt.slice(0,-1)]),N.fill([Rt.slice(0,-1)]),Rt}function oe(y,F,V){let G=new Ii(y.slice(0,-1).map(([Z,bt])=>new Jt(Z,bt))),rt=new Ms(G),tt=rt.getAttribute("position"),it=rt.getIndex();for(let Z=0;Z<it.count;Z+=3){let bt=[0,1,2].map(z=>{let j=it.getX(Z+z);return $t(tt.getX(j),tt.getY(j),F)});D.trim.tri(bt[0],bt[1],bt[2],[0,1,0],[0,0],[.3,0],[0,.3],V)}rt.dispose()}for(let y of o.lines)x.stroke(y.p,y.k==="trail"?y.w/2+.3:y.w/2+.8);for(let y of o.waterLines||[])x.stroke(y.p,y.w/2+1.2);let Ot=(r.drawn||[]).filter(y=>y?.k==="wall"&&y.p?.length>1);for(let y of Ot)x.stroke(y.p,2.6);let Zt=(r.drawn||[]).filter(y=>y?.p?.length>1),de=y=>Zt.some(F=>{let V=F.k==="wall"?2.2:F.k==="lake"?0:(F.w||5)/2+.6;return F.k==="lake"?y.some(([G,rt])=>ia([...F.p,F.p[0]],G,rt)):y.some(([G,rt])=>F.p.some((tt,it)=>it&&Hn(G,rt,...F.p[it-1],...tt)<V))||F.p.some(([G,rt])=>ia(y,G,rt))});for(let y of[...o.water,...o.pools])x.fill(y);let he=null;{let y=p>=0?Gd(o,p):null;if(y&&d(y.c[0],y.c[1],25)){let F=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([V,G])=>[y.c[0]+y.u[0]*V*y.a-y.u[1]*G*y.b,y.c[1]+y.u[1]*V*y.a+y.u[0]*G*y.b]);Ut("church","church",y.c[0],y.c[1],Math.hypot(y.a,y.b)+4,F),he=me(y),ut({rings:[he.yard.concat([he.yard[0]])]}),x.fill([he.yard])}}let Ge=y=>y.s?2.7:pi(.5+(y.h>=9?2.4:y.h>=6.4?1.9:1.5)*2.75+(Qt(y.g*3.1)-.5)*.7+y.h%1*.3,3.4,7.6),pn=new Map;for(let y of o.roofs)pn.has(y.g)||pn.set(y.g,[]),pn.get(y.g).push(y);let Vn=(y,F)=>Di((F==="slate"?54:50)+Qt(y*5.3)*8),nn=(()=>{let y=p>=0?Gd(o,p):null;return y?y.c:[0,0]})(),$n=0;for(let[y,F]of h)$n=Math.max($n,Math.hypot(y-nn[0],F-nn[1]));let wi=(y,F)=>1-Ul($n*.12,$n*.8,Math.hypot(y-nn[0],F-nn[1])),ca={cottage:1,shed:1,barn:1,smithy:.8,mill:.7,hall:.4,townhouse:.3};function vo(y,F,V,G,rt,tt){let it=ca[y]||0,Z=it*Math.pow(1-wi(F,V),1.6)*.6;if(Qt(G*13.7+.21)<Z){b.thatch=(b.thatch||0)+1;let bt=.8+Qt(G*3.1)*.35;return{mat:"slate",rtint:[10,bt,bt],thatch:!0}}return rt==="clay"&&Qt(G*5.9)<wi(F,V)*.2?{mat:"slate",rtint:kt(wt,Qt(G*2.2))}:{mat:rt,rtint:tt}}let Si=o.walls.map(y=>{let[F,V]=po(y.p);return d(F,V,14)});o.walls.forEach((y,F)=>{Si[F]&&(x.fill([y.p.slice(0,-1)]),N.fill([y.p.slice(0,-1)]))});let yo=(y,F,V,G)=>o.lines.some(rt=>V(rt)&&rt.p.some((tt,it)=>it&&Hn(y,F,...rt.p[it-1],...tt)<G+rt.w/2)),_o=(y,F,V)=>(o.waterLines||[]).some(G=>G.p.some((rt,tt)=>tt&&Hn(y,F,...G.p[tt-1],...rt)<V)),oi=0,qs=-1,ha=["timber","stone","plank"],mr=420,Mo=1700,bo=new Set;{let y=o.walls.map((G,rt)=>[rt,Math.abs(mi(G.p)),po(G.p)]).filter(([,G])=>G>=Mo).sort((G,rt)=>rt[1]-G[1]),F=[],V=Math.max(1,Math.round(a*a/8e4));for(let[G,,rt]of y)F.length<V&&F.every(tt=>Math.hypot(tt[0]-rt[0],tt[1]-rt[1])>320)&&(F.push(rt),bo.add(G))}let ua=[ee(10103328),ee(2768778),ee(11569712),ee(2779706)];function fa(y,F,V,G,rt=!0){let tt=y.length,it=R;for(let Z=0;Z<(rt?tt:tt-1);Z++){let[bt,z]=y[Z],[j,K]=y[(Z+1)%tt],q=Math.hypot(j-bt,K-z);if(q<.5)continue;let ot=(bt+j)/2,nt=(z+K)/2,W=Math.atan2(K-z,j-bt),st=(K-z)/q*G,vt=-(j-bt)/q*G;D.masonry.box(ot,nt,Math.min(0,yt.drop)-.5,F,q/2+.05,V/2,W,it,ee(10129020),3);for(let Rt=-q/2+.6;Rt<q/2-.3;Rt+=1.9)D.masonry.box(ot+Math.cos(W)*Rt+st*(V/2-.3),nt+Math.sin(W)*Rt+vt*(V/2-.3),F,F+1.1,.5,.3,W,fe(it,.92+Qt(Rt+ot)*.12),fe(it,.75),1.6)}}function da(y,F){let V=[];for(let G=0;G<y.length-1;G++){let rt=y[G];(!V.length||Math.hypot(rt[0]-V[V.length-1][0],rt[1]-V[V.length-1][1])>F)&&V.push(rt)}return V}function L(y,F,V,G,rt,tt,it){Ut(y,"castle",V,G,rt,F);let Z=mi(F)>0?1:-1,bt=Wd(F,-1.6),z=da(bt,2.5),j=9+Qt(it)*3;fa(z,j,2.6,Z);let K=[];for(let Dt=0;Dt<z.length;Dt++){let Ct=z[(Dt-1+z.length)%z.length],Bt=z[Dt],Lt=z[(Dt+1)%z.length],ne=Math.atan2(Bt[1]-Ct[1],Bt[0]-Ct[0]),ve=Math.atan2(Lt[1]-Bt[1],Lt[0]-Bt[0]),te=Math.abs(ve-ne);te>Math.PI&&(te=2*Math.PI-te),te>.5&&K.every(Ft=>Math.hypot(Ft[0]-Bt[0],Ft[1]-Bt[1])>14)&&K.push(Bt)}for(let Dt=0;Dt<z.length&&K.length<16;Dt++){let Ct=z[Dt];K.every(Bt=>Math.hypot(Bt[0]-Ct[0],Bt[1]-Ct[1])>34)&&K.push(Ct)}K.slice(0,16).forEach(([Dt,Ct],Bt)=>{let Lt=Qt(it+Bt*1.7)<.5;if(It(Dt,Ct,3.4,j+4.5,Lt?{cone:6,coneTint:[.5,.52,.58],slits:[4,8,11]}:{slits:[4,8,11]}),Bt%2===0){let ne=ua[Math.floor(Qt(it)*4)];D.trim.box(Dt,Ct,j+5.5,j+(Lt?12.5:9),.04,.04,0,ee(2762274)),D.trim.quad($t(Dt,Ct,j+(Lt?12:8.5)),$t(Dt+1.6,Ct,j+(Lt?12:8.5)),$t(Dt+1.6,Ct,j+(Lt?11:7.5)),$t(Dt,Ct,j+(Lt?11:7.5)),[0,0,1],[0,0],[0,0],[0,0],[0,0],ne)}});let q=0,ot=1e9;for(let Dt=0;Dt<z.length;Dt++){let Ct=z[Dt],Bt=z[(Dt+1)%z.length],Lt=(Ct[0]+Bt[0])/2,ne=(Ct[1]+Bt[1])/2;for(let ve of o.lines)for(let te=1;te<ve.p.length;te++){let Ft=Hn(Lt,ne,...ve.p[te-1],...ve.p[te]);Ft<ot&&(ot=Ft,q=Dt)}}{let Dt=z[q],Ct=z[(q+1)%z.length],Bt=(Dt[0]+Ct[0])/2,Lt=(Dt[1]+Ct[1])/2,ne=Math.hypot(Ct[0]-Dt[0],Ct[1]-Dt[1])||1,ve=(Ct[0]-Dt[0])/ne,te=(Ct[1]-Dt[1])/ne,Ft=Math.atan2(te,ve);for(let Yt of[-1,1])It(Bt+ve*Yt*4.6,Lt+te*Yt*4.6,2.9,j+6,{slits:[5,9,12],sides:12});D.masonry.box(Bt,Lt,j-3,j+3,4.2,2.2,Ft,R,ee(10129020),3);let ce=te*Z,jt=-ve*Z;D.trim.quad($t(Bt-ve*1.9+ce*2.25,Lt-te*1.9+jt*2.25,0),$t(Bt+ve*1.9+ce*2.25,Lt+te*1.9+jt*2.25,0),$t(Bt+ve*1.9+ce*2.25,Lt+te*1.9+jt*2.25,5),$t(Bt-ve*1.9+ce*2.25,Lt-te*1.9+jt*2.25,5),[ce,0,-jt],[0,0],[0,0],[0,0],[0,0],ee(920586));for(let Yt of[-1,1])Wt(Bt+ve*Yt*2.4+ce*2.6,Lt+te*Yt*2.4+jt*2.6,4.5,[1,.6,.28],5,"torch")}let nt=V,W=G;ia(F,nt,W)||(nt=(F[0][0]+F[Math.floor(F.length/2)][0])/2,W=(F[0][1]+F[Math.floor(F.length/2)][1])/2);let st=1e9;for(let Dt=0;Dt<z.length;Dt++)st=Math.min(st,Hn(nt,W,...z[Dt],...z[(Dt+1)%z.length]));let vt=pi(Math.min(st-6,Math.sqrt(tt)*.18),5,11),Rt=j+12+Qt(it*3)*6,Gt=Math.atan2(z[1][1]-z[0][1],z[1][0]-z[0][0]);if(st>9){D.masonry.box(nt,W,Math.min(0,yt.drop)-.5,Rt,vt,vt,Gt,R,ee(10129020),3);for(let Ct=0;Ct<4;Ct++){let Bt=Gt+Ct*Math.PI/2;for(let Lt=-vt+.6;Lt<vt-.3;Lt+=1.9)D.masonry.box(nt+Math.cos(Bt)*Lt-Math.sin(Bt)*(vt-.3),W+Math.sin(Bt)*Lt+Math.cos(Bt)*(vt-.3),Rt,Rt+1.2,.5,.3,Bt,R,fe(R,.8),1.6)}for(let[Ct,Bt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Lt=nt+Math.cos(Gt)*Ct*vt-Math.sin(Gt)*Bt*vt,ne=W+Math.sin(Gt)*Ct*vt+Math.cos(Gt)*Bt*vt;bi+=Rt-3,It(Lt,ne,1.8,6,{cone:4,coneTint:[.5,.52,.58],sides:10}),bi-=Rt-3}for(let Ct=0;Ct<4;Ct++){let Bt=Gt+Ct*Math.PI/2,Lt=Math.cos(Bt),ne=Math.sin(Bt);for(let ve of[Rt*.45,Rt*.7]){let te=nt+Lt*(vt+.02),Ft=W+ne*(vt+.02);D.glow.quad($t(te-ne*.35,Ft+Lt*.35,ve),$t(te+ne*.35,Ft-Lt*.35,ve),$t(te+ne*.35,Ft-Lt*.35,ve+1.6),$t(te-ne*.35,Ft+Lt*.35,ve+1.6),[Lt,0,-ne],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}}let Dt=ua[Math.floor(Qt(it*7)*4)];D.trim.box(nt,W,Rt,Rt+7,.06,.06,0,ee(2762274)),D.trim.quad($t(nt,W,Rt+6.8),$t(nt+2.6,W,Rt+6.5),$t(nt+2.6,W,Rt+5),$t(nt,W,Rt+5.2),[0,0,1],[0,0],[0,0],[0,0],[0,0],Dt),w.push({x:nt+vt*.5,y:W,z:Rt+1+bi,owner:y})}return b.castles=(b.castles||0)+1,ut({rings:[F]})}function _t(y,F,V,G,rt,tt,it,Z){let bt=it.a/Math.max(it.b,.5),z=Qt(Z*1.91),K=bt>1.7?z<.4?"chapel":z<.7?"greathall":"tithebarn":z<.45?"courtyard":z<.72?"covered":"guildhall";if(Ut(y,K,V,G,rt,F),K==="chapel"){let st=me({...it,a:Math.min(it.a,17),b:pi(it.b,5.5,7)},!0);return b.big=(b.big||0)+1,ut({rings:[F,st.yard.concat([st.yard[0]])]})}if(K==="covered")return xe.market({c:it.c,u:it.u,a:it.a*.92,b:it.b*.92},Z),b.big=(b.big||0)+1,ut({rings:[F]});let q=K==="guildhall"||K==="courtyard"?"stone":"timber",ot=zt(q,Z),nt=K==="tithebarn"?"clay":Qt(Z*2.2)<.5?"slate":"clay",W=kt(nt==="clay"?Vt:wt,Qt(Z*3.3));if(K==="courtyard"){let st=da(F,4),vt=mi(F)>0?1:-1,Rt=3.6,Gt=6+Qt(Z)*1.5;for(let Dt=0;Dt<st.length;Dt++){let[Ct,Bt]=st[Dt],[Lt,ne]=st[(Dt+1)%st.length],ve=Math.hypot(Lt-Ct,ne-Bt);if(ve<6)continue;let te=(Lt-Ct)/ve,Ft=(ne-Bt)/ve,ce=-Ft*vt,jt=te*vt,Yt=[(Ct+Lt)/2+ce*Rt,(Bt+ne)/2+jt*Rt],le=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([_e,Ne])=>[Yt[0]+te*_e*ve/2-Ft*Ne*Rt,Yt[1]+Ft*_e*ve/2+te*Ne*Rt]);J(le,Gt,Dt%3?q:"timber",ot,Dt*2.1,{quoins:s}),Mt({c:Yt,u:[te,Ft],a:ve/2+.3,b:Rt,eave:Gt,rise:Rt*1.1,hip:!1,mat:nt,tint:W,wall:q,gable:ot,oe:.4,og:.25,seed:Z+Dt,sag:.08,dormers:ve>14?[{s:0,side:1}]:[],chimneys:Qt(Z+Dt)<.5?[{s:ve/2-1,t:0,up:.6}]:[]})}xe.well({c:it.c,u:it.u,a:1.3,b:1.3},Z)}else{let st=K==="guildhall"?8.5:K==="greathall"?7.5:5.5;J(F,st,q,ot,Qt(Z)*mt,{quoins:s&&q==="stone"});for(let vt of Xd(F))Mt({c:vt.c,u:vt.u,a:vt.a,b:vt.b,eave:st,rise:Math.min(vt.b*1.25,11),hip:K!=="tithebarn"&&Qt(Z+vt.a)<.5,mat:nt,tint:W,wall:q,gable:ot,oe:.5,og:.3,seed:Z+vt.a,sag:K==="tithebarn"?.25:.1,dormers:[],chimneys:K==="tithebarn"?[]:[{s:vt.a*.6,t:0,up:1}]});if(K==="guildhall"){let[vt,Rt]=it.u,Gt=it.c[0]+vt*(it.a+.5)-Rt*(it.b*.5),Dt=it.c[1]+Rt*(it.a+.5)+vt*(it.b*.5);It(Gt,Dt,2.6,st+9,{cone:6,coneTint:[.5,.52,.58],slits:[4,8,12]})}if(K==="tithebarn"){let[vt,Rt]=it.u;for(let Gt of[-1,1]){let Dt=it.c[0]-Rt*Gt*(it.b+.05),Ct=it.c[1]+vt*Gt*(it.b+.05);D.trim.quad($t(Dt-vt*2,Ct-Rt*2,0),$t(Dt+vt*2,Ct+Rt*2,0),$t(Dt+vt*2,Ct+Rt*2,4.5),$t(Dt-vt*2,Ct-Rt*2,4.5),[-Rt*Gt,0,-vt*Gt],[0,0],[0,0],[0,0],[0,0],ee(2760728))}}}return b.big=(b.big||0)+1,ut({rings:[F]})}o.walls.forEach((y,F)=>{let V=y.p,G=Math.floor(y.g/64);if(G===p||!Si[F]||Zt.length&&de(V))return;{let Ft=Math.abs(mi(V)),ce=t.home&&Math.hypot(V[0][0]-t.home[0],V[0][1]-t.home[1])<70;if(Ft>=mr&&!y.s&&!ce){let[jt,Yt]=po(V),le=0;for(let[Ne,ae]of V)le=Math.max(le,Math.hypot(Ne-jt,ae-Yt));let _e=rs(V.slice(0,-1),Ft);if(Ft>=Mo&&bo.has(F)){L(`w${F}`,V,jt,Yt,le,Ft,y.g*1.37+3);return}if(_e){_t(`w${F}`,V,jt,Yt,le,Ft,_e,y.g*1.37+3);return}}}G!==qs?(oi=0,qs=G):oi++,b.buildings++;let[rt,tt]=po(V),it=Math.abs(mi(V)),Z=rs(V.slice(0,-1),it),bt=0;for(let[Ft,ce]of V)bt=Math.max(bt,Math.hypot(Ft-rt,ce-tt));let z=pn.get(y.g),j=!!(z&&z.some(Ft=>Ft.row)),K=Z?Z.a/Math.max(Z.b,.5):1,q=Qt(y.g*2.71+.13),ot="house";y.s||it<32?ot="shed":!j&&it<320&&_o(rt,tt,18)?ot="mill":!j&&it>230&&K<2.2&&q<.55?ot="manor":!j&&K>2.5&&it>100?ot=q<.5?"hall":"barn":it>60&&it<260&&q<.14&&yo(rt,tt,Ft=>Ft.k!=="trail"&&Ft.w>=5,9)?ot="tavern":!j&&it<110&&q>.93&&(ot="smithy"),Ut(`w${F}`,ot==="house"?j?"townhouse":"cottage":ot,rt,tt,bt,V);let nt=ot==="house"?null:ye[ot],W=ot==="shed"?2.7:nt?Math.min(nt.eave(y.g),Ge(y)+1.5):Ge(y),st=nt&&ot!=="shed"?nt.kind(y.g):y.s?"plank":j?ha[(Math.floor(Qt(G*1.7)*3)+oi)%3]:Qt(G*1.7+.3)<.62?"timber":Qt(G*2.9)<.6?"stone":"plank",vt=zt(st,y.g*.37+G+oi),Rt=nt?nt.mat(y.g):Qt(G*4.1+.7)<.3!=(oi%3===2)?"slate":"clay",Gt=vo(ot==="house"?j?"townhouse":"cottage":ot,rt,tt,y.g*1.7+oi,Rt,Rt==="clay"?kt(Vt,Qt(y.g*2.3+.1)+oi*.37):kt(wt,Qt(y.g*2.3+.1)+oi*.41)),Dt=Gt.mat,Ct=Gt.rtint,Bt=[],Lt=[],ne=0;if(z&&z.length)for(let Ft of z)Ft.row&&Ft.a>1.8&&Ft.a<4.6&&Qt(y.g*6.1+.4)<.38?(Bt.push({c:Ft.c,u:[-Ft.u[1],Ft.u[0]],a:Ft.b,b:Ft.a,row:!0,front:!0}),ne=.9):Bt.push({c:Ft.c,u:Ft.u,a:Ft.a,b:Ft.b,row:!!Ft.row});else for(let Ft of Xd(V))Bt.push(Ft);W+=ne+(j?(Qt(y.g*1.3+oi)-.5)*1.2:0);let ve=(ot==="house"||ot==="tavern")&&st==="timber"&&W>5&&Qt(G*3.3+oi*.7)<.75;J(V,W,st,vt,Qt(y.g)*mt,{jetty:ve,quoins:s&&st==="stone"});let te=0;for(let Ft of Bt){te+=4*Ft.a*Ft.b;let ce=Ft.b>10?Math.min(3,Math.ceil(Ft.b/7)):1;for(let jt=0;jt<ce;jt++){let Yt=Ft.b/ce,le=-Ft.b+Yt*(2*jt+1),_e=[Ft.c[0]-Ft.u[1]*le,Ft.c[1]+Ft.u[0]*le],Ne=(nt?Di(nt.pitch+Qt(y.g+jt)*6):Vn(y.g+jt+oi,Dt))+(Gt.thatch?Di(5):0),ae=Math.min(Yt*Math.tan(Ne),7.5),Kt=y.g*7.7+jt,Pe=Ft.a*Yt>120,Ue=nt?nt.hip(Kt):!Ft.row&&ce===1&&(Pe||Qt(Kt*1.3)<.32&&Ft.a<Yt*2.4),Be=[];if((!nt||nt.dormers||Ft.a>12)&&Ft.a>3.2&&Yt>2.6&&(Ft.a>12||Qt(Kt*2.1)<(Ft.row?.42:.55))){let tn=Ft.a>12?Math.min(6,Math.floor(Ft.a/4.5)):Ft.a>7?2:1,Ti=Qt(Kt*3.3)<.5?1:-1;for(let ge=0;ge<tn;ge++)Be.push({s:tn===1?(Qt(Kt*4.4)-.5)*Ft.a*.6:tn===2?(ge?1:-1)*Ft.a*.45:-Ft.a*.75+1.5*Ft.a*ge/(tn-1)+(Qt(Kt+ge)-.5)*1.2,side:tn>2&&Qt(Kt*7.7+ge)<.35?-Ti:Ti});Qt(Kt*5.5)<.3&&Be.push({s:(Qt(Kt*6.6)-.5)*Ft.a*.5,side:-Ti})}let on=[];ot==="smithy"?on.push({s:-Ft.a+.8,t:0,up:1.2,big:!0}):nt&&!nt.chimney||(Ft.row?Qt(Kt*8.8)<.65&&on.push({s:(Qt(Kt*9.1)<.5?1:-1)*(Ft.a-.35),t:0,up:Qt(Kt)*.6}):Qt(Kt*8.8)<.7&&Ft.a>2.5&&on.push({s:(Qt(Kt*9.1)-.5)*Ft.a*1.2,t:(Qt(Kt*9.9)-.5)*Yt*.7,up:Qt(Kt)*.8}));let $e=s?(.04+Qt(Kt*7.1)*.2)*Math.min(2.2,Ft.a/6):.06;if(Mt({c:_e,u:Ft.u,a:Ft.a,b:Yt,eave:W,rise:ae,hip:Ue,mat:Dt,tint:Ct,wall:st,gable:fe(vt,.95),oe:Ft.front?.05:ve?.8:Gt.thatch?.7:.5,og:Ft.front?.45:Ft.row?.04:.32,dormers:Ft.front?[]:Be,chimneys:on,seed:Kt,sag:$e}),ot==="house"&&!Ft.row&&ce===1&&!Pe&&Bt.length===1){if(Ft.a>3.8&&Yt>2.4&&Qt(Kt*4.9)<.5){let tn=Ve({...Ft,b:Yt},W,ae,Ne,st,vt,Dt,Ct,Kt);tn&&Lt.push(tn)}else if(Ft.a>2.8&&Qt(Kt*5.9)<.45){let tn=dt({...Ft,b:Yt},W,st,vt,Dt,Ct,Kt);tn&&Lt.push(tn)}}}}ot!=="house"&&ot!=="shed"&&Bt[0]&&ie(ot,Bt[0],W,y.g),(!z||te<it*.98)&&oe(V,W+.05,ee(Dt==="clay"?6964784:4868684)),ut({rings:[V,...Lt]})});let Pt=(y,F,V,G,rt,tt,it)=>{for(let Z=-rt-it;Z<=rt+it;Z+=1)for(let bt=-tt-it;bt<=tt+it;bt+=1){let z=y+V*Z-G*bt,j=F+G*Z+V*bt;if(x.at(z,j)||A.at(z,j))return!1}return!0},Nt=y=>{for(let F of y.rings)x.fill([F.slice(0,-1)]),N.fill([F.slice(0,-1)])},xt=new Qn(a);o.walls.forEach((y,F)=>{Si[F]&&xt.stroke(y.p,40,!0)});{let y=sn(303),F=(K,q)=>{for(let ot=0;ot<K;ot++){let nt=(y()-.5)*2*a,W=(y()-.5)*2*a;if(q(nt,W))return[nt,W]}return null},V=(K,q,ot=y()*Math.PI)=>{if(!q)return;let[nt,W]=De(K,.5,.5),st=Math.cos(ot),vt=Math.sin(ot);Pt(q[0],q[1],st,vt,nt,W,1)&&Nt(Ee(`k${K}${H.length}`,K,q[0],q[1],ot,nt,W))},G=null,rt=-1e9;for(let K=0;K<1500;K++){let q=(y()-.5)*2*a,ot=(y()-.5)*2*a;if(!d(q,ot,30)||x.at(q,ot)||A.at(q,ot))continue;let nt=u(q,ot);nt>rt&&Pt(q,ot,1,0,4,4,2)&&(rt=nt,G=[q,ot])}V("windmill",G);let tt=new Qn(a);for(let K of o.wood)tt.stroke(K[0],12,!0);V("wizard",F(4e3,(K,q)=>d(K,q,40)&&tt.at(K,q)&&!A.at(K,q)&&Pt(K,q,1,0,5,5,2))),V("stones",F(4e3,(K,q)=>d(K,q,40)&&!xt.at(K,q)&&Pt(K,q,1,0,8,8,1))||F(4e3,(K,q)=>d(K,q,40)&&Pt(K,q,1,0,8,8,1)));let it=null,Z=0;for(let K of o.lawns){if(K.k==="play")continue;let[q,ot]=po(K.p[0]),nt=Math.abs(mi(K.p[0])),W=nt*Math.exp(-Math.hypot(q,ot)/250);nt>150&&W>Z&&d(q,ot,30)&&(Z=W,it=[q,ot])}V("market",it||F(4e3,(K,q)=>d(K,q,30)&&xt.at(K,q)&&Pt(K,q,1,0,7,4.5,1.5)),.3);for(let K=0;K<2;K++)V("watchtower",F(4e3,(q,ot)=>d(q,ot,20)&&_u(h,q,ot)<90&&xt.at(q,ot)&&Pt(q,ot,1,0,3,3,1)));let bt=new Map;for(let K of o.lines)for(let q of[K.p[0],K.p[K.p.length-1]]){let ot=`${Math.round(q[0]/4)}:${Math.round(q[1]/4)}`;bt.set(ot,(bt.get(ot)||[]).concat([q]))}let z=0;for(let K of bt.values()){if(K.length<3||z>=(n?5:9))continue;let[q,ot]=K[0];for(let nt of[.8,2.4,4,5.5]){let W=q+Math.cos(nt)*7,st=ot+Math.sin(nt)*7;if(xt.at(W,st)&&Pt(W,st,1,0,1.4,1.4,.5)){Nt(Ee(`well${z++}`,"well",W,st,0,1.3,1.3));break}}}let j=0;for(let K of o.lines){if(K.k==="trail"||K.w<5)continue;let q=y()*20;for(let ot=0;ot<K.p.length-1;ot++){let[nt,W]=K.p[ot],[st,vt]=K.p[ot+1],Rt=Math.hypot(st-nt,vt-W),Gt=(st-nt)/Rt,Dt=(vt-W)/Rt;for(let Ct=q;Ct<Rt&&j<(n?50:120);Ct+=32){let Bt=j%2*2-1,Lt=nt+Gt*Ct-Dt*Bt*(K.w/2+1.2),ne=W+Dt*Ct+Gt*Bt*(K.w/2+1.2);xt.at(Lt,ne)&&!x.at(Lt,ne)&&(Ee(`lamp${j++}`,"lantern",Lt,ne,Math.atan2(Dt,Gt)+(Bt>0?Math.PI/2:-Math.PI/2),.4,.4),x.stroke([[Lt,ne],[Lt,ne]],1))}q=0}}}{let y=sn(77),F=n?420:900,V=0,G=["cottage","cottage","townhouse","cottage","smithy","cottage","townhouse","tavern","cottage","hall"];for(let rt of o.lines)if(!(rt.k==="trail"||V>=F))for(let tt of[1,-1]){let it=y()*6;for(let Z=0;Z<rt.p.length-1&&V<F;Z++){let[bt,z]=rt.p[Z],[j,K]=rt.p[Z+1],q=Math.hypot(j-bt,K-z);if(q<4)continue;let ot=(j-bt)/q,nt=(K-z)/q,W=Math.atan2(nt,ot),st=it;for(;st<q-2;){let vt=y()<.9?G[Math.floor(y()*7)]:G[7+Math.floor(y()*3)],[Rt,Gt]=De(vt,y(),y()),Dt=rt.w/2+1.8+Gt+y()*1.2,Ct=bt+ot*(st+Rt)-nt*tt*Dt,Bt=z+nt*(st+Rt)+ot*tt*Dt;xt.at(Ct,Bt)&&Pt(Ct,Bt,ot,nt,Rt,Gt,.6)?(Nt(Ee(`f${V}`,vt,Ct,Bt,W+(tt<0?Math.PI:0),Rt,Gt)),V++,st+=2*Rt+.15+(y()<.25?2+y()*7:0)):st+=2.5}it=Math.max(0,st-q)}}b.infill=V}{let y=new Map,F=12;for(let z of o.roofs)y.set(`${Math.floor(z.c[0]/F)}:${Math.floor(z.c[1]/F)}`,Math.atan2(z.u[1],z.u[0]));let V=(z,j)=>{let K=Math.floor(z/F),q=Math.floor(j/F);for(let ot=0;ot<3;ot++)for(let nt=-ot;nt<=ot;nt++)for(let W=-ot;W<=ot;W++){let st=y.get(`${K+nt}:${q+W}`);if(st!==void 0)return st}return null},G=new Qn(a);o.walls.forEach((z,j)=>{Si[j]&&G.stroke(z.p,20,!0)});let rt=n?420:1e3,tt=5,it=sn(55),Z=[];for(let z=-a+8;z<a-8;z+=tt)for(let j=-a+8;j<a-8;j+=tt)Z.push([z+(it()-.5)*3,j+(it()-.5)*3,it()]);Z.sort((z,j)=>z[2]-j[2]);let bt=0;for(let[z,j]of Z){if(bt>=rt)break;let K=it();if(!G.at(z,j)||A.at(z,j)||x.at(z,j))continue;let q=V(z,j)??it()*Math.PI,ot=Math.cos(q),nt=Math.sin(q);if(K>.55){K>.86&&!x.at(z+2,j)&&!x.at(z-2,j)?P.push([z,j,4.5+it()*3.5,1]):K>.7&&T.push([z,j,.9+it()*1.4]);continue}if(K<.08){let Rt=3+it()*3,Gt=2.4+it()*1.8;if(Pt(z,j,ot,nt,Rt,Gt,.8)){C.push({c:[z,j],u:[ot,nt],a:Rt,b:Gt});let Dt=[[-Rt,-Gt],[Rt,-Gt],[Rt,Gt],[-Rt,Gt]].map(([Ct,Bt])=>[z+ot*Ct-nt*Bt,j+nt*Ct+ot*Bt]);x.fill([Dt])}continue}let W=K<.11?"barn":K<.14?"hall":K<.2?"cottage":"shed",[st,vt]=De(W,it(),it());Pt(z,j,ot,nt,st,vt,W==="shed"?.7:1)&&(Nt(Ee(`s${bt}`,W,z,j,q,st,vt)),bt++)}b.sheds=bt}{let y=(G,rt,tt,it)=>{let Z=[rt[0]-G[0],rt[1]-G[1]],bt=[it[0]-tt[0],it[1]-tt[1]],z=Z[0]*bt[1]-Z[1]*bt[0];if(Math.abs(z)<1e-9)return null;let j=((tt[0]-G[0])*bt[1]-(tt[1]-G[1])*bt[0])/z,K=((tt[0]-G[0])*Z[1]-(tt[1]-G[1])*Z[0])/z;return j>=0&&j<=1&&K>=0&&K<=1?[G[0]+Z[0]*j,G[1]+Z[1]*j]:null},F=0,V=[];for(let G of o.lines)for(let rt=1;rt<G.p.length;rt++)for(let tt of o.waterLines||[])for(let it=1;it<tt.p.length;it++){let Z=y(G.p[rt-1],G.p[rt],tt.p[it-1],tt.p[it]);if(!Z||!d(Z[0],Z[1],4)||V.some(Lt=>Math.hypot(Lt[0]-Z[0],Lt[1]-Z[1])<8))continue;V.push(Z);let bt=G.p[rt][0]-G.p[rt-1][0],z=G.p[rt][1]-G.p[rt-1][1],j=Math.hypot(bt,z)||1,K=bt/j,q=z/j,ot=tt.w+5,nt=G.w/2+.4,W=Math.atan2(q,K),st=G.k==="main",vt=u(Z[0]-K*ot/2,Z[1]-q*ot/2),Rt=u(Z[0]+K*ot/2,Z[1]+q*ot/2),Gt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([Lt,ne])=>[Z[0]+K*Lt*ot/2-q*ne*nt,Z[1]+q*Lt*ot/2+K*ne*nt]);Ut(`br${F++}`,"bridge",Z[0],Z[1],ot/2+2,Gt);let Dt=Math.max(vt,Rt)-yt.z+.45,Ct=st?D.masonry:D.trim,Bt=st?R:ee(9071178);Ct.box(Z[0],Z[1],Dt-(st?1.4:.35),Dt,ot/2,nt,W,Bt,fe(Bt,.9),st?3:1.2);for(let Lt of[-1,1]){let ne=Z[0]-q*Lt*(nt-.15),ve=Z[1]+K*Lt*(nt-.15);if(st)Ct.box(ne,ve,Dt,Dt+.9,ot/2,.22,W,Bt,fe(Bt,.85),3);else{D.trim.box(ne,ve,Dt+.85,Dt+.95,ot/2,.06,W,ee(5915696));for(let te=-ot/2;te<=ot/2+.01;te+=1.6)D.trim.box(ne+K*te,ve+q*te,Dt-.3,Dt+.95,.07,.07,W,ee(4864040))}}if(st)for(let Lt of[-ot/4,ot/4])D.masonry.box(Z[0]+K*Lt,Z[1]+q*Lt,Math.min(0,yt.drop)-1.5,Dt-1.4,.7,nt-.2,W,fe(R,.8),R,3);else for(let Lt of[-ot/3,0,ot/3])for(let ne of[-1,1])D.trim.box(Z[0]+K*Lt-q*ne*(nt-.5),Z[1]+q*Lt+K*ne*(nt-.5),Math.min(0,yt.drop)-1.5,Dt-.3,.12,.12,W,ee(3812384));ut({rings:[Gt]})}b.bridges=F}(r.drawn||[]).forEach((y,F)=>{if(y?.k!=="wall"||!y.p||y.p.length<2)return;let V=[],G=[];for(let W=1;W<y.p.length;W++){let[st,vt]=y.p[W-1],[Rt,Gt]=y.p[W],Dt=Math.hypot(Rt-st,Gt-vt),Ct=Math.max(1,Math.ceil(Dt/2));for(let Bt=W===1?0:1;Bt<=Ct;Bt++)V.push([st+(Rt-st)*Bt/Ct,vt+(Gt-vt)*Bt/Ct])}let rt=(W,st)=>o.lines.some(vt=>vt.p.some((Rt,Gt)=>Gt&&Hn(W,st,...vt.p[Gt-1],...Rt)<vt.w/2+1.2)),tt=0,it=0;for(let[W,st]of V)tt+=W,it+=st;tt/=V.length,it/=V.length;let Z=0;for(let[W,st]of V)Z=Math.max(Z,Math.hypot(W-tt,st-it));Ut(`dw${F}`,"wall",tt,it,Z+4,V);let bt=y.h||8,z=2.2,j=[],K=()=>{j.length>1&&fa(j,bt,z,1,!1),j=[]},q=!1;for(let W of V){let st=rt(...W);st&&!q&&(j.length&&G.push(j[j.length-1]),K(),q=!0),!st&&q&&(G.push(W),q=!1),st||j.push(W)}K();let ot=[V[0],V[V.length-1],...G],nt=0;for(let W=1;W<V.length-1;W++){nt+=Math.hypot(V[W][0]-V[W-1][0],V[W][1]-V[W-1][1]);let st=Math.atan2(V[W][1]-V[W-1][1],V[W][0]-V[W-1][0]),vt=Math.atan2(V[W+1][1]-V[W][1],V[W+1][0]-V[W][0]),Rt=Math.abs(vt-st);Rt>Math.PI&&(Rt=2*Math.PI-Rt),(Rt>.6||nt>34)&&ot.every(Gt=>Math.hypot(Gt[0]-V[W][0],Gt[1]-V[W][1])>10)&&(ot.push(V[W]),nt=0)}ot.forEach(([W,st],vt)=>It(W,st,2.8,bt+4,Qt(W+st+vt)<.4?{cone:5,coneTint:[.5,.52,.58],slits:[3,7]}:{slits:[3,7]}));for(let W of G)Wt(W[0],W[1],4.5,[1,.6,.28],5,"torch");ut({rings:[]})});let re=(()=>{let y=Y();D=y,bi=0;let F=h.length,V=12,G=4.4,rt=D.masonry,tt=R,it=[];for(let q of o.lines)if(q.k!=="trail")for(let ot=0;ot<q.p.length-1;ot++){let[nt,W]=q.p[ot],[st,vt]=q.p[ot+1];if(d(nt,W)===d(st,vt))continue;let Rt=0,Gt=1;for(let Bt=0;Bt<20;Bt++){let Lt=(Rt+Gt)/2;d(nt+(st-nt)*Lt,W+(vt-W)*Lt)===d(nt,W)?Rt=Lt:Gt=Lt}let Dt=nt+(st-nt)*Rt,Ct=W+(vt-W)*Rt;it.every(Bt=>Math.hypot(Bt.x-Dt,Bt.y-Ct)>140)&&it.push({x:Dt,y:Ct,w:q.w,score:q.w+(q.k==="main"?10:0)})}it.sort((q,ot)=>ot.score-q.score),it.length=Math.min(it.length,4);let Z=[];for(let q=0;q<F;q++){let ot=h[q],nt=h[(q+1)%F],W=Math.hypot(nt[0]-ot[0],nt[1]-ot[1]),st=Math.max(1,Math.round(W/6));for(let vt=0;vt<st;vt++)Z.push([ot[0]+(nt[0]-ot[0])*vt/st,ot[1]+(nt[1]-ot[1])*vt/st])}let bt=(q,ot)=>it.find(nt=>Math.hypot(nt.x-q,nt.y-ot)<nt.w/2+4.5),z=0,j=30,K=[];for(let q=0;q<Z.length;q++){let[ot,nt]=Z[q],[W,st]=Z[(q+1)%Z.length],vt=Math.hypot(W-ot,st-nt),Rt=(st-nt)/vt,Gt=-(W-ot)/vt,Dt=(ot+W)/2,Ct=(nt+st)/2;if(z+=vt,j+=vt,bt(Dt,Ct))continue;let Bt=Math.min(u(ot,nt),u(W,st)),Lt=Math.max(u(ot,nt),u(W,st))+V,ne=(Pe,Ue,Be)=>[Pe+Rt*Be,Ue+Gt*Be],[ve,te]=ne(ot,nt,G/2),[Ft,ce]=ne(W,st,G/2),[jt,Yt]=ne(ot,nt,-G/2),[le,_e]=ne(W,st,-G/2),Ne=z/4.5,ae=(z+vt)/4.5,Kt=Bt-7;rt.quad($t(ve,te,Kt),$t(Ft,ce,Kt),$t(Ft,ce,Lt+1.5),$t(ve,te,Lt+1.5),[Rt,0,-Gt],[Ne,Kt/4.5],[ae,Kt/4.5],[ae,(Lt+1.5)/4.5],[Ne,(Lt+1.5)/4.5],fe(tt,.4),fe(tt,.4),tt,tt),rt.quad($t(le,_e,Bt-1),$t(jt,Yt,Bt-1),$t(jt,Yt,Lt),$t(le,_e,Lt),[-Rt,0,Gt],[ae,0],[Ne,0],[Ne,V/3.1],[ae,V/3.1],fe(tt,.5),fe(tt,.5),fe(tt,.92),fe(tt,.92)),rt.quad($t(jt,Yt,Lt),$t(ve,te,Lt),$t(Ft,ce,Lt),$t(le,_e,Lt),[0,1,0],[Ne,0],[Ne,1.4],[ae,1.4],[ae,0],ee(10129020)),rt.box(...ne(Dt,Ct,-G/2+.2),Lt,Lt+.7,vt/2,.2,Math.atan2(st-nt,W-ot),fe(tt,.85),fe(tt,.7),1.6);for(let Pe=-vt/2+.7;Pe<vt/2-.4;Pe+=2.2){let Ue=Dt+(W-ot)/vt*Pe,Be=Ct+(st-nt)/vt*Pe,[on,$e]=ne(Ue,Be,G/2-.35);rt.box(on,$e,Lt+1.5,Lt+2.7,.6,.35,Math.atan2(st-nt,W-ot),fe(tt,.9+Qt(Ue)*.15),fe(tt,.75),1.6)}j>72&&(K.push([Dt,Ct,Rt,Gt]),j=0)}for(let[q,ot,nt,W]of K)bi=u(q,ot),yt={drop:-8},It(q+nt*2,ot+W*2,5.4,18+Qt(q)*4,Qt(ot)<.35?{cone:9,coneTint:[.5,.52,.58],slits:[5,10,15]}:{slits:[5,10,15]}),yt=null;for(let q of it){bi=u(q.x,q.y);let ot=1e9,nt=[1,0];for(let vt=0;vt<F;vt++){let Rt=h[vt],Gt=h[(vt+1)%F],Dt=Hn(q.x,q.y,...Rt,...Gt);if(Dt<ot){ot=Dt;let Ct=Math.hypot(Gt[0]-Rt[0],Gt[1]-Rt[1]);nt=[(Gt[0]-Rt[0])/Ct,(Gt[1]-Rt[1])/Ct]}}let W=q.w/2+4.5,st=Math.atan2(nt[1],nt[0]);yt={drop:-8};for(let vt of[-1,1])It(q.x+nt[0]*vt*(W+2),q.y+nt[1]*vt*(W+2),4.6,20,{sides:12,slits:[6,12,16]});D.masonry.box(q.x,q.y,6.5,17,W+1,G/2+1,st,tt,ee(10129020),3);for(let vt=-W;vt<=W;vt+=2.2)D.masonry.box(q.x+nt[0]*vt-nt[1]*(G/2+.7),q.y+nt[1]*vt+nt[0]*(G/2+.7),17,18.2,.6,.35,st,fe(tt,.9),fe(tt,.75),1.6);for(let vt of[-1,1]){let Rt=-nt[1]*vt,Gt=nt[0]*vt,Dt=(Ct,Bt)=>$t(q.x+nt[0]*Ct+Rt*(G/2+1.02),q.y+nt[1]*Ct+Gt*(G/2+1.02),Bt);D.trim.quad(Dt(-q.w/2-.6,0),Dt(q.w/2+.6,0),Dt(q.w/2+.6,6.5),Dt(-q.w/2-.6,6.5),[Rt,0,-Gt],[0,0],[0,0],[0,0],[0,0],ee(920586));for(let Ct=-q.w/2;Ct<=q.w/2;Ct+=.5)D.trim.box(q.x+nt[0]*Ct+Rt*(G/2+1.1),q.y+nt[1]*Ct+Gt*(G/2+1.1),5,6.4,.04,.04,st,ee(1841688))}for(let vt of[-1,1])Wt(q.x-nt[1]*vt*(G/2+2),q.y+nt[0]*vt*(G/2+2),5.5,[1,.6,.28],6,"torch");yt=null}bi=0;for(let q of ht)if(y[q].count){let ot=y[q].mesh(at(q));q==="glow"&&(ot.castShadow=!1),l.add(ot)}return{gates:it,towers:K}})();function me(y,F=!1){let[V,G]=y.u,rt=-G,tt=V,it=Math.min(y.a,F?17:24),Z=pi(y.b,5.5,8),bt=pi(Z*1.45,7.5,10.5),z=it-bt/2,j=(2*it-bt)/2-.5,K=-it+j,q=(ge,He)=>[y.c[0]+V*ge+rt*He,y.c[1]+G*ge+tt*He],ot=Math.min(0,yt?.drop??0)-.3,nt=(ge,He,Ie,Fe,we,Me,Oe=D.masonry,ue=ee(14208960))=>{let Le=[q(ge,Ie),q(He,Ie),q(He,Fe),q(ge,Fe),q(ge,Ie)],xn=mi(Le)>0?1:-1,cn=we===0?ot:we;for(let Fn=0;Fn<4;Fn++){let[Dn,ei]=Le[Fn],[Bn,li]=Le[Fn+1],Oi=Math.hypot(Bn-Dn,li-ei),Ss=(li-ei)/Oi*xn,gr=-(Bn-Dn)/Oi*xn;Oe.quad($t(Dn,ei,cn),$t(Bn,li,cn),$t(Bn,li,Me),$t(Dn,ei,Me),[Ss,0,-gr],[0,cn/4.5],[Oi/4.5,cn/4.5],[Oi/4.5,Me/4.5],[0,Me/4.5],fe(ue,.55),fe(ue,.55),ue,ue)}Oe.quad($t(...Le[0],Me),$t(...Le[1],Me),$t(...Le[2],Me),$t(...Le[3],Me),[0,1,0],[0,0],[1,0],[1,1],[0,1],fe(ue,.7))},W=ee(15789284),st=(ge,He,Ie,Fe,we,Me,Oe=!0)=>{let ue=(xn,cn,Fn)=>{let[Dn,ei]=Oe?q(ge+xn,He+Ie*Fn):q(ge+Ie*Fn,He+xn);return $t(Dn,ei,cn)},Le=Oe?[rt*Ie,0,-tt*Ie]:[V*Ie,0,-G*Ie];D.masonry.quad(ue(-Me-.22,Fe-.25,.06),ue(Me+.22,Fe-.25,.06),ue(Me+.22,we,.06),ue(-Me-.22,we,.06),Le,[0,0],[.3,0],[.3,1],[0,1],ft),D.masonry.tri(ue(-Me-.22,we,.06),ue(Me+.22,we,.06),ue(0,we+Me*1.6+.3,.06),Le,[0,0],[.3,0],[.15,.4],ft),D.masonry.quad(ue(-Me-.3,Fe-.3,.2),ue(Me+.3,Fe-.3,.2),ue(Me+.3,Fe-.15,.2),ue(-Me-.3,Fe-.15,.2),Le,[0,0],[.3,0],[.3,.05],[0,.05],fe(ft,1.1)),D.glow.quad(ue(-Me,Fe,.1),ue(Me,Fe,.1),ue(Me,we,.1),ue(-Me,we,.1),Le,[0,0],[0,0],[0,0],[0,0],[.8,.5,.25]),D.glow.tri(ue(-Me,we,.1),ue(Me,we,.1),ue(0,we+Me*1.5,.1),Le,[0,0],[0,0],[0,0],[.8,.5,.25])},vt=10.5,Rt=F?0:3.2,Gt=Rt>0,Dt=5,Ct=8,Bt=Z+(Gt?Rt:0);nt(K-j,K+j,-Z,Z,0,vt,D.masonry,W),nt(K-j-.12,K+j+.12,-Z-.12,Z+.12,vt-.7,vt-.4,D.masonry,ee(12102808));let Lt=K+j*(.12+Qt(y.c[0]*.37)*.2),ne=2.4+(F?0:.6);if(Gt)for(let ge of[-1,1]){nt(K-j+.4,K+j-.4,ge>0?Z:-Z-Rt,ge>0?Z+Rt:-Z,0,Dt,D.masonry,fe(W,.96));let He=[.47,.49,.53],Ie=2.2;for(let[Fe,we,Me]of[[K-j+.1,Lt,0],[Lt,K+j-.1,.25]]){let Oe=Dt-.25-Me*.4,ue=Ct+Me,Le=ge*(Z+Rt+.45),xn=ge*Z,cn=(Bn,li,Oi)=>{let[Ss,gr]=q(Bn,li);return $t(Ss,gr,Oi)},Fn=Math.hypot(Rt+.45,ue-Oe),Dn=.9+.2*Qt(Fe*1.3+ge),ei=ge>0?[cn(Fe,Le,Oe),cn(we,Le,Oe),cn(we,xn,ue),cn(Fe,xn,ue)]:[cn(we,Le,Oe),cn(Fe,Le,Oe),cn(Fe,xn,ue),cn(we,xn,ue)];D.slate.quad(...ei,null,[0,0],[(we-Fe)/Ie,0],[(we-Fe)/Ie,Fn/Ie],[0,Fn/Ie],fe(He,.8*Dn),fe(He,.8*Dn),fe(He,Dn),fe(He,Dn));for(let Bn of[Fe,we])if(Bn===K-j+.1||Bn===K+j-.1){let[li,Oi]=q(Bn,Le),[Ss,gr]=q(Bn,xn),Hu=Bn<Lt?-1:1;D.masonry.tri($t(li,Oi,Oe),$t(Ss,gr,Oe),$t(Ss,gr,ue),[V*Hu,0,-G*Hu],[0,0],[.5,0],[.5,.5],fe(W,.9))}}for(let Fe=K-j+3.2;Fe<K+j-2;Fe+=4.4+Qt(Fe*3.1)*1.4)Math.abs(Fe-Lt)>ne+1.4&&(st(Fe,ge*(Z+Rt),ge,1.7,3.6,.5),st(Fe+.4,ge*Z,ge,Ct+.7,vt-1.3,.38))}else for(let ge=K-j+4.8;ge<K+j-2;ge+=4.6)for(let He of[-1,1])Math.abs(ge-Lt)>ne+1.2&&st(ge,He*Z,He,3,7.6,.62);let ve=Lt,te=(ve-(K-j))/2,Ft=(K+j-ve)/2,ce=Math.min(Z*Math.tan(Di(56)),11);Mt({c:q(K-j+te,0),u:y.u,a:te,b:Z,eave:vt,rise:ce,hip:!1,mat:"slate",tint:[.47,.49,.53],wall:"stone",gable:W,oe:.4,og:.1,seed:3,sag:.35,dormers:te>6?[{s:-te*.35,side:1}]:[]}),Mt({c:q(ve+Ft,0),u:y.u,a:Ft,b:Z,eave:vt,rise:ce-.35,hip:!1,mat:"slate",tint:[.52,.53,.56],wall:"stone",gable:W,oe:.4,og:.3,seed:7,sag:.18,dormers:Ft>6?[{s:Ft*.3,side:-1}]:[]});{let ge=Bt+2.2,He=vt-1.2,Ie=Math.min(ne*Math.tan(Di(58)),ce-.8);nt(Lt-ne,Lt+ne,-ge,ge,0,He,D.masonry,fe(W,.97)),Mt({c:q(Lt,0),u:[rt,tt],a:ge,b:ne,eave:He,rise:Ie,hip:!1,mat:"slate",tint:[.5,.51,.55],wall:"stone",gable:W,oe:.35,og:.3,seed:11,sag:.1});for(let Fe of[-1,1])st(Lt,Fe*ge,Fe,2.4,He-1.6,.9)}{let ge=Bt+.45,He=Gt?Dt-.4:7.4;for(let Ie=K-j+1.6+Qt(y.c[1])*1.2,Fe=0;Ie<K+j-1.2;Ie+=3.6+Qt(Ie*7.7+Fe)*2.6,Fe++)if(!(Math.abs(Ie-Lt)<ne+.9))for(let we of[-1,1]){if(Qt(Ie*1.7+we*3.3)<.18)continue;let Me=we*ge,Oe=.36+Qt(Ie+we)*.14,ue=.42+Qt(Ie*2.3+we)*.2,Le=He-Qt(Ie*5.1+we)*.9;nt(Ie-Oe,Ie+Oe,Me-ue,Me+ue,0,Le*.55,D.masonry,fe(W,.88+Qt(Ie)*.08)),nt(Ie-Oe*.8,Ie+Oe*.8,Me-ue*.55-we*.15,Me+ue*.55-we*.15,Le*.55,Le,D.masonry,fe(W,.86));let[xn,cn]=q(Ie-Oe*.8,Me+we*ue*.4),[Fn,Dn]=q(Ie+Oe*.8,Me+we*ue*.4),[ei,Bn]=q(Ie+Oe*.8,Me-we*ue*.7),[li,Oi]=q(Ie-Oe*.8,Me-we*ue*.7),Ss=we>0?[$t(xn,cn,Le),$t(Fn,Dn,Le),$t(ei,Bn,Le+.7),$t(li,Oi,Le+.7)]:[$t(Fn,Dn,Le),$t(xn,cn,Le),$t(li,Oi,Le+.7),$t(ei,Bn,Le+.7)];D.masonry.quad(...Ss,null,[0,0],[.2,0],[.2,.2],[0,.2],fe(W,.8))}}let jt=3.2,Yt=Z*.72,le=K-j-jt+.2;nt(le-jt,le+jt,-Yt,Yt,0,7.5,D.masonry,W),st(le-jt,0,-1,2.6,5.6,.75,!1),Mt({c:q(le,0),u:y.u,a:jt,b:Yt,eave:7.5,rise:Yt*Math.tan(Di(54)),hip:!0,mat:"slate",tint:[.48,.5,.53],wall:"stone",gable:W,oe:.35,og:.2,seed:4});let _e=pi(Lt+(Lt<K?1:-1)*(ne+3.2),K-j+2.2,K+j-2.2),Ne=Bt;nt(_e-1.8,_e+1.8,Ne,Ne+3.6,0,3.6,D.masonry,W),Mt({c:q(_e,Ne+1.9),u:[rt,tt],a:1.9,b:1.8,eave:3.6,rise:2.4,hip:!1,mat:"slate",tint:[.52,.54,.58],wall:"stone",gable:W,oe:.3,og:.3,seed:5});{let ge=(Ie,Fe,we)=>{let[Me,Oe]=q(_e+Ie,Fe);return $t(Me,Oe,we)},He=[rt,0,-tt];D.trim.quad(ge(-.7,Ne+3.62,0),ge(.7,Ne+3.62,0),ge(.7,Ne+3.62,2.6),ge(-.7,Ne+3.62,2.6),He,[0,0],[.1,0],[.1,.1],[0,.1],S),nt(_e-1.4,_e+1.4,Ne+3.6,Ne+4.4,0,.18,D.masonry,ee(11576464)),nt(_e-1.2,_e+1.2,Ne+3.6,Ne+4,.18,.36,D.masonry,ee(12102808))}let ae=bt/2,Kt=F?12:21,Pe=F?17:31;nt(z-ae,z+ae,-ae,ae,0,Kt,D.masonry,W),nt(z-ae*.92,z+ae*.92,-ae*.92,ae*.92,Kt,Pe,D.masonry,fe(W,.95));for(let ge of[7,14])nt(z-ae-.12,z+ae+.12,-ae-.12,ae+.12,ge,ge+.3,D.masonry,ee(12102808));nt(z-ae-.25,z+ae+.25,-ae-.25,ae+.25,Kt-.6,Kt,D.masonry,ee(11576464)),nt(z-ae*.92-.3,z+ae*.92+.3,-ae*.92-.3,ae*.92+.3,Pe,Pe+.7,D.masonry,ee(11576464));for(let ge of[-1,1])for(let He of[-1,1])nt(z+ge*ae-.65,z+ge*ae+.65,He*ae-.65,He*ae+.65,0,9,D.masonry,fe(W,.9)),nt(z+ge*ae-.5,z+ge*ae+.5,He*ae-.5,He*ae+.5,9,Kt-2,D.masonry,fe(W,.88));let Ue=ae*.92;for(let ge=0;ge<4;ge++){let He=ge*Math.PI/2,Ie=Math.cos(He),Fe=Math.sin(He),we=[V*Ie-rt*Fe,0,-(G*Ie-tt*Fe)];for(let Oe of[-.42,.42]){let ue=(Le,xn,cn)=>{let Fn=z+Ie*(Ue+cn)-Fe*(Oe*Ue+Le),Dn=Fe*(Ue+cn)+Ie*(Oe*Ue+Le),[ei,Bn]=q(Fn,Dn);return $t(ei,Bn,xn)};D.masonry.quad(ue(-.8,Kt+2.7,.04),ue(.8,Kt+2.7,.04),ue(.8,Kt+7.6,.04),ue(-.8,Kt+7.6,.04),we,[0,0],[.4,0],[.4,1],[0,1],ft),D.masonry.tri(ue(-.8,Kt+7.6,.04),ue(.8,Kt+7.6,.04),ue(0,Kt+8.6,.04),we,[0,0],[.4,0],[.2,.3],ft),D.trim.quad(ue(-.55,Kt+3,.08),ue(.55,Kt+3,.08),ue(.55,Kt+7.4,.08),ue(-.55,Kt+7.4,.08),we,[0,0],[.1,0],[.1,.1],[0,.1],S),D.trim.tri(ue(-.55,Kt+7.4,.08),ue(.55,Kt+7.4,.08),ue(0,Kt+8.1,.08),we,[0,0],[.1,0],[0,.1],S);for(let Le=Kt+3.4;Le<Kt+7.2;Le+=.55)D.trim.quad(ue(-.5,Le,.14),ue(.5,Le,.14),ue(.5,Le+.12,.1),ue(-.5,Le+.12,.1),[we[0],.5,we[2]],[0,0],[.2,0],[.2,.05],[0,.05],ee(3812900))}let Me=(Oe,ue,Le)=>{let xn=z+Ie*(ae+Le)-Fe*Oe,cn=Fe*(ae+Le)+Ie*Oe,[Fn,Dn]=q(xn,cn);return $t(Fn,Dn,ue)};D.masonry.quad(Me(-.7,8.7,.04),Me(.7,8.7,.04),Me(.7,13.2,.04),Me(-.7,13.2,.04),we,[0,0],[.3,0],[.3,1],[0,1],ft),D.trim.quad(Me(-.45,9,.08),Me(.45,9,.08),Me(.45,13,.08),Me(-.45,13,.08),we,[0,0],[.1,0],[.1,.1],[0,.1],S);for(let Oe=0;Oe<12;Oe++){let ue=Oe/12*Math.PI*2,Le=(Oe+1)/12*Math.PI*2;D.masonry.tri(Me(0,17,.05),Me(Math.cos(ue),17+Math.sin(ue),.05),Me(Math.cos(Le),17+Math.sin(Le),.05),we,[0,0],[.1,0],[0,.1],ee(15722192))}}let Be=(ge,He,Ie,Fe,we,Me,Oe,ue)=>{for(let Le=0;Le<Me;Le++){let xn=Le/Me*Math.PI*2+Math.PI/Me,cn=(Le+1)/Me*Math.PI*2+Math.PI/Me,Fn=$t(ge+Math.cos(xn)*we,He+Math.sin(xn)*we,Ie),Dn=$t(ge+Math.cos(cn)*we,He+Math.sin(cn)*we,Ie),ei=$t(ge,He,Fe),Bn=Math.hypot(we,Fe-Ie),li=2*we*Math.sin(Math.PI/Me);D[Oe].tri(Fn,Dn,ei,null,[0,0],[li/2.4,0],[li/4.8,Bn/2.4],fe(ue,.85),fe(ue,.85),ue)}};for(let ge of[-1,1])for(let He of[-1,1]){let[Ie,Fe]=q(z+ge*(ae*.92+.05),He*(ae*.92+.05));D.masonry.box(Ie,Fe,Pe,Pe+1.6,.45,.45,Math.atan2(G,V),ee(13155238),ee(13155238),1.6),Be(Ie,Fe,Pe+1.6,Pe+5.2,.5,4,"masonry",ee(12628636))}let[on,$e]=q(z,0),tn=bt*(F?1:2.35);Be(on,$e,Pe+.6,Pe+.6+tn,ae,8,"slate",[.5,.52,.56]);for(let ge=0;ge<4;ge++){let He=ge*Math.PI/2+Math.atan2(G,V),Ie=Math.cos(He),Fe=Math.sin(He),we=ae*.62,Me=Pe+.6+tn*.28,Oe=(ue,Le,xn)=>$t(on+Ie*ue-Fe*Le,$e+Fe*ue+Ie*Le,xn);D.trim.quad(Oe(we,-.5,Me),Oe(we,.5,Me),Oe(we,.5,Me+1.3),Oe(we,-.5,Me+1.3),[Ie,0,-Fe],[0,0],[.1,0],[.1,.1],[0,.1],ee(1380622));for(let ue of[1,-1])D.slate.quad(Oe(we+.3,ue*.7,Me+1.2),Oe(we+.3,0,Me+1.9),Oe(we-.9,0,Me+1.9),Oe(we-.9,ue*.7,Me+1.2),null,[0,0],[.3,0],[.3,.4],[0,.4],[.55,.56,.6])}D.trim.box(on,$e,Pe+.6+tn,Pe+2.4+tn,.06,.06,0,ee(2762274)),D.trim.box(on,$e,Pe+1.6+tn,Pe+1.75+tn,.5,.05,Math.atan2(G,V),ee(2762274));let Ti=[q(-it-6,-Z-6),q(it+4,-Z-6),q(it+4,Z+6),q(-it-6,Z+6)];return{centre:q(z,0),top:Pe+.6+tn+bi,yard:Ti,ring:[q(-it-7,-Bt-2.5),q(it,-Bt-2.5),q(it,Bt+4),q(-it-7,Bt+4)]}}let Ae=new yn,Te=[];l.add(Ae);function ke(y,F){let V={};for(let G of ht){let rt=y[G];if(!rt.count)continue;let tt=rt.mesh(at(G));if(G==="glow"&&(tt.castShadow=!1,Re.push(tt),tt.visible=I.uNight.value>.02),tt.userData.ranges=[],F.add(tt),Te.push(tt),V[G]=tt,G==="detail"){tt.castShadow=!0,tt.geometry.computeBoundingSphere();let it=tt.geometry.boundingSphere.center;tt.userData.centre=[it.x,it.y,it.z],We.push(tt)}}for(let G of H)G.T===y&&(G.ranges=[],ht.forEach((rt,tt)=>{let it=G.end[tt]-G.start[tt];if(it>0){let Z={mesh:V[rt],start:G.start[tt],count:it};G.ranges.push(Z),V[rt].userData.ranges.push([Z.start,Z.start+it,G])}}),delete G.T,delete G.start,delete G.end);for(let G of ht)y[G]=null;return V}let We=[],Re=[];for(let y of Et.values())ke(y,Ae);b.buildings+=b.infill+(b.sheds||0);let Ze=Vd({half:a,phone:n,noiseTex:M,U:I,floor:f.floor??-150});l.add(Ze.group);let un=H.filter(y=>y.rings).flatMap(y=>y.rings),mn=o.trees.filter(([y,F])=>!N.at(y,F)&&d(y,F,8)).concat(P),vn=Hd(mn,{phone:n,sunDir:m,bushes:T.filter(([y,F])=>d(y,F,8)),hAt:u,U:I,nearWater:(y,F)=>_o(y,F,14),wild:{list:Ze.trees,at:Ze.height},impostors:t.impostors!==!1});l.add(vn.group),b.trees=vn.count;let Je=Xy(o,{occ:x,houses:N,r:c,art:e,noiseTex:M,church:he,phone:n,plots:C,hAt:u,U:I,inside:d,rings:un});l.add(Je.group),b.clutter=Je.count;for(let y of[...vn.items,...Je.items])H.push(y),Q.set(y.id,y);Te.push(...Je.pickables);let Ce=()=>({rings:H.filter(y=>y.rings&&!y.edit?.del).flatMap(y=>y.edit?y.rings.map(F=>F.map(V=>wo(y,V))):y.rings),trees:H.filter(y=>y.type==="tree"&&!y.edit?.del).map(y=>{let[F,V]=y.edit?wo(y,[y.x,y.y]):[y.x,y.y];return[F,V,y.H*.6*(y.edit?.s??1)]}),blots:H.filter(y=>y.blot&&!y.edit?.del).map(y=>{let[F,V]=y.edit?wo(y,[y.x,y.y]):[y.x,y.y];return[F,V,y.blot*(y.edit?.s??1)]})}),Gn=qy(o,{art:e,size:t.groundSize||(n?2048:4096),noiseTex:M,church:he,half:a,plots:C,hAt:u,phone:n,U:I,...Ce()});l.add(Gn.mesh),Gn.water&&l.add(Gn.water);let ze=new to(Li.sun,Li.sunPower);ze.castShadow=!0;let ti=t.shadowSize||(n?2048:4096);ze.shadow.mapSize.set(ti,ti),ze.shadow.bias=-3e-4,ze.shadow.normalBias=.25,ze.shadow.camera.near=1,ze.shadow.camera.far=1800;let as=new Qr(9345248,6968384,.5);l.add(ze,ze.target,as);let Zn=os(_y(v,g),{repeat:!1,aniso:1});Zn.mapping=zo;let Wn=null,rn=new Ml,Ei=new Vi(new ct(0,1,0),0),ws=new ct;function ai(y,F){y.updateMatrixWorld();let V=1e9,G=1e9,rt=-1e9,tt=-1e9;for(let[q,ot]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){rn.setFromCamera(new Jt(q,ot),y);let nt=rn.ray.direction,W;nt.y<-.05&&rn.ray.intersectPlane(Ei,ws)?W=ws.clone():W=rn.ray.origin.clone().addScaledVector(new ct(nt.x,0,nt.z).normalize(),900);let st=rn.ray.origin;W.distanceTo(st)>1100&&(W=st.clone().add(W.sub(st).setLength(1100))),V=Math.min(V,W.x),rt=Math.max(rt,W.x),G=Math.min(G,W.z),tt=Math.max(tt,W.z)}let it=(V+rt)/2,Z=(G+tt)/2,bt=Math.max(40,Math.hypot(rt-V,tt-G)/2)*1.1+30;if(bt=Math.min(bt,n?380:520),!F&&Wn&&Math.hypot(Wn.x-it,Wn.z-Z)<Wn.R*.22&&bt<Wn.R*1&&bt>Wn.R*.6)return!1;bt=Math.ceil(bt/20)*20;let z=2*bt/ti,j=q=>Math.round(q/z)*z;Wn={x:j(it),z:j(Z),R:bt};let K=ze.shadow.camera;return K.left=-bt,K.right=bt,K.top=bt,K.bottom=-bt,K.updateProjectionMatrix(),ze.target.position.set(Wn.x,u(Wn.x,-Wn.z),Wn.z),ze.position.copy(ze.target.position).addScaledVector(m,800),ze.target.updateMatrixWorld(),ze.updateMatrixWorld(),!0}let Ji=new Ke,Ki=new Ke,pa=new Ke,yp=new Ke,_p=new Ke;function wo(y,[F,V]){let G=y.edit||{},rt=Math.cos(G.rot||0),tt=Math.sin(G.rot||0),it=G.s??1,Z=F-y.x,bt=V-y.y;return[y.x+(G.dx||0)+it*(rt*Z-tt*bt),y.y+(G.dy||0)+it*(tt*Z+rt*bt)]}function Mp(y,F,V){let G=F.del?1e-4:F.s??1,rt=y.x+(F.dx||0),tt=y.y+(F.dy||0),it=u(rt,tt)-u(y.x,y.y)+(F.lift||0);return V.makeTranslation(rt,y.z0+it,-tt),V.multiply(Ki.makeRotationY(F.rot||0)).multiply(pa.makeScale(G,G,G)).multiply(yp.makeTranslation(-y.x,-y.z0,y.y)),V}function Ou(y){y.z0===void 0&&(y.z0=y.z??u(y.x,y.y));let F=y.edit||{},V=Mp(y,F,Ji),G=V.elements,rt=Math.cos(F.rot||0),tt=Math.sin(F.rot||0);for(let it of y.ranges||[]){let Z=it.mesh.geometry,bt=Z.attributes.position,z=Z.attributes.normal,j=it.start*3,K=(it.start+it.count)*3;it.base||(it.base={p:bt.array.slice(j,K),n:z.array.slice(j,K)});let q=it.base.p,ot=it.base.n,nt=bt.array,W=z.array;for(let st=0;st<q.length;st+=3){let vt=q[st],Rt=q[st+1],Gt=q[st+2];nt[j+st]=G[0]*vt+G[4]*Rt+G[8]*Gt+G[12],nt[j+st+1]=G[1]*vt+G[5]*Rt+G[9]*Gt+G[13],nt[j+st+2]=G[2]*vt+G[6]*Rt+G[10]*Gt+G[14];let Dt=ot[st],Ct=ot[st+2];W[j+st]=rt*Dt+tt*Ct,W[j+st+1]=ot[st+1],W[j+st+2]=-tt*Dt+rt*Ct}bt.addUpdateRange(j,K-j),bt.needsUpdate=!0,z.addUpdateRange(j,K-j),z.needsUpdate=!0,it.mesh.userData.dirty=!0}if(y.inst){let[it,Z]=y.inst;y.baseM||(y.baseM=new Ke,it.getMatrixAt(Z,y.baseM)),it.setMatrixAt(Z,_p.multiplyMatrices(V,y.baseM)),it.instanceMatrix.needsUpdate=!0,it.userData.dirty=!0}y.matrix&&(y.baseM||(y.baseM=y.matrix.clone()),y.matrix.multiplyMatrices(V,y.baseM),vn.dirty())}let ql=new yn;l.add(ql);function ku(y){let{id:F,x:V,y:G}=y;if(Q.has(F))return Q.get(F);let rt=null;if(y.from){let tt=Q.get(y.from);if(!tt)return null;if(tt.ranges){rt={id:F,type:tt.type,x:V,y:G,r:tt.r,z:u(V,G),ranges:[],rings:tt.rings&&tt.rings.map(z=>z.map(([j,K])=>[j+V-tt.x,K+G-tt.y]))};let it=rt.z-(tt.z0??tt.z),Z=V-tt.x,bt=G-tt.y;for(let z of tt.ranges){let j=z.mesh.geometry,K=z.start*3,q=(z.start+z.count)*3,ot=new je,nt=(z.base?z.base.p:j.attributes.position.array.slice(K,q)).slice();for(let st=0;st<nt.length;st+=3)nt[st]+=Z,nt[st+1]+=it,nt[st+2]-=bt;ot.setAttribute("position",new dn(nt,3)),ot.setAttribute("normal",new dn((z.base?z.base.n:j.attributes.normal.array.slice(K,q)).slice(),3)),ot.setAttribute("uv",new dn(j.attributes.uv.array.slice(z.start*2,(z.start+z.count)*2),2)),ot.setAttribute("color",new dn(j.attributes.color.array.slice(K,q),3));let W=new Xe(ot,z.mesh.material);W.castShadow=z.mesh.castShadow,W.receiveShadow=!0,W.userData.ranges=[[0,z.count,rt]],ql.add(W),Te.push(W),rt.ranges.push({mesh:W,start:0,count:z.count})}}else tt.type==="tree"?rt=vn.add(tt.kind,V,G,tt):tt.inst&&(rt=Je.add(tt.kind,V,G,tt))}else if(se[y.type]||y.type==="church"){let tt=Y(),it=y.rot0??0;if(y.type==="church"){let bt={c:[V,G],u:[Math.cos(it),Math.sin(it)],a:17,b:6.5,fill:1},z=[[-17,-6.5],[17,-6.5],[17,6.5],[-17,6.5]].map(([K,q])=>[V+bt.u[0]*K-bt.u[1]*q,G+bt.u[1]*K+bt.u[0]*q]);Ut(F,"church",V,G,22,z,tt);let j=me(bt);rt=ut({rings:[j.yard.concat([j.yard[0]])]})}else{let[bt,z]=De(y.type,.5,.5);rt=Ee(F,y.type,V,G,it,bt,z,tt)}H.pop(),Q.delete(F),rt.T=tt;let Z=H.length;H.push(rt),ke(tt,ql),H.length=Z}else y.type==="tree"||y.type==="bush"||y.type.startsWith("tree:")?rt=vn.add(y.type,V,G,null):rt=Je.add(y.type,V,G,null);return rt?(rt.id=F,rt.added=!0,H.push(rt),Q.set(F,rt),rt):null}for(let y of r.added||[])ku(y);for(let[y,F]of Object.entries(r.objects||{})){let V=Q.get(y);V&&(V.edit=F,Ou(V))}let zu=()=>{for(let y of Te)y.userData.dirty&&(y.geometry.computeBoundingSphere(),y.isInstancedMesh&&y.computeBoundingSphere(),y.userData.dirty=!1)};(Object.keys(r.objects||{}).length||(r.added||[]).length)&&(zu(),Gn.repaint(Ce()));let bp=(y,F)=>{let V=y.userData.ranges,G=0,rt=V.length-1;for(;G<=rt;){let tt=G+rt>>1;if(F<V[tt][0])rt=tt-1;else if(F>=V[tt][1])G=tt+1;else return V[tt][2]}return null};return{root:l,sun:ze,fill:as,sunDir:m,sky:Zn,stats:b,church:he,scene:o,objects:H,plots:C,byId:Q,hAt:u,ground:Gn,U:I,smoke:w,glows:_,area:h,wall:re,inside:d,trees:vn,wild:Ze,land:f,fog:new Kr(Li.fog,Li.fogDensity),background:new be(Li.fog),update(y,F=!1){vn.lod(y);let V=n?80:100,G=I.uNight.value>.02;for(let rt of Re)rt.visible=G;for(let rt of We){let tt=rt.userData.centre;rt.visible=Math.hypot(y.position.x-tt[0],y.position.y-tt[1],y.position.z-tt[2])<V+St*.71}return ai(y,F)},setSun(y){m.copy(y),Wn=null},materials:[vn.material],pick(y){let F=y.intersectObjects([...Te,...vn.pickables()],!1);for(let Z of F){let bt=Z.object.userData.ranges?bp(Z.object,Z.faceIndex*3):Z.object.userData.items?.[Z.instanceId];if(bt&&!bt.edit?.del)return{object:bt,point:Z.point}}let V=y.intersectObject(Gn.mesh,!1)[0];if(!V)return null;let G=V.point.x,rt=-V.point.z,tt=null,it=1e9;for(let Z of[...o.lines,...o.waterLines||[]])if(Z.i!==void 0)for(let bt=0;bt<Z.p.length-1;bt++){let z=Hn(G,rt,...Z.p[bt],...Z.p[bt+1])-Z.w/2;z<it&&(it=z,tt=Z)}return{point:V.point,line:it<1.5?tt:null}},groundAt(y){let F=y.intersectObject(Gn.mesh,!1)[0];return F?F.point:null},onBuilding(y,F){return N.at(y,F)===1},edit(y,F){y.edit=F,Ou(y)},add:ku,commit({ground:y=!0}={}){zu(),y&&Gn.repaint(Ce())},smokeNow(){return w.map(y=>{let F=y.owner&&Q.get(y.owner);if(!F||!F.edit)return y;if(F.edit.del)return null;let[V,G]=wo(F,[y.x,y.y]);return{...y,x:V,y:G,z:y.z+u(V,G)-u(y.x,y.y)}}).filter(Boolean)},glowsNow(){return _.map(y=>{let F=y.owner&&Q.get(y.owner);if(!F||!F.edit)return y;if(F.edit.del)return null;let[V,G]=wo(F,[y.x,y.y]);return{...y,x:V,y:G,z:y.z+u(V,G)-u(y.x,y.y)}}).filter(Boolean)}}}function Wd(i,t){let e=i.length-1,n=mi(i)>0?1:-1,s=[],r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[1]-o[1])/l*n,-(a[0]-o[0])/l*n]};for(let o=0;o<e;o++){let a=i[(o-1+e)%e],l=i[o],c=i[o+1],h=r(a,l),f=r(l,c),u=1+h[0]*f[0]+h[1]*f[1],d=t/Math.max(u,.3);s.push([l[0]+(h[0]+f[0])*d,l[1]+(h[1]+f[1])*d])}return s.push(s[0]),s}function ia(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function Xd(i){let t=i.slice(0,-1),e=Math.abs(mi(i)),n=rs(t,e);if(!n)return[];if(n.fill>.9||e<40)return[{c:n.c,u:n.u,a:n.a,b:n.b}];let[s,r]=n.u,o=-r,a=s,l=.5,c=Math.ceil(2*n.a/l),h=Math.ceil(2*n.b/l),f=t.map(([v,g])=>[(v-n.c[0])*s+(g-n.c[1])*r,(v-n.c[0])*o+(g-n.c[1])*a]),u=new Uint8Array(c*h);for(let v=0;v<h;v++){let g=-n.b+(v+.5)*l,m=[];for(let b=0;b<f.length;b++){let M=f[b],x=f[(b+1)%f.length];M[1]>g!=x[1]>g&&m.push(M[0]+(g-M[1])/(x[1]-M[1])*(x[0]-M[0]))}m.sort((b,M)=>b-M);for(let b=0;b+1<m.length;b+=2)for(let M=Math.max(0,Math.ceil((m[b]+n.a)/l-.5));M<Math.min(c,Math.floor((m[b+1]+n.a)/l+.5));M++)u[v*c+M]=1}let d=[],p=new Int32Array(c);for(let v=0;v<5;v++){let g=null;p.fill(0);for(let P=0;P<h;P++){for(let C=0;C<c;C++)p[C]=u[P*c+C]?p[C]+1:0;let T=[];for(let C=0;C<=c;C++){let w=C<c?p[C]:0,_=C;for(;T.length&&T[T.length-1][1]>=w;){let[A,$]=T.pop(),O=$*(C-A);$>0&&(!g||O>g.area)&&(g={area:O,i0:A,i1:C,j0:P-$+1,j1:P+1}),_=A}T.push([_,w])}}if(!g)break;let m=(g.i1-g.i0)*l,b=(g.j1-g.j0)*l;if(Math.min(m,b)<2.6||m*b<14)break;for(let P=g.j0;P<g.j1;P++)for(let T=g.i0;T<g.i1;T++)u[P*c+T]=0;let M=-n.a+(g.i0+g.i1)/2*l,x=-n.b+(g.j0+g.j1)/2*l,N=[n.c[0]+s*M+o*x,n.c[1]+r*M+a*x];d.push(m>=b?{c:N,u:[s,r],a:m/2,b:b/2}:{c:N,u:[o,a],a:b/2,b:m/2})}return d}function An(i,t){let e=i.getAttribute("position").count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t[0],n[s*3+1]=t[1],n[s*3+2]=t[2];return i.setAttribute("color",new dn(n,3)),i.index?i.toNonIndexed():i}function Sy(){let i=new di(.32,.32,.92,12,4),t=i.getAttribute("position"),e=t.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){let r=t.getY(s),o=1+.12*Math.cos(r/.46*Math.PI*.5);t.setX(s,t.getX(s)*o),t.setZ(s,t.getZ(s)*o);let a=Math.abs(Math.abs(r)-.3)<.05||Math.abs(r)>.44?.45:1;n[s*3]=n[s*3+1]=n[s*3+2]=a}return i.translate(0,.46,0),i.computeVertexNormals(),i.setAttribute("color",new dn(n,3)),i.toNonIndexed()}function Ey(){let i=[],t=new Rn(2.3,.18,1.25);t.translate(0,.72,0),i.push(An(t,[1,1,1]));for(let s of[-.6,.6]){let r=new Rn(2.3,.4,.07);r.translate(0,.98,s),i.push(An(r,[.9,.9,.9]))}for(let s of[-1.12,1.12]){let r=new Rn(.07,.4,1.25);r.translate(s,.98,0),i.push(An(r,[.9,.9,.9]))}for(let s of[-.72,.72]){let r=new di(.55,.55,.09,14);r.rotateX(Math.PI/2),r.translate(.15,.55,s),i.push(An(r,[.5,.45,.4]))}for(let s of[-.35,.35]){let r=new Rn(1.9,.08,.08);r.rotateZ(.28),r.translate(2,.42,s),i.push(An(r,[.8,.8,.8]))}let e=new Rn(1.4,.4,.9);e.translate(-.2,1,0),i.push(An(e,[1.3,1.15,.8]));let n=ri(i);return n.computeVertexNormals(),n}function Ty(){let i=[],t=[[4,0],[3,1],[2,2]];for(let[e,n]of t)for(let s=0;s<e;s++){let r=new di(.13,.13,1.6,7);r.rotateX(Math.PI/2),r.translate((s-(e-1)/2)*.27,.13+n*.23,0),i.push(An(r,[.85+s%2*.15,.8,.72]))}return ri(i)}function qd(i){let t=new or(.5,0),e=t.getAttribute("position"),n=sn(i);for(let r=0;r<e.count;r++){let o=.75+n()*.4;e.setXYZ(r,e.getX(r)*o,e.getY(r)*o*.6,e.getZ(r)*o)}let s=ta(t,.001);return s.computeVertexNormals(),An(s.toNonIndexed(),[1,1,1])}function Ay(){return An(new Rn(.8,.7,.8).translate(0,.35,0),[1,1,1])}function Ry(){let i=new Hs(.32,8,6);return i.scale(1,.75,.8),i.translate(0,.22,0),An(i,[1.5,1.35,1.05])}function Cy(i){let t=sn(i),e=[],n=[];for(let o=0;o<9;o++){let a=t()*6.28,l=t()*.12,c=Math.cos(a)*l,h=Math.sin(a)*l,f=.25+t()*.35,u=.025+t()*.02,d=.1+t()*.18,p=a+(t()-.5),v=c+Math.cos(p)*d,g=h+Math.sin(p)*d,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,v,f,g);let M=.75+t()*.5;n.push(.35,.35,.3,.35,.35,.3,M,M,M*.9)}let s=new je;s.setAttribute("position",new Se(e,3)),s.setAttribute("color",new Se(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function Py(){let i=[],t=new Rn(.11,1.05,.11);t.translate(-1.25,.52,0),i.push(An(t,[.8,.8,.8]));for(let[e,n]of[[.42,.02],[.82,-.03]]){let s=new Rn(2.55,.07,.05);s.rotateZ(n),s.translate(0,e,0),i.push(An(s,[1,1,1]))}return ri(i)}function Iy(){let i=[];for(let t=0;t<5;t++){let e=new di(.03,.035,.9,4);e.translate(-1+t*.5,.45,0),i.push(An(e.toNonIndexed(),[.7,.7,.7]))}for(let t=0;t<6;t++){let e=new Rn(2,.09,.07);e.translate(0,.12+t*.13,t%2?.02:-.02),i.push(An(e,[.95-t%2*.12,.92,.85]))}return ri(i)}function Dy(){let i=new Hs(1.3,10,7,0,Math.PI*2,0,Math.PI*.62);i.scale(1,1.25,1);let t=i.attributes.position;for(let n=0;n<t.count;n++){let s=1+Math.sin(t.getX(n)*7+t.getY(n)*5)*.04;t.setXYZ(n,t.getX(n)*s,t.getY(n),t.getZ(n)*s)}i.translate(0,-.35,0),i.computeVertexNormals();let e=[];for(let n=0;n<t.count;n++){let s=t.getY(n),r=.55+.45*Math.min(1,Math.max(0,(s+.35)/1.6)),o=.9+.2*Math.sin(t.getX(n)*13+t.getZ(n)*11);e.push(.95*r*o,.8*r*o,.52*r*o)}return i.setAttribute("color",new Se(e,3)),i.index?i.toNonIndexed():i}function Ly(){let i=[],t=new Rn(2,.5,.7);t.translate(0,.35,0),i.push(An(t,[.9,.9,.9]));let e=new Rn(1.85,.05,.55);return e.translate(0,.58,0),i.push(An(e,[.18,.2,.2])),ri(i)}function Cn(i,t,e,n,s,r,o,a=0,l=0){let c=new Rn(i,t,e);return a&&c.rotateX(a),l&&c.rotateZ(l),c.translate(n,s,r),An(c,o)}function Uy(){let i=[],t=Math.atan2(.9,3.8);for(let e of[-.22,.22])i.push(Cn(.06,3.9,.06,e,1.95,.5,[.9,.85,.75],t));for(let e=0;e<11;e++){let n=.3+e*.33;i.push(Cn(.5,.04,.04,0,n,.95-n/3.9*.9,[.8,.75,.66]))}return ri(i)}function Ny(){return ri([Cn(1.6,.07,.34,0,.45,.35,[1,.95,.85]),Cn(.08,.45,.3,-.65,.22,.35,[.8,.75,.68]),Cn(.08,.45,.3,.65,.22,.35,[.8,.75,.68])])}function Fy(i){let t=sn(i),e=[],n=[],s=[];for(let o=0;o<52;o++){let a=Math.pow(t(),1.3)*4.4,l=(t()-.5)*(2.4-a*.35),c=.16+t()*.2,h=.05+t()*.12,f=t()*6.3,u=.4+t()*.45;for(let d=0;d<3;d++){let p=f+d*2.09+(t()-.5)*.9,v=c*(.6+t()*.7);n.push(l+Math.cos(p)*v,a+.15+Math.sin(p)*v,h+(t()-.5)*.08),s.push(.06*u,.095*u,.035*u)}}let r=new je;return r.setAttribute("position",new Se(n,3)),r.setAttribute("color",new Se(s,3)),r.setAttribute("uv",new Se(new Array(n.length/3*2).fill(.5),2)),r.computeVertexNormals(),r}function By(i){let t=sn(i),e=[],n=[];for(let o=0;o<16;o++){let a=t()*6.28,l=t()*.35,c=Math.cos(a)*l,h=Math.sin(a)*l,f=.9+t()*.9,u=.02+t()*.015,d=a+(t()-.5),p=.08+t()*.25,v=c+Math.cos(d)*p,g=h+Math.sin(d)*p,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,v,f,g);let M=.7+t()*.4,x=t()<.3;if(n.push(.3,.32,.22,.3,.32,.22,x?.9*M:.55*M,x?.75*M:.62*M,x?.45*M:.32*M),o%5===0){let N=f*.82,P=f*.97,T=.035;for(let[C,w]of[[T,0],[0,T]])e.push(v*.85-C,N,g*.85-w,v*.85+C,N,g*.85+w,v*.9,P,g*.9),n.push(.22,.14,.08,.22,.14,.08,.26,.17,.1)}}let s=new je;s.setAttribute("position",new Se(e,3)),s.setAttribute("color",new Se(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function Oy(){let i=new Rn(2.4,1.6,1.2);i.translate(0,.8,0);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.getY(r)>1&&s.getZ(r)>0&&s.setZ(r,s.getZ(r)-.7)}i.computeVertexNormals();let t=new di(.55,.55,.3,12);t.rotateX(Math.PI/2-.35),t.translate(0,.95,.42);let e=new zs(.2,10);e.rotateX(-.35),e.translate(0,.98,.6);let n=new zs(.07,8);return n.rotateX(-.35),n.translate(0,.98,.61),ri([An(i.toNonIndexed(),[.32,.36,.18]),An(t.toNonIndexed(),[.9,.75,.45]),An(e.toNonIndexed(),[1.3,1.3,1.25]),An(n.toNonIndexed(),[.08,.06,.05])])}function ky(){let i=[Cn(1.3,.8,1,0,.75,0,[1,.92,.8]),Cn(1.5,.06,1.25,0,1.25,0,[.7,.6,.5],.25),Cn(.3,.04,1,.55,.2,.75,[.85,.8,.7],-.45)];for(let[t,e]of[[-.55,-.4],[.55,-.4],[-.55,.4],[.55,.4]])i.push(Cn(.07,.4,.07,t,.18,e,[.7,.65,.58]));return ri(i)}function zy(){let i=[];for(let t=0;t<5;t++){i.push(Cn(3.4,.12,.42,0,.06,-1.1+t*.55,[.42,.3,.2]));for(let e=0;e<8;e++){let n=new Hs(.17,5,3);n.scale(1,.7,1),n.translate(-1.5+e*.43,.2,-1.1+t*.55),i.push(An(n,t%2?[.38,.55,.2]:[.3,.46,.22]))}}return ri(i)}function Hy(){let i=[Cn(.08,2.2,.08,-2.4,1.1,0,[.7,.62,.52]),Cn(.08,2.2,.08,2.4,1.1,0,[.7,.62,.52]),Cn(4.8,.015,.015,0,2.05,0,[.5,.48,.45])],t=[[1.6,1.55,1.45],[1.5,1.4,1.2],[1.2,.5,.4],[1.45,1.45,1.5],[.6,.7,1.1]];for(let e=0;e<5;e++){let n=.5+e%3*.2,s=.6+e%2*.35,r=new hi(n,s);r.translate(-1.8+e*.9,2.04-s/2,0),i.push(An(r,t[e]))}return ri(i)}function Vy(){return ri([Cn(.06,.06,1,0,3.3,.5,[.35,.3,.26]),Cn(.04,.5,.04,0,3.05,.95,[.35,.3,.26]),Cn(.05,.55,.75,0,2.6,.75,[1.1,.9,.6])])}function Gy(){return ri([Cn(.12,1.1,.12,-.9,.55,0,[.8,.72,.62]),Cn(.12,1.1,.12,.9,.55,0,[.8,.72,.62]),Cn(2,.09,.09,0,1,0,[.9,.82,.7])])}function Wy(){let i=[];for(let t=0;t<3;t++)i.push(Cn(3.2,.06,.28,(t-1)*.05,.05,(t-1)*.31,[.95-t*.07,.85,.72]));return i.push(Cn(.2,.08,1,-1.3,.02,0,[.6,.55,.48]),Cn(.2,.08,1,1.3,.02,0,[.6,.55,.48])),ri(i)}function Xy(i,{occ:t,houses:e,r:n,art:s,noiseTex:r,church:o,phone:a,plots:l=[],hAt:c,U:h,inside:f,rings:u}){let d=s.wood?os(s.wood):null,p=hr(new ln({map:d,vertexColors:!0,roughness:.9}),r,{key:"prop",U:h}),v=hr(new ln({vertexColors:!0,roughness:.95}),r,{key:"rock",U:h}),g=sa(new ln({vertexColors:!0,roughness:1,side:fn,color:9083472}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); transformed.xz += vec2(sin(uTime * 1.7 + ip.x * 0.3), cos(uTime * 1.3 + ip.z * 0.3)) * 0.05 * uWind * position.y; }"},"tuft"),m={barrel:{geo:Sy(),mat:p,list:[],pal:[10516560,9071176,11569760],blot:.7},crate:{geo:Ay(),mat:p,list:[],pal:[13149304,11045476,14203018],blot:.7},cart:{geo:Ey(),mat:p,list:[],pal:[10123864,8808522],blot:1.8},woodpile:{geo:Ty(),mat:p,list:[],pal:[12095592,10517076],blot:1.1},fence:{geo:Py(),mat:p,list:[],pal:[9075300,10126440,8022614],blot:.8},wattle:{geo:Iy(),mat:p,list:[],pal:[10126432,9074262],blot:.6},sack:{geo:Ry(),mat:v,list:[],pal:[12101768,11049080,13154456],blot:.5},rock:{geo:qd(3),mat:v,list:[],pal:[9077880,10261640,7104094,11577496],blot:.6},haystack:{geo:Dy(),mat:v,list:[],pal:[10521184,9337944,8154188],blot:1.6},trough:{geo:Ly(),mat:p,list:[],pal:[9075300,8022614],blot:1},pebble:{geo:qd(7),mat:v,list:[],pal:[9077364,8024678,10130050,6972506],small:!0},ladder:{geo:Uy(),mat:p,list:[],pal:[10123864,9071176],blot:.5},bench:{geo:Ny(),mat:p,list:[],pal:[10123864,9071176,10518624],blot:.6},coop:{geo:ky(),mat:p,list:[],pal:[10520680,9073752],blot:.9},veg:{geo:zy(),mat:v,list:[],pal:[16777215,15790304],blot:0},washing:{geo:Hy(),mat:v,list:[],pal:[16777215,16052198],blot:.3},hitch:{geo:Gy(),mat:p,list:[],pal:[9075300,8022614],blot:.5},walkway:{geo:Wy(),mat:p,list:[],pal:[10126440,9073752,10521712],blot:0},ivy:{geo:Fy(3),mat:v,list:[],pal:[16777215,15266016,14213320],small:!0,noShadow:!0},sign:{geo:Vy(),mat:p,list:[],pal:[11567168,9067066,6978186,10107434],small:!0},tuft:{geo:Cy(5),mat:g,list:[],pal:[8029256,6978112,9079376,5925432,8419912],small:!0,noShadow:!0},reed:{geo:By(9),mat:g,list:[],pal:[10132080,9079392,11051128],small:!0,noShadow:!0},butts:{geo:Oy(),mat:v,list:[],pal:[16777215,15789280],blot:1.4}},b=(I,B,k=.6)=>f(I,B,6)&&!t.at(I,B)&&!t.at(I+k,B)&&!t.at(I-k,B)&&!t.at(I,B+k)&&!t.at(I,B-k),M=new Qn(i.half);for(let I of u)M.stroke(I,9,!0);let x=(I,B,k,X,E=1,et=0)=>{m[I].list.push([B,k,X,E,et])},N=a?.65:1;for(let I of i.lines){if(I.k==="trail"&&n()<.5)continue;let B=n()*8;for(let k=0;k<I.p.length-1;k++){let[X,E]=I.p[k],[et,ht]=I.p[k+1],at=Math.hypot(et-X,ht-E),St=(et-X)/at,Et=(ht-E)/at,H=Math.atan2(Et,St);for(let Q=B;Q<at;Q+=5+n()*9){if(n()>N)continue;let At=n()<.5?1:-1,Y=I.w/2+1.2+n()*2.2,pt=X+St*Q-Et*At*Y,D=E+Et*Q+St*At*Y;if(!b(pt,D,.9))continue;let yt=M.at(pt,D),Ut=n();if(!yt){Ut<.25?x("rock",pt,D,n()*6.3,.5+n()*.7):Ut<.36?x("fence",pt,D,H+(n()-.5)*.2):Ut<.42&&x("haystack",pt,D,n()*6.3,.8+n()*.4);continue}if(Ut<.06&&I.k!=="trail")x("cart",pt,D,H+(n()<.5?0:Math.PI)+(n()-.5)*.4);else if(Ut<.3){let ut=1+Math.floor(n()*4);for(let mt=0;mt<ut;mt++)x("barrel",pt+(n()-.5)*1.6,D+(n()-.5)*1.6,n()*6.3,.9+n()*.25)}else if(Ut<.5){let ut=1+Math.floor(n()*3);for(let mt=0;mt<ut;mt++){let U=pt+(n()-.5)*1.8,Ht=D+(n()-.5)*1.8,Tt=H+(n()-.5)*.6;x("crate",U,Ht,Tt,.85+n()*.35),n()<.35&&x("crate",U,Ht,Tt+(n()-.5)*.5,.75,.7)}}else if(Ut<.62)x("woodpile",pt,D,H+(n()-.5)*.3,.9+n()*.3);else if(Ut<.72){let ut=2+Math.floor(n()*4);for(let mt=0;mt<ut;mt++)x("sack",pt+(n()-.5)*1.4,D+(n()-.5)*1.4,n()*6.3,.9+n()*.3)}else Ut<.78?x("trough",pt,D,H+(n()-.5)*.2):Ut<.92?x("fence",pt,D,H+(n()-.5)*.15):x("rock",pt,D,n()*6.3,.6+n()*.6)}B=0}}for(let{c:[I,B],u:[k,X],a:E,b:et}of l){let ht=Math.atan2(X,k),at=Math.floor(n()*4);[[E,et,0],[et,E,Math.PI/2],[E,et,Math.PI],[et,E,-Math.PI/2]].forEach(([St,Et,H],Q)=>{let At=Math.cos(ht+H),Y=Math.sin(ht+H),pt=-Y,D=At;for(let yt=-St+1;yt<=St-1+.001;yt+=2)Q===at&&Math.abs(yt)<1.1||x("wattle",I+At*yt-pt*Et,B+Y*yt-D*Et,ht+H+(n()-.5)*.05)})}{let I=sn(91);for(let B of[...i.pools||[],...i.water||[]]){let k=B[0];for(let X=0;X<k.length-1;X++){let[E,et]=k[X],[ht,at]=k[X+1],St=Math.hypot(ht-E,at-et);for(let Et=I()*1.5;Et<St;Et+=.9+I()*1.6){if(I()<.25)continue;let H=Et/St,Q=(I()-.3)*1.2,At=-(at-et)/St,Y=(ht-E)/St,pt=E+(ht-E)*H+At*Q,D=et+(at-et)*H+Y*Q;f(pt,D,6)&&!e.at(pt,D)&&x("reed",pt,D,I()*6.3,.8+I()*.6)}}}for(let B of i.lawns){if(B.k!=="pitch")continue;let k=B.p[0].slice(0,-1),X=Math.abs(mi(B.p[0])),E=X>300?rs(k,X):null;if(!E||!f(E.c[0],E.c[1],10))continue;let[et,ht]=E.u,at=pi(Math.floor(E.b/6),1,4);for(let St=0;St<at;St++){let Et=(St-(at-1)/2)*6,H=E.c[0]+et*(E.a-3)-ht*Et,Q=E.c[1]+ht*(E.a-3)+et*Et;e.at(H,Q)||x("butts",H,Q,Math.atan2(-ht,-et)+Math.PI/2,1)}}}{let I=sn(77),B=new Qn(i.half);for(let k of i.lines)(k.k==="main"||k.k==="road")&&B.stroke(k.p,k.w/2+6);for(let k of u){let X=k.length-1;if(X<3)continue;let E=0;for(let at=0;at<X;at++)E+=k[at][0]*k[at+1][1]-k[at+1][0]*k[at][1];if(Math.abs(E/2)>700||Math.abs(E/2)<25)continue;let et=E>0?1:-1,ht=I()<.3;for(let at=0;at<X;at++){let[St,Et]=k[at],[H,Q]=k[at+1],At=Math.hypot(H-St,Q-Et);if(At<3)continue;let Y=(H-St)/At,pt=(Q-Et)/At,D=pt*et,yt=-Y*et,Ut=Math.atan2(yt,D)+Math.PI/2;for(let ut=.9+I()*1.5;ut<At-.8;ut+=2.2+I()*2.5){let mt=St+Y*ut+D*.05,U=Et+pt*ut+yt*.05,Ht=mt+D*.8,Tt=U+yt*.8;if(e.at(Ht,Tt)||!f(Ht,Tt,4))continue;let Xt=I();ht&&Xt<.4?x("ivy",mt,U,Ut,.8+I()*.6):Xt<.07?x("ladder",mt,U,Ut,1):Xt<.17?x("bench",mt,U,Ut,1):Xt<.27?x("barrel",mt+D*.4,U+yt*.4,I()*6.3,.95):Xt<.36&&B.at(Ht,Tt)&&x("sign",mt,U,Ut,1)}}}for(let k=0;k<(a?900:2200);k++){let X=(I()-.5)*2*i.half,E=(I()-.5)*2*i.half;if(!M.at(X,E)||!b(X,E,2.2))continue;let et=I(),ht=I()*6.3;et<.25?x("coop",X,E,ht,.9+I()*.2):et<.6?x("veg",X,E,ht,.8+I()*.4):et<.85?x("washing",X,E,ht,.9+I()*.2):x("hitch",X,E,ht,1)}for(let k of i.lines)if(k.k!=="trail")for(let X=1;X<k.p.length;X++){let[E,et]=k.p[X-1],[ht,at]=k.p[X],St=Math.hypot(ht-E,at-et),Et=(ht-E)/St,H=(at-et)/St;for(let Q=I()*20;Q<St;Q+=18+I()*30){let At=I()<.5?1:-1,Y=k.w/2-.6,pt=E+Et*Q-H*At*Y,D=et+H*Q+Et*At*Y;M.at(pt,D)&&!e.at(pt,D)&&x("walkway",pt,D,Math.atan2(H,Et)+(I()-.5)*.15,1)}}}for(let I of i.lines)for(let B=0;B<I.p.length-1;B++){let[k,X]=I.p[B],[E,et]=I.p[B+1],ht=Math.hypot(E-k,et-X),at=(E-k)/ht,St=(et-X)/ht;for(let Et=n()*2;Et<ht;Et+=(a?2.6:1.5)+n()*2){let H=(n()-.5)*(I.w+4),Q=k+at*Et-St*H,At=X+St*Et+at*H;e.at(Q,At)||!f(Q,At,6)||o&&ia(o.yard,Q,At)||x("pebble",Q,At,n()*6.3,.22+n()*.4)}for(let Et=n()*3;Et<ht;Et+=(a?2.2:1.1)+n()*1.5){let H=n()<.5?1:-1,Q=I.w/2+.2+n()*1.8,At=k+at*Et-St*H*Q,Y=X+St*Et+at*H*Q;if(t.at(At,Y)||!f(At,Y,6))continue;let pt=1+Math.floor(n()*3);for(let D=0;D<pt;D++)x("tuft",At+(n()-.5)*.8,Y+(n()-.5)*.8,n()*6.3,.7+n()*.8)}}{let I=sn(91),B=a?3500:9e3;for(let k=0;k<B;k++){let X=(I()-.5)*2*i.half,E=(I()-.5)*2*i.half;if(!M.at(X,E)||t.at(X,E)||!f(X,E,6))continue;let et=I();et<.4?x("pebble",X,E,I()*6.3,.25+I()*.45):et<.75?x("tuft",X,E,I()*6.3,.7+I()*.9):et<.84?x("rock",X,E,I()*6.3,.4+I()*.5):et<.9?x("barrel",X,E,I()*6.3,.9+I()*.2):et<.95?x("crate",X,E,I()*6.3,.8+I()*.3):et<.98?x("sack",X,E,I()*6.3,1):x("haystack",X,E,I()*6.3,.7+I()*.3)}}let P=new yn,T=new Tn,C=new be,w=[],_=[],A=0,$={};for(let[I,B]of Object.entries(m)){let k=B.small?0:48;if(!B.list.length&&!k)continue;let X=new ui(B.geo,B.mat,B.list.length+k);X.userData.items=[],B.list.forEach(([E,et,ht,at,St],Et)=>{let H=c(E,et);if(T.position.set(E,H+St-.03,-et),T.rotation.set(I==="rock"||I==="pebble"?n()*.5:0,ht,0),T.scale.setScalar(at),T.updateMatrix(),X.setMatrixAt(Et,T.matrix),X.setColorAt(Et,C.setHex(B.pal[Math.floor(n()*B.pal.length)]).multiplyScalar(.85+n()*.3)),!B.small){let Q={id:`p${I}${Et}`,type:"prop",kind:I,x:E,y:et,z:H,r:(B.blot||.6)*at*1.3,blot:St?0:B.blot*at,inst:[X,Et]};w.push(Q),X.userData.items[Et]=Q}}),X.count=B.list.length,X.instanceColor||X.setColorAt(0,C.set(1,1,1)),X.castShadow=!B.noShadow&&I!=="pebble",X.receiveShadow=!0,X.computeBoundingSphere(),P.add(X),$[I]=X,B.small||_.push(X),A+=B.list.length}let O=0;return{group:P,count:A,items:w,pickables:_,add(I,B,k,X){let E=X?X.kind:I,et=$[E];if(!et||et.count>=et.instanceMatrix.count)return null;let ht=et.count++,at=c(B,k);if(X){let Et=new Ke;X.inst[0].getMatrixAt(X.inst[1],Et),Et.elements[12]=B,Et.elements[13]=at-.03,Et.elements[14]=-k,et.setMatrixAt(ht,Et),X.inst[0].getColorAt(X.inst[1],C)}else T.position.set(B,at-.03,-k),T.rotation.set(0,n()*6.3,0),T.scale.setScalar(1),T.updateMatrix(),et.setMatrixAt(ht,T.matrix),C.setHex(m[E].pal[0]);et.setColorAt(ht,C),et.instanceMatrix.needsUpdate=!0,et.instanceColor.needsUpdate=!0,et.userData.dirty=!0;let St={id:`pa${O++}`,type:"prop",kind:E,x:B,y:k,z:at,r:m[E].blot*1.3,blot:m[E].blot,inst:[et,ht]};return et.userData.items[ht]=St,w.push(St),St}}}function qy(i,{art:t,size:e,noiseTex:n,church:s,half:r,plots:o=[],hAt:a,phone:l,U:c,rings:h,trees:f,blots:u}){let d=e,p=d/(2*r),v=wt=>(wt+r)*p,g=wt=>(r-wt)*p,m=bs(d),b=m.getContext("2d"),M=bs(d),x=M.getContext("2d"),N=Math.min(d,2048),P=N/(2*r),T=bs(N),C=T.getContext("2d"),w=wt=>(wt+r)*P,_=wt=>(r-wt)*P,A=(wt,kt,R=v,S=g)=>{wt.beginPath();for(let ft of kt)for(let J of ft)J.forEach(([gt,lt],Mt)=>Mt?wt.lineTo(R(gt),S(lt)):wt.moveTo(R(gt),S(lt))),wt.closePath()},$=(wt,kt)=>{wt.beginPath(),kt.forEach(([R,S],ft)=>ft?wt.lineTo(v(R),g(S)):wt.moveTo(v(R),g(S)))},O=(wt,kt)=>{let R=Math.ceil(d/wt),S=bs(R),ft=S.getContext("2d");ft.lineCap=ft.lineJoin="round",ft.scale(1/wt,1/wt),kt(ft),x.imageSmoothingEnabled=!0,x.drawImage(S,0,0,d,d)},I=wt=>{x.globalCompositeOperation="multiply",x.fillStyle=wt,x.fillRect(0,0,d,d),x.globalCompositeOperation="source-over",b.globalCompositeOperation="lighter",b.drawImage(M,0,0),b.globalCompositeOperation="source-over",x.fillStyle="#000",x.fillRect(0,0,d,d)},B=i.lines.filter(wt=>wt.k!=="trail"),k=i.lines.filter(wt=>wt.k==="trail"),X=i.waterLines||[],E=(wt,kt,R,S)=>{let ft=sn(S),J=[],gt=0;for(let lt=0;lt<wt.length;lt++){let Mt=wt[Math.max(0,lt-1)],It=wt[Math.min(wt.length-1,lt+1)],Wt=Math.hypot(It[0]-Mt[0],It[1]-Mt[1])||1,ie=-(It[1]-Mt[1])/Wt,zt=(It[0]-Mt[0])/Wt;lt&&(gt+=Math.hypot(wt[lt][0]-wt[lt-1][0],wt[lt][1]-wt[lt-1][1]));let qt=kt+Math.sin(gt/9+S)*R+(ft()-.5)*R*.5;J.push([wt[lt][0]+ie*qt,wt[lt][1]+zt*qt])}return J},et=(wt,kt=2.5)=>{let R=[wt[0]];for(let S=1;S<wt.length;S++){let[ft,J]=wt[S-1],[gt,lt]=wt[S],Mt=Math.max(1,Math.ceil(Math.hypot(gt-ft,lt-J)/kt));for(let It=1;It<=Mt;It++)R.push([ft+(gt-ft)*It/Mt,J+(lt-J)*It/Mt])}return R},ht=(wt,kt,R,S,ft)=>{let J=et(kt.p,3),gt=sn(S);wt.strokeStyle=`rgba(255,255,255,${ft})`;for(let lt=0;lt<J.length-1;lt++){let Mt=(kt.w+R)*(.8+.5*gt())*(1+.3*Math.sin(lt*.7+S));wt.lineWidth=Math.max(1,Mt*p),wt.beginPath(),wt.moveTo(v(J[lt][0]),g(J[lt][1])),wt.lineTo(v(J[lt+1][0]),g(J[lt+1][1])),wt.stroke()}},at=(wt,kt=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([R,S])=>[wt.c[0]+wt.u[0]*R*(wt.a-kt)-wt.u[1]*S*(wt.b-kt),wt.c[1]+wt.u[1]*R*(wt.a-kt)+wt.u[0]*S*(wt.b-kt)]),St=null,Et=null;function H({rings:wt,trees:kt,blots:R}){let S=sn(77);b.globalCompositeOperation="source-over",b.fillStyle="#000",b.fillRect(0,0,d,d),x.lineCap=x.lineJoin="round",x.fillStyle="rgb(165,165,165)",x.fillRect(0,0,d,d),x.fillStyle="#fff",A(x,i.wood),x.fill("evenodd");for(let J of i.lawns)x.fillStyle=J.k==="play"?"rgb(120,120,120)":J.k==="pitch"?"rgb(200,200,200)":"rgb(175,175,175)",A(x,[J.p]),x.fill("evenodd");O(6,J=>{J.strokeStyle="rgba(0,0,0,0.9)";for(let gt of B)J.lineWidth=(gt.w+4)*p,$(J,gt.p),J.stroke();for(let gt of k)J.lineWidth=(gt.w+1.5)*p,$(J,gt.p),J.stroke();J.lineWidth=3*p,J.fillStyle="rgba(0,0,0,0.85)",A(J,wt.map(gt=>[gt])),J.stroke(),J.fill();for(let gt of o)A(J,[[at(gt)]]),J.fill();s&&(J.fillStyle="#000",A(J,[[s.yard]]),J.fill())}),I("#00ff00"),O(4,J=>{J.strokeStyle="rgba(255,255,255,0.35)";for(let gt of B)J.lineWidth=(gt.w+6)*p,$(J,gt.p),J.stroke();J.strokeStyle="rgba(255,255,255,0.4)",J.lineWidth=5*p,A(J,wt.map(gt=>[gt])),J.stroke(),s&&(J.fillStyle="rgba(255,255,255,0.55)",A(J,[[s.yard]]),J.fill());for(let gt of B)for(let lt of[gt.p[0],gt.p[gt.p.length-1]]){let Mt=(gt.w+4)*p,It=J.createRadialGradient(v(lt[0]),g(lt[1]),0,v(lt[0]),g(lt[1]),Mt);It.addColorStop(0,"rgba(255,255,255,0.7)"),It.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=It,J.fillRect(v(lt[0])-Mt,g(lt[1])-Mt,2*Mt,2*Mt)}}),B.forEach((J,gt)=>ht(x,J,.8,gt*13+1,1)),O(2,J=>{J.strokeStyle="rgba(255,255,255,0.55)",J.lineWidth=1.5*p;for(let gt of wt){let[lt,Mt]=po(gt),It=null;for(let zt of B)for(let qt=1;qt<zt.p.length;qt++){let[ye,xe]=zt.p[qt-1],[se,De]=zt.p[qt],Ee=se-ye,Ve=De-xe,dt=Ee*Ee+Ve*Ve||1,oe=pi(((lt-ye)*Ee+(Mt-xe)*Ve)/dt,0,1),Ot=ye+Ee*oe,Zt=xe+Ve*oe,de=Math.hypot(Ot-lt,Zt-Mt);de<30&&(!It||de<It.d)&&(It={d:de,px:Ot,py:Zt})}if(!It)continue;let Wt=(lt+It.px)/2+(Qt(lt)-.5)*2,ie=(Mt+It.py)/2+(Qt(Mt)-.5)*2;J.beginPath(),J.moveTo(v(lt),g(Mt)),J.quadraticCurveTo(v(Wt),g(ie),v(It.px),g(It.py)),J.stroke()}}),k.forEach((J,gt)=>ht(x,J,.2,gt*7+3,.75)),x.fillStyle="rgba(255,255,255,0.9)";for(let J of o)A(x,[[at(J,.3)]]),x.fill();I("#ff0000");let ft=[];i.lines.forEach((J,gt)=>{let lt=et(J.p),Mt=J.k==="trail"?.45:Math.min(J.w/2-.3,.9);if((J.k==="trail"?[-Mt,Mt]:[-Mt,Mt,(S()-.5)*2.4,(S()-.5)*1.6]).forEach((Wt,ie)=>{x.strokeStyle=`rgba(255,255,255,${(J.k==="trail"?.3:.5)*(ie<2?1:.6)})`,x.lineWidth=(ie<2?.45:.32)*p,ie>=2&&(x.setLineDash([(6+S()*14)*p,(1+S()*6)*p]),x.lineDashOffset=S()*50*p),$(x,E(lt,Wt,ie<2?.22:.8,gt*7+ie)),x.stroke(),x.setLineDash([])}),J.k!=="trail")for(let Wt=0;Wt<lt.length;Wt++){if(S()>.14)continue;let ie=lt[Math.max(0,Wt-1)],zt=lt[Math.min(lt.length-1,Wt+1)],qt=Math.hypot(zt[0]-ie[0],zt[1]-ie[1])||1;if(a(lt[Wt][0],lt[Wt][1])-(a(ie[0],ie[1])+a(zt[0],zt[1]))/2>.05&&S()<.6)continue;let xe=Math.atan2(zt[1]-ie[1],zt[0]-ie[0]),se=-(zt[1]-ie[1])/qt,De=(zt[0]-ie[0])/qt,Ee=S()<.6?S()<.5?-Mt:Mt:(S()-.5)*J.w*.8;ft.push([lt[Wt][0]+se*Ee,lt[Wt][1]+De*Ee,.8+S()*2.8,.4+S()*.8,xe])}});for(let[J,gt,lt,Mt,It]of ft){x.save(),x.translate(v(J),g(gt)),x.rotate(-It);let Wt=2+Math.floor(S()*4);for(let ie=0;ie<Wt;ie++){let zt=(S()-.5)*lt*1.6*p,qt=(S()-.5)*Mt*.9*p,ye=lt*(.35+S()*.5)*p,xe=Mt*(.6+S()*.6)*p,se=x.createRadialGradient(zt,qt,0,zt,qt,ye);se.addColorStop(0,"rgba(255,255,255,1)"),se.addColorStop(.7,"rgba(255,255,255,0.9)"),se.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=se,x.save(),x.translate(zt,qt),x.scale(1,xe/ye),x.translate(-zt,-qt),x.beginPath(),x.arc(zt,qt,ye,0,7),x.fill(),x.restore()}x.restore()}x.strokeStyle="rgba(255,255,255,0.35)",x.lineWidth=.25*p;for(let J of o)for(let gt=-J.b+.6;gt<J.b-.4;gt+=.7){let lt=J.a-.5;$(x,[[J.c[0]-J.u[0]*lt-J.u[1]*gt,J.c[1]-J.u[1]*lt+J.u[0]*gt],[J.c[0]+J.u[0]*lt-J.u[1]*gt,J.c[1]+J.u[1]*lt+J.u[0]*gt]]),x.stroke()}O(4,J=>{J.strokeStyle="rgba(255,255,255,0.5)";for(let gt of X)J.lineWidth=(gt.w+6)*p,$(J,gt.p),J.stroke()}),x.strokeStyle="#fff";for(let J of X)x.lineWidth=(J.w+.6)*p,$(x,J.p),x.stroke();x.fillStyle="#fff",A(x,i.water),x.fill("evenodd"),A(x,i.pools),x.fill("evenodd"),I("#0000ff"),C.fillStyle="#fff",C.fillRect(0,0,N,N);{let gt=Math.ceil(N/3),lt=bs(gt),Mt=lt.getContext("2d");Mt.fillStyle="#fff",Mt.fillRect(0,0,gt,gt),Mt.scale(1/3,1/3),Mt.strokeStyle="rgba(40,30,20,0.6)",Mt.fillStyle="rgba(40,30,20,0.85)",Mt.lineWidth=2.4*P,Mt.lineJoin="round",A(Mt,wt.map(It=>[It]),w,_),Mt.stroke(),Mt.fill(),C.drawImage(lt,0,0,N,N)}for(let[J,gt,lt]of kt){let Mt=Math.max(2,lt*.55*P),It=C.createRadialGradient(w(J),_(gt),0,w(J),_(gt),Mt);It.addColorStop(0,"rgba(30,26,16,0.5)"),It.addColorStop(1,"rgba(30,26,16,0)"),C.fillStyle=It,C.fillRect(w(J)-Mt,_(gt)-Mt,2*Mt,2*Mt)}for(let[J,gt,lt]of R){let Mt=Math.max(1.2,lt*1.7*P),It=C.createRadialGradient(w(J),_(gt),0,w(J),_(gt),Mt);It.addColorStop(0,"rgba(30,22,14,0.6)"),It.addColorStop(1,"rgba(30,22,14,0)"),C.fillStyle=It,C.fillRect(w(J)-Mt,_(gt)-Mt,2*Mt,2*Mt)}St&&(St.needsUpdate=!0,Et.needsUpdate=!0)}H({rings:h,trees:f,blots:u}),St=os(m,{repeat:!1,srgb:!1,aniso:4}),Et=os(T,{repeat:!1,srgb:!1,aniso:4});let Q=wt=>t[wt]?os(t[wt]):null,At={tMask:{value:St},tAO:{value:Et},tNoise:{value:n},uHalf:{value:r},tRoad:{value:Q("road")},tYard:{value:Q("yard")},tGrass:{value:Q("grass")},tMeadow:{value:Q("meadow")},tRock:{value:Q("stone")},uRoad:{value:new be(11573888)},uYard:{value:new be(8745056)},uSky:{value:new be(13157564)},...c},Y=sa(new ln({roughness:.95,color:16777215}),At,{head:"uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow, tRock; uniform float uHalf, uWet, uRain, uTime; uniform vec3 uRoad, uYard, uSky, uSkyC; uniform float uNight; float gWet, gPud, gRut = 0.0;"+$d,map_fragment:`{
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
      col = mix(col, col * vec3(1.08, 1.05, 1.02), rutEdge * rd * 0.25 * smoothstep(0.35, 0.65, nS + (nM - 0.5) * 0.6));
      gRut = rut * rd;
      col *= 1.0 - uWet * rd * 0.35 - uWet * 0.12;
      // Puddles: ragged edges (fine noise eats into the painted blob), a dark wet rim round
      // each, and water that holds the sky (see the emissive term) instead of a grey blot.
      float pn = texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w / 1.9 + 0.17).r * 0.6 + texture2D(tNoise, w / 0.7 + 0.4).g * 0.4;
      float pv = m.b + (nM - 0.5) * 0.2 + (pn - 0.5) * 0.28 + uWet * rd * (nS - 0.4) * 0.5;
      float p0 = mix(0.76, 0.5, uWet);
      gPud = smoothstep(p0, p0 + 0.05, pv);
      float rim = smoothstep(p0 - 0.14, p0, pv) * (1.0 - gPud);
      col = mix(col, col * vec3(0.45, 0.4, 0.36), rim * 0.85);
      col = mix(col, col * 0.08, gPud);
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
        float det = dot(sx, R1); normal = normalize(abs(det) * normal + sign(det) * (g2.x * R1 + g2.y * R2) * 0.25 * (1.0 - gPud)); }
    }`,emissivemap_fragment:`{
      // Still water holds the sky: more of it the more grazing the view, and a hot glint where
      // it faces the low sun (the sun's own highlight comes from the light).
      vec3 vd = normalize(vViewPosition);
      float fres = pow(1.0 - clamp(dot(normal, vd), 0.0, 1.0), 4.0);
      totalEmissiveRadiance += uSkyC * (0.12 + 0.3 * fres) * gPud * (1.0 - uNight * 0.85);
    }`},"ground"),pt=l?4:2.5,D=Math.round(2*r/pt),yt=140,Ut=10,ut=[];for(let wt=0;wt<Ut;wt++)ut.push(-r-yt+yt*wt/Ut);for(let wt=0;wt<=D;wt++)ut.push(-r+2*r*wt/D);for(let wt=1;wt<=Ut;wt++)ut.push(r+yt*wt/Ut);let mt=ut.length,U=new Float32Array(mt*mt*3),Ht=[];for(let wt=0;wt<mt;wt++)for(let kt=0;kt<mt;kt++){let R=(wt*mt+kt)*3,S=ut[kt],ft=-ut[wt];U[R]=S,U[R+1]=a(S,ft),U[R+2]=-ft}for(let wt=0;wt<mt-1;wt++)for(let kt=0;kt<mt-1;kt++){let R=wt*mt+kt,S=R+mt;Ht.push(R,S,R+1,R+1,S,S+1)}let Tt=new je;Tt.setAttribute("position",new dn(U,3)),Tt.setIndex(mt*mt>65535?new $r(Ht,1):new Yr(Ht,1)),Tt.computeVertexNormals(),Tt.computeBoundingSphere(),Tt.computeBoundingBox();let Xt=new Xe(Tt,Y);Xt.receiveShadow=!0;let Vt=null;if(X.length||i.water.length||i.pools.length){let wt=new Nl,kt=[1,1,1];for(let S of X){let ft=et(S.p,3),J=S.w*.45,gt=ft.map(([Mt,It])=>a(Mt,It)),lt=gt.map((Mt,It)=>{let Wt=1e9;for(let ie=Math.max(0,It-4);ie<=Math.min(gt.length-1,It+4);ie++)Wt=Math.min(Wt,gt[ie]);return Wt+.35});for(let Mt=0;Mt<ft.length-1;Mt++){let[It,Wt]=ft[Mt],[ie,zt]=ft[Mt+1],qt=Math.hypot(ie-It,zt-Wt)||1,ye=-(zt-Wt)/qt,xe=(ie-It)/qt;if(gt[Mt]<-40||gt[Mt+1]<-40)continue;let se=J*(.85+.3*Qt(Mt+It)),De=J*(.85+.3*Qt(Mt+1+ie)),Ee=lt[Mt],Ve=lt[Mt+1];wt.quad($t(It-ye*se,Wt-xe*se,Ee),$t(It+ye*se,Wt+xe*se,Ee),$t(ie+ye*De,zt+xe*De,Ve),$t(ie-ye*De,zt-xe*De,Ve),[0,1,0],[0,0],[1,0],[1,1],[0,1],kt);for(let dt=0;dt<6;dt++){let oe=dt/6*Math.PI*2,Ot=(dt+1)/6*Math.PI*2;wt.tri($t(ie,zt,Ve),$t(ie+Math.cos(oe)*De,zt+Math.sin(oe)*De,Ve),$t(ie+Math.cos(Ot)*De,zt+Math.sin(Ot)*De,Ve),[0,1,0],[0,0],[0,0],[0,0],kt)}}}for(let S of[...i.water,...i.pools]){let ft=1e9;for(let[It,Wt]of S[0]){let ie=a(It,Wt);ie>-40&&(ft=Math.min(ft,ie))}if(ft>1e8)continue;let J=new Ii(S[0].map(([It,Wt])=>new Jt(It,Wt))),gt=new Ms(J),lt=gt.getAttribute("position"),Mt=gt.getIndex();for(let It=0;It<Mt.count;It+=3){let Wt=[0,1,2].map(ie=>{let zt=Mt.getX(It+ie);return $t(lt.getX(zt),lt.getY(zt),ft-.15)});wt.tri(Wt[0],Wt[1],Wt[2],[0,1,0],[0,0],[0,0],[0,0],kt)}}let R=sa(new ln({color:1844768,roughness:.04,metalness:0,envMapIntensity:1.7}),c,{head:"uniform float uTime, uRain;",normal_fragment_maps:"{ vec2 w = vWorld.xz; vec2 rip = vec2(sin(w.x * 1.7 + w.y * 0.6 + uTime * 1.9) + sin(w.x * 4.1 - uTime * 2.7), cos(w.y * 1.9 - w.x * 0.4 + uTime * 1.6) + cos(w.y * 4.7 + uTime * 3.1)) * (0.03 + uRain * 0.06); normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz); }"},"water");Vt=new Xe(wt.geometry(),R),Vt.receiveShadow=!0}return{mesh:Xt,water:Vt,repaint:H,material:Y}}var Mu="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Fl=class{constructor(t,{samples:e=4,rays:n=!0}={}){this.renderer=t,this.rays=n,this.target=new En(4,4,{type:jn,samples:e,depthBuffer:!0}),this.small=[0,1].map(()=>new En(4,4,{type:jn,depthBuffer:!1})),this.quad=new Xe(new hi(2,2)),this.quad.frustumCulled=!1,this.flat=new ks,this.flat.add(this.quad),this.cam=new ss(-1,1,1,-1,0,1),this.sunUV=new Jt(.2,1.4),this.bright=new gn({uniforms:{tScene:{value:null}},vertexShader:Mu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.3, 1.2, l) * (0.35 + 0.65 * vUv.y) + c * smoothstep(1.6, 4.0, l), 1.0); }`}),this.smear=new gn({uniforms:{tSrc:{value:null},uSun:{value:this.sunUV},uAspect:{value:1}},vertexShader:Mu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = (uSun - vUv); float L = length(d * vec2(uAspect, 1.0)); d *= min(1.0, 0.55 / max(L, 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 24; i++) { s += texture2D(tSrc, p).rgb * w; tot += w; w *= 0.93; p += d / 24.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`}),this.final=new gn({uniforms:{tScene:{value:null},tRays:{value:null},uRays:{value:n?1:0},uSun:{value:this.sunUV},uAspect:{value:1},uExposure:{value:1.45},uTop:{value:1},uGrain:{value:.012},uHaze:{value:new be(1,.78,.5)},uRaysK:{value:1},uRain:{value:0},uTime:{value:0},uNight:{value:0},uDim:{value:0},tBright:{value:null},uPx:{value:new Jt(1,1)}},vertexShader:Mu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene, tRays, tBright; uniform float uRays, uAspect, uExposure, uTop, uGrain, uRaysK, uRain, uTime, uNight, uDim; uniform vec2 uSun, uPx; uniform vec3 uHaze; varying vec2 vUv;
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
        }`})}setSize(t,e){this.target.setSize(t,e);for(let n of this.small)n.setSize(Math.max(4,Math.round(t/4)),Math.max(4,Math.round(e/4)));this.final.uniforms.uAspect.value=this.smear.uniforms.uAspect.value=t/e,this.final.uniforms.uPx.value.set(4/t,4/e)}aim(t,e){let n=t.position.clone().addScaledVector(e,5e3).project(t),s=t.getWorldDirection(new ct).dot(e)<-.2;this.sunUV.set(n.x*.5+.5,n.y*.5+.5),(s||!isFinite(n.x))&&this.sunUV.set(.5,3),this.final.uniforms.uTop.value=xd.clamp((t.getWorldDirection(new ct).y+.98)*6,0,1)}mood({exposure:t,haze:e,rays:n,rain:s,night:r}){let o=this.final.uniforms;o.uExposure.value=t,o.uHaze.value.copy(e),o.uRaysK.value=n,o.uRain.value=s,o.uNight.value=r}render(t,e,n=0){let s=this.renderer;this.final.uniforms.uTime.value=n,s.setRenderTarget(this.target),s.render(t,e),this.quad.material=this.bright,this.bright.uniforms.tScene.value=this.target.texture,s.setRenderTarget(this.small[0]),s.render(this.flat,this.cam),this.rays&&(this.quad.material=this.smear,this.smear.uniforms.tSrc.value=this.small[0].texture,s.setRenderTarget(this.small[1]),s.render(this.flat,this.cam)),this.quad.material=this.final,this.final.uniforms.tScene.value=this.target.texture,this.final.uniforms.tRays.value=this.small[1].texture,this.final.uniforms.tBright.value=this.small[0].texture,s.setRenderTarget(null),s.render(this.flat,this.cam)}dispose(){this.target.dispose();for(let t of this.small)t.dispose();this.quad.geometry.dispose();for(let t of[this.bright,this.smear,this.final])t.dispose()}};var Yy=12,$y=32,Kd=new TextDecoder,Zy=0,Jy=1,Jd=2,Ky=5,Bl=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,jy(s,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?Yy:$y)?Kd.decode(this.buf.subarray(e,t)):Qy(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd(),s=this.buf,r=this.pos;for(;r<n;){let o=s[r];if(o<128){t.push(o),r++;continue}let a=s[r+1];if(a<128){t.push(o&127|a<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Jd?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===Zy)for(;this.buf[this.pos++]>127;);else if(e===Jd)this.pos=this.readVarint()+this.pos;else if(e===Ky)this.pos+=4;else if(e===Jy)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function jy(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return mo(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function mo(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function Qy(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){let o=i[s+1]^128,a=i[s+2]^128;if(r>=194&&r<224&&o<64&&s+1<e)r=(r&31)<<6|o,s++;else if((r&240)===224&&o<64&&a<64&&s+2<e&&(r=(r&15)<<12|o<<6|a)>=2048&&(r<55296||r>57343))s+=2;else return Kd.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}function Yi(i,t){this.x=i,this.y=t}Yi.prototype={clone(){return new Yi(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Yi};Yi.convert=function(i){if(i instanceof Yi)return i;if(Array.isArray(i))return new Yi(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Yi(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var Ol=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Yi(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Yi(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let f=t.readVarint();if(n=f&7,s=f>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(u){return[(u.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(u.y+o)*2/s)*Math.PI))-90]}function c(u){return u.map(l)}let h;if(this.type===1){let u=[];for(let p of a)u.push(p[0]);let d=c(u);h=u.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let u=a.map(c);h=u.length===1?{type:"LineString",coordinates:u[0]}:{type:"MultiLineString",coordinates:u}}else if(this.type===3){let u=t_(a),d=[];for(let p of u)d.push(p.map(c));h=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let f={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(f.id=this.id),f}};Ol.types=["Unknown","Point","LineString","Polygon"];function t_(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=e_(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function e_(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var bu=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(n_(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new Ol(this._pbf,e,this.extent,this._keys,this._values)}};function n_(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var kl=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new bu(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var i_="https://tiles.openfreemap.org/planet",tp="\xA9 OpenStreetMap contributors \xB7 OpenMapTiles \xB7 OpenFreeMap",zl=14,go=6371e3,Ui=Math.PI/180,wu=["building","transportation","water","waterway","landcover","landuse","park"],jd=i=>(i+180)/360*2**zl,Qd=i=>(1-Math.log(Math.tan(i*Ui)+1/Math.cos(i*Ui))/Math.PI)/2*2**zl;function s_(i,t,e){let n=e/go/Ui,s=e/(go*Math.cos(t*Ui))/Ui,r=Math.floor(jd(i-s)),o=Math.floor(jd(i+s)),a=Math.floor(Qd(t+n)),l=Math.floor(Qd(t-n)),c=[];for(let h=r;h<=o;h++)for(let f=a;f<=l;f++)c.push({z:zl,x:h,y:f});return c}function r_(i,t,e){let n=i;for(let[s,r,o]of[[0,t,!1],[0,e,!0],[1,t,!1],[1,e,!0]]){let a=[],l=c=>o?c[s]<=r:c[s]>=r;for(let c=0;c<n.length;c++){let h=n[c],f=n[(c+1)%n.length],u=l(h),d=l(f);if(u&&a.push(h),u!==d){let p=(r-h[s])/(f[s]-h[s]);a.push([h[0]+(f[0]-h[0])*p,h[1]+(f[1]-h[1])*p])}}if(n=a,n.length<3)return[]}return n}function Hl(i,t,e,n,s){let r=[],o=null;for(let a=0;a<i.length-1;a++){let l=i[a],c=i[a+1],h=c[0]-l[0],f=c[1]-l[1],u=0,d=1,p=!0;for(let[m,b]of[[-h,l[0]-t],[h,n-l[0]],[-f,l[1]-e],[f,s-l[1]]])if(m===0)b<0&&(p=!1);else{let M=b/m;m<0?M>d?p=!1:M>u&&(u=M):M<u?p=!1:M<d&&(d=M)}if(!p||u>=d){o=null;continue}let v=[l[0]+h*u,l[1]+f*u],g=[l[0]+h*d,l[1]+f*d];o&&u===0?o.push(g):(o=[v,g],r.push(o)),d<1&&(o=null)}return r}var o_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2};function a_(i,{x:t,y:e},n,s=[0,0]){let r=new kl(new Bl(new Uint8Array(i))),o=go*Ui*Math.cos(n.lat*Ui),a=go*Ui,l=2**zl,c={};for(let h of wu){let f=r.layers[h],u=c[h]=[];if(!f)continue;let d=f.extent,p=([v,g])=>{let m=(t+v/d)/l*360-180,b=Math.atan(Math.sinh(Math.PI*(1-2*(e+g/d)/l)))/Ui;return[(m-n.lng)*o-s[0],(b-n.lat)*a-s[1]]};for(let v=0;v<f.length;v++){let g=f.feature(v),m=g.loadGeometry().map(b=>b.map(M=>[M.x,M.y]));if(g.type===2)for(let b of m)for(let M of Hl(b,0,0,d,d))u.push({line:M.map(p),props:g.properties});else if(g.type===3){let b=0,M=null;for(let x of m){x.length>1&&x[0][0]===x[x.length-1][0]&&x[0][1]===x[x.length-1][1]&&x.pop();let N=o_(x);b||(b=Math.sign(N));let P=r_(x,0,d).map(p);Math.sign(N)===b?(M=P.length?[P]:null,M&&u.push({poly:M,props:g.properties})):M&&P.length&&M.push(P)}}}}return c}async function Su(i,t,e=fetch,n=[0,0]){let s={lat:i.lat+n[1]/go/Ui,lng:i.lng+n[0]/(go*Math.cos(i.lat*Ui))/Ui},o=(await(await e(i_)).json()).tiles[0],a=s_(s.lng,s.lat,t),l=await Promise.all(a.map(async h=>{let f=await e(o.replace("{z}",h.z).replace("{x}",h.x).replace("{y}",h.y));if(f.status===204||f.status===404)return null;if(!f.ok)throw new Error(`map data: ${f.status}`);return a_(await f.arrayBuffer(),h,i,n)})),c=Object.fromEntries(wu.map(h=>[h,[]]));for(let h of l)if(h)for(let f of wu)c[f].push(...h[f]);return c}var wn=(i,t=2)=>Math.round(i*10**t)/10**t,l_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},ra=i=>{let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i)r<t&&(t=r),r>n&&(n=r),o<e&&(e=o),o>s&&(s=o);return[t,e,n,s]};function c_(i){let t=[];for(let e=0;e<i.length;e++){let n=t.length?t[t.length-1]:i[(e+i.length-1)%i.length],s=i[e],r=i[(e+1)%i.length];Math.hypot(s[0]-n[0],s[1]-n[1])<.12||Hn(s[0],s[1],n[0],n[1],r[0],r[1])<.12&&(s[0]-n[0])*(r[0]-s[0])+(s[1]-n[1])*(r[1]-s[1])>0||t.push(s)}return t}var h_={motorway:["main",16],trunk:["main",14],primary:["main",13],secondary:["main",10],tertiary:["main",8.5],minor:["road",6.5],busway:["road",6.5],raceway:["road",6.5],service:["road",3.8],track:["trail",2.6],path:["trail",1.7]};function Eu(i,t=400,{canopy:e=null}={}){let n=sn(7),s=(_,A=0)=>_[2]>-t-A&&_[0]<t+A&&_[3]>-t-A&&_[1]<t+A,r=_=>_.map(([A,$])=>[wn(A),wn($)]),o=[];for(let _ of i.transportation){if(!_.line||_.props.brunnel==="tunnel")continue;let A=h_[_.props.class];if(!A)continue;let[$,O]=A;_.props.class==="path"&&_.props.subclass==="pedestrian"&&(O=3),_.props.class==="path"&&_.props.subclass==="cycleway"&&(O=2.2);for(let I of Hl(_.line,-t,-t,t,t)){let B=0;for(let k=1;k<I.length;k++)B+=Math.hypot(I[k][0]-I[k-1][0],I[k][1]-I[k-1][1]);B>4&&o.push({k:$,w:O,p:r(I)})}}let a=[],l=[],c=[];for(let _ of i.water)!_.poly||_.props.brunnel==="tunnel"||!s(ra(_.poly[0]))||(_.props.class==="swimming_pool"?l:a).push(_.poly.map(r));for(let _ of i.waterway)if(!(!_.line||_.props.brunnel==="tunnel"))for(let A of Hl(_.line,-t,-t,t,t))c.push({w:_.props.class==="river"?6.4:4.4,p:r(A)});let h=[];for(let _ of i.building){if(!_.poly||_.props.hide_3d)continue;let A=c_(_.poly[0]),$=Math.abs(l_(A));if(A.length<3||$<6)continue;let O=ra(A);if(!s([(O[0]+O[2])/2,(O[1]+O[3])/2,(O[0]+O[2])/2,(O[1]+O[3])/2]))continue;let I=+_.props.render_height;h.push({ring:A,A:$,b:O,h:I&&I!==5?I:0})}let f=h.map((_,A)=>A),u=_=>{for(;f[_]!==_;)f[_]=f[f[_]],_=f[_];return _};{let A=new Map;h.forEach((O,I)=>{for(let B=Math.floor((O.b[0]-1)/40);B<=Math.floor((O.b[2]+1)/40);B++)for(let k=Math.floor((O.b[1]-1)/40);k<=Math.floor((O.b[3]+1)/40);k++){let X=B*100003+k;A.has(X)||A.set(X,[]),A.get(X).push(I)}});let $=(O,I)=>{if(O.b[0]>I.b[2]+.45||I.b[0]>O.b[2]+.45||O.b[1]>I.b[3]+.45||I.b[1]>O.b[3]+.45)return!1;for(let[B,k]of[[O.ring,I.ring],[I.ring,O.ring]])for(let[X,E]of B)for(let et=0;et<k.length;et++){let ht=k[et],at=k[(et+1)%k.length];if(Hn(X,E,ht[0],ht[1],at[0],at[1])<.45)return!0}return!1};for(let O of A.values())for(let I=0;I<O.length;I++)for(let B=I+1;B<O.length;B++){let k=u(O[I]),X=u(O[B]);k!==X&&$(h[O[I]],h[O[B]])&&(f[Math.max(k,X)]=Math.min(k,X))}}let d=new Map;h.forEach((_,A)=>{let $=u(A);d.has($)||d.set($,[]),d.get($).push(_)});let p=[],v=[],g=[],m=0;for(let _ of d.values()){let A=_.map(at=>at.h).filter(Boolean).sort((at,St)=>at-St),$=_.reduce((at,St)=>at+St.A,0),O=_.every(at=>at.A<28),I=$>900||A.length&&A[A.length>>1]>13,B=Math.max(2.4,A.length?A[A.length>>1]:O?2.6:I?9.5:6.4+n()*1.6),k=n(),X=I?null:rs(_.flatMap(at=>at.ring),$),E=!!X&&X.fill>.72&&X.b<9,et=0,ht=0;E&&(et=Math.min(4.2,Math.max(1.2,X.b*.62)),ht=Math.max(2.2,B-et*.55)),_.forEach((at,St)=>{let Et=E||I?null:rs(at.ring,at.A),H=!!Et&&Et.fill>.7&&Et.b<9,Q=E?ht:B,At=m*64+St%64;if(E){let pt=1e9,D=-1e9;for(let[yt,Ut]of at.ring){let ut=(yt-X.c[0])*X.u[0]+(Ut-X.c[1])*X.u[1];ut<pt&&(pt=ut),ut>D&&(D=ut)}if(pt=Math.max(-X.a,pt),D=Math.min(X.a,D),D-pt>1){let yt=(pt+D)/2;Q=ht+(n()-.5)*1.1;let Ut=n()<.8?k:n();v.push({c:[wn(X.c[0]+X.u[0]*yt),wn(X.c[1]+X.u[1]*yt)],u:X.u,a:wn((D-pt)/2),b:X.b,h:wn(Q),r:wn(et*(.9+n()*.25)),t:wn(Ut,3),g:At,row:1})}}if(H){let pt=Math.min(4.2,Math.max(1,Et.b*.62));Q=Math.max(2.2,B-pt*.55),v.push({c:Et.c,u:Et.u,a:Et.a,b:Et.b,h:wn(Q),r:wn(pt),t:wn(k,3),g:At})}let Y=r([...at.ring,at.ring[0]]);p.push({p:Y,h:wn(Q),t:wn((k+n()*.25)%1,3),s:O?1:0,g:At}),!E&&!H&&g.push({p:Y,h:wn(Q),t:wn(k,3),g:m})}),m++}let b=[],M=[];for(let _ of i.landcover)!_.poly||!s(ra(_.poly[0]))||(_.props.class==="wood"?b.push(_.poly.map(r)):_.props.class==="grass"&&M.push({k:"lawn",p:_.poly.map(r)}));for(let _ of i.landuse){if(!_.poly||!s(ra(_.poly[0])))continue;let A=_.props.class==="pitch"||_.props.class==="stadium"?"pitch":_.props.class==="playground"?"play":_.props.class==="cemetery"?"lawn":null;A&&M.push({k:A,p:_.poly.map(r)})}for(let _ of i.park)_.poly&&s(ra(_.poly[0]))&&M.push({k:"lawn",p:_.poly.map(r)});let x=new Qn(t),N=new Qn(t),P=new Qn(t);for(let _ of o)x.stroke(_.p,_.w/2+(_.k==="trail"?.6:2));for(let _ of p)x.fill([_.p]),x.stroke(_.p,3.2),P.stroke(_.p,18);for(let _ of a)x.fill(_),x.stroke(_[0],.8,!0);for(let _ of c)x.stroke(_.p,_.w/2+.8);for(let _ of l)x.fill(_);for(let _ of M)_.k!=="lawn"&&x.fill(_.p);for(let _ of b)N.fill(_);let T=[],C=6.5,w=Math.floor(2*t/C);for(let _=0;_<w;_++)for(let A=0;A<w;A++){let $=-t+(_+.5+(n()-.5)*.9)*C,O=-t+(A+.5+(n()-.5)*.9)*C,I=n(),B=n();if(x.at($,O))continue;let k=N.at($,O);e?e($,O)&&I<.9&&T.push([wn($,1),wn(O,1),wn((k?5.5:4.5)+B*4.5,1),k?0:1]):k?I<.86&&T.push([wn($,1),wn(O,1),wn(5.5+B*4.5,1),0]):I<(P.at($,O)?.17:.06)&&T.push([wn($,1),wn(O,1),wn(4+B*3.5,1),1])}return{half:t,walls:p,roofs:v,flats:g,lines:o,water:a,waterLines:c,pools:l,wood:b,lawns:M,trees:T}}var u_="https://nominatim.openstreetmap.org/search",ip="Search \xA9 OpenStreetMap contributors (Nominatim)",f_="https://s3.amazonaws.com/elevation-tiles-prod/terrarium",ep=6371e3,oa=Math.PI/180;function d_(i){let t=String(i).trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(!t)return null;let e=+t[1],n=+t[2];return Math.abs(e)<=85&&Math.abs(n)<=180?{lat:e,lng:n,name:`${e.toFixed(4)}, ${n.toFixed(4)}`}:null}var np=0;async function sp(i,t=fetch){let e=d_(i);if(e)return e;let n=np+1100-Date.now();n>0&&await new Promise(l=>setTimeout(l,n)),np=Date.now();let s=`${u_}?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,r=await t(s,{headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`search: ${r.status}`);let o=await r.json();if(!o.length)return null;let a=o.find(l=>l.category==="place")||o.find(l=>l.category!=="boundary")||o[0];return{lat:+a.lat,lng:+a.lon,name:p_(a.display_name||i)}}var p_=i=>i.split(",").slice(0,3).map(t=>t.trim()).join(", ");async function rp(i,t,e=fetch,n=8){let o=ep*oa*Math.cos(i.lat*oa),a=ep*oa,l=B=>(B+180)/360*8388608,c=B=>(1-Math.log(Math.tan(B*oa)+1/Math.cos(B*oa))/Math.PI)/2*8388608,h=l(i.lng-t/o),f=l(i.lng+t/o),u=c(i.lat+t/a),d=c(i.lat-t/a),p=Math.floor(h/256),v=Math.floor(f/256),g=Math.floor(u/256),m=Math.floor(d/256),b=(v-p+1)*256,M=(m-g+1)*256,N=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(b,M):Object.assign(document.createElement("canvas"),{width:b,height:M})).getContext("2d",{willReadFrequently:!0}),P=[];for(let B=p;B<=v;B++)for(let k=g;k<=m;k++)P.push((async()=>{let X=await e(`${f_}/15/${B}/${k}.png`,{mode:"cors"});if(!X.ok)throw new Error(`heights: ${X.status}`);let E=await createImageBitmap(await X.blob());N.drawImage(E,(B-p)*256,(k-g)*256)})());try{await Promise.all(P)}catch{return null}let T;try{T=N.getImageData(0,0,b,M).data}catch{return null}let C=(B,k)=>{let X=(Math.min(M-1,Math.max(0,k))*b+Math.min(b-1,Math.max(0,B)))*4;return T[X]*256+T[X+1]+T[X+2]/256-32768},w=Math.floor(2*t/n)+1,_=new Array(w*w);for(let B=0;B<w;B++)for(let k=0;k<w;k++){let X=-t+k*n,E=-t+B*n,et=l(i.lng+X/o)-p*256,ht=c(i.lat+E/a)-g*256,at=Math.floor(et),St=Math.floor(ht),Et=et-at,H=ht-St;_[B*w+k]=(C(at,St)*(1-Et)+C(at+1,St)*Et)*(1-H)+(C(at,St+1)*(1-Et)+C(at+1,St+1)*Et)*H}let A=_.filter(B=>B>-100);if(!A.length)return null;let $=Math.min(...A);for(let B=0;B<_.length;B++)_[B]<$&&(_[B]=$);let O=$,I=.1;return{n:w,step:n,min:Math.round(O*10)/10,q:I,d:_.map(B=>Math.round((B-O)/I))}}var Pu=400,m_=230,Iu=i=>i!=="waste",la={high:{ground:4096,shadow:4096,ratio:2,bloom:!0,trees:"near",rays:!0},mid:{ground:2048,shadow:2048,ratio:1.5,bloom:!0,trees:1,rays:!0},low:{ground:2048,shadow:2048,ratio:1.25,bloom:!1,trees:1,rays:!1}},g_=[{dist:150,pitch:62,ahead:16},{dist:330,pitch:52,ahead:40}],Du=38,Xl=i=>{try{window.webkit.messageHandlers.layr.postMessage(i)}catch{(window.__said||=[]).push(i)}},aa=i=>i*Math.PI/180,Xs=(i,t=1)=>new be(i).multiplyScalar(t),In,Zi,Wl,gi,Fi,dr,Vl,Ws=null,Yn=null,Pn=null,Lu=[0,0],Uu=!1,Nu=!1,fr=null,op="",pr=0,Fu=!1,Qe={x:0,y:0,h:0,dist:150,pitch:62,ahead:16,top:0,set:!1},xi={pins:new Map,rings:new Map,lines:new Map},xo=new Map,Bi,Ni,$i;function up(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,Vl.ratio);if(In.setPixelRatio(e),In.setSize(i,t),Zi&&(Zi.setPixelRatio(e),Zi.setSize(i,t)),Ws){let n=In.getDrawingBufferSize(new Jt);Ws.setSize(n.x,n.y)}Fi.aspect=i/t,Fi.updateProjectionMatrix(),pr=performance.now()+500}function Bu(i){dr=i,Vl=la[i],Zi=null,Ws&&(Ws.dispose(),Ws=null),Yn&&Iu(Yn.theme)?Ws=new Fl(In,{samples:i==="low"?0:2,rays:Vl.rays}):Vl.bloom&&(Zi=new Rl(In,new En(4,4,{type:jn,samples:4})),Zi.addPass(new Cl(gi,Fi)),Wl=new oo(new Jt(256,256),Pn?Pn.theme.bloom:.5,.7,.9),Zi.addPass(Wl),Zi.addPass(new Pl),Zi.addPass(new ro({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.9, 0.3, length(d * vec2(0.9, 1.0)));
          c.rgb *= mix(0.8, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.02; gl_FragColor = c; }`}))),up(),Xl({t:"tier",tier:i})}function x_(){In||(In=new sl({canvas:document.getElementById("world"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__keep}),In.info.autoReset=!1,In.shadowMap.enabled=!0,In.shadowMap.type=Zh,In.shadowMap.autoUpdate=!1,In.toneMapping=eo,gi=new ks,Fi=new si(Du,1,2,6e3),Bi=new yn,gi.add(Bi),In.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),fp("The graphics were taken away.")}),addEventListener("resize",up),requestAnimationFrame(vp))}function fp(i){Nu||(Nu=!0,Xl({t:"failed",why:String(i)}))}var v_=["ash","mud","cracked","asphalt","stained","rust"],ap=null,lp=null,dp=!1;function y_(){let i={};return Promise.all(v_.map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{i[t]=n,e()},n.onerror=()=>e(),n.src=`${t}.jpg`}))).then(()=>i)}function __(i,t){let n=Math.PI/180,s={lat:i.lat+t[1]/6371e3/n,lng:i.lng+t[0]/(6371e3*Math.cos(i.lat*n))/n};return rp(s,Pu).catch(()=>null)}async function Tu(i){Uu=!0;let t=performance.now();try{let e=Yn.scene;if(!e){let[o,a]=await Promise.all([Su(Yn.origin,Pu,fetch,i),Iu(Yn.theme)?__(Yn.origin,i):null]);e=Eu(o,Pu),a&&(e.height=a)}let n=Iu(Yn.theme);n?lp||=await Yd():ap||=await y_();let s=performance.now(),r=null;for(let o of Object.keys(la).slice(Object.keys(la).indexOf(dr)))try{let a=la[o];if(n){let l=Zd(e,{art:lp,tier:"phone",groundSize:a.ground,shadowSize:a.shadow,sunAzimuth:235,centre:[0,0]});r={root:l.root,fog:l.fog,town:l,theme:{fog:Li.fog,exposure:1,bloom:0}}}else r=Nd(e,"apocalypse",{groundSize:a.ground,shadowSize:a.shadow,treeDetail:a.trees,chunk:130,art:ap});o!==dr&&Bu(o);break}catch(a){if(o==="low")throw a}if(Pn&&(gi.remove(Pn.root),na(Pn.root)),Pn=r,Lu=i,Pn.root.position.set(i[0],0,-i[1]),gi.add(Pn.root),gi.fog=Pn.fog,gi.background=new be(Pn.theme.fog),In.toneMappingExposure=Pn.theme.exposure,In.toneMapping=n?Ci:eo,n){let o=new Jr(In);gi.environment&&gi.environment.dispose(),gi.environment=o.fromEquirectangular(Pn.town.sky).texture,gi.environmentIntensity=Li.envPower,o.dispose(),Pn.town.trees.bake(In)}else gi.environment=null;Wl&&(Wl.strength=Pn.theme.bloom),In.shadowMap.needsUpdate=!0,pr=performance.now()+1500,Xl({t:"ready",fetch:Math.round(s-t),build:Math.round(performance.now()-s),houses:e.walls.length,trees:e.trees.length,tier:dr,credit:`${tp} \xB7 Heights: Mapzen / USGS${dp?` \xB7 ${ip}`:""}`})}catch(e){Pn||fp(e&&e.message?e.message:e)}Uu=!1}function pp(){let i=document.createElement("canvas");i.width=4,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,128,0,0);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.12,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,4,128);let n=new fi(i);return n.colorSpace=Mn,n}var mp;function gp(i,t,e,n,s=1){let r=[],o=[],a=[],l=n?i.length:i.length-1;for(let h=0;h<l;h++){let f=i[h],u=i[(h+1)%i.length],d=r.length/3;r.push(f[0],0,-f[1],u[0],0,-u[1],u[0],t,-u[1],f[0],t,-f[1]),o.push(0,0,1,0,1,1,0,1),a.push(d,d+1,d+2,d,d+2,d+3)}let c=new je;return c.setAttribute("position",new Se(r,3)),c.setAttribute("uv",new Se(o,2)),c.setIndex(a),new Xe(c,new Un({map:mp||=pp(),color:Xs(e,1.6*s),transparent:!0,blending:Ns,side:fn,depthWrite:!1,toneMapped:!1,fog:!1}))}function Gl(i,t,e,n,s=1){let r=[],o=[],a=n?i.length:i.length-1;for(let h=0;h<a;h++){let f=i[h],u=i[(h+1)%i.length],d=Math.hypot(u[0]-f[0],u[1]-f[1])||1,p=-(u[1]-f[1])/d*t/2,v=(u[0]-f[0])/d*t/2,g=r.length/3;r.push(f[0]-p,0,-(f[1]-v),f[0]+p,0,-(f[1]+v),u[0]+p,0,-(u[1]+v),u[0]-p,0,-(u[1]-v)),o.push(g,g+1,g+2,g,g+2,g+3)}let l=new je;l.setAttribute("position",new Se(r,3)),l.setIndex(o);let c=new Xe(l,new Un({color:Xs(e,1.5),transparent:!0,opacity:s,side:fn,depthWrite:!1,toneMapped:!1}));return c.position.y=.3,c}function M_(){$i&&(Bi.remove($i),na($i)),$i=new yn;let i=Yn.field;if(i&&i.boundary&&i.boundary.length>2){(i.lands||[]).forEach((e,n)=>{let s=new Ii(e.map(([a,l])=>new Jt(a,l))),r=new Ms(s);r.rotateX(-Math.PI/2);let o=new Xe(r,new Un({color:Xs(i.colors[n]??16777215,.7),transparent:!0,opacity:.045,depthWrite:!1}));o.position.y=.14,$i.add(o,Gl(e,.45,i.colors[n]??16777215,!0,.4))});let t=Gl(i.boundary,4,i.edge??15779434,!0);$i.userData.wide=t,$i.add(gp(i.boundary,9,i.edge??15779434,!0),Gl(i.boundary,.7,i.edge??15779434,!0),t)}Bi.add($i)}function b_(){let i=new yn,t=new Ii;t.moveTo(0,1.25),t.lineTo(.85,-.9),t.lineTo(0,-.42),t.lineTo(-.85,-.9),t.closePath();let e=new Xe(new ml(t,{depth:.28,bevelEnabled:!1}),new Un({color:16777215,toneMapped:!1,transparent:!0}));e.rotation.x=-Math.PI/2,e.position.y=1.4;let n=new Xe(new ar(2.05,2.3,64),new Un({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:fn}));n.rotation.x=-Math.PI/2,n.position.y=.35;let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,0.55)"),o.addColorStop(.5,"rgba(255,255,255,0.16)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new Xe(new zs(5,48),new Un({map:new fi(s),transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ns}));return a.rotation.x=-Math.PI/2,a.position.y=.3,i.add(a,n,e),i.userData={arrow:e,halo:n,pool:a},i.visible=!1,i}function w_(i,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),s="#"+new be(i).getHexString();if(t==="ping"){let o=n.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,s),o.addColorStop(.25,s),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,96,96)}else n.translate(48,48),n.rotate(Math.PI/4),n.fillStyle="rgba(10,9,8,0.85)",n.fillRect(-30,-30,60,60),n.strokeStyle=s,n.lineWidth=5,n.strokeRect(-30,-30,60,60),n.fillStyle=s,n.fillRect(-9,-9,18,18);let r=new fi(e);return r.colorSpace=Mn,r}function S_(){let i=new di(.1,.32,1,10,1,!0);return i.translate(0,.5,0),i}var E_;function cp(i){let t=new Set;for(let e of i){t.add(e.id);let n=xi.pins.get(e.id);if(!n){let r=new ol(new Yo({depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1,transparent:!0}));r.renderOrder=10;let o=new Xe(E_||=S_(),new Un({map:mp||=pp(),transparent:!0,blending:Ns,depthWrite:!1,toneMapped:!1,side:fn,fog:!1}));n={group:new yn,sprite:r,beam:o,art:null},n.group.add(o,r),Bi.add(n.group),xi.pins.set(e.id,n)}n.group.position.set(e.x,0,-e.y);let s=xo.has(e.art)?e.art:`plain:${e.kind}:${e.tint}`;n.art!==s&&(xo.has(s)||xo.set(s,{tex:w_(e.tint,e.kind),w:e.kind==="ping"?26:e.size,h:e.kind==="ping"?26:e.size,plain:!0}),n.art=s,n.sprite.material.map=xo.get(s).tex,n.sprite.material.needsUpdate=!0),n.pin=e,n.sprite.material.opacity=e.faded?.45:1,n.beam.material.color.copy(Xs(e.tint,e.faded?.5:1.3)),n.beam.visible=e.kind!=="ping",n.sprite.center.set(.5,e.kind==="ping"?.5:0)}for(let[e,n]of xi.pins)t.has(e)||(Bi.remove(n.group),n.sprite.material.dispose(),n.beam.material.dispose(),xi.pins.delete(e))}var T_,A_;function R_(i){let t=new Set;for(let e of i){t.add(e.id);let n=xi.rings.get(e.id);if(!n){let s=new Xe(T_||=new zs(1,64),new Un({transparent:!0,depthWrite:!1,toneMapped:!1,side:fn})),r=new Xe(A_||=new ar(.955,1,96),new Un({transparent:!0,depthWrite:!1,toneMapped:!1,side:fn}));n=new yn,n.add(s,r),n.rotation.x=-Math.PI/2,n.userData={disc:s,rim:r},Bi.add(n),xi.rings.set(e.id,n)}n.position.set(e.x,.22,-e.y),n.scale.setScalar(e.r),n.userData.disc.material.color.copy(Xs(e.tint)),n.userData.disc.material.opacity=e.fill,n.userData.rim.material.color.copy(Xs(e.tint,1.5)),n.userData.rim.material.opacity=.9}for(let[e,n]of xi.rings)t.has(e)||(Bi.remove(n),n.userData.disc.material.dispose(),n.userData.rim.material.dispose(),xi.rings.delete(e))}function C_(i){let t=new Set;for(let e of i){let n=e.id+JSON.stringify(e.pts)+e.tint;t.add(e.id);let s=xi.lines.get(e.id);if(s&&s.key===n)continue;s&&(Bi.remove(s.group),na(s.group));let r=new yn;r.add(Gl(e.pts,Math.max(.35,e.w*.16),e.tint,!1,.9)),e.tall&&r.add(gp(e.pts,2.4,e.tint,!1,1.4)),Bi.add(r),xi.lines.set(e.id,{key:n,group:r})}for(let[e,n]of xi.lines)t.has(e)||(Bi.remove(n.group),na(n.group),xi.lines.delete(e))}var Au=0,Ru=0,Cu=0,hp=0,xp=0;function vp(i){requestAnimationFrame(vp);let t=Math.min(.1,(i-Au)/1e3);if(i-hp<30||Fu||!Pn||!fr){(Fu||!Pn||!fr)&&(Au=i);return}Au=i;let e=fr.me,n=fr.zoom|0,s=n===2&&Yn.field?1:0,r=g_[Math.min(n,1)],o=Qe.set?1-Math.exp(-t*5):1,a=Qe.set?1-Math.exp(-t*3.2):1,l=s?0:e.x,c=s?0:e.y,f=(((s?0:e.h)-Qe.h)%360+540)%360-180,u=Qe.x+Qe.y+Qe.h+Qe.dist+Qe.pitch;Qe.x+=(l-Qe.x)*o,Qe.y+=(c-Qe.y)*o,Qe.h+=f*o;let p=(Yn.field?Yn.field.radius*2.7:300)/(2*Math.tan(aa(Du)/2)*Math.min(1,Fi.aspect));if(Qe.dist+=((s?p:r.dist)-Qe.dist)*a,Qe.pitch+=((s?.5:r.pitch)-Qe.pitch)*a,Qe.ahead+=((s?0:r.ahead)-Qe.ahead)*a,Qe.set=!0,Math.abs(Qe.x+Qe.y+Qe.h+Qe.dist+Qe.pitch-u)>.002&&(pr=Math.max(pr,i+250)),i>pr&&!window.__keep)return;hp=i;let v=aa(Qe.h),g=Math.sin(v),m=-Math.cos(v),b=aa(Qe.pitch),M=Qe.x+g*Qe.ahead,x=-Qe.y+m*Qe.ahead;Fi.position.set(M-g*Qe.dist*Math.sin(b),Qe.dist*Math.cos(b),x-m*Qe.dist*Math.sin(b)),Fi.up.set(g,0,m),Fi.lookAt(M,0,x),$i&&$i.userData.wide&&($i.userData.wide.visible=Qe.dist>420);let N=Qe.dist/150;if(Ni.visible=!!e.show,e.show){Ni.position.set(e.x,0,-e.y),Ni.rotation.y=-aa(e.h),Ni.scale.setScalar(Math.max(1.5,N*1.5));let T=Xs(e.tint,1.9);Ni.userData.arrow.material.color.copy(T),Ni.userData.halo.material.color.copy(T),Ni.userData.pool.material.color.copy(Xs(e.tint)),Ni.userData.arrow.material.opacity=e.faded?.4:1,Ni.userData.halo.material.opacity=e.faded?.3:.8}let P=2*Math.tan(aa(Du)/2)/innerHeight;for(let T of xi.pins.values()){let C=xo.get(T.art),w=T.pin.kind==="ping"?1.5:7*N;T.sprite.position.y=w,T.sprite.scale.set(C.w*P,C.h*P,1),T.beam.scale.set(N,w,N)}if(In.info.reset(),xp++,Pn.town){let T=Pn.town,C=Fi.clone();C.position.x-=Pn.root.position.x,C.position.z-=Pn.root.position.z,C.updateMatrixWorld(),T.update(C)&&(In.shadowMap.needsUpdate=!0),Ws.aim(Fi,T.sunDir),Ws.render(gi,Fi)}else Zi?Zi.render():In.render(gi,Fi);Cu++,t>.055&&Ru++,Cu>=90&&(Ru>55&&dr!=="low"&&!window.__keep&&Bu(dr==="high"?"mid":"low"),Cu=Ru=0)}window.LayrWorld={async goTo(i){return!Yn||!i||!isFinite(i.lat)||!isFinite(i.lng)?null:(Yn={...Yn,origin:{lat:+i.lat,lng:+i.lng},scene:null},await Tu([0,0]),i)},async goToAddress(i){dp=!0;let t=await sp(i);return t?this.goTo(t):null},start(i){Yn=i,Nu=!1,x_(),Ni||(Ni=b_(),Bi.add(Ni)),Bu(la[i.tier]?i.tier:"mid"),M_(),Tu(i.centre||[0,0])},update(i){if(!Yn)return;let t=JSON.stringify(i);t!==op&&(op=t,fr=i,Fu=!!i.hidden,cp(i.pins||[]),R_(i.rings||[]),C_(i.lines||[]),pr=performance.now()+400,!Yn.scene&&Pn&&!Uu&&Math.hypot(i.me.x-Lu[0],i.me.y-Lu[1])>m_&&Tu([i.me.x,i.me.y]))},stats(){let i=In.info;return{triangles:i.render.triangles,calls:i.render.calls,textures:i.memory.textures,geometries:i.memory.geometries,tier:dr,frames:xp}},art(i,t,e,n){new vl().load(t,s=>{s.colorSpace=Mn,xo.set(i,{tex:s,w:e,h:n});for(let r of xi.pins.values())r.pin.art===i&&(r.art=null);fr&&cp(fr.pins||[]),pr=performance.now()+400})}};Xl({t:"loaded"});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
