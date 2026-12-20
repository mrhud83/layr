(()=>{var Sp=0,Vu=1,Ep=2;var id=1,Zh=2,fs=3,Us=0,ui=1,dn=2,ts=0,kr=1,Ns=2,Gu=3,Wu=4,Tp=5,tr=100,Ap=101,Rp=102,Cp=103,Pp=104,Ip=200,Dp=201,Lp=202,Up=203,Tc=204,Ac=205,Np=206,Fp=207,Bp=208,Op=209,kp=210,zp=211,Hp=212,Vp=213,Gp=214,Rc=0,Cc=1,Pc=2,Gr=3,Ic=4,Dc=5,Lc=6,Uc=7,sd=0,Wp=1,Xp=2,Ri=0,Jh=1,Kh=2,jh=3,io=4,qp=5,Qh=6,tu=7;var rd=300,Wr=301,Xr=302,Ho=303,Nc=304,bl=306,Fs=1e3,nr=1001,Fc=1002,bi=1003,Yp=1004;var ga=1005;var Ai=1006,Yl=1007;var ds=1008;var gs=1009,od=1010,ad=1011,Vo=1012,eu=1013,ir=1014,Qi=1015,ei=1016,nu=1017,iu=1018,qr=1020,ld=35902,cd=1021,hd=1022,Vi=1023,ud=1024,fd=1025,zr=1026,Yr=1027,su=1028,ru=1029,dd=1030,ou=1031;var au=1033,qa=33776,Ya=33777,$a=33778,Za=33779,Bc=35840,Oc=35841,kc=35842,zc=35843,Hc=36196,Vc=37492,Gc=37496,Wc=37808,Xc=37809,qc=37810,Yc=37811,$c=37812,Zc=37813,Jc=37814,Kc=37815,jc=37816,Qc=37817,th=37818,eh=37819,nh=37820,ih=37821,Ja=36492,sh=36494,rh=36495,pd=36283,oh=36284,ah=36285,lh=36286;var Ka=2300,ch=2301,$l=2302,Xu=2400,qu=2401,Yu=2402;var $p=3200,lu=3201;var md=0,Zp=1,Is="",wn="srgb",so="srgb-linear",wl="linear",hn="srgb";var vr=7680;var $u=519,Jp=512,Kp=513,jp=514,gd=515,Qp=516,t0=517,e0=518,n0=519,hh=35044;var Zu="300 es",ps=2e3,ja=2001,Bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ju=1234567,Fo=Math.PI/180,Go=180/Math.PI;function es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]+"-"+Qn[t&255]+Qn[t>>8&255]+"-"+Qn[t>>16&15|64]+Qn[t>>24&255]+"-"+Qn[e&63|128]+Qn[e>>8&255]+"-"+Qn[e>>16&255]+Qn[e>>24&255]+Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]).toLowerCase()}function qn(i,t,e){return Math.max(t,Math.min(e,i))}function cu(i,t){return(i%t+t)%t}function i0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function s0(i,t,e){return i!==t?(e-i)/(t-i):0}function Bo(i,t,e){return(1-e)*i+e*t}function r0(i,t,e,n){return Bo(i,t,1-Math.exp(-e*n))}function o0(i,t=1){return t-Math.abs(cu(i,t*2)-t)}function a0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function l0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function c0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function h0(i,t){return i+Math.random()*(t-i)}function u0(i){return i*(.5-Math.random())}function f0(i){i!==void 0&&(Ju=i);let t=Ju+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function d0(i){return i*Fo}function p0(i){return i*Go}function m0(i){return(i&i-1)===0&&i!==0}function g0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function x0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function v0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xd={DEG2RAD:Fo,RAD2DEG:Go,generateUUID:es,clamp:qn,euclideanModulo:cu,mapLinear:i0,inverseLerp:s0,lerp:Bo,damp:r0,pingpong:o0,smoothstep:a0,smootherstep:l0,randInt:c0,randFloat:h0,randFloatSpread:u0,seededRandom:f0,degToRad:d0,radToDeg:p0,isPowerOfTwo:m0,ceilPowerOfTwo:g0,floorPowerOfTwo:x0,setQuaternionFromProperEuler:v0,normalize:fn,denormalize:Hi},Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],y=s[0],g=s[3],m=s[6],b=s[1],M=s[4],v=s[7],N=s[2],T=s[5],A=s[8];return r[0]=o*y+a*b+l*N,r[3]=o*g+a*M+l*T,r[6]=o*m+a*v+l*A,r[1]=c*y+h*b+f*N,r[4]=c*g+h*M+f*T,r[7]=c*m+h*v+f*A,r[2]=u*y+d*b+p*N,r[5]=u*g+d*M+p*T,r[8]=u*m+d*v+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new qe;function vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function y0(){let i=Wo("canvas");return i.style.display="block",i}var Ku={};function Uo(i){i in Ku||(Ku[i]=!0,console.warn(i))}function _0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function M0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function b0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var nn={enabled:!0,workingColorSpace:so,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===hn&&(i.r=ms(i.r),i.g=ms(i.g),i.b=ms(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===hn&&(i.r=Hr(i.r),i.g=Hr(i.g),i.b=Hr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Is?wl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ju=[.64,.33,.3,.6,.15,.06],Qu=[.2126,.7152,.0722],tf=[.3127,.329],ef=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nn.define({[so]:{primaries:ju,whitePoint:tf,transfer:wl,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:Qu,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:ju,whitePoint:tf,transfer:hn,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:Qu,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}});var yr,uh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{yr===void 0&&(yr=Wo("canvas")),yr.width=t.width,yr.height=t.height;let n=yr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=yr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},w0=0,Qa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jl(s[o].image)):r.push(Jl(s[o]))}else r=Jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var S0=0,zn=class i extends Bs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=nr,s=nr,r=Ai,o=ds,a=Vi,l=gs,c=i.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=es(),this.name="",this.source=new Qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case Fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case Fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=rd;zn.DEFAULT_ANISOTROPY=1;var Sn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,N=(m+1)/2,T=(h+u)/4,A=(f+y)/4,P=(p+g)/4;return M>v&&M>N?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=A/n):v>N?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=P/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=A/r,s=P/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fh=class extends Bs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Sn(0,0,t,e),this.scissorTest=!1,this.viewport=new Sn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new zn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends fh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},tl=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dh=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=y;return}if(f!==y||l!==u||c!==d||h!==p){let g=1-a,m=l*u+c*d+h*p+f*y,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let N=Math.sqrt(M),T=Math.atan2(N,m*b);g=Math.sin(g*T)/N,a=Math.sin(a*T)/N}let v=a*b;if(l=l*g+u*v,c=c*g+d*v,h=h*g+p*v,f=f*g+y*v,g===1-a){let N=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=N,c*=N,h*=N,f*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ht=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new ht,sf=new ns,xs=class{constructor(t=new ht(1/0,1/0,1/0),e=new ht(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Eo),va.subVectors(this.max,Eo),_r.subVectors(t.a,Eo),Mr.subVectors(t.b,Eo),br.subVectors(t.c,Eo),Es.subVectors(Mr,_r),Ts.subVectors(br,Mr),Ys.subVectors(_r,br);let e=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-Ys.z,Ys.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,Ys.z,0,-Ys.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-Ys.y,Ys.x,0];return!jl(e,_r,Mr,br,va)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,_r,Mr,br,va))?!1:(ya.crossVectors(Es,Ts),e=[ya.x,ya.y,ya.z],jl(e,_r,Mr,br,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},as=[new ht,new ht,new ht,new ht,new ht,new ht,new ht,new ht],Bi=new ht,xa=new xs,_r=new ht,Mr=new ht,br=new ht,Es=new ht,Ts=new ht,Ys=new ht,Eo=new ht,va=new ht,ya=new ht,$s=new ht;function jl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),h=n.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var E0=new xs,To=new ht,Ql=new ht,vs=class{constructor(t=new ht,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):E0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;To.subVectors(t,this.center);let e=To.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(To,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(To.copy(t.center).add(Ql)),this.expandByPoint(To.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ls=new ht,tc=new ht,_a=new ht,As=new ht,ec=new ht,Ma=new ht,nc=new ht,el=class{constructor(t=new ht,e=new ht(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tc.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),As.copy(this.origin).sub(tc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_a),a=As.dot(this.direction),l=-As.dot(_a),c=As.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tc).addScaledVector(_a,u),d}intersectSphere(t,e){ls.subVectors(t.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,n,s,r){ec.subVectors(e,t),Ma.subVectors(n,t),nc.crossVectors(ec,Ma);let o=this.direction.dot(nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,t);let l=a*this.direction.dot(Ma.crossVectors(As,Ma));if(l<0)return null;let c=a*this.direction.dot(ec.cross(As));if(c<0||l+c>o)return null;let h=-a*As.dot(nc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),o=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,y=c*f;e[0]=u+y*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(T0,t,A0)}lookAt(t,e,n){let s=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Rs.crossVectors(n,_i),Rs.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Rs.crossVectors(n,_i)),Rs.normalize(),ba.crossVectors(_i,Rs),s[0]=Rs.x,s[4]=ba.x,s[8]=_i.x,s[1]=Rs.y,s[5]=ba.y,s[9]=_i.y,s[2]=Rs.z,s[6]=ba.z,s[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],y=n[6],g=n[10],m=n[14],b=n[3],M=n[7],v=n[11],N=n[15],T=s[0],A=s[4],P=s[8],w=s[12],_=s[1],R=s[5],$=s[9],F=s[13],J=s[2],G=s[6],D=s[10],j=s[14],E=s[3],Z=s[7],tt=s[11],et=s[15];return r[0]=o*T+a*_+l*J+c*E,r[4]=o*A+a*R+l*G+c*Z,r[8]=o*P+a*$+l*D+c*tt,r[12]=o*w+a*F+l*j+c*et,r[1]=h*T+f*_+u*J+d*E,r[5]=h*A+f*R+u*G+d*Z,r[9]=h*P+f*$+u*D+d*tt,r[13]=h*w+f*F+u*j+d*et,r[2]=p*T+y*_+g*J+m*E,r[6]=p*A+y*R+g*G+m*Z,r[10]=p*P+y*$+g*D+m*tt,r[14]=p*w+y*F+g*j+m*et,r[3]=b*T+M*_+v*J+N*E,r[7]=b*A+M*R+v*G+N*Z,r[11]=b*P+M*$+v*D+N*tt,r[15]=b*w+M*F+v*j+N*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],y=t[7],g=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+y*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],y=t[13],g=t[14],m=t[15],b=f*g*c-y*u*c+y*l*d-a*g*d-f*l*m+a*u*m,M=p*u*c-h*g*c-p*l*d+o*g*d+h*l*m-o*u*m,v=h*y*c-p*f*c+p*a*d-o*y*d-h*a*m+o*f*m,N=p*f*l-h*y*l-p*a*u+o*y*u+h*a*g-o*f*g,T=e*b+n*M+s*v+r*N;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=b*A,t[1]=(y*u*r-f*g*r-y*s*d+n*g*d+f*s*m-n*u*m)*A,t[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*m+n*l*m)*A,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*A,t[4]=M*A,t[5]=(h*g*r-p*u*r+p*s*d-e*g*d-h*s*m+e*u*m)*A,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*A,t[8]=v*A,t[9]=(p*f*r-h*y*r-p*n*d+e*y*d+h*n*m-e*f*m)*A,t[10]=(o*y*r-p*a*r+p*n*c-e*y*c-o*n*m+e*a*m)*A,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*A,t[12]=N*A,t[13]=(h*y*s-p*f*s+p*n*u-e*y*u-h*n*g+e*f*g)*A,t[14]=(p*a*s-o*y*s-p*n*l+e*y*l+o*n*g-e*a*g)*A,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,y=o*h,g=o*f,m=a*f,b=l*c,M=l*h,v=l*f,N=n.x,T=n.y,A=n.z;return s[0]=(1-(y+m))*N,s[1]=(d+v)*N,s[2]=(p-M)*N,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(u+m))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(p+M)*A,s[9]=(g-b)*A,s[10]=(1-(u+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Oi.copy(this);let c=1/r,h=1/o,f=1/a;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=f,Oi.elements[9]*=f,Oi.elements[10]*=f,e.setFromRotationMatrix(Oi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ps){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,p;if(a===ps)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ja)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ps){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,d=(n+s)*h,p,y;if(a===ps)p=(o+r)*f,y=-2*f;else if(a===ja)p=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wr=new ht,Oi=new Ke,T0=new ht(0,0,0),A0=new ht(1,1,1),Rs=new ht,ba=new ht,_i=new ht,rf=new Ke,of=new ns,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},R0=0,af=new ht,Sr=new ns,cs=new Ke,wa=new ht,Ao=new ht,C0=new ht,P0=new ns,lf=new ht(1,0,0),cf=new ht(0,1,0),hf=new ht(0,0,1),uf={type:"added"},I0={type:"removed"},Er={type:"childadded",child:null},ic={type:"childremoved",child:null},Rn=class i extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ht,e=new is,n=new ns,s=new ht(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new qe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(lf,t)}rotateY(t){return this.rotateOnAxis(cf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lf,t)}translateY(t){return this.translateOnAxis(cf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Ao,wa,this.up):cs.lookAt(wa,Ao,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(cs),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),Er.child=t,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I0),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,C0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,P0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Rn.DEFAULT_UP=new ht(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new ht,hs=new ht,sc=new ht,us=new ht,Tr=new ht,Ar=new ht,ff=new ht,rc=new ht,oc=new ht,ac=new ht,lc=new Sn,cc=new Sn,hc=new Sn,Ds=class i{constructor(t=new ht,e=new ht,n=new ht){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ki.subVectors(s,e),hs.subVectors(n,e),sc.subVectors(t,e);let o=ki.dot(ki),a=ki.dot(hs),l=ki.dot(sc),c=hs.dot(hs),h=hs.dot(sc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(o,us.y),l.addScaledVector(a,us.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,n),hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(lc,r.x),o.addScaledVector(cc,r.y),o.addScaledVector(hc,r.z),o}static isFrontFacing(t,e,n,s){return ki.subVectors(n,e),hs.subVectors(t,e),ki.cross(hs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),ki.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Tr.subVectors(s,n),Ar.subVectors(r,n),rc.subVectors(t,n);let l=Tr.dot(rc),c=Ar.dot(rc);if(l<=0&&c<=0)return e.copy(n);oc.subVectors(t,s);let h=Tr.dot(oc),f=Ar.dot(oc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Tr,o);ac.subVectors(t,r);let d=Tr.dot(ac),p=Ar.dot(ac);if(p>=0&&d<=p)return e.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ar,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return ff.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(ff,a);let m=1/(g+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(Tr,o).addScaledVector(Ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,nn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=nn.workingColorSpace){return this.r=t,this.g=e,this.b=n,nn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=nn.workingColorSpace){if(t=cu(t,1),e=qn(e,0,1),n=qn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uc(o,r,t+1/3),this.g=uc(o,r,t),this.b=uc(o,r,t-1/3)}return nn.toWorkingColorSpace(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return nn.fromWorkingColorSpace(ti.copy(this),t),Math.round(qn(ti.r*255,0,255))*65536+Math.round(qn(ti.g*255,0,255))*256+Math.round(qn(ti.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=nn.workingColorSpace){nn.fromWorkingColorSpace(ti.copy(this),e);let n=ti.r,s=ti.g,r=ti.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=nn.workingColorSpace){return nn.fromWorkingColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=wn){nn.fromWorkingColorSpace(ti.copy(this),t);let e=ti.r,n=ti.g,s=ti.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(Sa);let n=Bo(Cs.h,Sa.h,e),s=Bo(Cs.s,Sa.s,e),r=Bo(Cs.l,Sa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new be;be.NAMES=yd;var D0=0,Os=class extends Bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=es(),this.name="",this.blending=kr,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==kr&&(n.blending=this.blending),this.side!==Us&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ac&&(n.blendDst=this.blendDst),this.blendEquation!==tr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fn=class extends Os{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Nn=new ht,Ea=new Kt,pn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hh,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix3(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hh&&(t.usage=this.usage),t}};var $r=class extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},L0=0,Ti=new Ke,fc=new Rn,Rr=new ht,Mi=new xs,Ro=new xs,Wn=new ht,je=class i extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?Zr:$r)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,n){return Ti.makeTranslation(t,e,n),this.applyMatrix4(Ti),this}scale(t,e,n){return Ti.makeScale(t,e,n),this.applyMatrix4(Ti),this}lookAt(t){return fc.lookAt(t),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ht(-1/0,-1/0,-1/0),new ht(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Wn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Wn),Wn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Wn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ht,1/0);return}if(t){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Wn.addVectors(Mi.min,Ro.min),Mi.expandByPoint(Wn),Wn.addVectors(Mi.max,Ro.max),Mi.expandByPoint(Wn)):(Mi.expandByPoint(Ro.min),Mi.expandByPoint(Ro.max))}Mi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wn.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(t,c),Wn.add(Rr)),s=Math.max(s,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new ht,l[P]=new ht;let c=new ht,h=new ht,f=new ht,u=new Kt,d=new Kt,p=new Kt,y=new ht,g=new ht;function m(P,w,_){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,_),u.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,_),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[P].add(y),a[w].add(y),a[_].add(y),l[P].add(g),l[w].add(g),l[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,w=b.length;P<w;++P){let _=b[P],R=_.start,$=_.count;for(let F=R,J=R+$;F<J;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new ht,v=new ht,N=new ht,T=new ht;function A(P){N.fromBufferAttribute(s,P),T.copy(N);let w=a[P];M.copy(w),M.sub(N.multiplyScalar(N.dot(w))).normalize(),v.crossVectors(T,w);let R=v.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,R)}for(let P=0,w=b.length;P<w;++P){let _=b[P],R=_.start,$=_.count;for(let F=R,J=R+$;F<J;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new ht,r=new ht,o=new ht,a=new ht,l=new ht,c=new ht,h=new ht,f=new ht;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wn.fromBufferAttribute(t,e),Wn.normalize(),t.setXYZ(e,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new pn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},df=new Ke,Zs=new el,Ta=new vs,pf=new ht,Aa=new ht,Ra=new ht,Ca=new ht,dc=new ht,Pa=new ht,mf=new ht,Ia=new ht,We=class extends Rn{constructor(t=new je,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(dc.fromBufferAttribute(f,t),o?Pa.addScaledVector(dc,h):Pa.addScaledVector(dc.sub(e),h))}e.add(Pa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(Ta.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Ta,pf)===null||Zs.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(df.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(df),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,N=M;v<N;v+=3){let T=a.getX(v),A=a.getX(v+1),P=a.getX(v+2);s=Da(this,m,t,n,c,h,f,T,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let b=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=Da(this,o,t,n,c,h,f,b,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,N=M;v<N;v+=3){let T=v,A=v+1,P=v+2;s=Da(this,m,t,n,c,h,f,T,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let b=g,M=g+1,v=g+2;s=Da(this,o,t,n,c,h,f,b,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function U0(i,t,e,n,s,r,o,a){let l;if(t.side===ui?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Us,a),l===null)return null;Ia.copy(a),Ia.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ia);return c<e.near||c>e.far?null:{distance:c,point:Ia.clone(),object:i}}function Da(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Aa),i.getVertexPosition(l,Ra),i.getVertexPosition(c,Ca);let h=U0(i,t,e,n,Aa,Ra,Ca,mf);if(h){let f=new ht;Ds.getBarycoord(mf,Aa,Ra,Ca,f),s&&(h.uv=Ds.getInterpolatedAttribute(s,a,l,c,f,new Kt)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,a,l,c,f,new Kt)),o&&(h.normal=Ds.getInterpolatedAttribute(o,a,l,c,f,new ht),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new ht,materialIndex:0};Ds.getNormal(Aa,Ra,Ca,u.normal),h.face=u,h.barycoord=f}return h}var Cn=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(f,2));function p(y,g,m,b,M,v,N,T,A,P,w){let _=v/A,R=N/P,$=v/2,F=N/2,J=T/2,G=A+1,D=P+1,j=0,E=0,Z=new ht;for(let tt=0;tt<D;tt++){let et=tt*R-F;for(let St=0;St<G;St++){let Ct=St*_-$;Z[y]=Ct*b,Z[g]=et*M,Z[m]=J,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[g]=0,Z[m]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(St/A),f.push(1-tt/P),j+=1}}for(let tt=0;tt<P;tt++)for(let et=0;et<A;et++){let St=u+et+G*tt,Ct=u+et+G*(tt+1),k=u+(et+1)+G*(tt+1),Y=u+(et+1)+G*tt;l.push(St,Ct,Y),l.push(Ct,k,Y),E+=6}a.addGroup(d,E,w),d+=E,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Jr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function oi(i){let t={};for(let e=0;e<i.length;e++){let n=Jr(i[e]);for(let s in n)t[s]=n[s]}return t}function N0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _d(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nn.workingColorSpace}var Vs={clone:Jr,merge:oi},F0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Os{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F0,this.fragmentShader=B0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jr(t.uniforms),this.uniformsGroups=N0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},nl=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=ps}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ps=new ht,gf=new Kt,xf=new Kt,ai=class extends nl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,gf,xf),e.subVectors(xf,gf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cr=-90,Pr=1,ph=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ai(Cr,Pr,t,e);s.layers=this.layers,this.add(s);let r=new ai(Cr,Pr,t,e);r.layers=this.layers,this.add(r);let o=new ai(Cr,Pr,t,e);o.layers=this.layers,this.add(o);let a=new ai(Cr,Pr,t,e);a.layers=this.layers,this.add(a);let l=new ai(Cr,Pr,t,e);l.layers=this.layers,this.add(l);let c=new ai(Cr,Pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ps)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},il=class extends zn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Wr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mh=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new il(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ui,blending:ts});r.uniforms.tEquirect.value=e;let o=new We(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=Ai),new ph(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pc=new ht,O0=new ht,k0=new qe,zi=class{constructor(t=new ht(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pc.subVectors(n,e).cross(O0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||k0.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new vs,La=new ht,sr=class{constructor(t=new zi,e=new zi,n=new zi,s=new zi,r=new zi,o=new zi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ps){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],y=s[10],g=s[11],m=s[12],b=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,u-c,g-d,v-m).normalize(),n[1].setComponents(l+r,u+c,g+d,v+m).normalize(),n[2].setComponents(l+o,u+h,g+p,v+b).normalize(),n[3].setComponents(l-o,u-h,g-p,v-b).normalize(),n[4].setComponents(l-a,u-f,g-y,v-M).normalize(),e===ps)n[5].setComponents(l+a,u+f,g+y,v+M).normalize();else if(e===ja)n[5].setComponents(a,f,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(La.x=s.normal.x>0?t.max.x:t.min.x,La.y=s.normal.y>0?t.max.y:t.min.y,La.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Md(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function z0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],y=f[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var li=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let b=m*u-o;for(let M=0;M<c;M++){let v=M*f-r;p.push(v,-b,0),y.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let M=b+c*m,v=b+c*(m+1),N=b+1+c*(m+1),T=b+1+c*m;d.push(M,v,T),d.push(v,N,T)}this.setIndex(d),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,$0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,km=`struct PhysicalMaterial {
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
}`,zm=`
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,Yg=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,ox=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,lx=`#define PHONG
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
}`,cx=`#define PHONG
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
}`,hx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
}`,fx=`#define TOON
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
}`,dx=`#define TOON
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 color;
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
}`,vx=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:H0,alphahash_pars_fragment:V0,alphamap_fragment:G0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:$0,batching_pars_vertex:Z0,batching_vertex:J0,begin_vertex:K0,beginnormal_vertex:j0,bsdfs:Q0,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:lm,color_vertex:cm,common:hm,cube_uv_reflection_fragment:um,defaultnormal_vertex:fm,displacementmap_pars_vertex:dm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:xm,colorspace_pars_fragment:vm,envmap_fragment:ym,envmap_common_pars_fragment:_m,envmap_pars_fragment:Mm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Lm,envmap_vertex:wm,fog_vertex:Sm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Im,lights_pars_begin:Dm,lights_toon_fragment:Um,lights_toon_pars_fragment:Nm,lights_phong_fragment:Fm,lights_phong_pars_fragment:Bm,lights_physical_fragment:Om,lights_physical_pars_fragment:km,lights_fragment_begin:zm,lights_fragment_maps:Hm,lights_fragment_end:Vm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:Ym,map_pars_fragment:$m,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Qm,morphcolor_vertex:tg,morphnormal_vertex:eg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:fg,iridescence_pars_fragment:dg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:xg,dithering_fragment:vg,dithering_pars_fragment:yg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:wg,shadowmap_vertex:Sg,shadowmask_pars_fragment:Eg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Rg,skinnormal_vertex:Cg,specularmap_fragment:Pg,specularmap_pars_fragment:Ig,tonemapping_fragment:Dg,tonemapping_pars_fragment:Lg,transmission_fragment:Ug,transmission_pars_fragment:Ng,uv_pars_fragment:Fg,uv_pars_vertex:Bg,uv_vertex:Og,worldpos_vertex:kg,background_vert:zg,background_frag:Hg,backgroundCube_vert:Vg,backgroundCube_frag:Gg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:Yg,distanceRGBA_vert:$g,distanceRGBA_frag:Zg,equirect_vert:Jg,equirect_frag:Kg,linedashed_vert:jg,linedashed_frag:Qg,meshbasic_vert:tx,meshbasic_frag:ex,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ox,meshnormal_frag:ax,meshphong_vert:lx,meshphong_frag:cx,meshphysical_vert:hx,meshphysical_frag:ux,meshtoon_vert:fx,meshtoon_frag:dx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:xx,sprite_vert:vx,sprite_frag:yx},me={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ji={basic:{uniforms:oi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:oi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:oi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:oi([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:oi([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:oi([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:oi([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:oi([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:oi([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:oi([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:oi([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:oi([me.common,me.displacementmap,{referencePosition:{value:new ht},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:oi([me.lights,me.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ji.physical={uniforms:oi([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Ua={r:0,b:0,g:0},Ks=new is,_x=new Ke;function Mx(i,t,e,n,s,r,o){let a=new be(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function y(b){let M=!1,v=p(b);v===null?m(a,l):v&&v.isColor&&(m(v,1),M=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let v=p(M);v&&(v.isCubeTexture||v.mapping===bl)?(h===void 0&&(h=new We(new Cn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Jr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ks.copy(M.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_x.makeRotationFromEuler(Ks)),h.material.toneMapped=nn.getTransfer(v.colorSpace)!==hn,(f!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new We(new li(2,2),new xn({name:"BackgroundMaterial",uniforms:Jr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=nn.getTransfer(v.colorSpace)!==hn,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(Ua,_d(i)),n.buffers.color.setClear(Ua.r,Ua.g,Ua.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:y,addToRenderList:g}}function bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,R,$,F,J){let G=!1,D=f(F,$,R);r!==D&&(r=D,c(r.object)),G=d(_,F,$,J),G&&p(_,F,$,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(_,R,$,F),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function f(_,R,$){let F=$.wireframe===!0,J=n[_.id];J===void 0&&(J={},n[_.id]=J);let G=J[R.id];G===void 0&&(G={},J[R.id]=G);let D=G[F];return D===void 0&&(D=u(l()),G[F]=D),D}function u(_){let R=[],$=[],F=[];for(let J=0;J<e;J++)R[J]=0,$[J]=0,F[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:$,attributeDivisors:F,object:_,attributes:{},index:null}}function d(_,R,$,F){let J=r.attributes,G=R.attributes,D=0,j=$.getAttributes();for(let E in j)if(j[E].location>=0){let tt=J[E],et=G[E];if(et===void 0&&(E==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),E==="instanceColor"&&_.instanceColor&&(et=_.instanceColor)),tt===void 0||tt.attribute!==et||et&&tt.data!==et.data)return!0;D++}return r.attributesNum!==D||r.index!==F}function p(_,R,$,F){let J={},G=R.attributes,D=0,j=$.getAttributes();for(let E in j)if(j[E].location>=0){let tt=G[E];tt===void 0&&(E==="instanceMatrix"&&_.instanceMatrix&&(tt=_.instanceMatrix),E==="instanceColor"&&_.instanceColor&&(tt=_.instanceColor));let et={};et.attribute=tt,tt&&tt.data&&(et.data=tt.data),J[E]=et,D++}r.attributes=J,r.attributesNum=D,r.index=F}function y(){let _=r.newAttributes;for(let R=0,$=_.length;R<$;R++)_[R]=0}function g(_){m(_,0)}function m(_,R){let $=r.newAttributes,F=r.enabledAttributes,J=r.attributeDivisors;$[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),J[_]!==R&&(i.vertexAttribDivisor(_,R),J[_]=R)}function b(){let _=r.newAttributes,R=r.enabledAttributes;for(let $=0,F=R.length;$<F;$++)R[$]!==_[$]&&(i.disableVertexAttribArray($),R[$]=0)}function M(_,R,$,F,J,G,D){D===!0?i.vertexAttribIPointer(_,R,$,J,G):i.vertexAttribPointer(_,R,$,F,J,G)}function v(_,R,$,F){y();let J=F.attributes,G=$.getAttributes(),D=R.defaultAttributeValues;for(let j in G){let E=G[j];if(E.location>=0){let Z=J[j];if(Z===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),Z!==void 0){let tt=Z.normalized,et=Z.itemSize,St=t.get(Z);if(St===void 0)continue;let Ct=St.buffer,k=St.type,Y=St.bytesPerElement,_t=k===i.INT||k===i.UNSIGNED_INT||Z.gpuType===eu;if(Z.isInterleavedBufferAttribute){let V=Z.data,mt=V.stride,xt=Z.offset;if(V.isInstancedInterleavedBuffer){for(let B=0;B<E.locationSize;B++)m(E.location+B,V.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let B=0;B<E.locationSize;B++)g(E.location+B);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let B=0;B<E.locationSize;B++)M(E.location+B,et/E.locationSize,k,tt,mt*Y,(xt+et/E.locationSize*B)*Y,_t)}else{if(Z.isInstancedBufferAttribute){for(let V=0;V<E.locationSize;V++)m(E.location+V,Z.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let V=0;V<E.locationSize;V++)g(E.location+V);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let V=0;V<E.locationSize;V++)M(E.location+V,et/E.locationSize,k,tt,et*Y,et/E.locationSize*V*Y,_t)}}else if(D!==void 0){let tt=D[j];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(E.location,tt);break;case 3:i.vertexAttrib3fv(E.location,tt);break;case 4:i.vertexAttrib4fv(E.location,tt);break;default:i.vertexAttrib1fv(E.location,tt)}}}}b()}function N(){P();for(let _ in n){let R=n[_];for(let $ in R){let F=R[$];for(let J in F)h(F[J].object),delete F[J];delete R[$]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let $ in R){let F=R[$];for(let J in F)h(F[J].object),delete F[J];delete R[$]}delete n[_.id]}function A(_){for(let R in n){let $=n[R];if($[_.id]===void 0)continue;let F=$[_.id];for(let J in F)h(F[J].object),delete F[J];delete $[_.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function wx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let y=0;y<f;y++)p+=h[y]*u[y];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Vi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==gs&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Qi&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:N,maxSamples:T}}function Ex(i){let t=this,e=null,n=0,s=!1,r=!1,o=new zi,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,v=m.clippingState||null;l.value=v,v=h(p,u,M,d);for(let N=0;N!==M;++N)v[N]=e[N];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=d+y*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==y;++M,v+=4)o.copy(f[M]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Tx(i){let t=new WeakMap;function e(o,a){return a===Ho?o.mapping=Wr:a===Nc&&(o.mapping=Xr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ho||a===Nc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ss=class extends nl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Br=4,vf=[.125,.215,.35,.446,.526,.582],er=20,mc=new ss,yf=new be,gc=null,xc=0,vc=0,yc=!1,Qs=(1+Math.sqrt(5))/2,Ir=1/Qs,_f=[new ht(-Qs,Ir,0),new ht(Qs,Ir,0),new ht(-Ir,0,Qs),new ht(Ir,0,Qs),new ht(0,Qs,-Ir),new ht(0,Qs,Ir),new ht(-1,1,-1),new ht(1,1,-1),new ht(-1,1,1),new ht(1,1,1)],Kr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gc,xc,vc),this._renderer.xr.enabled=yc,t.scissorTest=!1,Na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wr||t.mapping===Xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:ei,format:Vi,colorSpace:so,depthBuffer:!1},s=Mf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ax(r)),this._blurMaterial=Rx(r,t,e)}return s}_compileMaterial(t){let e=new We(this._lodPlanes[0],t);this._renderer.compile(e,mc)}_sceneToCubeUV(t,e,n,s){let a=new ai(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(yf),h.toneMapping=Ri,h.autoClear=!1;let d=new Fn({name:"PMREM.Background",side:ui,depthWrite:!1,depthTest:!1}),p=new We(new Cn,d),y=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,y=!0):(d.color.copy(yf),y=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;Na(s,b*M,m>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Wr||t.mapping===Xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Na(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_f[(s-r-1)%_f.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new We(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*er-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):er;g>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${er}`);let m=[],b=0;for(let A=0;A<er;++A){let P=A/y,w=Math.exp(-P*P/2);m.push(w),A===0?b+=w:A<g&&(b+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let v=this._sizeLods[s],N=3*v*(s>M-Br?s-M+Br:0),T=4*(this._cubeSize-v);Na(e,N,T,3*v,2*v),l.setRenderTarget(e),l.render(f,mc)}};function Ax(i){let t=[],e=[],n=[],s=i,r=i-Br+1+vf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Br?l=vf[o-i+Br-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,y=3,g=2,m=1,b=new Float32Array(y*p*d),M=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,P=T>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];b.set(w,y*p*T),M.set(u,g*p*T);let _=[T,T,T,T,T,T];v.set(_,m*p*T)}let N=new je;N.setAttribute("position",new pn(b,y)),N.setAttribute("uv",new pn(M,g)),N.setAttribute("faceIndex",new pn(v,m)),t.push(N),s>Br&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mf(i,t,e){let n=new An(i,t,e);return n.texture.mapping=bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Na(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Rx(i,t,e){let n=new Float32Array(er),s=new ht(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function bf(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function wf(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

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
	`}function Cx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ho||l===Nc,h=l===Wr||l===Xr;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Kr(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Kr(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Px(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Uo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ix(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let y=u.morphAttributes[p];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let y=d[p];for(let g=0,m=y.length;g<m;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,p=f.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let M=0,v=b.length;M<v;M+=3){let N=b[M+0],T=b[M+1],A=b[M+2];u.push(N,T,T,A,A,N)}}else if(p!==void 0){let b=p.array;y=p.version;for(let M=0,v=b.length/3-1;M<v;M+=3){let N=M+0,T=M+1,A=M+2;u.push(N,T,T,A,A,N)}}else return;let g=new(vd(u)?Zr:$r)(u,1);g.version=y;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Dx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function f(u,d,p,y){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,y,0,p);let m=0;for(let b=0;b<p;b++)m+=d[b]*y[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Lx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ux(i,t,e){let n=new WeakMap,s=new Sn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let v=a.attributes.position.count*M,N=1;v>t.maxTextureSize&&(N=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*N*4*f),A=new tl(T,v,N,f);A.type=Qi,A.needsUpdate=!0;let P=M*4;for(let _=0;_<f;_++){let R=g[_],$=m[_],F=b[_],J=v*N*4*_;for(let G=0;G<R.count;G++){let D=G*P;d===!0&&(s.fromBufferAttribute(R,G),T[J+D+0]=s.x,T[J+D+1]=s.y,T[J+D+2]=s.z,T[J+D+3]=0),p===!0&&(s.fromBufferAttribute($,G),T[J+D+4]=s.x,T[J+D+5]=s.y,T[J+D+6]=s.z,T[J+D+7]=0),y===!0&&(s.fromBufferAttribute(F,G),T[J+D+8]=s.x,T[J+D+9]=s.y,T[J+D+10]=s.z,T[J+D+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new Kt(v,N)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Nx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var sl=class extends zn{constructor(t,e,n,s,r,o,a,l,c,h=zr){if(h!==zr&&h!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zr&&(n=ir),n===void 0&&h===Yr&&(n=qr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bd=new zn,Sf=new sl(1,1),wd=new tl,Sd=new dh,Ed=new il,Ef=[],Tf=[],Af=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function ro(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sl(i,t){let e=Tf[t];e===void 0&&(e=new Int32Array(t),Tf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2fv(this.addr,t),Vn(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hn(e,t))return;i.uniform3fv(this.addr,t),Vn(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4fv(this.addr,t),Vn(e,t)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Vn(e,t)}else{if(Hn(e,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),Vn(e,n)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Vn(e,t)}else{if(Hn(e,n))return;Rf.set(n),i.uniformMatrix3fv(this.addr,!1,Rf),Vn(e,n)}}function Vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Vn(e,t)}else{if(Hn(e,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),Vn(e,n)}}function Gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2iv(this.addr,t),Vn(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3iv(this.addr,t),Vn(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4iv(this.addr,t),Vn(e,t)}}function Yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2uiv(this.addr,t),Vn(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3uiv(this.addr,t),Vn(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4uiv(this.addr,t),Vn(e,t)}}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sf.compareFunction=gd,r=Sf):r=bd,e.setTexture2D(t||r,s)}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sd,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ed,s)}function t1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wd,s)}function e1(i){switch(i){case 5126:return Fx;case 35664:return Bx;case 35665:return Ox;case 35666:return kx;case 35674:return zx;case 35675:return Hx;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return $x;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return t1}}function n1(i,t){i.uniform1fv(this.addr,t)}function i1(i,t){let e=ro(t,this.size,2);i.uniform2fv(this.addr,e)}function s1(i,t){let e=ro(t,this.size,3);i.uniform3fv(this.addr,e)}function r1(i,t){let e=ro(t,this.size,4);i.uniform4fv(this.addr,e)}function o1(i,t){let e=ro(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a1(i,t){let e=ro(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function l1(i,t){let e=ro(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function c1(i,t){i.uniform1iv(this.addr,t)}function h1(i,t){i.uniform2iv(this.addr,t)}function u1(i,t){i.uniform3iv(this.addr,t)}function f1(i,t){i.uniform4iv(this.addr,t)}function d1(i,t){i.uniform1uiv(this.addr,t)}function p1(i,t){i.uniform2uiv(this.addr,t)}function m1(i,t){i.uniform3uiv(this.addr,t)}function g1(i,t){i.uniform4uiv(this.addr,t)}function x1(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bd,r[o])}function v1(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sd,r[o])}function y1(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ed,r[o])}function _1(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wd,r[o])}function M1(i){switch(i){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return o1;case 35675:return a1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return h1;case 35668:case 35672:return u1;case 35669:case 35673:return f1;case 5125:return d1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return _1}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e1(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M1(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_c=/(\w+)(\])?(\[|\.)?/g;function Pf(i,t){i.seq.push(t),i.map[t.id]=t}function b1(i,t,e){let n=i.name,s=n.length;for(_c.lastIndex=0;;){let r=_c.exec(n),o=_c.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pf(e,c===void 0?new gh(a,i,t):new xh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new vh(a),Pf(e,f)),e=f}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);b1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function If(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w1=37297,S1=0;function E1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Df=new qe;function T1(i){nn._getMatrix(Df,nn.workingColorSpace,i);let t=`mat3( ${Df.elements.map(e=>e.toFixed(4))} )`;switch(nn.getTransfer(i)){case wl:return[t,"LinearTransferOETF"];case hn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+E1(i.getShaderSource(t),o)}else return s}function A1(i,t){let e=T1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function R1(i,t){let e;switch(t){case Jh:e="Linear";break;case Kh:e="Reinhard";break;case jh:e="Cineon";break;case io:e="ACESFilmic";break;case Qh:e="AgX";break;case tu:e="Neutral";break;case qp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fa=new ht;function C1(){nn.getLuminanceCoefficients(Fa);let i=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function I1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function No(i){return i!==""}function Uf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(L1,N1)}var U1=new Map;function N1(i,t){let e=Ye[t];if(e===void 0){let n=U1.get(t);if(n!==void 0)e=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yh(e)}var F1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(F1,B1)}function B1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function O1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===id?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fs&&(t="SHADOWMAP_TYPE_VSM"),t}function k1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wr:case Xr:t="ENVMAP_TYPE_CUBE";break;case bl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Xr&&(t="ENVMAP_MODE_REFRACTION"),t}function H1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sd:t="ENVMAP_BLENDING_MULTIPLY";break;case Wp:t="ENVMAP_BLENDING_MIX";break;case Xp:t="ENVMAP_BLENDING_ADD";break}return t}function V1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function G1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=O1(e),c=k1(e),h=z1(e),f=H1(e),u=V1(e),d=P1(e),p=I1(r),y=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(No).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(No).join(`
`),m.length>0&&(m+=`
`)):(g=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),m=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Ye.tonemapping_pars_fragment:"",e.toneMapping!==Ri?R1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,A1("linearToOutputTexel",e.outputColorSpace),C1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),o=yh(o),o=Uf(o,e),o=Nf(o,e),a=yh(a),a=Uf(a,e),a=Nf(a,e),o=Ff(o),a=Ff(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+g+o,v=b+m+a,N=If(s,s.VERTEX_SHADER,M),T=If(s,s.FRAGMENT_SHADER,v);s.attachShader(y,N),s.attachShader(y,T),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(R){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(y).trim(),F=s.getShaderInfoLog(N).trim(),J=s.getShaderInfoLog(T).trim(),G=!0,D=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,N,T);else{let j=Lf(s,N,"vertex"),E=Lf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+$+`
`+j+`
`+E)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(F===""||J==="")&&(D=!1);D&&(R.diagnostics={runnable:G,programLog:$,vertexShader:{log:F,prefix:g},fragmentShader:{log:J,prefix:m}})}s.deleteShader(N),s.deleteShader(T),P=new Vr(s,y),w=D1(s,y)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,w1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=N,this.fragmentShader=T,this}var W1=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=W1++,this.code=t,this.usedTimes=0}};function X1(i,t,e,n,s,r,o){let a=new Xo,l=new _h,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,_,R,$,F){let J=$.fog,G=F.geometry,D=w.isMeshStandardMaterial?$.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||D),E=j&&j.mapping===bl?j.image.height:null,Z=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,et=tt!==void 0?tt.length:0,St=0;G.morphAttributes.position!==void 0&&(St=1),G.morphAttributes.normal!==void 0&&(St=2),G.morphAttributes.color!==void 0&&(St=3);let Ct,k,Y,_t;if(Z){let on=ji[Z];Ct=on.vertexShader,k=on.fragmentShader}else Ct=w.vertexShader,k=w.fragmentShader,l.update(w),Y=l.getVertexShaderID(w),_t=l.getFragmentShaderID(w);let V=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),xt=F.isInstancedMesh===!0,B=F.isBatchedMesh===!0,bt=!!w.map,ut=!!w.matcap,vt=!!j,I=!!w.aoMap,kt=!!w.lightMap,Tt=!!w.bumpMap,qt=!!w.normalMap,Ht=!!w.displacementMap,wt=!!w.emissiveMap,Gt=!!w.metalnessMap,C=!!w.roughnessMap,S=w.anisotropy>0,ft=w.clearcoat>0,Q=w.dispersion>0,gt=w.iridescence>0,ct=w.sheen>0,At=w.transmission>0,Dt=S&&!!w.anisotropyMap,Wt=ft&&!!w.clearcoatMap,ee=ft&&!!w.clearcoatNormalMap,zt=ft&&!!w.clearcoatRoughnessMap,se=gt&&!!w.iridescenceMap,ie=gt&&!!w.iridescenceThicknessMap,ve=ct&&!!w.sheenColorMap,oe=ct&&!!w.sheenRoughnessMap,Le=!!w.specularMap,Ee=!!w.specularColorMap,Be=!!w.specularIntensityMap,pt=At&&!!w.transmissionMap,ae=At&&!!w.thicknessMap,Ot=!!w.gradientMap,jt=!!w.alphaMap,pe=w.alphaTest>0,ye=!!w.alphaHash,ke=!!w.extensions,_n=Ri;w.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(_n=i.toneMapping);let Ln={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:Ct,fragmentShader:k,defines:w.defines,customVertexShaderID:Y,customFragmentShaderID:_t,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:B,batchingColor:B&&F._colorsTexture!==null,instancing:xt,instancingColor:xt&&F.instanceColor!==null,instancingMorph:xt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:so,alphaToCoverage:!!w.alphaToCoverage,map:bt,matcap:ut,envMap:vt,envMapMode:vt&&j.mapping,envMapCubeUVHeight:E,aoMap:I,lightMap:kt,bumpMap:Tt,normalMap:qt,displacementMap:u&&Ht,emissiveMap:wt,normalMapObjectSpace:qt&&w.normalMapType===Zp,normalMapTangentSpace:qt&&w.normalMapType===md,metalnessMap:Gt,roughnessMap:C,anisotropy:S,anisotropyMap:Dt,clearcoat:ft,clearcoatMap:Wt,clearcoatNormalMap:ee,clearcoatRoughnessMap:zt,dispersion:Q,iridescence:gt,iridescenceMap:se,iridescenceThicknessMap:ie,sheen:ct,sheenColorMap:ve,sheenRoughnessMap:oe,specularMap:Le,specularColorMap:Ee,specularIntensityMap:Be,transmission:At,transmissionMap:pt,thicknessMap:ae,gradientMap:Ot,opaque:w.transparent===!1&&w.blending===kr&&w.alphaToCoverage===!1,alphaMap:jt,alphaTest:pe,alphaHash:ye,combine:w.combine,mapUv:bt&&y(w.map.channel),aoMapUv:I&&y(w.aoMap.channel),lightMapUv:kt&&y(w.lightMap.channel),bumpMapUv:Tt&&y(w.bumpMap.channel),normalMapUv:qt&&y(w.normalMap.channel),displacementMapUv:Ht&&y(w.displacementMap.channel),emissiveMapUv:wt&&y(w.emissiveMap.channel),metalnessMapUv:Gt&&y(w.metalnessMap.channel),roughnessMapUv:C&&y(w.roughnessMap.channel),anisotropyMapUv:Dt&&y(w.anisotropyMap.channel),clearcoatMapUv:Wt&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:oe&&y(w.sheenRoughnessMap.channel),specularMapUv:Le&&y(w.specularMap.channel),specularColorMapUv:Ee&&y(w.specularColorMap.channel),specularIntensityMapUv:Be&&y(w.specularIntensityMap.channel),transmissionMapUv:pt&&y(w.transmissionMap.channel),thicknessMapUv:ae&&y(w.thicknessMap.channel),alphaMapUv:jt&&y(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(qt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(bt||jt),fog:!!J,useFog:w.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:mt,skinning:F.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:St,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:_n,decodeVideoTexture:bt&&w.map.isVideoTexture===!0&&nn.getTransfer(w.map.colorSpace)===hn,decodeVideoTextureEmissive:wt&&w.emissiveMap.isVideoTexture===!0&&nn.getTransfer(w.emissiveMap.colorSpace)===hn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===dn,flipSided:w.side===ui,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||B)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ln.vertexUv1s=c.has(1),Ln.vertexUv2s=c.has(2),Ln.vertexUv3s=c.has(3),c.clear(),Ln}function m(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)_.push(R),_.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(b(_,w),M(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function b(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function M(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let _=p[w.type],R;if(_){let $=ji[_];R=Vs.clone($.uniforms)}else R=w.uniforms;return R}function N(w,_){let R;for(let $=0,F=h.length;$<F;$++){let J=h[$];if(J.cacheKey===_){R=J,++R.usedTimes;break}}return R===void 0&&(R=new G1(i,_,w,r),h.push(R)),R}function T(w){if(--w.usedTimes===0){let _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:N,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function q1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,p,y,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:y,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=y,m.group=g),t++,m}function a(f,u,d,p,y,g){let m=o(f,u,d,p,y,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,u,d,p,y,g){let m=o(f,u,d,p,y,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,u){e.length>1&&e.sort(f||Y1),n.length>1&&n.sort(u||Of),s.length>1&&s.sort(u||Of)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function $1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new kf,i.set(n,[o])):s>=r.length?(o=new kf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ht,color:new be};break;case"SpotLight":e={position:new ht,direction:new ht,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ht,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ht,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new ht,halfWidth:new ht,halfHeight:new ht};break}return i[t.id]=e,e}}}function J1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var K1=0;function j1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Q1(i){let t=new Z1,e=J1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ht);let s=new ht,r=new Ke,o=new Ke;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,b=0,M=0,v=0,N=0,T=0,A=0;c.sort(j1);for(let w=0,_=c.length;w<_;w++){let R=c[w],$=R.color,F=R.intensity,J=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=$.r*F,f+=$.g*F,u+=$.b*F;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],F);A++}else if(R.isDirectionalLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,E=e.get(R);E.shadowIntensity=j.intensity,E.shadowBias=j.bias,E.shadowNormalBias=j.normalBias,E.shadowRadius=j.radius,E.shadowMapSize=j.mapSize,n.directionalShadow[d]=E,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=R.shadow.matrix,b++}n.directional[d]=D,d++}else if(R.isSpotLight){let D=t.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy($).multiplyScalar(F),D.distance=J,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[y]=D;let j=R.shadow;if(R.map&&(n.spotLightMap[N]=R.map,N++,j.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[y]=j.matrix,R.castShadow){let E=e.get(R);E.shadowIntensity=j.intensity,E.shadowBias=j.bias,E.shadowNormalBias=j.normalBias,E.shadowRadius=j.radius,E.shadowMapSize=j.mapSize,n.spotShadow[y]=E,n.spotShadowMap[y]=G,v++}y++}else if(R.isRectAreaLight){let D=t.get(R);D.color.copy($).multiplyScalar(F),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=D,g++}else if(R.isPointLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let j=R.shadow,E=e.get(R);E.shadowIntensity=j.intensity,E.shadowBias=j.bias,E.shadowNormalBias=j.normalBias,E.shadowRadius=j.radius,E.shadowMapSize=j.mapSize,E.shadowCameraNear=j.camera.near,E.shadowCameraFar=j.camera.far,n.pointShadow[p]=E,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=D,p++}else if(R.isHemisphereLight){let D=t.get(R);D.skyColor.copy(R.color).multiplyScalar(F),D.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[m]=D,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==d||P.pointLength!==p||P.spotLength!==y||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==b||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==N||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+N-T,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=d,P.pointLength=p,P.spotLength=y,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=b,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=N,P.numLightProbes=A,n.version=K1++)}function l(c,h){let f=0,u=0,d=0,p=0,y=0,g=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function zf(i){let t=new Q1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function tv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zf(i),t.set(s,[a])):r>=o.length?(a=new zf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var qo=class extends Os{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bh=class extends Os{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`;function iv(i,t,e){let n=new sr,s=new Kt,r=new Kt,o=new Sn,a=new qo({depthPacking:lu}),l=new bh,c={},h=e.maxTextureSize,f={[Us]:ui,[ui]:Us,[dn]:dn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:ev,fragmentShader:nv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new We(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=id;let m=this.type;this.render=function(T,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),$=i.state;$.setBlending(ts),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let F=m!==fs&&this.type===fs,J=m===fs&&this.type!==fs;for(let G=0,D=T.length;G<D;G++){let j=T[G],E=j.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let Z=E.getFrameExtents();if(s.multiply(Z),r.copy(E.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,E.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,E.mapSize.y=r.y)),E.map===null||F===!0||J===!0){let et=this.type!==fs?{minFilter:bi,magFilter:bi}:{};E.map!==null&&E.map.dispose(),E.map=new An(s.x,s.y,et),E.map.texture.name=j.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();let tt=E.getViewportCount();for(let et=0;et<tt;et++){let St=E.getViewport(et);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),$.viewport(o),E.updateMatrices(j,et),n=E.getFrustum(),v(A,P,E.camera,j,this.type)}E.isPointLightShadow!==!0&&this.type===fs&&b(E,P),E.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,_,R)};function b(T,A){let P=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new An(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,u,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,d,y,null)}function M(T,A,P,w){let _=null,R=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)_=R;else if(_=P.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let $=_.uuid,F=A.uuid,J=c[$];J===void 0&&(J={},c[$]=J);let G=J[F];G===void 0&&(G=_.clone(),J[F]=G,A.addEventListener("dispose",N)),_=G}if(_.visible=A.visible,_.wireframe=A.wireframe,w===fs?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:f[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let $=i.properties.get(_);$.light=P}return _}function v(T,A,P,w,_){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===fs)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let F=t.update(T),J=T.material;if(Array.isArray(J)){let G=F.groups;for(let D=0,j=G.length;D<j;D++){let E=G[D],Z=J[E.materialIndex];if(Z&&Z.visible){let tt=M(T,Z,w,_);T.onBeforeShadow(i,T,A,P,F,tt,E),i.renderBufferDirect(P,null,F,tt,T,E),T.onAfterShadow(i,T,A,P,F,tt,E)}}}else if(J.visible){let G=M(T,J,w,_);T.onBeforeShadow(i,T,A,P,F,G,null),i.renderBufferDirect(P,null,F,G,T,null),T.onAfterShadow(i,T,A,P,F,G,null)}}let $=T.children;for(let F=0,J=$.length;F<J;F++)v($[F],A,P,w,_)}function N(T){T.target.removeEventListener("dispose",N);for(let P in c){let w=c[P],_=T.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var sv={[Rc]:Cc,[Pc]:Lc,[Ic]:Uc,[Gr]:Dc,[Cc]:Rc,[Lc]:Pc,[Uc]:Ic,[Dc]:Gr};function rv(i,t){function e(){let pt=!1,ae=new Sn,Ot=null,jt=new Sn(0,0,0,0);return{setMask:function(pe){Ot!==pe&&!pt&&(i.colorMask(pe,pe,pe,pe),Ot=pe)},setLocked:function(pe){pt=pe},setClear:function(pe,ye,ke,_n,Ln){Ln===!0&&(pe*=_n,ye*=_n,ke*=_n),ae.set(pe,ye,ke,_n),jt.equals(ae)===!1&&(i.clearColor(pe,ye,ke,_n),jt.copy(ae))},reset:function(){pt=!1,Ot=null,jt.set(-1,0,0,0)}}}function n(){let pt=!1,ae=!1,Ot=null,jt=null,pe=null;return{setReversed:function(ye){if(ae!==ye){let ke=t.get("EXT_clip_control");ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);let _n=pe;pe=null,this.setClear(_n)}ae=ye},getReversed:function(){return ae},setTest:function(ye){ye?V(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(ye){Ot!==ye&&!pt&&(i.depthMask(ye),Ot=ye)},setFunc:function(ye){if(ae&&(ye=sv[ye]),jt!==ye){switch(ye){case Rc:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case Ic:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Lc:i.depthFunc(i.GREATER);break;case Uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}jt=ye}},setLocked:function(ye){pt=ye},setClear:function(ye){pe!==ye&&(ae&&(ye=1-ye),i.clearDepth(ye),pe=ye)},reset:function(){pt=!1,Ot=null,jt=null,pe=null,ae=!1}}}function s(){let pt=!1,ae=null,Ot=null,jt=null,pe=null,ye=null,ke=null,_n=null,Ln=null;return{setTest:function(on){pt||(on?V(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(on){ae!==on&&!pt&&(i.stencilMask(on),ae=on)},setFunc:function(on,$n,ci){(Ot!==on||jt!==$n||pe!==ci)&&(i.stencilFunc(on,$n,ci),Ot=on,jt=$n,pe=ci)},setOp:function(on,$n,ci){(ye!==on||ke!==$n||_n!==ci)&&(i.stencilOp(on,$n,ci),ye=on,ke=$n,_n=ci)},setLocked:function(on){pt=on},setClear:function(on){Ln!==on&&(i.clearStencil(on),Ln=on)},reset:function(){pt=!1,ae=null,Ot=null,jt=null,pe=null,ye=null,ke=null,_n=null,Ln=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,y=!1,g=null,m=null,b=null,M=null,v=null,N=null,T=null,A=new be(0,0,0),P=0,w=!1,_=null,R=null,$=null,F=null,J=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,j=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(E)[1]),D=j>=1):E.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),D=j>=2);let Z=null,tt={},et=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),Ct=new Sn().fromArray(et),k=new Sn().fromArray(St);function Y(pt,ae,Ot,jt){let pe=new Uint8Array(4),ye=i.createTexture();i.bindTexture(pt,ye),i.texParameteri(pt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(pt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Ot;ke++)pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,jt,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ae+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ye}let _t={};_t[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Gr),Tt(!1),qt(Vu),V(i.CULL_FACE),I(ts);function V(pt){h[pt]!==!0&&(i.enable(pt),h[pt]=!0)}function mt(pt){h[pt]!==!1&&(i.disable(pt),h[pt]=!1)}function xt(pt,ae){return f[pt]!==ae?(i.bindFramebuffer(pt,ae),f[pt]=ae,pt===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),pt===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function B(pt,ae){let Ot=d,jt=!1;if(pt){Ot=u.get(ae),Ot===void 0&&(Ot=[],u.set(ae,Ot));let pe=pt.textures;if(Ot.length!==pe.length||Ot[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,ke=pe.length;ye<ke;ye++)Ot[ye]=i.COLOR_ATTACHMENT0+ye;Ot.length=pe.length,jt=!0}}else Ot[0]!==i.BACK&&(Ot[0]=i.BACK,jt=!0);jt&&i.drawBuffers(Ot)}function bt(pt){return p!==pt?(i.useProgram(pt),p=pt,!0):!1}let ut={[tr]:i.FUNC_ADD,[Ap]:i.FUNC_SUBTRACT,[Rp]:i.FUNC_REVERSE_SUBTRACT};ut[Cp]=i.MIN,ut[Pp]=i.MAX;let vt={[Ip]:i.ZERO,[Dp]:i.ONE,[Lp]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[Np]:i.DST_ALPHA,[Up]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[Op]:i.ONE_MINUS_DST_COLOR,[Fp]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[Hp]:i.ONE_MINUS_CONSTANT_COLOR,[Vp]:i.CONSTANT_ALPHA,[Gp]:i.ONE_MINUS_CONSTANT_ALPHA};function I(pt,ae,Ot,jt,pe,ye,ke,_n,Ln,on){if(pt===ts){y===!0&&(mt(i.BLEND),y=!1);return}if(y===!1&&(V(i.BLEND),y=!0),pt!==Tp){if(pt!==g||on!==w){if((m!==tr||v!==tr)&&(i.blendEquation(i.FUNC_ADD),m=tr,v=tr),on)switch(pt){case kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",pt);break}else switch(pt){case kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",pt);break}b=null,M=null,N=null,T=null,A.set(0,0,0),P=0,g=pt,w=on}return}pe=pe||ae,ye=ye||Ot,ke=ke||jt,(ae!==m||pe!==v)&&(i.blendEquationSeparate(ut[ae],ut[pe]),m=ae,v=pe),(Ot!==b||jt!==M||ye!==N||ke!==T)&&(i.blendFuncSeparate(vt[Ot],vt[jt],vt[ye],vt[ke]),b=Ot,M=jt,N=ye,T=ke),(_n.equals(A)===!1||Ln!==P)&&(i.blendColor(_n.r,_n.g,_n.b,Ln),A.copy(_n),P=Ln),g=pt,w=!1}function kt(pt,ae){pt.side===dn?mt(i.CULL_FACE):V(i.CULL_FACE);let Ot=pt.side===ui;ae&&(Ot=!Ot),Tt(Ot),pt.blending===kr&&pt.transparent===!1?I(ts):I(pt.blending,pt.blendEquation,pt.blendSrc,pt.blendDst,pt.blendEquationAlpha,pt.blendSrcAlpha,pt.blendDstAlpha,pt.blendColor,pt.blendAlpha,pt.premultipliedAlpha),o.setFunc(pt.depthFunc),o.setTest(pt.depthTest),o.setMask(pt.depthWrite),r.setMask(pt.colorWrite);let jt=pt.stencilWrite;a.setTest(jt),jt&&(a.setMask(pt.stencilWriteMask),a.setFunc(pt.stencilFunc,pt.stencilRef,pt.stencilFuncMask),a.setOp(pt.stencilFail,pt.stencilZFail,pt.stencilZPass)),wt(pt.polygonOffset,pt.polygonOffsetFactor,pt.polygonOffsetUnits),pt.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(pt){_!==pt&&(pt?i.frontFace(i.CW):i.frontFace(i.CCW),_=pt)}function qt(pt){pt!==Sp?(V(i.CULL_FACE),pt!==R&&(pt===Vu?i.cullFace(i.BACK):pt===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),R=pt}function Ht(pt){pt!==$&&(D&&i.lineWidth(pt),$=pt)}function wt(pt,ae,Ot){pt?(V(i.POLYGON_OFFSET_FILL),(F!==ae||J!==Ot)&&(i.polygonOffset(ae,Ot),F=ae,J=Ot)):mt(i.POLYGON_OFFSET_FILL)}function Gt(pt){pt?V(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function C(pt){pt===void 0&&(pt=i.TEXTURE0+G-1),Z!==pt&&(i.activeTexture(pt),Z=pt)}function S(pt,ae,Ot){Ot===void 0&&(Z===null?Ot=i.TEXTURE0+G-1:Ot=Z);let jt=tt[Ot];jt===void 0&&(jt={type:void 0,texture:void 0},tt[Ot]=jt),(jt.type!==pt||jt.texture!==ae)&&(Z!==Ot&&(i.activeTexture(Ot),Z=Ot),i.bindTexture(pt,ae||_t[pt]),jt.type=pt,jt.texture=ae)}function ft(){let pt=tt[Z];pt!==void 0&&pt.type!==void 0&&(i.bindTexture(pt.type,null),pt.type=void 0,pt.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function gt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function Dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function Wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function zt(){try{i.texStorage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function se(){try{i.texImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function ie(){try{i.texImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function ve(pt){Ct.equals(pt)===!1&&(i.scissor(pt.x,pt.y,pt.z,pt.w),Ct.copy(pt))}function oe(pt){k.equals(pt)===!1&&(i.viewport(pt.x,pt.y,pt.z,pt.w),k.copy(pt))}function Le(pt,ae){let Ot=c.get(ae);Ot===void 0&&(Ot=new WeakMap,c.set(ae,Ot));let jt=Ot.get(pt);jt===void 0&&(jt=i.getUniformBlockIndex(ae,pt.name),Ot.set(pt,jt))}function Ee(pt,ae){let jt=c.get(ae).get(pt);l.get(ae)!==jt&&(i.uniformBlockBinding(ae,jt,pt.__bindingPointIndex),l.set(ae,jt))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,tt={},f={},u=new WeakMap,d=[],p=null,y=!1,g=null,m=null,b=null,M=null,v=null,N=null,T=null,A=new be(0,0,0),P=0,w=!1,_=null,R=null,$=null,F=null,J=null,Ct.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:mt,bindFramebuffer:xt,drawBuffers:B,useProgram:bt,setBlending:I,setMaterial:kt,setFlipSided:Tt,setCullFace:qt,setLineWidth:Ht,setPolygonOffset:wt,setScissorTest:Gt,activeTexture:C,bindTexture:S,unbindTexture:ft,compressedTexImage2D:Q,compressedTexImage3D:gt,texImage2D:se,texImage3D:ie,updateUBOMapping:Le,uniformBlockBinding:Ee,texStorage2D:ee,texStorage3D:zt,texSubImage2D:ct,texSubImage3D:At,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Wt,scissor:ve,viewport:oe,reset:Be}}function Hf(i,t,e,n){let s=ov(n);switch(e){case cd:return i*t;case ud:return i*t;case fd:return i*t*2;case su:return i*t/s.components*s.byteLength;case ru:return i*t/s.components*s.byteLength;case dd:return i*t*2/s.components*s.byteLength;case ou:return i*t*2/s.components*s.byteLength;case hd:return i*t*3/s.components*s.byteLength;case Vi:return i*t*4/s.components*s.byteLength;case au:return i*t*4/s.components*s.byteLength;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:case zc:return Math.max(i,16)*Math.max(t,8)/4;case Bc:case kc:return Math.max(i,8)*Math.max(t,8)/2;case Hc:case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ja:case sh:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pd:case oh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ah:case lh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ov(i){switch(i){case gs:case od:return{byteLength:1,components:1};case Vo:case ad:case ei:return{byteLength:2,components:1};case nu:case iu:return{byteLength:2,components:4};case ir:case eu:case Qi:return{byteLength:4,components:1};case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function av(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return d?new OffscreenCanvas(C,S):Wo("canvas")}function y(C,S,ft){let Q=1,gt=Gt(C);if((gt.width>ft||gt.height>ft)&&(Q=ft/Math.max(gt.width,gt.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(Q*gt.width),At=Math.floor(Q*gt.height);f===void 0&&(f=p(ct,At));let Dt=S?p(ct,At):f;return Dt.width=ct,Dt.height=At,Dt.getContext("2d").drawImage(C,0,0,ct,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+ct+"x"+At+")."),Dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,S,ft,Q,gt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ct=S;if(S===i.RED&&(ft===i.FLOAT&&(ct=i.R32F),ft===i.HALF_FLOAT&&(ct=i.R16F),ft===i.UNSIGNED_BYTE&&(ct=i.R8)),S===i.RED_INTEGER&&(ft===i.UNSIGNED_BYTE&&(ct=i.R8UI),ft===i.UNSIGNED_SHORT&&(ct=i.R16UI),ft===i.UNSIGNED_INT&&(ct=i.R32UI),ft===i.BYTE&&(ct=i.R8I),ft===i.SHORT&&(ct=i.R16I),ft===i.INT&&(ct=i.R32I)),S===i.RG&&(ft===i.FLOAT&&(ct=i.RG32F),ft===i.HALF_FLOAT&&(ct=i.RG16F),ft===i.UNSIGNED_BYTE&&(ct=i.RG8)),S===i.RG_INTEGER&&(ft===i.UNSIGNED_BYTE&&(ct=i.RG8UI),ft===i.UNSIGNED_SHORT&&(ct=i.RG16UI),ft===i.UNSIGNED_INT&&(ct=i.RG32UI),ft===i.BYTE&&(ct=i.RG8I),ft===i.SHORT&&(ct=i.RG16I),ft===i.INT&&(ct=i.RG32I)),S===i.RGB_INTEGER&&(ft===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),ft===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),ft===i.UNSIGNED_INT&&(ct=i.RGB32UI),ft===i.BYTE&&(ct=i.RGB8I),ft===i.SHORT&&(ct=i.RGB16I),ft===i.INT&&(ct=i.RGB32I)),S===i.RGBA_INTEGER&&(ft===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),ft===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),ft===i.UNSIGNED_INT&&(ct=i.RGBA32UI),ft===i.BYTE&&(ct=i.RGBA8I),ft===i.SHORT&&(ct=i.RGBA16I),ft===i.INT&&(ct=i.RGBA32I)),S===i.RGB&&ft===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),S===i.RGBA){let At=gt?wl:nn.getTransfer(Q);ft===i.FLOAT&&(ct=i.RGBA32F),ft===i.HALF_FLOAT&&(ct=i.RGBA16F),ft===i.UNSIGNED_BYTE&&(ct=At===hn?i.SRGB8_ALPHA8:i.RGBA8),ft===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),ft===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function v(C,S){let ft;return C?S===null||S===ir||S===qr?ft=i.DEPTH24_STENCIL8:S===Qi?ft=i.DEPTH32F_STENCIL8:S===Vo&&(ft=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ir||S===qr?ft=i.DEPTH_COMPONENT24:S===Qi?ft=i.DEPTH_COMPONENT32F:S===Vo&&(ft=i.DEPTH_COMPONENT16),ft}function N(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==bi&&C.minFilter!==Ai?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){let S=C.target;S.removeEventListener("dispose",T),P(S),S.isVideoTexture&&h.delete(S)}function A(C){let S=C.target;S.removeEventListener("dispose",A),_(S)}function P(C){let S=n.get(C);if(S.__webglInit===void 0)return;let ft=C.source,Q=u.get(ft);if(Q){let gt=Q[S.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&w(C),Object.keys(Q).length===0&&u.delete(ft)}n.remove(C)}function w(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let ft=C.source,Q=u.get(ft);delete Q[S.__cacheKey],o.memory.textures--}function _(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let gt=0;gt<S.__webglFramebuffer[Q].length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[Q][gt]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ft=C.textures;for(let Q=0,gt=ft.length;Q<gt;Q++){let ct=n.get(ft[Q]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(ft[Q])}n.remove(C)}let R=0;function $(){R=0}function F(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function J(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function G(C,S){let ft=n.get(C);if(C.isVideoTexture&&Ht(C),C.isRenderTargetTexture===!1&&C.version>0&&ft.__version!==C.version){let Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(ft,C,S);return}}e.bindTexture(i.TEXTURE_2D,ft.__webglTexture,i.TEXTURE0+S)}function D(C,S){let ft=n.get(C);if(C.version>0&&ft.__version!==C.version){k(ft,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,ft.__webglTexture,i.TEXTURE0+S)}function j(C,S){let ft=n.get(C);if(C.version>0&&ft.__version!==C.version){k(ft,C,S);return}e.bindTexture(i.TEXTURE_3D,ft.__webglTexture,i.TEXTURE0+S)}function E(C,S){let ft=n.get(C);if(C.version>0&&ft.__version!==C.version){Y(ft,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture,i.TEXTURE0+S)}let Z={[Fs]:i.REPEAT,[nr]:i.CLAMP_TO_EDGE,[Fc]:i.MIRRORED_REPEAT},tt={[bi]:i.NEAREST,[Yp]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[Ai]:i.LINEAR,[Yl]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},et={[Jp]:i.NEVER,[n0]:i.ALWAYS,[Kp]:i.LESS,[gd]:i.LEQUAL,[jp]:i.EQUAL,[e0]:i.GEQUAL,[Qp]:i.GREATER,[t0]:i.NOTEQUAL};function St(C,S){if(S.type===Qi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ai||S.magFilter===Yl||S.magFilter===ga||S.magFilter===ds||S.minFilter===Ai||S.minFilter===Yl||S.minFilter===ga||S.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Z[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Z[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Z[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,tt[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,tt[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===bi||S.minFilter!==ga&&S.minFilter!==ds||S.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ct(C,S){let ft=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));let Q=S.source,gt=u.get(Q);gt===void 0&&(gt={},u.set(Q,gt));let ct=J(S);if(ct!==C.__cacheKey){gt[ct]===void 0&&(gt[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ft=!0),gt[ct].usedTimes++;let At=gt[C.__cacheKey];At!==void 0&&(gt[C.__cacheKey].usedTimes--,At.usedTimes===0&&w(S)),C.__cacheKey=ct,C.__webglTexture=gt[ct].texture}return ft}function k(C,S,ft){let Q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=i.TEXTURE_3D);let gt=Ct(C,S),ct=S.source;e.bindTexture(Q,C.__webglTexture,i.TEXTURE0+ft);let At=n.get(ct);if(ct.version!==At.__version||gt===!0){e.activeTexture(i.TEXTURE0+ft);let Dt=nn.getPrimaries(nn.workingColorSpace),Wt=S.colorSpace===Is?null:nn.getPrimaries(S.colorSpace),ee=S.colorSpace===Is||Dt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let zt=y(S.image,!1,s.maxTextureSize);zt=wt(S,zt);let se=r.convert(S.format,S.colorSpace),ie=r.convert(S.type),ve=M(S.internalFormat,se,ie,S.colorSpace,S.isVideoTexture);St(Q,S);let oe,Le=S.mipmaps,Ee=S.isVideoTexture!==!0,Be=At.__version===void 0||gt===!0,pt=ct.dataReady,ae=N(S,zt);if(S.isDepthTexture)ve=v(S.format===Yr,S.type),Be&&(Ee?e.texStorage2D(i.TEXTURE_2D,1,ve,zt.width,zt.height):e.texImage2D(i.TEXTURE_2D,0,ve,zt.width,zt.height,0,se,ie,null));else if(S.isDataTexture)if(Le.length>0){Ee&&Be&&e.texStorage2D(i.TEXTURE_2D,ae,ve,Le[0].width,Le[0].height);for(let Ot=0,jt=Le.length;Ot<jt;Ot++)oe=Le[Ot],Ee?pt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,oe.width,oe.height,se,ie,oe.data):e.texImage2D(i.TEXTURE_2D,Ot,ve,oe.width,oe.height,0,se,ie,oe.data);S.generateMipmaps=!1}else Ee?(Be&&e.texStorage2D(i.TEXTURE_2D,ae,ve,zt.width,zt.height),pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt.width,zt.height,se,ie,zt.data)):e.texImage2D(i.TEXTURE_2D,0,ve,zt.width,zt.height,0,se,ie,zt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ee&&Be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,ve,Le[0].width,Le[0].height,zt.depth);for(let Ot=0,jt=Le.length;Ot<jt;Ot++)if(oe=Le[Ot],S.format!==Vi)if(se!==null)if(Ee){if(pt)if(S.layerUpdates.size>0){let pe=Hf(oe.width,oe.height,S.format,S.type);for(let ye of S.layerUpdates){let ke=oe.data.subarray(ye*pe/oe.data.BYTES_PER_ELEMENT,(ye+1)*pe/oe.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,ye,oe.width,oe.height,1,se,ke)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,oe.width,oe.height,zt.depth,se,oe.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ot,ve,oe.width,oe.height,zt.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,oe.width,oe.height,zt.depth,se,ie,oe.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ot,ve,oe.width,oe.height,zt.depth,0,se,ie,oe.data)}else{Ee&&Be&&e.texStorage2D(i.TEXTURE_2D,ae,ve,Le[0].width,Le[0].height);for(let Ot=0,jt=Le.length;Ot<jt;Ot++)oe=Le[Ot],S.format!==Vi?se!==null?Ee?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ot,0,0,oe.width,oe.height,se,oe.data):e.compressedTexImage2D(i.TEXTURE_2D,Ot,ve,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?pt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,oe.width,oe.height,se,ie,oe.data):e.texImage2D(i.TEXTURE_2D,Ot,ve,oe.width,oe.height,0,se,ie,oe.data)}else if(S.isDataArrayTexture)if(Ee){if(Be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,ve,zt.width,zt.height,zt.depth),pt)if(S.layerUpdates.size>0){let Ot=Hf(zt.width,zt.height,S.format,S.type);for(let jt of S.layerUpdates){let pe=zt.data.subarray(jt*Ot/zt.data.BYTES_PER_ELEMENT,(jt+1)*Ot/zt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,zt.width,zt.height,1,se,ie,pe)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,zt.width,zt.height,zt.depth,se,ie,zt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,zt.width,zt.height,zt.depth,0,se,ie,zt.data);else if(S.isData3DTexture)Ee?(Be&&e.texStorage3D(i.TEXTURE_3D,ae,ve,zt.width,zt.height,zt.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,zt.width,zt.height,zt.depth,se,ie,zt.data)):e.texImage3D(i.TEXTURE_3D,0,ve,zt.width,zt.height,zt.depth,0,se,ie,zt.data);else if(S.isFramebufferTexture){if(Be)if(Ee)e.texStorage2D(i.TEXTURE_2D,ae,ve,zt.width,zt.height);else{let Ot=zt.width,jt=zt.height;for(let pe=0;pe<ae;pe++)e.texImage2D(i.TEXTURE_2D,pe,ve,Ot,jt,0,se,ie,null),Ot>>=1,jt>>=1}}else if(Le.length>0){if(Ee&&Be){let Ot=Gt(Le[0]);e.texStorage2D(i.TEXTURE_2D,ae,ve,Ot.width,Ot.height)}for(let Ot=0,jt=Le.length;Ot<jt;Ot++)oe=Le[Ot],Ee?pt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,se,ie,oe):e.texImage2D(i.TEXTURE_2D,Ot,ve,se,ie,oe);S.generateMipmaps=!1}else if(Ee){if(Be){let Ot=Gt(zt);e.texStorage2D(i.TEXTURE_2D,ae,ve,Ot.width,Ot.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,se,ie,zt)}else e.texImage2D(i.TEXTURE_2D,0,ve,se,ie,zt);g(S)&&m(Q),At.__version=ct.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Y(C,S,ft){if(S.image.length!==6)return;let Q=Ct(C,S),gt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+ft);let ct=n.get(gt);if(gt.version!==ct.__version||Q===!0){e.activeTexture(i.TEXTURE0+ft);let At=nn.getPrimaries(nn.workingColorSpace),Dt=S.colorSpace===Is?null:nn.getPrimaries(S.colorSpace),Wt=S.colorSpace===Is||At===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let ee=S.isCompressedTexture||S.image[0].isCompressedTexture,zt=S.image[0]&&S.image[0].isDataTexture,se=[];for(let jt=0;jt<6;jt++)!ee&&!zt?se[jt]=y(S.image[jt],!0,s.maxCubemapSize):se[jt]=zt?S.image[jt].image:S.image[jt],se[jt]=wt(S,se[jt]);let ie=se[0],ve=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),Le=M(S.internalFormat,ve,oe,S.colorSpace),Ee=S.isVideoTexture!==!0,Be=ct.__version===void 0||Q===!0,pt=gt.dataReady,ae=N(S,ie);St(i.TEXTURE_CUBE_MAP,S);let Ot;if(ee){Ee&&Be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Le,ie.width,ie.height);for(let jt=0;jt<6;jt++){Ot=se[jt].mipmaps;for(let pe=0;pe<Ot.length;pe++){let ye=Ot[pe];S.format!==Vi?ve!==null?Ee?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe,0,0,ye.width,ye.height,ve,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe,Le,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe,0,0,ye.width,ye.height,ve,oe,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe,Le,ye.width,ye.height,0,ve,oe,ye.data)}}}else{if(Ot=S.mipmaps,Ee&&Be){Ot.length>0&&ae++;let jt=Gt(se[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Le,jt.width,jt.height)}for(let jt=0;jt<6;jt++)if(zt){Ee?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,se[jt].width,se[jt].height,ve,oe,se[jt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Le,se[jt].width,se[jt].height,0,ve,oe,se[jt].data);for(let pe=0;pe<Ot.length;pe++){let ke=Ot[pe].image[jt].image;Ee?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe+1,0,0,ke.width,ke.height,ve,oe,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe+1,Le,ke.width,ke.height,0,ve,oe,ke.data)}}else{Ee?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,ve,oe,se[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Le,ve,oe,se[jt]);for(let pe=0;pe<Ot.length;pe++){let ye=Ot[pe];Ee?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe+1,0,0,ve,oe,ye.image[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,pe+1,Le,ve,oe,ye.image[jt])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),ct.__version=gt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function _t(C,S,ft,Q,gt,ct){let At=r.convert(ft.format,ft.colorSpace),Dt=r.convert(ft.type),Wt=M(ft.internalFormat,At,Dt,ft.colorSpace),ee=n.get(S),zt=n.get(ft);if(zt.__renderTarget=S,!ee.__hasExternalTextures){let se=Math.max(1,S.width>>ct),ie=Math.max(1,S.height>>ct);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,ct,Wt,se,ie,S.depth,0,At,Dt,null):e.texImage2D(gt,ct,Wt,se,ie,0,At,Dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),qt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,gt,zt.__webglTexture,0,Tt(S)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,gt,zt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(C,S,ft){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let Q=S.depthTexture,gt=Q&&Q.isDepthTexture?Q.type:null,ct=v(S.stencilBuffer,gt),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=Tt(S);qt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,ct,S.width,S.height):ft?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,C)}else{let Q=S.textures;for(let gt=0;gt<Q.length;gt++){let ct=Q[gt],At=r.convert(ct.format,ct.colorSpace),Dt=r.convert(ct.type),Wt=M(ct.internalFormat,At,Dt,ct.colorSpace),ee=Tt(S);ft&&qt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Wt,S.width,S.height):qt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Wt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let gt=Q.__webglTexture,ct=Tt(S);if(S.depthTexture.format===zr)qt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(S.depthTexture.format===Yr)qt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function xt(C){let S=n.get(C),ft=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Q=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let gt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",gt)};Q.addEventListener("dispose",gt),S.__depthDisposeCallback=gt}S.__boundDepthTexture=Q}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(ft)throw new Error("target.depthTexture not supported in Cube render targets");mt(S.__webglFramebuffer,C)}else if(ft){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=i.createRenderbuffer(),V(S.__webglDepthbuffer[Q],C,!1);else{let gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),V(S.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function B(C,S,ft){let Q=n.get(C);S!==void 0&&_t(Q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ft!==void 0&&xt(C)}function bt(C){let S=C.texture,ft=n.get(C),Q=n.get(S);C.addEventListener("dispose",A);let gt=C.textures,ct=C.isWebGLCubeRenderTarget===!0,At=gt.length>1;if(At||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=S.version,o.memory.textures++),ct){ft.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(S.mipmaps&&S.mipmaps.length>0){ft.__webglFramebuffer[Dt]=[];for(let Wt=0;Wt<S.mipmaps.length;Wt++)ft.__webglFramebuffer[Dt][Wt]=i.createFramebuffer()}else ft.__webglFramebuffer[Dt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){ft.__webglFramebuffer=[];for(let Dt=0;Dt<S.mipmaps.length;Dt++)ft.__webglFramebuffer[Dt]=i.createFramebuffer()}else ft.__webglFramebuffer=i.createFramebuffer();if(At)for(let Dt=0,Wt=gt.length;Dt<Wt;Dt++){let ee=n.get(gt[Dt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&qt(C)===!1){ft.__webglMultisampledFramebuffer=i.createFramebuffer(),ft.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer);for(let Dt=0;Dt<gt.length;Dt++){let Wt=gt[Dt];ft.__webglColorRenderbuffer[Dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ft.__webglColorRenderbuffer[Dt]);let ee=r.convert(Wt.format,Wt.colorSpace),zt=r.convert(Wt.type),se=M(Wt.internalFormat,ee,zt,Wt.colorSpace,C.isXRRenderTarget===!0),ie=Tt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(ft.__webglDepthRenderbuffer=i.createRenderbuffer(),V(ft.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),St(i.TEXTURE_CUBE_MAP,S);for(let Dt=0;Dt<6;Dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Wt=0;Wt<S.mipmaps.length;Wt++)_t(ft.__webglFramebuffer[Dt][Wt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Wt);else _t(ft.__webglFramebuffer[Dt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let Dt=0,Wt=gt.length;Dt<Wt;Dt++){let ee=gt[Dt],zt=n.get(ee);e.bindTexture(i.TEXTURE_2D,zt.__webglTexture),St(i.TEXTURE_2D,ee),_t(ft.__webglFramebuffer,C,ee,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,0),g(ee)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Dt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Dt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,Q.__webglTexture),St(Dt,S),S.mipmaps&&S.mipmaps.length>0)for(let Wt=0;Wt<S.mipmaps.length;Wt++)_t(ft.__webglFramebuffer[Wt],C,S,i.COLOR_ATTACHMENT0,Dt,Wt);else _t(ft.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,Dt,0);g(S)&&m(Dt),e.unbindTexture()}C.depthBuffer&&xt(C)}function ut(C){let S=C.textures;for(let ft=0,Q=S.length;ft<Q;ft++){let gt=S[ft];if(g(gt)){let ct=b(C),At=n.get(gt).__webglTexture;e.bindTexture(ct,At),m(ct),e.unbindTexture()}}}let vt=[],I=[];function kt(C){if(C.samples>0){if(qt(C)===!1){let S=C.textures,ft=C.width,Q=C.height,gt=i.COLOR_BUFFER_BIT,ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(C),Dt=S.length>1;if(Dt)for(let Wt=0;Wt<S.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Wt=0;Wt<S.length;Wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),Dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Wt]);let ee=n.get(S[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,ft,Q,0,0,ft,Q,gt,i.NEAREST),l===!0&&(vt.length=0,I.length=0,vt.push(i.COLOR_ATTACHMENT0+Wt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(vt.push(ct),I.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Dt)for(let Wt=0;Wt<S.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Wt]);let ee=n.get(S[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Tt(C){return Math.min(s.maxSamples,C.samples)}function qt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function wt(C,S){let ft=C.colorSpace,Q=C.format,gt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||ft!==so&&ft!==Is&&(nn.getTransfer(ft)===hn?(Q!==Vi||gt!==gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ft)),S}function Gt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=$,this.setTexture2D=G,this.setTexture2DArray=D,this.setTexture3D=j,this.setTextureCube=E,this.rebindTextures=B,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=qt}function lv(i,t){function e(n,s=Is){let r,o=nn.getTransfer(s);if(n===gs)return i.UNSIGNED_BYTE;if(n===nu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===iu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.BYTE;if(n===ad)return i.SHORT;if(n===Vo)return i.UNSIGNED_SHORT;if(n===eu)return i.INT;if(n===ir)return i.UNSIGNED_INT;if(n===Qi)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===cd)return i.ALPHA;if(n===hd)return i.RGB;if(n===Vi)return i.RGBA;if(n===ud)return i.LUMINANCE;if(n===fd)return i.LUMINANCE_ALPHA;if(n===zr)return i.DEPTH_COMPONENT;if(n===Yr)return i.DEPTH_STENCIL;if(n===su)return i.RED;if(n===ru)return i.RED_INTEGER;if(n===dd)return i.RG;if(n===ou)return i.RG_INTEGER;if(n===au)return i.RGBA_INTEGER;if(n===qa||n===Ya||n===$a||n===Za)if(o===hn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===Oc||n===kc||n===zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Vc||n===Gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Vc)return o===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===Jc||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===th)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ih)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===sh||n===rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ja)return o===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pd||n===oh||n===ah||n===lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ah)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wh=class extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Mn=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cv={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ht,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ht),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ht,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ht),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new zn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:hv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends Bs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,y=new Sh,g=e.getContextAttributes(),m=null,b=null,M=[],v=[],N=new Kt,T=null,A=new ai;A.viewport=new Sn;let P=new ai;P.viewport=new Sn;let w=[A,P],_=new wh,R=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Y=M[k];return Y===void 0&&(Y=new Oo,M[k]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(k){let Y=M[k];return Y===void 0&&(Y=new Oo,M[k]=Y),Y.getGripSpace()},this.getHand=function(k){let Y=M[k];return Y===void 0&&(Y=new Oo,M[k]=Y),Y.getHandSpace()};function F(k){let Y=v.indexOf(k.inputSource);if(Y===-1)return;let _t=M[Y];_t!==void 0&&(_t.update(k.inputSource,k.frame,c||o),_t.dispatchEvent({type:k.type,data:k.inputSource}))}function J(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",G);for(let k=0;k<M.length;k++){let Y=v[k];Y!==null&&(v[k]=null,M[k].disconnect(Y))}R=null,$=null,y.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,b=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",J),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let Y={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new An(d.framebufferWidth,d.framebufferHeight,{format:Vi,type:gs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Y=null,_t=null,V=null;g.depth&&(V=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=g.stencil?Yr:zr,_t=g.stencil?qr:ir);let mt={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new An(u.textureWidth,u.textureHeight,{format:Vi,type:gs,depthTexture:new sl(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function G(k){for(let Y=0;Y<k.removed.length;Y++){let _t=k.removed[Y],V=v.indexOf(_t);V>=0&&(v[V]=null,M[V].disconnect(_t))}for(let Y=0;Y<k.added.length;Y++){let _t=k.added[Y],V=v.indexOf(_t);if(V===-1){for(let xt=0;xt<M.length;xt++)if(xt>=v.length){v.push(_t),V=xt;break}else if(v[xt]===null){v[xt]=_t,V=xt;break}if(V===-1)break}let mt=M[V];mt&&mt.connect(_t)}}let D=new ht,j=new ht;function E(k,Y,_t){D.setFromMatrixPosition(Y.matrixWorld),j.setFromMatrixPosition(_t.matrixWorld);let V=D.distanceTo(j),mt=Y.projectionMatrix.elements,xt=_t.projectionMatrix.elements,B=mt[14]/(mt[10]-1),bt=mt[14]/(mt[10]+1),ut=(mt[9]+1)/mt[5],vt=(mt[9]-1)/mt[5],I=(mt[8]-1)/mt[0],kt=(xt[8]+1)/xt[0],Tt=B*I,qt=B*kt,Ht=V/(-I+kt),wt=Ht*-I;if(Y.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(wt),k.translateZ(Ht),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),mt[10]===-1)k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Gt=B+Ht,C=bt+Ht,S=Tt-wt,ft=qt+(V-wt),Q=ut*bt/C*Gt,gt=vt*bt/C*Gt;k.projectionMatrix.makePerspective(S,ft,Q,gt,Gt,C),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Z(k,Y){Y===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Y.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Y=k.near,_t=k.far;y.texture!==null&&(y.depthNear>0&&(Y=y.depthNear),y.depthFar>0&&(_t=y.depthFar)),_.near=P.near=A.near=Y,_.far=P.far=A.far=_t,(R!==_.near||$!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,$=_.far),A.layers.mask=k.layers.mask|2,P.layers.mask=k.layers.mask|4,_.layers.mask=A.layers.mask|P.layers.mask;let V=k.parent,mt=_.cameras;Z(_,V);for(let xt=0;xt<mt.length;xt++)Z(mt[xt],V);mt.length===2?E(_,A,P):_.projectionMatrix.copy(A.projectionMatrix),tt(k,_,V)};function tt(k,Y,_t){_t===null?k.matrix.copy(Y.matrixWorld):(k.matrix.copy(_t.matrixWorld),k.matrix.invert(),k.matrix.multiply(Y.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Go*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let et=null;function St(k,Y){if(h=Y.getViewerPose(c||o),p=Y,h!==null){let _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let V=!1;_t.length!==_.cameras.length&&(_.cameras.length=0,V=!0);for(let xt=0;xt<_t.length;xt++){let B=_t[xt],bt=null;if(d!==null)bt=d.getViewport(B);else{let vt=f.getViewSubImage(u,B);bt=vt.viewport,xt===0&&(t.setRenderTargetTextures(b,vt.colorTexture,u.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(b))}let ut=w[xt];ut===void 0&&(ut=new ai,ut.layers.enable(xt),ut.viewport=new Sn,w[xt]=ut),ut.matrix.fromArray(B.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(B.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(bt.x,bt.y,bt.width,bt.height),xt===0&&(_.matrix.copy(ut.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),V===!0&&_.cameras.push(ut)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")){let xt=f.getDepthInformation(_t[0]);xt&&xt.isValid&&xt.texture&&y.init(t,xt,s.renderState)}}for(let _t=0;_t<M.length;_t++){let V=v[_t],mt=M[_t];V!==null&&mt!==void 0&&mt.update(V,Y,c||o)}et&&et(k,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),p=null}let Ct=new Md;Ct.setAnimationLoop(St),this.setAnimationLoop=function(k){et=k},this.dispose=function(){}}},js=new is,fv=new Ke;function dv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,_d(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ui&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ui&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),M=b.envMap,v=b.envMapRotation;M&&(g.envMap.value=M,js.copy(v),js.x*=-1,js.y*=-1,js.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),g.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(js)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ui&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let v=M.program;n.uniformBlockBinding(b,v)}function c(b,M){let v=s[b.id];v===void 0&&(p(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));let N=M.program;n.updateUBOMapping(b,N);let T=t.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function h(b){let M=f();b.__bindingPointIndex=M;let v=i.createBuffer(),N=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,N,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],v=b.uniforms,N=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,A=v.length;T<A;T++){let P=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,_=P.length;w<_;w++){let R=P[w];if(d(R,T,w,N)===!0){let $=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],J=0;for(let G=0;G<F.length;G++){let D=F[G],j=y(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,$+J,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,J),J+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,v,N){let T=b.value,A=M+"_"+v;if(N[A]===void 0)return typeof T=="number"||typeof T=="boolean"?N[A]=T:N[A]=T.clone(),!0;{let P=N[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return N[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function p(b){let M=b.uniforms,v=0,N=16;for(let A=0,P=M.length;A<P;A++){let w=Array.isArray(M[A])?M[A]:[M[A]];for(let _=0,R=w.length;_<R;_++){let $=w[_],F=Array.isArray($.value)?$.value:[$.value];for(let J=0,G=F.length;J<G;J++){let D=F[J],j=y(D),E=v%N,Z=E%j.boundary,tt=E+Z;v+=Z,tt!==0&&N-tt<j.storage&&(v+=N-tt),$.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=v,v+=j.storage}}}let T=v%N;return T>0&&(v+=N-T),b.__size=v,b.__cache={},this}function y(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var rl=class{constructor(t={}){let{canvas:e=y0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=Ri,this.toneMappingExposure=1;let v=this,N=!1,T=0,A=0,P=null,w=-1,_=null,R=new Sn,$=new Sn,F=null,J=new be(0),G=0,D=e.width,j=e.height,E=1,Z=null,tt=null,et=new Sn(0,0,D,j),St=new Sn(0,0,D,j),Ct=!1,k=new sr,Y=!1,_t=!1,V=new Ke,mt=new Ke,xt=new ht,B=new Sn,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function vt(){return P===null?E:1}let I=n;function kt(L,Mt){return e.getContext(L,Mt)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",ye,!1),I===null){let Mt="webgl2";if(I=kt(Mt,L),I===null)throw kt(Mt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Tt,qt,Ht,wt,Gt,C,S,ft,Q,gt,ct,At,Dt,Wt,ee,zt,se,ie,ve,oe,Le,Ee,Be,pt;function ae(){Tt=new Px(I),Tt.init(),Ee=new lv(I,Tt),qt=new Sx(I,Tt,t,Ee),Ht=new rv(I,Tt),qt.reverseDepthBuffer&&u&&Ht.buffers.depth.setReversed(!0),wt=new Lx(I),Gt=new q1,C=new av(I,Tt,Ht,Gt,qt,Ee,wt),S=new Tx(v),ft=new Cx(v),Q=new z0(I),Be=new bx(I,Q),gt=new Ix(I,Q,wt,Be),ct=new Nx(I,gt,Q,wt),ve=new Ux(I,qt,C),zt=new Ex(Gt),At=new X1(v,S,ft,Tt,qt,Be,zt),Dt=new dv(v,Gt),Wt=new $1,ee=new tv(Tt),ie=new Mx(v,S,ft,Ht,ct,d,l),se=new iv(v,ct,qt),pt=new pv(I,wt,qt,Ht),oe=new wx(I,Tt,wt),Le=new Dx(I,Tt,wt),wt.programs=At.programs,v.capabilities=qt,v.extensions=Tt,v.properties=Gt,v.renderLists=Wt,v.shadowMap=se,v.state=Ht,v.info=wt}ae();let Ot=new Eh(v,I);this.xr=Ot,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let L=Tt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Tt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(L){L!==void 0&&(E=L,this.setSize(D,j,!1))},this.getSize=function(L){return L.set(D,j)},this.setSize=function(L,Mt,Bt=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=L,j=Mt,e.width=Math.floor(L*E),e.height=Math.floor(Mt*E),Bt===!0&&(e.style.width=L+"px",e.style.height=Mt+"px"),this.setViewport(0,0,L,Mt)},this.getDrawingBufferSize=function(L){return L.set(D*E,j*E).floor()},this.setDrawingBufferSize=function(L,Mt,Bt){D=L,j=Mt,E=Bt,e.width=Math.floor(L*Bt),e.height=Math.floor(Mt*Bt),this.setViewport(0,0,L,Mt)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(et)},this.setViewport=function(L,Mt,Bt,Lt){L.isVector4?et.set(L.x,L.y,L.z,L.w):et.set(L,Mt,Bt,Lt),Ht.viewport(R.copy(et).multiplyScalar(E).round())},this.getScissor=function(L){return L.copy(St)},this.setScissor=function(L,Mt,Bt,Lt){L.isVector4?St.set(L.x,L.y,L.z,L.w):St.set(L,Mt,Bt,Lt),Ht.scissor($.copy(St).multiplyScalar(E).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(L){Ht.setScissorTest(Ct=L)},this.setOpaqueSort=function(L){Z=L},this.setTransparentSort=function(L){tt=L},this.getClearColor=function(L){return L.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(L=!0,Mt=!0,Bt=!0){let Lt=0;if(L){let yt=!1;if(P!==null){let re=P.texture.format;yt=re===au||re===ou||re===ru}if(yt){let re=P.texture.type,xe=re===gs||re===ir||re===Vo||re===qr||re===nu||re===iu,Ae=ie.getClearColor(),Re=ie.getClearAlpha(),Oe=Ae.r,Ge=Ae.g,Ce=Ae.b;xe?(p[0]=Oe,p[1]=Ge,p[2]=Ce,p[3]=Re,I.clearBufferuiv(I.COLOR,0,p)):(y[0]=Oe,y[1]=Ge,y[2]=Ce,y[3]=Re,I.clearBufferiv(I.COLOR,0,y))}else Lt|=I.COLOR_BUFFER_BIT}Mt&&(Lt|=I.DEPTH_BUFFER_BIT),Bt&&(Lt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",ye,!1),Wt.dispose(),ee.dispose(),Gt.dispose(),S.dispose(),ft.dispose(),ct.dispose(),Be.dispose(),pt.dispose(),At.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Mo),Ot.removeEventListener("sessionend",ca),$i.stop()};function jt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let L=wt.autoReset,Mt=se.enabled,Bt=se.autoUpdate,Lt=se.needsUpdate,yt=se.type;ae(),wt.autoReset=L,se.enabled=Mt,se.autoUpdate=Bt,se.needsUpdate=Lt,se.type=yt}function ye(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ke(L){let Mt=L.target;Mt.removeEventListener("dispose",ke),_n(Mt)}function _n(L){Ln(L),Gt.remove(L)}function Ln(L){let Mt=Gt.get(L).programs;Mt!==void 0&&(Mt.forEach(function(Bt){At.releaseProgram(Bt)}),L.isShaderMaterial&&At.releaseShaderCache(L))}this.renderBufferDirect=function(L,Mt,Bt,Lt,yt,re){Mt===null&&(Mt=bt);let xe=yt.isMesh&&yt.matrixWorld.determinant()<0,Ae=fa(L,Mt,Bt,Lt,yt);Ht.setMaterial(Lt,xe);let Re=Bt.index,Oe=1;if(Lt.wireframe===!0){if(Re=gt.getWireframeAttribute(Bt),Re===void 0)return;Oe=2}let Ge=Bt.drawRange,Ce=Bt.attributes.position,tn=Ge.start*Oe,an=(Ge.start+Ge.count)*Oe;re!==null&&(tn=Math.max(tn,re.start*Oe),an=Math.min(an,(re.start+re.count)*Oe)),Re!==null?(tn=Math.max(tn,0),an=Math.min(an,Re.count)):Ce!=null&&(tn=Math.max(tn,0),an=Math.min(an,Ce.count));let mn=an-tn;if(mn<0||mn===1/0)return;Be.setup(yt,Lt,Ae,Bt,Re);let Jn,Xe=oe;if(Re!==null&&(Jn=Q.get(Re),Xe=Le,Xe.setIndex(Jn)),yt.isMesh)Lt.wireframe===!0?(Ht.setLineWidth(Lt.wireframeLinewidth*vt()),Xe.setMode(I.LINES)):Xe.setMode(I.TRIANGLES);else if(yt.isLine){let Te=Lt.linewidth;Te===void 0&&(Te=1),Ht.setLineWidth(Te*vt()),yt.isLineSegments?Xe.setMode(I.LINES):yt.isLineLoop?Xe.setMode(I.LINE_LOOP):Xe.setMode(I.LINE_STRIP)}else yt.isPoints?Xe.setMode(I.POINTS):yt.isSprite&&Xe.setMode(I.TRIANGLES);if(yt.isBatchedMesh)if(yt._multiDrawInstances!==null)Xe.renderMultiDrawInstances(yt._multiDrawStarts,yt._multiDrawCounts,yt._multiDrawCount,yt._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))Xe.renderMultiDraw(yt._multiDrawStarts,yt._multiDrawCounts,yt._multiDrawCount);else{let Te=yt._multiDrawStarts,yi=yt._multiDrawCounts,$e=yt._multiDrawCount,gn=Re?Q.get(Re).bytesPerElement:1,Zi=Gt.get(Lt).currentProgram.getUniforms();for(let Kn=0;Kn<$e;Kn++)Zi.setValue(I,"_gl_DrawID",Kn),Xe.render(Te[Kn]/gn,yi[Kn])}else if(yt.isInstancedMesh)Xe.renderInstances(tn,mn,yt.count);else if(Bt.isInstancedBufferGeometry){let Te=Bt._maxInstanceCount!==void 0?Bt._maxInstanceCount:1/0,yi=Math.min(Bt.instanceCount,Te);Xe.renderInstances(tn,mn,yi)}else Xe.render(tn,mn)};function on(L,Mt,Bt){L.transparent===!0&&L.side===dn&&L.forceSinglePass===!1?(L.side=ui,L.needsUpdate=!0,mr(L,Mt,Bt),L.side=Us,L.needsUpdate=!0,mr(L,Mt,Bt),L.side=dn):mr(L,Mt,Bt)}this.compile=function(L,Mt,Bt=null){Bt===null&&(Bt=L),m=ee.get(Bt),m.init(Mt),M.push(m),Bt.traverseVisible(function(yt){yt.isLight&&yt.layers.test(Mt.layers)&&(m.pushLight(yt),yt.castShadow&&m.pushShadow(yt))}),L!==Bt&&L.traverseVisible(function(yt){yt.isLight&&yt.layers.test(Mt.layers)&&(m.pushLight(yt),yt.castShadow&&m.pushShadow(yt))}),m.setupLights();let Lt=new Set;return L.traverse(function(yt){if(!(yt.isMesh||yt.isPoints||yt.isLine||yt.isSprite))return;let re=yt.material;if(re)if(Array.isArray(re))for(let xe=0;xe<re.length;xe++){let Ae=re[xe];on(Ae,Bt,yt),Lt.add(Ae)}else on(re,Bt,yt),Lt.add(re)}),M.pop(),m=null,Lt},this.compileAsync=function(L,Mt,Bt=null){let Lt=this.compile(L,Mt,Bt);return new Promise(yt=>{function re(){if(Lt.forEach(function(xe){Gt.get(xe).currentProgram.isReady()&&Lt.delete(xe)}),Lt.size===0){yt(L);return}setTimeout(re,10)}Tt.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let $n=null;function ci(L){$n&&$n(L)}function Mo(){$i.stop()}function ca(){$i.start()}let $i=new Md;$i.setAnimationLoop(ci),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(L){$n=L,Ot.setAnimationLoop(L),L===null?$i.stop():$i.start()},Ot.addEventListener("sessionstart",Mo),Ot.addEventListener("sessionend",ca),this.render=function(L,Mt){if(Mt!==void 0&&Mt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Mt.parent===null&&Mt.matrixWorldAutoUpdate===!0&&Mt.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(Mt),Mt=Ot.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,Mt,P),m=ee.get(L,M.length),m.init(Mt),M.push(m),mt.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse),k.setFromProjectionMatrix(mt),_t=this.localClippingEnabled,Y=zt.init(this.clippingPlanes,_t),g=Wt.get(L,b.length),g.init(),b.push(g),Ot.enabled===!0&&Ot.isPresenting===!0){let re=v.xr.getDepthSensingMesh();re!==null&&bs(re,Mt,-1/0,v.sortObjects)}bs(L,Mt,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Z,tt),ut=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,ut&&ie.addToRenderList(g,L),this.info.render.frame++,Y===!0&&zt.beginShadows();let Bt=m.state.shadowsArray;se.render(Bt,L,Mt),Y===!0&&zt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Lt=g.opaque,yt=g.transmissive;if(m.setupLights(),Mt.isArrayCamera){let re=Mt.cameras;if(yt.length>0)for(let xe=0,Ae=re.length;xe<Ae;xe++){let Re=re[xe];bo(Lt,yt,L,Re)}ut&&ie.render(L);for(let xe=0,Ae=re.length;xe<Ae;xe++){let Re=re[xe];ha(g,L,Re,Re.viewport)}}else yt.length>0&&bo(Lt,yt,L,Mt),ut&&ie.render(L),ha(g,L,Mt);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),L.isScene===!0&&L.onAfterRender(v,L,Mt),Be.resetDefaultState(),w=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],Y===!0&&zt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function bs(L,Mt,Bt,Lt){if(L.visible===!1)return;if(L.layers.test(Mt.layers)){if(L.isGroup)Bt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Mt);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||k.intersectsSprite(L)){Lt&&B.setFromMatrixPosition(L.matrixWorld).applyMatrix4(mt);let xe=ct.update(L),Ae=L.material;Ae.visible&&g.push(L,xe,Ae,Bt,B.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||k.intersectsObject(L))){let xe=ct.update(L),Ae=L.material;if(Lt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),B.copy(L.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),B.copy(xe.boundingSphere.center)),B.applyMatrix4(L.matrixWorld).applyMatrix4(mt)),Array.isArray(Ae)){let Re=xe.groups;for(let Oe=0,Ge=Re.length;Oe<Ge;Oe++){let Ce=Re[Oe],tn=Ae[Ce.materialIndex];tn&&tn.visible&&g.push(L,xe,tn,Bt,B.z,Ce)}}else Ae.visible&&g.push(L,xe,Ae,Bt,B.z,null)}}let re=L.children;for(let xe=0,Ae=re.length;xe<Ae;xe++)bs(re[xe],Mt,Bt,Lt)}function ha(L,Mt,Bt,Lt){let yt=L.opaque,re=L.transmissive,xe=L.transparent;m.setupLightsView(Bt),Y===!0&&zt.setGlobalState(v.clippingPlanes,Bt),Lt&&Ht.viewport(R.copy(Lt)),yt.length>0&&Zn(yt,Mt,Bt),re.length>0&&Zn(re,Mt,Bt),xe.length>0&&Zn(xe,Mt,Bt),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function bo(L,Mt,Bt,Lt){if((Bt.isScene===!0?Bt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Lt.id]===void 0&&(m.state.transmissionRenderTarget[Lt.id]=new An(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?ei:gs,minFilter:ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nn.workingColorSpace}));let re=m.state.transmissionRenderTarget[Lt.id],xe=Lt.viewport||R;re.setSize(xe.z,xe.w);let Ae=v.getRenderTarget();v.setRenderTarget(re),v.getClearColor(J),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),ut&&ie.render(Bt);let Re=v.toneMapping;v.toneMapping=Ri;let Oe=Lt.viewport;if(Lt.viewport!==void 0&&(Lt.viewport=void 0),m.setupLightsView(Lt),Y===!0&&zt.setGlobalState(v.clippingPlanes,Lt),Zn(L,Bt,Lt),C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ce=0,tn=Mt.length;Ce<tn;Ce++){let an=Mt[Ce],mn=an.object,Jn=an.geometry,Xe=an.material,Te=an.group;if(Xe.side===dn&&mn.layers.test(Lt.layers)){let yi=Xe.side;Xe.side=ui,Xe.needsUpdate=!0,wo(mn,Bt,Lt,Jn,Xe,Te),Xe.side=yi,Xe.needsUpdate=!0,Ge=!0}}Ge===!0&&(C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re))}v.setRenderTarget(Ae),v.setClearColor(J,G),Oe!==void 0&&(Lt.viewport=Oe),v.toneMapping=Re}function Zn(L,Mt,Bt){let Lt=Mt.isScene===!0?Mt.overrideMaterial:null;for(let yt=0,re=L.length;yt<re;yt++){let xe=L[yt],Ae=xe.object,Re=xe.geometry,Oe=Lt===null?xe.material:Lt,Ge=xe.group;Ae.layers.test(Bt.layers)&&wo(Ae,Mt,Bt,Re,Oe,Ge)}}function wo(L,Mt,Bt,Lt,yt,re){L.onBeforeRender(v,Mt,Bt,Lt,yt,re),L.modelViewMatrix.multiplyMatrices(Bt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),yt.onBeforeRender(v,Mt,Bt,Lt,L,re),yt.transparent===!0&&yt.side===dn&&yt.forceSinglePass===!1?(yt.side=ui,yt.needsUpdate=!0,v.renderBufferDirect(Bt,Mt,Lt,yt,L,re),yt.side=Us,yt.needsUpdate=!0,v.renderBufferDirect(Bt,Mt,Lt,yt,L,re),yt.side=dn):v.renderBufferDirect(Bt,Mt,Lt,yt,L,re),L.onAfterRender(v,Mt,Bt,Lt,yt,re)}function mr(L,Mt,Bt){Mt.isScene!==!0&&(Mt=bt);let Lt=Gt.get(L),yt=m.state.lights,re=m.state.shadowsArray,xe=yt.state.version,Ae=At.getParameters(L,yt.state,re,Mt,Bt),Re=At.getProgramCacheKey(Ae),Oe=Lt.programs;Lt.environment=L.isMeshStandardMaterial?Mt.environment:null,Lt.fog=Mt.fog,Lt.envMap=(L.isMeshStandardMaterial?ft:S).get(L.envMap||Lt.environment),Lt.envMapRotation=Lt.environment!==null&&L.envMap===null?Mt.environmentRotation:L.envMapRotation,Oe===void 0&&(L.addEventListener("dispose",ke),Oe=new Map,Lt.programs=Oe);let Ge=Oe.get(Re);if(Ge!==void 0){if(Lt.currentProgram===Ge&&Lt.lightsStateVersion===xe)return So(L,Ae),Ge}else Ae.uniforms=At.getUniforms(L),L.onBeforeCompile(Ae,v),Ge=At.acquireProgram(Ae,Re),Oe.set(Re,Ge),Lt.uniforms=Ae.uniforms;let Ce=Lt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ce.clippingPlanes=zt.uniform),So(L,Ae),Lt.needsLights=pa(L),Lt.lightsStateVersion=xe,Lt.needsLights&&(Ce.ambientLightColor.value=yt.state.ambient,Ce.lightProbe.value=yt.state.probe,Ce.directionalLights.value=yt.state.directional,Ce.directionalLightShadows.value=yt.state.directionalShadow,Ce.spotLights.value=yt.state.spot,Ce.spotLightShadows.value=yt.state.spotShadow,Ce.rectAreaLights.value=yt.state.rectArea,Ce.ltc_1.value=yt.state.rectAreaLTC1,Ce.ltc_2.value=yt.state.rectAreaLTC2,Ce.pointLights.value=yt.state.point,Ce.pointLightShadows.value=yt.state.pointShadow,Ce.hemisphereLights.value=yt.state.hemi,Ce.directionalShadowMap.value=yt.state.directionalShadowMap,Ce.directionalShadowMatrix.value=yt.state.directionalShadowMatrix,Ce.spotShadowMap.value=yt.state.spotShadowMap,Ce.spotLightMatrix.value=yt.state.spotLightMatrix,Ce.spotLightMap.value=yt.state.spotLightMap,Ce.pointShadowMap.value=yt.state.pointShadowMap,Ce.pointShadowMatrix.value=yt.state.pointShadowMatrix),Lt.currentProgram=Ge,Lt.uniformsList=null,Ge}function ua(L){if(L.uniformsList===null){let Mt=L.currentProgram.getUniforms();L.uniformsList=Vr.seqWithValue(Mt.seq,L.uniforms)}return L.uniformsList}function So(L,Mt){let Bt=Gt.get(L);Bt.outputColorSpace=Mt.outputColorSpace,Bt.batching=Mt.batching,Bt.batchingColor=Mt.batchingColor,Bt.instancing=Mt.instancing,Bt.instancingColor=Mt.instancingColor,Bt.instancingMorph=Mt.instancingMorph,Bt.skinning=Mt.skinning,Bt.morphTargets=Mt.morphTargets,Bt.morphNormals=Mt.morphNormals,Bt.morphColors=Mt.morphColors,Bt.morphTargetsCount=Mt.morphTargetsCount,Bt.numClippingPlanes=Mt.numClippingPlanes,Bt.numIntersection=Mt.numClipIntersection,Bt.vertexAlphas=Mt.vertexAlphas,Bt.vertexTangents=Mt.vertexTangents,Bt.toneMapping=Mt.toneMapping}function fa(L,Mt,Bt,Lt,yt){Mt.isScene!==!0&&(Mt=bt),C.resetTextureUnits();let re=Mt.fog,xe=Lt.isMeshStandardMaterial?Mt.environment:null,Ae=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:so,Re=(Lt.isMeshStandardMaterial?ft:S).get(Lt.envMap||xe),Oe=Lt.vertexColors===!0&&!!Bt.attributes.color&&Bt.attributes.color.itemSize===4,Ge=!!Bt.attributes.tangent&&(!!Lt.normalMap||Lt.anisotropy>0),Ce=!!Bt.morphAttributes.position,tn=!!Bt.morphAttributes.normal,an=!!Bt.morphAttributes.color,mn=Ri;Lt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(mn=v.toneMapping);let Jn=Bt.morphAttributes.position||Bt.morphAttributes.normal||Bt.morphAttributes.color,Xe=Jn!==void 0?Jn.length:0,Te=Gt.get(Lt),yi=m.state.lights;if(Y===!0&&(_t===!0||L!==_)){let ii=L===_&&Lt.id===w;zt.setState(Lt,L,ii)}let $e=!1;Lt.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==yi.state.version||Te.outputColorSpace!==Ae||yt.isBatchedMesh&&Te.batching===!1||!yt.isBatchedMesh&&Te.batching===!0||yt.isBatchedMesh&&Te.batchingColor===!0&&yt.colorTexture===null||yt.isBatchedMesh&&Te.batchingColor===!1&&yt.colorTexture!==null||yt.isInstancedMesh&&Te.instancing===!1||!yt.isInstancedMesh&&Te.instancing===!0||yt.isSkinnedMesh&&Te.skinning===!1||!yt.isSkinnedMesh&&Te.skinning===!0||yt.isInstancedMesh&&Te.instancingColor===!0&&yt.instanceColor===null||yt.isInstancedMesh&&Te.instancingColor===!1&&yt.instanceColor!==null||yt.isInstancedMesh&&Te.instancingMorph===!0&&yt.morphTexture===null||yt.isInstancedMesh&&Te.instancingMorph===!1&&yt.morphTexture!==null||Te.envMap!==Re||Lt.fog===!0&&Te.fog!==re||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==zt.numPlanes||Te.numIntersection!==zt.numIntersection)||Te.vertexAlphas!==Oe||Te.vertexTangents!==Ge||Te.morphTargets!==Ce||Te.morphNormals!==tn||Te.morphColors!==an||Te.toneMapping!==mn||Te.morphTargetsCount!==Xe)&&($e=!0):($e=!0,Te.__version=Lt.version);let gn=Te.currentProgram;$e===!0&&(gn=mr(Lt,Mt,yt));let Zi=!1,Kn=!1,ws=!1,Ze=gn.getUniforms(),jn=Te.uniforms;if(Ht.useProgram(gn.program)&&(Zi=!0,Kn=!0,ws=!0),Lt.id!==w&&(w=Lt.id,Kn=!0),Zi||_!==L){Ht.buffers.depth.getReversed()?(V.copy(L.projectionMatrix),M0(V),b0(V),Ze.setValue(I,"projectionMatrix",V)):Ze.setValue(I,"projectionMatrix",L.projectionMatrix),Ze.setValue(I,"viewMatrix",L.matrixWorldInverse);let Ji=Ze.map.cameraPosition;Ji!==void 0&&Ji.setValue(I,xt.setFromMatrixPosition(L.matrixWorld)),qt.logarithmicDepthBuffer&&Ze.setValue(I,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Lt.isMeshPhongMaterial||Lt.isMeshToonMaterial||Lt.isMeshLambertMaterial||Lt.isMeshBasicMaterial||Lt.isMeshStandardMaterial||Lt.isShaderMaterial)&&Ze.setValue(I,"isOrthographic",L.isOrthographicCamera===!0),_!==L&&(_=L,Kn=!0,ws=!0)}if(yt.isSkinnedMesh){Ze.setOptional(I,yt,"bindMatrix"),Ze.setOptional(I,yt,"bindMatrixInverse");let ii=yt.skeleton;ii&&(ii.boneTexture===null&&ii.computeBoneTexture(),Ze.setValue(I,"boneTexture",ii.boneTexture,C))}yt.isBatchedMesh&&(Ze.setOptional(I,yt,"batchingTexture"),Ze.setValue(I,"batchingTexture",yt._matricesTexture,C),Ze.setOptional(I,yt,"batchingIdTexture"),Ze.setValue(I,"batchingIdTexture",yt._indirectTexture,C),Ze.setOptional(I,yt,"batchingColorTexture"),yt._colorsTexture!==null&&Ze.setValue(I,"batchingColorTexture",yt._colorsTexture,C));let qs=Bt.morphAttributes;if((qs.position!==void 0||qs.normal!==void 0||qs.color!==void 0)&&ve.update(yt,Bt,gn),(Kn||Te.receiveShadow!==yt.receiveShadow)&&(Te.receiveShadow=yt.receiveShadow,Ze.setValue(I,"receiveShadow",yt.receiveShadow)),Lt.isMeshGouraudMaterial&&Lt.envMap!==null&&(jn.envMap.value=Re,jn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Lt.isMeshStandardMaterial&&Lt.envMap===null&&Mt.environment!==null&&(jn.envMapIntensity.value=Mt.environmentIntensity),Kn&&(Ze.setValue(I,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&da(jn,ws),re&&Lt.fog===!0&&Dt.refreshFogUniforms(jn,re),Dt.refreshMaterialUniforms(jn,Lt,E,j,m.state.transmissionRenderTarget[L.id]),Vr.upload(I,ua(Te),jn,C)),Lt.isShaderMaterial&&Lt.uniformsNeedUpdate===!0&&(Vr.upload(I,ua(Te),jn,C),Lt.uniformsNeedUpdate=!1),Lt.isSpriteMaterial&&Ze.setValue(I,"center",yt.center),Ze.setValue(I,"modelViewMatrix",yt.modelViewMatrix),Ze.setValue(I,"normalMatrix",yt.normalMatrix),Ze.setValue(I,"modelMatrix",yt.matrixWorld),Lt.isShaderMaterial||Lt.isRawShaderMaterial){let ii=Lt.uniformsGroups;for(let Ji=0,Ki=ii.length;Ji<Ki;Ji++){let ma=ii[Ji];pt.update(ma,gn),pt.bind(ma,gn)}}return gn}function da(L,Mt){L.ambientLightColor.needsUpdate=Mt,L.lightProbe.needsUpdate=Mt,L.directionalLights.needsUpdate=Mt,L.directionalLightShadows.needsUpdate=Mt,L.pointLights.needsUpdate=Mt,L.pointLightShadows.needsUpdate=Mt,L.spotLights.needsUpdate=Mt,L.spotLightShadows.needsUpdate=Mt,L.rectAreaLights.needsUpdate=Mt,L.hemisphereLights.needsUpdate=Mt}function pa(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(L,Mt,Bt){Gt.get(L.texture).__webglTexture=Mt,Gt.get(L.depthTexture).__webglTexture=Bt;let Lt=Gt.get(L);Lt.__hasExternalTextures=!0,Lt.__autoAllocateDepthBuffer=Bt===void 0,Lt.__autoAllocateDepthBuffer||Tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Mt){let Bt=Gt.get(L);Bt.__webglFramebuffer=Mt,Bt.__useDefaultFramebuffer=Mt===void 0},this.setRenderTarget=function(L,Mt=0,Bt=0){P=L,T=Mt,A=Bt;let Lt=!0,yt=null,re=!1,xe=!1;if(L){let Re=Gt.get(L);if(Re.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(I.FRAMEBUFFER,null),Lt=!1;else if(Re.__webglFramebuffer===void 0)C.setupRenderTarget(L);else if(Re.__hasExternalTextures)C.rebindTextures(L,Gt.get(L.texture).__webglTexture,Gt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ce=L.depthTexture;if(Re.__boundDepthTexture!==Ce){if(Ce!==null&&Gt.has(Ce)&&(L.width!==Ce.image.width||L.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(L)}}let Oe=L.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(xe=!0);let Ge=Gt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ge[Mt])?yt=Ge[Mt][Bt]:yt=Ge[Mt],re=!0):L.samples>0&&C.useMultisampledRTT(L)===!1?yt=Gt.get(L).__webglMultisampledFramebuffer:Array.isArray(Ge)?yt=Ge[Bt]:yt=Ge,R.copy(L.viewport),$.copy(L.scissor),F=L.scissorTest}else R.copy(et).multiplyScalar(E).floor(),$.copy(St).multiplyScalar(E).floor(),F=Ct;if(Ht.bindFramebuffer(I.FRAMEBUFFER,yt)&&Lt&&Ht.drawBuffers(L,yt),Ht.viewport(R),Ht.scissor($),Ht.setScissorTest(F),re){let Re=Gt.get(L.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Re.__webglTexture,Bt)}else if(xe){let Re=Gt.get(L.texture),Oe=Mt||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.__webglTexture,Bt||0,Oe)}w=-1},this.readRenderTargetPixels=function(L,Mt,Bt,Lt,yt,re,xe){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Gt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&xe!==void 0&&(Ae=Ae[xe]),Ae){Ht.bindFramebuffer(I.FRAMEBUFFER,Ae);try{let Re=L.texture,Oe=Re.format,Ge=Re.type;if(!qt.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Mt>=0&&Mt<=L.width-Lt&&Bt>=0&&Bt<=L.height-yt&&I.readPixels(Mt,Bt,Lt,yt,Ee.convert(Oe),Ee.convert(Ge),re)}finally{let Re=P!==null?Gt.get(P).__webglFramebuffer:null;Ht.bindFramebuffer(I.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(L,Mt,Bt,Lt,yt,re,xe){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Gt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&xe!==void 0&&(Ae=Ae[xe]),Ae){let Re=L.texture,Oe=Re.format,Ge=Re.type;if(!qt.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Mt>=0&&Mt<=L.width-Lt&&Bt>=0&&Bt<=L.height-yt){Ht.bindFramebuffer(I.FRAMEBUFFER,Ae);let Ce=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ce),I.bufferData(I.PIXEL_PACK_BUFFER,re.byteLength,I.STREAM_READ),I.readPixels(Mt,Bt,Lt,yt,Ee.convert(Oe),Ee.convert(Ge),0);let tn=P!==null?Gt.get(P).__webglFramebuffer:null;Ht.bindFramebuffer(I.FRAMEBUFFER,tn);let an=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await _0(I,an,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ce),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,re),I.deleteBuffer(Ce),I.deleteSync(an),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Mt=null,Bt=0){L.isTexture!==!0&&(Uo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Mt=arguments[0]||null,L=arguments[1]);let Lt=Math.pow(2,-Bt),yt=Math.floor(L.image.width*Lt),re=Math.floor(L.image.height*Lt),xe=Mt!==null?Mt.x:0,Ae=Mt!==null?Mt.y:0;C.setTexture2D(L,0),I.copyTexSubImage2D(I.TEXTURE_2D,Bt,0,0,xe,Ae,yt,re),Ht.unbindTexture()},this.copyTextureToTexture=function(L,Mt,Bt=null,Lt=null,yt=0){L.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture function signature has changed."),Lt=arguments[0]||null,L=arguments[1],Mt=arguments[2],yt=arguments[3]||0,Bt=null);let re,xe,Ae,Re,Oe,Ge,Ce,tn,an,mn=L.isCompressedTexture?L.mipmaps[yt]:L.image;Bt!==null?(re=Bt.max.x-Bt.min.x,xe=Bt.max.y-Bt.min.y,Ae=Bt.isBox3?Bt.max.z-Bt.min.z:1,Re=Bt.min.x,Oe=Bt.min.y,Ge=Bt.isBox3?Bt.min.z:0):(re=mn.width,xe=mn.height,Ae=mn.depth||1,Re=0,Oe=0,Ge=0),Lt!==null?(Ce=Lt.x,tn=Lt.y,an=Lt.z):(Ce=0,tn=0,an=0);let Jn=Ee.convert(Mt.format),Xe=Ee.convert(Mt.type),Te;Mt.isData3DTexture?(C.setTexture3D(Mt,0),Te=I.TEXTURE_3D):Mt.isDataArrayTexture||Mt.isCompressedArrayTexture?(C.setTexture2DArray(Mt,0),Te=I.TEXTURE_2D_ARRAY):(C.setTexture2D(Mt,0),Te=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Mt.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Mt.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Mt.unpackAlignment);let yi=I.getParameter(I.UNPACK_ROW_LENGTH),$e=I.getParameter(I.UNPACK_IMAGE_HEIGHT),gn=I.getParameter(I.UNPACK_SKIP_PIXELS),Zi=I.getParameter(I.UNPACK_SKIP_ROWS),Kn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,mn.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mn.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Re),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ge);let ws=L.isDataArrayTexture||L.isData3DTexture,Ze=Mt.isDataArrayTexture||Mt.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let jn=Gt.get(L),qs=Gt.get(Mt),ii=Gt.get(jn.__renderTarget),Ji=Gt.get(qs.__renderTarget);Ht.bindFramebuffer(I.READ_FRAMEBUFFER,ii.__webglFramebuffer),Ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ji.__webglFramebuffer);for(let Ki=0;Ki<Ae;Ki++)ws&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.get(L).__webglTexture,yt,Ge+Ki),L.isDepthTexture?(Ze&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.get(Mt).__webglTexture,yt,an+Ki),I.blitFramebuffer(Re,Oe,re,xe,Ce,tn,re,xe,I.DEPTH_BUFFER_BIT,I.NEAREST)):Ze?I.copyTexSubImage3D(Te,yt,Ce,tn,an+Ki,Re,Oe,re,xe):I.copyTexSubImage2D(Te,yt,Ce,tn,an+Ki,Re,Oe,re,xe);Ht.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ze?L.isDataTexture||L.isData3DTexture?I.texSubImage3D(Te,yt,Ce,tn,an,re,xe,Ae,Jn,Xe,mn.data):Mt.isCompressedArrayTexture?I.compressedTexSubImage3D(Te,yt,Ce,tn,an,re,xe,Ae,Jn,mn.data):I.texSubImage3D(Te,yt,Ce,tn,an,re,xe,Ae,Jn,Xe,mn):L.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,yt,Ce,tn,re,xe,Jn,Xe,mn.data):L.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,yt,Ce,tn,mn.width,mn.height,Jn,mn.data):I.texSubImage2D(I.TEXTURE_2D,yt,Ce,tn,re,xe,Jn,Xe,mn);I.pixelStorei(I.UNPACK_ROW_LENGTH,yi),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$e),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Zi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Kn),yt===0&&Mt.generateMipmaps&&I.generateMipmap(Te),Ht.unbindTexture()},this.copyTextureToTexture3D=function(L,Mt,Bt=null,Lt=null,yt=0){return L.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Bt=arguments[0]||null,Lt=arguments[1]||null,L=arguments[2],Mt=arguments[3],yt=arguments[4]||0),Uo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Mt,Bt,Lt,yt)},this.initRenderTarget=function(L){Gt.get(L).__webglFramebuffer===void 0&&C.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?C.setTextureCube(L,0):L.isData3DTexture?C.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?C.setTexture2DArray(L,0):C.setTexture2D(L,0),Ht.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,Ht.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ps}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=nn._getDrawingBufferColorSpace(t),e.unpackColorSpace=nn._getUnpackColorSpace()}},jr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hh,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ri=new ht,Yo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$o=class extends Os{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dr,Co=new ht,Lr=new ht,Ur=new ht,Nr=new Kt,Po=new Kt,Td=new Ke,Ba=new ht,Io=new ht,Oa=new ht,Vf=new Kt,Mc=new Kt,Gf=new Kt,al=class extends Rn{constructor(t=new $o){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ol(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new Yo(n,3,0,!1)),Dr.setAttribute("uv",new Yo(n,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new Kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),Td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Ur.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ka(Ba.set(-.5,-.5,0),Ur,o,Lr,s,r),ka(Io.set(.5,-.5,0),Ur,o,Lr,s,r),ka(Oa.set(.5,.5,0),Ur,o,Lr,s,r),Vf.set(0,0),Mc.set(1,0),Gf.set(1,1);let a=t.ray.intersectTriangle(Ba,Io,Oa,!1,Co);if(a===null&&(ka(Io.set(-.5,.5,0),Ur,o,Lr,s,r),Mc.set(0,1),a=t.ray.intersectTriangle(Ba,Oa,Io,!1,Co),a===null))return;let l=t.ray.origin.distanceTo(Co);l<t.near||l>t.far||e.push({distance:l,point:Co.clone(),uv:Ds.getInterpolation(Co,Ba,Io,Oa,Vf,Mc,Gf,new Kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ka(i,t,e,n,s,r){Nr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Po.x=r*Nr.x-s*Nr.y,Po.y=s*Nr.x+r*Nr.y):Po.copy(Nr),i.copy(t),i.x+=Po.x,i.y+=Po.y,i.applyMatrix4(Td)}var za=new ht,Wf=new ht,ll=class extends Rn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){za.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(za);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){za.setFromMatrixPosition(t.matrixWorld),Wf.setFromMatrixPosition(this.matrixWorld);let n=za.distanceTo(Wf)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var Th=class extends zn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=bi,h=bi,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=class extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new Ke,Xf=new Ke,Ha=[],qf=new xs,mv=new Ke,Do=new We,Lo=new vs,fi=class extends We{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),qf.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),Lo.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(n),t.ray.intersectsSphere(Lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Xf.multiplyMatrices(n,Fr),Do.matrixWorld=Xf,Do.raycast(t,Ha);for(let o=0,a=Ha.length;o<a;o++){let l=Ha[o];l.instanceId=r,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Th(new Float32Array(s*this.count),s,this.count,su,Qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var di=class extends zn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Kt:new ht);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new ht,s=[],r=[],o=[],a=new ht,l=new Ke;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new ht)}r[0]=new ht,o[0]=new ht;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(qn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zo=class extends Ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ah=class extends Zo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Va=new ht,bc=new uu,wc=new uu,Sc=new uu,Rh=class extends Ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ht){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Va.subVectors(s[0],s[1]).add(s[0]),c=Va);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),bc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,y,g),wc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,y,g),Sc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),wc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Sc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(bc.calc(l),wc.calc(l),Sc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function gv(i,t){let e=1-i;return e*e*t}function xv(i,t){return 2*(1-i)*i*t}function vv(i,t){return i*i*t}function ko(i,t,e,n){return gv(i,t)+xv(i,e)+vv(i,n)}function yv(i,t){let e=1-i;return e*e*e*t}function _v(i,t){let e=1-i;return 3*e*e*i*t}function Mv(i,t){return 3*(1-i)*i*i*t}function bv(i,t){return i*i*i*t}function zo(i,t,e,n,s){return yv(i,t)+_v(i,e)+Mv(i,n)+bv(i,s)}var cl=class extends Ci{constructor(t=new Kt,e=new Kt,n=new Kt,s=new Kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Kt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zo(t,s.x,r.x,o.x,a.x),zo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ch=class extends Ci{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zo(t,s.x,r.x,o.x,a.x),zo(t,s.y,r.y,o.y,a.y),zo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends Ci{constructor(t=new Kt,e=new Kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ph=class extends Ci{constructor(t=new ht,e=new ht){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Ci{constructor(t=new Kt,e=new Kt,n=new Kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Kt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ih=class extends Ci{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y),ko(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Kt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Yf(a,l.x,c.x,h.x,f.x),Yf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Kt().fromArray(s))}return this}},Dh=Object.freeze({__proto__:null,ArcCurve:Ah,CatmullRomCurve3:Rh,CubicBezierCurve:cl,CubicBezierCurve3:Ch,EllipseCurve:Zo,LineCurve:hl,LineCurve3:Ph,QuadraticBezierCurve:ul,QuadraticBezierCurve3:Ih,SplineCurve:fl}),Lh=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Dh[s.type]().fromJSON(s))}return this}},dl=class extends Lh{constructor(t){super(),this.type="Path",this.currentPoint=new Kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new hl(this.currentPoint.clone(),new Kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ul(this.currentPoint.clone(),new Kt(t,e),new Kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new cl(this.currentPoint.clone(),new Kt(t,e),new Kt(n,s),new Kt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Zo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var zs=class i extends je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ht,h=new Kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pn=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,y=[],g=n/2,m=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(d,2));function b(){let v=new ht,N=new ht,T=0,A=(e-t)/n;for(let P=0;P<=r;P++){let w=[],_=P/r,R=_*(e-t)+t;for(let $=0;$<=s;$++){let F=$/s,J=F*l+a,G=Math.sin(J),D=Math.cos(J);N.x=R*G,N.y=-_*n+g,N.z=R*D,f.push(N.x,N.y,N.z),v.set(G,A,D).normalize(),u.push(v.x,v.y,v.z),d.push(F,1-_),w.push(p++)}y.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let _=y[w][P],R=y[w+1][P],$=y[w+1][P+1],F=y[w][P+1];(t>0||w!==0)&&(h.push(_,R,F),T+=3),(e>0||w!==r-1)&&(h.push(R,$,F),T+=3)}c.addGroup(m,T,0),m+=T}function M(v){let N=p,T=new Kt,A=new ht,P=0,w=v===!0?t:e,_=v===!0?1:-1;for(let $=1;$<=s;$++)f.push(0,g*_,0),u.push(0,_,0),d.push(.5,.5),p++;let R=p;for(let $=0;$<=s;$++){let J=$/s*l+a,G=Math.cos(J),D=Math.sin(J);A.x=w*D,A.y=g*_,A.z=w*G,f.push(A.x,A.y,A.z),u.push(0,_,0),T.x=G*.5+.5,T.y=D*.5*_+.5,d.push(T.x,T.y),p++}for(let $=0;$<s;$++){let F=N+$,J=R+$;v===!0?h.push(J,J+1,F):h.push(J+1,J,F),P+=3}c.addGroup(m,P,v===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pl=class i extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new ht,v=new ht,N=new ht;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],v),d(e[T+2],N),l(M,v,N,b)}function l(b,M,v,N){let T=N+1,A=[];for(let P=0;P<=T;P++){A[P]=[];let w=b.clone().lerp(v,P/T),_=M.clone().lerp(v,P/T),R=T-P;for(let $=0;$<=R;$++)$===0&&P===T?A[P][$]=w:A[P][$]=w.clone().lerp(_,$/R)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){let _=Math.floor(w/2);w%2===0?(u(A[P][_+1]),u(A[P+1][_]),u(A[P][_])):(u(A[P][_+1]),u(A[P+1][_+1]),u(A[P+1][_]))}}function c(b){let M=new ht;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(b),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let b=new ht;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let v=g(b)/2/Math.PI+.5,N=m(b)/Math.PI+.5;o.push(v,1-N)}p(),f()}function f(){for(let b=0;b<o.length;b+=6){let M=o[b+0],v=o[b+2],N=o[b+4],T=Math.max(M,v,N),A=Math.min(M,v,N);T>.9&&A<.1&&(M<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),N<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,M){let v=b*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let b=new ht,M=new ht,v=new ht,N=new ht,T=new Kt,A=new Kt,P=new Kt;for(let w=0,_=0;w<r.length;w+=9,_+=6){b.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),T.set(o[_+0],o[_+1]),A.set(o[_+2],o[_+3]),P.set(o[_+4],o[_+5]),N.copy(b).add(M).add(v).divideScalar(3);let R=g(N);y(T,_+0,b,R),y(A,_+2,M,R),y(P,_+4,v,R)}}function y(b,M,v,N){N<0&&b.x===1&&(o[M]=b.x-1),v.x===0&&v.z===0&&(o[M]=N/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Qr=class i extends pl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Pi=class extends dl{constructor(t){super(t),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new dl().fromJSON(s))}return this}},wv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ad(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=Rv(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)f=i[p],u=i[p+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Jo(r,o,e,a,l,d,0),o}};function Ad(i,t,e,n,s){let r,o;if(s===kv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=$f(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=$f(r,i[r],i[r+1],o);return o&&El(o,o.next)&&(jo(o),o=o.next),o}function rr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(El(e,e.next)||Tn(e.prev,e,e.next)===0)){if(jo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Jo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Lv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Ev(i,n,s,r):Sv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),jo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Tv(rr(i),t,e),Jo(i,t,e,n,s,r,2)):o===2&&Av(i,t,e,n,s,r):Jo(rr(i),t,e,n,s,r,1);break}}}function Sv(i){let t=i.prev,e=i,n=i.next;if(Tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Or(s,a,r,l,o,c,p.x,p.y)&&Tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ev(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<f?h<u?h:u:f<u?f:u,y=a>l?a>c?a:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,m=Uh(d,p,t,e,n),b=Uh(y,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=b;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Or(a,h,l,f,c,u,M.x,M.y)&&Tn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Or(a,h,l,f,c,u,v.x,v.y)&&Tn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Or(a,h,l,f,c,u,M.x,M.y)&&Tn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Or(a,h,l,f,c,u,v.x,v.y)&&Tn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Tv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!El(s,r)&&Rd(s,n,n.next,r)&&Ko(s,r)&&Ko(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),jo(n),jo(n.next),n=i=r),n=n.next}while(n!==i);return rr(n)}function Av(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fv(o,a)){let l=Cd(o,a);o=rr(o,o.next),l=rr(l,l.next),Jo(o,t,e,n,s,r,0),Jo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rv(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ad(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Nv(c));for(s.sort(Cv),r=0;r<s.length;r++)e=Pv(s[r],e);return e}function Cv(i,t){return i.x-t.x}function Pv(i,t){let e=Iv(i,t);if(!e)return t;let n=Cd(e,i);return rr(n,n.next),rr(e,e.next)}function Iv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Or(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Ko(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Dv(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Dv(i,t){return Tn(i.prev,i,t.prev)<0&&Tn(t.next,i,i.next)<0}function Lv(i,t,e,n){let s=i;do s.z===0&&(s.z=Uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Uv(s)}function Uv(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Nv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Or(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Fv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bv(i,t)&&(Ko(i,t)&&Ko(t,i)&&Ov(i,t)&&(Tn(i.prev,i,t.prev)||Tn(i,t.prev,t))||El(i,t)&&Tn(i.prev,i,i.next)>0&&Tn(t.prev,t,t.next)>0)}function Tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function El(i,t){return i.x===t.x&&i.y===t.y}function Rd(i,t,e,n){let s=Wa(Tn(i,t,e)),r=Wa(Tn(i,t,n)),o=Wa(Tn(e,n,i)),a=Wa(Tn(e,n,t));return!!(s!==r&&o!==a||s===0&&Ga(i,e,t)||r===0&&Ga(i,n,t)||o===0&&Ga(e,i,n)||a===0&&Ga(e,t,n))}function Ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wa(i){return i>0?1:i<0?-1:0}function Bv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ko(i,t){return Tn(i.prev,i,i.next)<0?Tn(i,t,i.next)>=0&&Tn(i,i.prev,t)>=0:Tn(i,t,i.prev)<0||Tn(i,i.next,t)<0}function Ov(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cd(i,t){let e=new Nh(i.i,i.x,i.y),n=new Nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $f(i,t,e,n){let s=new Nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zf(t),Jf(n,t);let o=t.length;e.forEach(Zf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Jf(n,e[l]);let a=wv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ml=class i extends je{constructor(t=new Pi([new Kt(.5,.5),new Kt(-.5,.5),new Kt(-.5,-.5),new Kt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:zv,M,v=!1,N,T,A,P;m&&(M=m.getSpacedPoints(h),v=!0,u=!1,N=m.computeFrenetFrames(h,!1),T=new ht,A=new ht,P=new ht),u||(g=0,d=0,p=0,y=0);let w=a.extractPoints(c),_=w.shape,R=w.holes;if(!Ls.isClockWise(_)){_=_.reverse();for(let ut=0,vt=R.length;ut<vt;ut++){let I=R[ut];Ls.isClockWise(I)&&(R[ut]=I.reverse())}}let F=Ls.triangulateShape(_,R),J=_;for(let ut=0,vt=R.length;ut<vt;ut++){let I=R[ut];_=_.concat(I)}function G(ut,vt,I){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(vt,I)}let D=_.length,j=F.length;function E(ut,vt,I){let kt,Tt,qt,Ht=ut.x-vt.x,wt=ut.y-vt.y,Gt=I.x-ut.x,C=I.y-ut.y,S=Ht*Ht+wt*wt,ft=Ht*C-wt*Gt;if(Math.abs(ft)>Number.EPSILON){let Q=Math.sqrt(S),gt=Math.sqrt(Gt*Gt+C*C),ct=vt.x-wt/Q,At=vt.y+Ht/Q,Dt=I.x-C/gt,Wt=I.y+Gt/gt,ee=((Dt-ct)*C-(Wt-At)*Gt)/(Ht*C-wt*Gt);kt=ct+Ht*ee-ut.x,Tt=At+wt*ee-ut.y;let zt=kt*kt+Tt*Tt;if(zt<=2)return new Kt(kt,Tt);qt=Math.sqrt(zt/2)}else{let Q=!1;Ht>Number.EPSILON?Gt>Number.EPSILON&&(Q=!0):Ht<-Number.EPSILON?Gt<-Number.EPSILON&&(Q=!0):Math.sign(wt)===Math.sign(C)&&(Q=!0),Q?(kt=-wt,Tt=Ht,qt=Math.sqrt(S)):(kt=Ht,Tt=wt,qt=Math.sqrt(S/2))}return new Kt(kt/qt,Tt/qt)}let Z=[];for(let ut=0,vt=J.length,I=vt-1,kt=ut+1;ut<vt;ut++,I++,kt++)I===vt&&(I=0),kt===vt&&(kt=0),Z[ut]=E(J[ut],J[I],J[kt]);let tt=[],et,St=Z.concat();for(let ut=0,vt=R.length;ut<vt;ut++){let I=R[ut];et=[];for(let kt=0,Tt=I.length,qt=Tt-1,Ht=kt+1;kt<Tt;kt++,qt++,Ht++)qt===Tt&&(qt=0),Ht===Tt&&(Ht=0),et[kt]=E(I[kt],I[qt],I[Ht]);tt.push(et),St=St.concat(et)}for(let ut=0;ut<g;ut++){let vt=ut/g,I=d*Math.cos(vt*Math.PI/2),kt=p*Math.sin(vt*Math.PI/2)+y;for(let Tt=0,qt=J.length;Tt<qt;Tt++){let Ht=G(J[Tt],Z[Tt],kt);V(Ht.x,Ht.y,-I)}for(let Tt=0,qt=R.length;Tt<qt;Tt++){let Ht=R[Tt];et=tt[Tt];for(let wt=0,Gt=Ht.length;wt<Gt;wt++){let C=G(Ht[wt],et[wt],kt);V(C.x,C.y,-I)}}}let Ct=p+y;for(let ut=0;ut<D;ut++){let vt=u?G(_[ut],St[ut],Ct):_[ut];v?(A.copy(N.normals[0]).multiplyScalar(vt.x),T.copy(N.binormals[0]).multiplyScalar(vt.y),P.copy(M[0]).add(A).add(T),V(P.x,P.y,P.z)):V(vt.x,vt.y,0)}for(let ut=1;ut<=h;ut++)for(let vt=0;vt<D;vt++){let I=u?G(_[vt],St[vt],Ct):_[vt];v?(A.copy(N.normals[ut]).multiplyScalar(I.x),T.copy(N.binormals[ut]).multiplyScalar(I.y),P.copy(M[ut]).add(A).add(T),V(P.x,P.y,P.z)):V(I.x,I.y,f/h*ut)}for(let ut=g-1;ut>=0;ut--){let vt=ut/g,I=d*Math.cos(vt*Math.PI/2),kt=p*Math.sin(vt*Math.PI/2)+y;for(let Tt=0,qt=J.length;Tt<qt;Tt++){let Ht=G(J[Tt],Z[Tt],kt);V(Ht.x,Ht.y,f+I)}for(let Tt=0,qt=R.length;Tt<qt;Tt++){let Ht=R[Tt];et=tt[Tt];for(let wt=0,Gt=Ht.length;wt<Gt;wt++){let C=G(Ht[wt],et[wt],kt);v?V(C.x,C.y+M[h-1].y,M[h-1].x+I):V(C.x,C.y,f+I)}}}k(),Y();function k(){let ut=s.length/3;if(u){let vt=0,I=D*vt;for(let kt=0;kt<j;kt++){let Tt=F[kt];mt(Tt[2]+I,Tt[1]+I,Tt[0]+I)}vt=h+g*2,I=D*vt;for(let kt=0;kt<j;kt++){let Tt=F[kt];mt(Tt[0]+I,Tt[1]+I,Tt[2]+I)}}else{for(let vt=0;vt<j;vt++){let I=F[vt];mt(I[2],I[1],I[0])}for(let vt=0;vt<j;vt++){let I=F[vt];mt(I[0]+D*h,I[1]+D*h,I[2]+D*h)}}n.addGroup(ut,s.length/3-ut,0)}function Y(){let ut=s.length/3,vt=0;_t(J,vt),vt+=J.length;for(let I=0,kt=R.length;I<kt;I++){let Tt=R[I];_t(Tt,vt),vt+=Tt.length}n.addGroup(ut,s.length/3-ut,1)}function _t(ut,vt){let I=ut.length;for(;--I>=0;){let kt=I,Tt=I-1;Tt<0&&(Tt=ut.length-1);for(let qt=0,Ht=h+g*2;qt<Ht;qt++){let wt=D*qt,Gt=D*(qt+1),C=vt+kt+wt,S=vt+Tt+wt,ft=vt+Tt+Gt,Q=vt+kt+Gt;xt(C,S,ft,Q)}}}function V(ut,vt,I){l.push(ut),l.push(vt),l.push(I)}function mt(ut,vt,I){B(ut),B(vt),B(I);let kt=s.length/3,Tt=b.generateTopUV(n,s,kt-3,kt-2,kt-1);bt(Tt[0]),bt(Tt[1]),bt(Tt[2])}function xt(ut,vt,I,kt){B(ut),B(vt),B(kt),B(vt),B(I),B(kt);let Tt=s.length/3,qt=b.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);bt(qt[0]),bt(qt[1]),bt(qt[3]),bt(qt[1]),bt(qt[2]),bt(qt[3])}function B(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function bt(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dh[s.type]().fromJSON(s)),new i(n,t.options)}},zv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Kt(r,o),new Kt(a,l),new Kt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Kt(o,1-l),new Kt(c,1-f),new Kt(u,1-p),new Kt(y,1-m)]:[new Kt(a,1-l),new Kt(h,1-f),new Kt(d,1-p),new Kt(g,1-m)]}};function Hv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var or=class i extends pl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ar=class i extends je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new ht,p=new Kt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let b=m+g,M=b,v=b+n+1,N=b+n+2,T=b+1;a.push(M,v,T),a.push(v,N,T)}}this.setIndex(a),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_s=class i extends je{constructor(t=new Pi([new Kt(0,.5),new Kt(-.5,-.5),new Kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;Ls.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];Ls.isClockWise(b)===!0&&(p[g]=b.reverse())}let y=Ls.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];d=d.concat(b)}for(let g=0,m=d.length;g<m;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,m=y.length;g<m;g++){let b=y[g],M=b[0]+f,v=b[1]+f,N=b[2]+f;n.push(M,v,N),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Vv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Vv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Hs=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new ht,u=new ht,d=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let N=0;N<=e;N++){let T=N/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(T+v,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let M=h[m][b+1],v=h[m][b],N=h[m+1][b],T=h[m+1][b+1];(m!==0||o>0)&&d.push(M,v,T),(m!==n-1||l<Math.PI)&&d.push(v,N,T)}this.setIndex(d),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gl=class extends xn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},cn=class extends Os{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=md,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Xa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Gv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var to=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fh=class extends to{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xu,endingEnd:Xu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qu:r=t,a=2*e-n;break;case Yu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qu:o=t,l=2*n-e;break;case Yu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-u*g+2*u*y-u*p,b=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*y+.5*p,v=d*g-d*y;for(let N=0;N!==a;++N)r[N]=m*o[h+N]+b*o[c+N]+M*o[l+N]+v*o[f+N];return r}},Bh=class extends to{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Oh=class extends to{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xa(e,this.TimeBufferType),this.values=Xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xa(t.times,Array),values:Xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ka:e=this.InterpolantFactoryMethodDiscrete;break;case ch:e=this.InterpolantFactoryMethodLinear;break;case $l:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return ch;case this.InterpolantFactoryMethodSmooth:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Gv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$l,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[u+p]||y!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=ch;var lr=class extends Gi{constructor(t,e,n){super(t,e,n)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Ka;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends Gi{};kh.prototype.ValueTypeName="color";var zh=class extends Gi{};zh.prototype.ValueTypeName="number";var Hh=class extends to{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ns.slerpFlat(r,0,o,c-a,o,c,l);return r}},xl=class extends Gi{InterpolantFactoryMethodLinear(t){return new Hh(this.times,this.values,this.getValueSize(),t)}};xl.prototype.ValueTypeName="quaternion";xl.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Gi{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Ka;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends Gi{};Vh.prototype.ValueTypeName="vector";var Kf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Gh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Wv=new Gh,Qo=class{constructor(t){this.manager=t!==void 0?t:Wv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wh=class extends Qo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Kf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Wo("img");function l(){h(),Kf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var vl=class extends Qo{constructor(t){super(t)}load(t,e,n,s){let r=new zn,o=new Wh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},yl=class extends Rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new be(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},eo=class extends yl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ec=new Ke,jf=new ht,Qf=new ht,Xh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;jf.setFromMatrixPosition(t.matrixWorld),e.position.copy(jf),Qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qf),e.updateMatrixWorld(),Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qh=class extends Xh{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends yl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new qh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _l=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=td(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=td();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function td(){return performance.now()}var fu="\\[\\]\\.:\\/",Xv=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",qv="[^"+fu.replace("\\.","")+"]",Yv=/((?:WC+[\/:])*)/.source.replace("WC",du),$v=/(WCOD+)?/.source.replace("WCOD",qv),Zv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),Jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),Kv=new RegExp("^"+Yv+$v+Zv+Jv+"$"),jv=["material","materials","bones","map"],Yh=class{constructor(t,e,n){let s=n||bn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},bn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xv,"")}static parseTrackName(t){let e=Kv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=Yh;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var ed=new Ke,Ml=class{constructor(t,e,n=0,s=1/0){this.ray=new el(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ed.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(t,e=!0,n=[]){return $h(t,this,n,e),n.sort(nd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$h(t[s],this,n,e);return n.sort(nd),n}};function nd(i,t){return i.distance-t.distance}function $h(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)$h(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Tl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Qv=new ss(-1,1,1,-1,0,1),pu=class extends je{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}},ty=new pu,Gs=class{constructor(t){this._mesh=new We(ty,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Qv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ao=class extends wi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof xn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vs.clone(t.uniforms),this.material=new xn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Gs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ta=class extends wi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Al=class extends wi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Rl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Kt);this._width=n.width,this._height=n.height,e=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ao(Tl),this.copyPass.material.blending=ts,this.clock=new _l}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ta!==void 0&&(o instanceof ta?n=!0:o instanceof Al&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Kt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cl=class extends wi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new be}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Pd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var lo=class i extends wi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Kt(t.x,t.y):new Kt(256,256),this.clearColor=new be(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new An(r,o,{type:ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new An(r,o,{type:ei});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new An(r,o,{type:ei});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Pd;this.highPassUniforms=Vs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Kt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ht(1,1,1),new ht(1,1,1),new ht(1,1,1),new ht(1,1,1),new ht(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Tl;this.copyUniforms=Vs.clone(h.uniforms),this.blendMaterial=new xn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ns,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new be,this.oldClearAlpha=1,this.basic=new Fn,this.fsQuad=new Gs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Kt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new xn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Kt(.5,.5)},direction:{value:new Kt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}};lo.BlurDirectionX=new Kt(1,0);lo.BlurDirectionY=new Kt(0,1);var Id={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Pl=class extends wi{constructor(){super();let t=Id;this.uniforms=Vs.clone(t.uniforms),this.material=new gl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Gs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},nn.getTransfer(this._outputColorSpace)===hn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===io?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Xn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new je,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Dd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let p=Dd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Dd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new pn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let y=h.getComponent(u,p);a.setComponent(u+f,p,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ea(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,M=a.length;b<M;b++){let v=a[b],N=i.attributes[v];l[v]=new N.constructor(new N.array.constructor(N.count*N.itemSize),N.itemSize,N.normalized);let T=i.morphAttributes[v];T&&(c[v]||(c[v]=[]),T.forEach((A,P)=>{let w=new A.array.constructor(A.count*A.itemSize);c[v][P]=new A.constructor(w,A.itemSize,A.normalized)}))}let d=t*.5,p=Math.log10(1/t),y=Math.pow(10,p),g=d*y;for(let b=0;b<r;b++){let M=n?n.getX(b):b,v="";for(let N=0,T=a.length;N<T;N++){let A=a[N],P=i.getAttribute(A),w=P.itemSize;for(let _=0;_<w;_++)v+=`${~~(P[f[_]](M)*y+g)},`}if(v in e)h.push(e[v]);else{for(let N=0,T=a.length;N<T;N++){let A=a[N],P=i.getAttribute(A),w=i.morphAttributes[A],_=P.itemSize,R=l[A],$=c[A];for(let F=0;F<_;F++){let J=f[F],G=u[F];if(R[G](o,P[J](M)),w)for(let D=0,j=w.length;D<j;D++)$[D][G](o,w[D][J](M))}}e[v]=o,h.push(o),o++}}let m=i.clone();for(let b in i.attributes){let M=l[b];if(m.setAttribute(b,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),b in c)for(let v=0;v<c[b].length;v++){let N=c[b][v];m.morphAttributes[b][v]=new N.constructor(N.array.slice(0,o*N.itemSize),N.itemSize,N.normalized)}}return m.setIndex(h),m}function sn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var co=(i,t=2)=>Math.round(i*10**t)/10**t;function Gn(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l?Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)):0;return Math.hypot(i-e-o*c,t-n-a*c)}function rs(i,t){let e=[...i].sort((v,N)=>v[0]-N[0]||v[1]-N[1]),n=(v,N,T)=>(N[0]-v[0])*(T[1]-v[1])-(N[1]-v[1])*(T[0]-v[0]),s=[],r=[];for(let v of e){for(;s.length>=2&&n(s[s.length-2],s[s.length-1],v)<=0;)s.pop();s.push(v)}for(let v of e.reverse()){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],v)<=0;)r.pop();r.push(v)}let o=s.slice(0,-1).concat(r.slice(0,-1)),a=null;for(let v=0;v<o.length;v++){let N=o[v],T=o[(v+1)%o.length],A=Math.hypot(T[0]-N[0],T[1]-N[1]);if(A<1e-6)continue;let P=(T[0]-N[0])/A,w=(T[1]-N[1])/A,_=1e9,R=-1e9,$=1e9,F=-1e9;for(let[G,D]of o){let j=G*P+D*w,E=-G*w+D*P;j<_&&(_=j),j>R&&(R=j),E<$&&($=E),E>F&&(F=E)}let J=(R-_)*(F-$);(!a||J<a.A)&&(a={A:J,ux:P,uy:w,s0:_,s1:R,t0:$,t1:F})}if(!a)return null;let{ux:l,uy:c,s0:h,s1:f,t0:u,t1:d}=a,p=f-h,y=d-u,g=(h+f)/2,m=(u+d)/2,b=g*l-m*c,M=g*c+m*l;return p<y&&([l,c]=[-c,l],[p,y]=[y,p]),p<.5||y<.5?null:{c:[co(b),co(M)],u:[co(l,4),co(c,4)],a:co(p/2),b:co(y/2),fill:t/Math.max(1,p*y)}}var ni=class{constructor(t){this.half=t,this.n=Math.ceil(2*t),this.d=new Uint8Array(this.n*this.n)}at(t,e){let n=Math.floor(t+this.half),s=Math.floor(e+this.half);return n>=0&&s>=0&&n<this.n&&s<this.n?this.d[s*this.n+n]:0}fill(t){let{n:e,half:n,d:s}=this,r=1e9,o=-1e9;for(let a of t)for(let l of a)l[1]<r&&(r=l[1]),l[1]>o&&(o=l[1]);for(let a=Math.max(0,Math.floor(r+n));a<=Math.min(e-1,Math.floor(o+n));a++){let l=a-n+.5,c=[];for(let h of t)for(let f=0;f<h.length;f++){let u=h[f],d=h[(f+1)%h.length];u[1]>l!=d[1]>l&&c.push(u[0]+(l-u[1])/(d[1]-u[1])*(d[0]-u[0]))}c.sort((h,f)=>h-f);for(let h=0;h+1<c.length;h+=2)for(let f=Math.max(0,Math.round(c[h]+n));f<Math.min(e,Math.round(c[h+1]+n));f++)s[a*e+f]=1}}stroke(t,e,n=!1){let{n:s,half:r,d:o}=this,a=n?t.length:t.length-1;for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%t.length],f=Math.max(1,Math.ceil(Math.hypot(h[0]-c[0],h[1]-c[1])/8));for(let u=0;u<f;u++){let d=c[0]+(h[0]-c[0])*u/f,p=c[1]+(h[1]-c[1])*u/f,y=c[0]+(h[0]-c[0])*(u+1)/f,g=c[1]+(h[1]-c[1])*(u+1)/f,m=Math.max(0,Math.floor(Math.min(d,y)-e+r)),b=Math.min(s-1,Math.floor(Math.max(d,y)+e+r)),M=Math.max(0,Math.floor(Math.min(p,g)-e+r)),v=Math.min(s-1,Math.floor(Math.max(p,g)+e+r));for(let N=M;N<=v;N++)for(let T=m;T<=b;T++)!o[N*s+T]&&Gn(T-r+.5,N-r+.5,d,p,y,g)<=e&&(o[N*s+T]=1)}}}};var ho=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Wi=(i,t,e)=>i+(t-i)*e,Ud=i=>[i>>16&255,i>>8&255,i&255],Bn=(i,t=1)=>`rgba(${Ud(i).join(",")},${t})`;function Ld(i){let t=sn(i),e=256,n=new Float32Array(e*e);for(let o=0;o<n.length;o++)n[o]=t();let s=(o,a)=>n[(a&255)<<8|o&255],r=(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,f=a-c,u=h*h*(3-2*h),d=f*f*(3-2*f);return Wi(Wi(s(l,c),s(l+1,c),u),Wi(s(l,c+1),s(l+1,c+1),u),d)};return(o,a,l=4)=>{let c=0,h=.5,f=0;for(let u=0;u<l;u++)c+=r(o,a)*h,f+=h,o*=2.03,a*=2.03,h*=.5;return c/f}}var ey={apocalypse:{sun:15786672,sunPower:3.6,sunDir:[-.45,.66,.42],skyLight:11186320,groundLight:3814698,ambient:2.1,fog:9277807,fogDensity:.0012,exposure:1.25,ground:[6051655,8024665,9537636,2762274],woodFloor:3815215,pitch:6772794,play:6112822,trail:5524797,trailEdge:2499357,road:3355442,roadEdge:1776152,main:3815992,mainEdge:1907738,water:4155938,waterRim:10935356,waterGlow:5213978,wall:[9407616,8025964,10130564,7104348,8747626],roof:[3815734,5913900,4473404,3026219,5064248],trunk:2827810,leaf:[5065260,5919282,4144424],accent:[6965802],accentShare:.1,glow:16742954,bloom:.45,detail:{grass:["ash",11],wood:["mud",10],trail:["cracked",7],road:["asphalt",13]}}};function ny(i,t,e,n,s={}){let r=n,o=i.half,a=r/(2*o),l=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=E=>(E+o)*a,f=E=>(o-E)*a,u=Ld(11),d=Ld(29),p=sn(5),y=e==="apocalypse";{let Z=c.createImageData(1024,1024),tt=t.ground.map(Ud);for(let St=0;St<1024;St++)for(let Ct=0;Ct<1024;Ct++){let k=u(Ct/90,St/90,5),Y=d(Ct/28,St/28,4),_t=d(Ct/260+9,St/260+3,3),V=Math.min(1,Math.max(0,(k-.3)*2.2)),mt=V<.5?tt[0].map((ut,vt)=>Wi(ut,tt[1][vt],V*2)):tt[1].map((ut,vt)=>Wi(ut,tt[2][vt],(V-.5)*2)),xt=Math.min(1,Math.max(0,(_t-(y?.5:.58))*6));mt=mt.map((ut,vt)=>Wi(ut,tt[3][vt],xt*(y?.85:.55)));let B=.86+Y*.28,bt=(St*1024+Ct)*4;Z.data[bt]=mt[0]*B,Z.data[bt+1]=mt[1]*B,Z.data[bt+2]=mt[2]*B,Z.data[bt+3]=255}let et=document.createElement("canvas");et.width=et.height=1024,et.getContext("2d").putImageData(Z,0,0),c.imageSmoothingQuality="high",c.drawImage(et,0,0,r,r)}let g=E=>{c.beginPath();for(let Z of E)for(let tt of Z)tt.forEach(([et,St],Ct)=>Ct?c.lineTo(h(et),f(St)):c.moveTo(h(et),f(St))),c.closePath()},m=(E,Z)=>{let tt=Math.max(2,E),et=Math.ceil(r/tt),St=document.createElement("canvas");St.width=St.height=et;let Ct=St.getContext("2d");Ct.scale(1/tt,1/tt);let k=[c.beginPath,c.moveTo,c.lineTo,c.closePath];Z(Ct),c.imageSmoothingEnabled=!0,c.drawImage(St,0,0,r,r)},b=(E,Z)=>{E.beginPath();for(let tt of Z)for(let et of tt)et.forEach(([St,Ct],k)=>k?E.lineTo(h(St),f(Ct)):E.moveTo(h(St),f(Ct))),E.closePath()};{let E=y?[1841686,8024400,2762272,9077864]:[8824906,3103274,11124060,4091440];for(let tt=0;tt<9e4;tt++){let et=p()*r,St=p()*r,Ct=(.25+p()*.5)*a;c.strokeStyle=Bn(E[Math.floor(p()*E.length)],.28+p()*.3),c.lineWidth=.09*a,c.beginPath(),c.moveTo(et,St),c.lineTo(et+(p()-.5)*Ct,St-Ct),c.stroke()}let Z=y?[]:[15919824,15254090,11832024,14711402];for(let tt=0;tt<(y?0:420);tt++){let et=p()*r,St=p()*r,Ct=Z[Math.floor(p()*Z.length)];if(!(u(et/300,St/300,2)<.5))for(let k=0;k<26;k++)c.fillStyle=Bn(Ct,.5+p()*.4),c.beginPath(),c.arc(et+(p()-.5)*7*a,St+(p()-.5)*7*a,(.09+p()*.1)*a,0,7),c.fill()}}m(10,E=>{b(E,i.wood),E.fillStyle=Bn(t.woodFloor,.78),E.fill("evenodd")});for(let E of i.lawns){let Z=E.k==="pitch"?t.pitch:E.k==="play"?t.play:t.ground[2];if(m(4,tt=>{b(tt,[E.p]),tt.fillStyle=Bn(Z,E.k==="lawn"?.45:.95),tt.fill("evenodd")}),E.k==="pitch"){c.save(),g([E.p]),c.clip("evenodd"),c.fillStyle=Bn(y?0:16777215,.05);for(let tt=-r;tt<r*2;tt+=14*a)c.save(),c.translate(tt,0),c.rotate(.5),c.fillRect(0,-r,7*a,r*3),c.restore();c.restore(),c.strokeStyle=Bn(y?9077350:15787720,y?.35:.6),c.lineWidth=.5*a,g([E.p]),c.stroke()}}m(8,E=>{E.fillStyle="rgba(0,0,0,0.55)",E.strokeStyle="rgba(0,0,0,0.5)",E.lineWidth=5*a,b(E,i.walls.map(Z=>[Z.p])),E.fill(),E.stroke()});let M=document.createElement("canvas");M.width=M.height=r;let v=M.getContext("2d");v.lineCap=v.lineJoin=c.lineCap=c.lineJoin="round";let N=(E,Z)=>{E.beginPath(),Z.p.forEach(([tt,et],St)=>St?E.lineTo(h(tt),f(et)):E.moveTo(h(tt),f(et)))},T=(E,Z,tt=0)=>{for(let et of Z)E.lineWidth=Math.max(.2,et.w+tt)*a,N(E,et),E.stroke()},A=(E,Z)=>{v.globalCompositeOperation="source-over",v.clearRect(0,0,r,r),v.fillStyle=v.strokeStyle="#fff",E(v),v.globalCompositeOperation="source-atop",Z(v),v.globalCompositeOperation="source-over",c.drawImage(M,0,0)},P=(E,Z,tt,et,St,Ct)=>{for(let k=0;k<Z;k++)E.fillStyle=Bn(tt[Math.floor(p()*tt.length)],Ct*(.4+p()*.6)),E.beginPath(),E.ellipse(p()*r,p()*r,et+p()*(St-et),et+p()*(St-et),p()*3,0,7),E.fill()},w=E=>i.lines.filter(Z=>Z.k===E),_=w("trail");m(3,E=>{E.lineCap=E.lineJoin="round",E.strokeStyle=Bn(t.trailEdge,.6),T(E,_,1.6)}),A(E=>T(E,_),E=>{E.fillStyle=Bn(t.trail,.95),E.fillRect(0,0,r,r),P(E,9e3,[t.trailEdge,t.ground[2]],.15*a,.5*a,.5)});let R=()=>{let E=.85*a,Z=Math.max(8,Math.round(60/.85)),tt=Math.round(Z*E),et=document.createElement("canvas");et.width=et.height=tt;let St=et.getContext("2d"),Ct=sn(17);for(let k=0;k<Z;k++)for(let Y=0;Y<Z;Y++){let _t=Ct(),V=(Y+k%2*.5)*(tt/Z),mt=(k+.5)*(tt/Z);St.fillStyle=_t<.5?`rgba(255,244,220,${.05+_t*.16})`:`rgba(30,22,12,${(_t-.5)*.3})`;for(let xt of[0,-tt])St.beginPath(),St.ellipse(V+xt+(Ct()-.5)*2,mt+(Ct()-.5)*2,E*.36,E*.3,0,0,7),St.fill()}return c.createPattern(et,"repeat")},$=w("main"),F=[];for(let[E,Z,tt]of[[w("road"),t.road,t.roadEdge],[$,t.main,t.mainEdge]])E.length&&(m(6,et=>{et.lineCap=et.lineJoin="round",et.strokeStyle=Bn(tt,.75),T(et,E,4.5)}),c.strokeStyle=Bn(tt,.9),T(c,E,.45),A(et=>T(et,E),et=>{if(et.fillStyle=Bn(Z),et.fillRect(0,0,r,r),y){P(et,26e3,[1710617,4473664,3814699],.2*a,1.6*a,.55),et.strokeStyle="rgba(8,8,8,0.75)",et.lineWidth=.16*a;for(let St=0;St<5200;St++){let Ct=p()*r,k=p()*r,Y=p()*7;et.beginPath(),et.moveTo(Ct,k);for(let _t=0;_t<6;_t++)Y+=(p()-.5)*1.6,Ct+=Math.cos(Y)*a*1.6,k+=Math.sin(Y)*a*1.6,et.lineTo(Ct,k);et.stroke()}P(et,5e3,[4868650,5920306],.3*a,1.1*a,.5)}else s.cobbles||(et.fillStyle=R(),et.fillRect(0,0,r,r))}));if(y){c.strokeStyle=Bn(10130034,.42),c.lineWidth=.18*a,c.lineCap="butt";for(let E of i.lines)E.k==="trail"||E.w<6||(c.setLineDash([3*a,4.5*a+p()*8*a]),c.lineDashOffset=p()*40,N(c,E),c.stroke());c.setLineDash([]),c.lineCap="round"}let J=[...i.waterLines||[],...F],G=(E,Z=0)=>{i.water.length&&(b(E,i.water),E.fill("evenodd"),Z&&(E.globalCompositeOperation="destination-out",E.lineWidth=2*Z*a,E.stroke(),E.globalCompositeOperation="source-over")),T(E,J,-2*Z)};m(5,E=>{E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle=Bn(y?1842962:2306076,.8),b(E,i.water),E.lineWidth=4*a,E.stroke(),T(E,J,4)}),A(E=>G(E),E=>{E.fillStyle=Bn(t.waterRim),E.fillRect(0,0,r,r)}),A(E=>G(E,.55),E=>{E.fillStyle=Bn(t.water),E.fillRect(0,0,r,r)}),g(i.pools),c.fillStyle=Bn(y?2832924:4165530),c.fill("evenodd");let D=document.createElement("canvas");D.width=D.height=Math.min(r,2048);{let E=D.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,D.width,D.height),E.scale(D.width/r,D.width/r),E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle="#fff",G(E,.2)}let j=document.createElement("canvas");j.width=j.height=1024;{let E=j.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,1024,1024),E.scale(1024/r,1024/r),E.lineCap=E.lineJoin="round",E.fillStyle="#00f",b(E,i.wood),E.fill("evenodd"),E.strokeStyle="#0f0",T(E,_),E.strokeStyle="#f00",T(E,w("road")),T(E,$),E.fillStyle=E.strokeStyle="#fff",G(E)}M.width=M.height=1;for(let[E,Z,tt,et]of i.trees){let St=tt*(y?.22:.42)*a,Ct=c.createRadialGradient(h(E),f(Z),0,h(E),f(Z),St);Ct.addColorStop(0,`rgba(0,0,0,${et?.42:.3})`),Ct.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=Ct,c.fillRect(h(E)-St,f(Z)-St,St*2,St*2)}return{canvas:l,X:h,Y:f,k:a,ctx:c,wetMask:D,kinds:j,wet:i.water.length+J.length>0}}function iy(i,t={}){let s=document.createElement("canvas"),r=document.createElement("canvas");s.width=r.width=512,s.height=r.height=256;let o=s.getContext("2d"),a=r.getContext("2d"),l=sn(3);a.fillStyle="#000",a.fillRect(0,0,512,256);{o.fillStyle="#e8e6de",o.fillRect(0,0,512,256),t.stained&&(o.drawImage(t.stained,0,0,256,256),o.drawImage(t.stained,256,0,256,256),o.fillStyle="rgba(232,230,222,0.3)",o.fillRect(0,0,512,256));for(let h=0;h<256;h+=16)o.fillStyle=`rgba(0,0,0,${.06+l()*.08})`,o.fillRect(0,h,512,2);for(let h=0;h<90;h++){let f=l()*512,u=3+l()*22,d=o.createLinearGradient(0,0,0,120+l()*136);d.addColorStop(0,`rgba(${30+l()*50},${22+l()*25},10,${.25+l()*.3})`),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(f,0,u,256)}for(let h=0;h<1800;h++)o.fillStyle=`rgba(0,0,0,${l()*.16})`,o.fillRect(l()*512,l()*256,1+l()*9,1+l()*9);let c=o.createLinearGradient(0,166,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(18,16,12,0.75)"),o.fillStyle=c,o.fillRect(0,166,512,90);for(let[h,f]of[[90,!1],[346,!0]]){if(o.fillStyle="#1b1a18",o.fillRect(h-5,96,86,96),o.fillStyle="#050505",o.fillRect(h,101,76,86),f){o.fillStyle="#5a4a36";for(let d=0;d<4;d++)o.save(),o.translate(h+38,112+d*22),o.rotate((l()-.5)*.25),o.fillRect(-46,-7,92,13),o.restore()}else o.strokeStyle="rgba(190,200,200,0.35)",o.lineWidth=2,o.beginPath(),o.moveTo(h,187),o.lineTo(h+22,150),o.lineTo(h+40,176),o.lineTo(h+60,140),o.lineTo(h+76,187),o.stroke();let u=o.createLinearGradient(0,30,0,100);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=u,o.fillRect(h-12,30,100,70)}}return[s,r]}function sy(i,t={}){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=sn(8);{s.fillStyle="#b8b4aa",s.fillRect(0,0,256,256),t.rust&&(s.drawImage(t.rust,0,0,256,256),s.fillStyle="rgba(210,200,185,0.45)",s.fillRect(0,0,256,256));for(let o=0;o<256;o+=32)s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(o,0,3,256),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+3,0,3,256);for(let o=0;o<500;o++)s.fillStyle=`rgba(${90+r()*70},${40+r()*30},${15+r()*15},${r()*.4})`,s.beginPath(),s.ellipse(r()*256,r()*256,2+r()*22,2+r()*12,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";for(let o=0;o<7;o++){let a=r()*256,l=r()*256;s.beginPath();for(let c=0;c<7;c+=.5){let h=10+r()*26;s.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h*.8)}s.closePath(),s.fill()}s.globalCompositeOperation="source-over"}return n}function Il(i,t=!0){let e=new di(i);return e.colorSpace=wn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Fs),e}var na=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],y=n[1]-t[1],g=n[2]-t[2];(u*g-d*y)*s[0]+(d*p-f*g)*s[1]+(f*y-u*p)*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}mesh(t){let e=new je;e.setAttribute("position",new Se(this.pos,3)),e.setAttribute("normal",new Se(this.nor,3)),e.setAttribute("uv",new Se(this.uv,2)),e.setAttribute("color",new Se(this.col,3));let n=new We(e,t);return n.castShadow=n.receiveShadow=!0,n}},uo=(i,t=1)=>{let e=new be(i);return[e.r*t,e.g*t,e.b*t]},fo=(i,t,e)=>[i,e,-t];function Nd(i,t,e={}){let n=ey.apocalypse,s=!0,r=new Mn,o=sn(21),a=i.half,l=e.art||{},c=ny(i,n,t,e.groundSize||4096,l),h=[],f=3.2,u=3,[d,p]=iy(t,l),y=new cn({map:Il(d),vertexColors:!0,roughness:.92,side:dn});s||(y.emissiveMap=Il(p),y.emissive=new be(16757338),y.emissiveIntensity=2.6);let g=new cn({map:Il(sy(t,l)),vertexColors:!0,roughness:s?.8:.72,metalness:s?.25:0,side:dn,alphaTest:s?.5:0}),m=new na,b=new na,M=new na,v=[],N=V=>s&&ho(V*3.7+1)<.32;for(let V of i.walls){let mt=V.p,xt=mt.length-1,B=0;for(let Tt=0;Tt<xt;Tt++)B+=mt[Tt][0]*mt[Tt+1][1]-mt[Tt+1][0]*mt[Tt][1];let bt=B>0?1:-1,ut=uo(n.wall[Math.floor(V.t*n.wall.length)%n.wall.length],V.s?.75:1),vt=ut.map(Tt=>Tt*(s?.5:.62)),I=N(V.g),kt=Math.floor(ho(V.g+.5)*2)*f;for(let Tt=0;Tt<xt;Tt++){let[qt,Ht]=mt[Tt],[wt,Gt]=mt[Tt+1],C=Math.hypot(wt-qt,Gt-Ht);if(C<.15)continue;let S=(Gt-Ht)/C*bt,ft=-(wt-qt)/C*bt,Q=[S,0,-ft];for(let At=1+o()*3;At<C-.5;At+=2.2+o()*5)o()<(I?.9:.42)&&v.push([qt+(wt-qt)*At/C+S*(.9+o()*1.4),Ht+(Gt-Ht)*At/C+ft*(.9+o()*1.4),I]);let gt=I?Math.max(1,Math.round(C/1.3)):1,ct=I?V.h*(.3+.7*ho(qt*13.1+Ht*7.3)):V.h;for(let At=0;At<gt;At++){let Dt=At/gt,Wt=(At+1)/gt,ee=Wi(qt,wt,Dt),zt=Wi(Ht,Gt,Dt),se=Wi(qt,wt,Wt),ie=Wi(Ht,Gt,Wt),ve=I?At===gt-1?V.h*(.3+.7*ho(wt*13.1+Gt*7.3)):V.h*(.25+.75*o()):V.h,oe=(kt+C*Dt)/f,Le=(kt+C*Wt)/f,Ee=Be=>ut.map((pt,ae)=>Wi(vt[ae],pt,Math.min(1,Be/2.2)));m.quad(fo(ee,zt,0),fo(se,ie,0),fo(se,ie,ve),fo(ee,zt,ct),Q,[oe,0],[Le,0],[Le,ve/u],[oe,ct/u],vt,vt,Ee(ve),Ee(ct)),ct=ve}kt+=C}}for(let V of i.roofs){if(N(V.g))continue;let[mt,xt]=V.c,[B,bt]=V.u,ut=-bt,vt=B,I=.45,kt=(ct,At,Dt)=>fo(mt+B*ct+ut*At,xt+bt*ct+vt*At,Dt),Tt=s?.82:1,qt=V.h+V.r*Tt,Ht=V.a+(V.row?.1:I),wt=V.b+I,Gt=V.h-.22,C=uo(n.roof[Math.floor(V.t*n.roof.length)%n.roof.length]),S=C.map(ct=>ct*.8),ft=Math.hypot(wt,qt-Gt),Q=!s&&l.tiles?4.6:2.4;for(let ct of[1,-1]){let At=Math.hypot(qt-Gt,wt),Dt=[ut*ct*(qt-Gt)/At,wt/At,-vt*ct*(qt-Gt)/At];b.quad(kt(-Ht,ct*wt,Gt),kt(Ht,ct*wt,Gt),kt(Ht,0,qt),kt(-Ht,0,qt),Dt,[0,0],[2*Ht/Q,0],[2*Ht/Q,ft/Q],[0,ft/Q],S,S,C,C)}let gt=uo(n.wall[Math.floor(V.t*7.3*n.wall.length)%n.wall.length],.9);for(let ct of[1,-1]){let At=[B*ct,0,-bt*ct];m.tri(kt(ct*V.a,-V.b,V.h),kt(ct*V.a,V.b,V.h),kt(ct*V.a,0,V.h+V.r*Tt),At,[.5-V.b/f+.5,.02],[.5+V.b/f+.5,.02],[1,.02+V.r*Tt/u],gt)}if(!s&&V.a>3&&ho(V.g*9.1)<.7){let ct=(ho(V.g*2.3)-.5)*V.a*1.2,At=V.b*.35,Dt=V.h+V.r*.4,Wt=qt+.9,ee=.42,zt=uo(8222316),se=uo(5920078),ie=[[-ee,-ee],[ee,-ee],[ee,ee],[-ee,ee]];for(let ve=0;ve<4;ve++){let[oe,Le]=ie[ve],[Ee,Be]=ie[(ve+1)%4],pt=(oe+Ee)/2,ae=(Le+Be)/2,Ot=Math.hypot(pt,ae),jt=[(B*pt+ut*ae)/Ot,0,-(bt*pt+vt*ae)/Ot];b.quad(kt(ct+oe,At+Le,Dt),kt(ct+Ee,At+Be,Dt),kt(ct+Ee,At+Be,Wt),kt(ct+oe,At+Le,Wt),jt,[.5,.5],[.5,.5],[.5,.5],[.5,.5],zt,zt,se,se)}}}for(let V of i.flats){let mt=new Pi(V.p.map(([vt,I])=>new Kt(vt,I))),xt=new _s(mt),B=xt.getAttribute("position"),bt=xt.getIndex(),ut=uo(s?3486510:7038556);for(let vt=0;vt<bt.count;vt+=3){let I=[0,1,2].map(kt=>{let Tt=bt.getX(vt+kt);return fo(B.getX(Tt),B.getY(Tt),V.h-(s?.4:.15))});M.tri(I[0],I[1],I[2],[0,1,0],[.5,.5],[.5,.5],[.5,.5],ut)}}r.add(m.mesh(y),b.mesh(g)),r.add(M.mesh(new cn({vertexColors:!0,roughness:1,side:dn})));let T=(V,mt,xt=e.treeDetail===1?1:2)=>{let B=sn(V),bt=[];for(let kt=0;kt<mt;kt++){let Tt=new or(1,xt),qt=Tt.getAttribute("position");for(let C=0;C<qt.count;C++){let S=qt.getX(C),ft=qt.getY(C),Q=qt.getZ(C),gt=1+.16*Math.sin(S*5.1+V+kt)*Math.sin(ft*4.3+kt*2)+.1*Math.sin(Q*7.3+V*3);qt.setXYZ(C,S*gt,ft*gt*.85,Q*gt)}let Ht=kt===0?.5:.28+B()*.16,wt=B()*6.3,Gt=kt===0?0:.2+B()*.22;Tt.scale(Ht,Ht,Ht),Tt.translate(Math.cos(wt)*Gt,.62+(kt===0?0:(B()-.35)*.3),Math.sin(wt)*Gt),bt.push(Tt)}let ut=ea(mu(bt),.001);ut.computeVertexNormals();let vt=ut.getAttribute("position"),I=new Float32Array(vt.count*3);for(let kt=0;kt<vt.count;kt++){let Tt=.5+Math.min(1,Math.max(0,(vt.getY(kt)-.25)/.7))*.62;I[kt*3]=I[kt*3+1]=I[kt*3+2]=Tt}return ut.setAttribute("color",new pn(I,3)),ut},A=new Pn(.035,.06,.5,6);A.translate(0,.25,0);let P=V=>{let mt=sn(V),xt=[],B=new Pn(.018,.06,.8,5);B.translate(0,.4,0),xt.push(B);for(let ut=0;ut<6;ut++){let vt=.2+mt()*.26,I=new Pn(.006,.02,vt,4);I.translate(0,vt/2,0),I.rotateZ(.5+mt()*.7),I.rotateY(mt()*6.3),I.translate(0,.32+mt()*.4,0),xt.push(I)}let bt=mu(xt);return bt.computeVertexNormals(),bt},w=new cn({vertexColors:!0,roughness:.95,flatShading:!1}),_=new cn({color:n.trunk,roughness:1}),R=(V,mt,xt,B={})=>({geo:T(V,mt),far:e.treeDetail==="near"?T(V,mt,1):null,mat:w,share:xt,leafy:!0,...B}),$=s?[{geo:P(1),mat:_,share:.4},{geo:P(2),mat:_,share:.35},R(4,2,.25,{thin:!0})]:[R(1,4,.4),R(2,5,.35),R(3,3,.25)],F=e.chunk||1e6,J=new Map;for(let V of i.trees){if(s&&o()<.42)continue;let mt=o(),xt=0;for(;xt<$.length-1&&mt>$[xt].share;)mt-=$[xt].share,xt++;let B=`${xt}:${Math.floor(V[0]/F)}:${Math.floor(V[1]/F)}`;J.has(B)||J.set(B,{kind:$[xt],list:[],mid:e.chunk?[(Math.floor(V[0]/F)+.5)*F,(Math.floor(V[1]/F)+.5)*F]:[0,0]}),J.get(B).list.push(V)}let G=new Rn,D=new be;for(let{kind:V,list:mt,mid:xt}of J.values()){let B=new fi(V.geo,V.mat,mt.length),bt=V.leafy?new fi(A,_,mt.length):null;mt.forEach(([vt,I,kt],Tt)=>{let qt=s&&!V.leafy?(o()-.5)*.5:(o()-.5)*.08;G.position.set(vt-xt[0],0,-(I-xt[1])),G.rotation.set(qt,o()*6.3,qt*.6);let Ht=kt*(V.thin?.6:1);if(G.scale.set(Ht*(.85+o()*.3),Ht,Ht*(.85+o()*.3)),G.updateMatrix(),B.setMatrixAt(Tt,G.matrix),V.leafy){let wt=o()<n.accentShare,Gt=wt?n.accent:n.leaf;D.setHex(Gt[Math.floor(o()*Gt.length)]).multiplyScalar(.8+o()*.4),B.setColorAt(Tt,D),bt.setMatrixAt(Tt,G.matrix)}}),B.castShadow=B.receiveShadow=!0;let ut=new Mn;if(ut.position.set(xt[0],0,-xt[1]),V.far){let vt=new fi(V.far,V.mat,mt.length);vt.instanceMatrix=B.instanceMatrix,vt.instanceColor=B.instanceColor,vt.castShadow=vt.receiveShadow=!0;let I=new ll;I.addLevel(B,0),I.addLevel(vt,e.nearTrees||300),ut.add(I)}else ut.add(B);bt&&(bt.castShadow=!0,ut.add(bt)),r.add(ut)}{let V=s?new Qr(.5,0):ea(new or(.5,1),.001);V.computeVertexNormals();let mt=new fi(V,new cn({roughness:1,flatShading:s}),v.length),xt=s?[4867904,6051660,3749167,6971474]:[2906666,4027444,2377770,5933628,8014442];v.forEach(([B,bt,ut],vt)=>{let I=s?ut?.8+o()*1.8:.4+o()*.7:1.1+o()*1.5;G.position.set(B,s?I*.12:I*.3,-bt),G.rotation.set(o()*6,o()*6,o()*6),G.scale.set(I*(.8+o()*.6),I*(s?.5+o()*.5:.75),I*(.8+o()*.6)),G.updateMatrix(),mt.setMatrixAt(vt,G.matrix),mt.setColorAt(vt,D.setHex(xt[Math.floor(o()*xt.length)]).multiplyScalar(.8+o()*.4))}),mt.castShadow=mt.receiveShadow=!0,r.add(mt)}let j=[];for(let V of i.lines){if(V.k==="trail")continue;let mt=o()*20;for(let xt=0;xt<V.p.length-1;xt++){let[B,bt]=V.p[xt],[ut,vt]=V.p[xt+1],I=Math.hypot(ut-B,vt-bt),kt=(ut-B)/I,Tt=(vt-bt)/I,qt=30;for(let Ht=mt;Ht<I;Ht+=qt){let wt=o()<.5?1:-1;o()<.55&&j.push([B+kt*Ht-Tt*wt*V.w*.22,bt+Tt*Ht+kt*wt*V.w*.22,Math.atan2(Tt,kt)+(o()-.5)*.9])}mt=(mt-I)%qt,mt<0&&(mt+=qt)}}let E=([V,mt])=>Math.abs(V)<a-4&&Math.abs(mt)<a-4;{let V=j.filter(E),mt=new Cn(4.6,.85,1.95);mt.translate(0,.68,0);let xt=new Cn(2.4,.7,1.75);xt.translate(-.25,1.42,0);let B=mu([mt,xt]);B.computeVertexNormals();let bt=new fi(B,new cn({roughness:.75,metalness:.35}),V.length),ut=[9062956,5591628,10117688,3815477,6715500,10239786,11569738];V.forEach(([kt,Tt,qt],Ht)=>{G.position.set(kt,-.12,-Tt),G.rotation.set((o()-.5)*.12,qt,(o()-.5)*.16),G.scale.set(1,1,1),G.updateMatrix(),bt.setMatrixAt(Ht,G.matrix),bt.setColorAt(Ht,D.setHex(ut[Math.floor(o()*ut.length)])),o()<.1&&h.push([kt,Tt,7,.75,!0])}),bt.castShadow=bt.receiveShadow=!0,r.add(bt);let vt=h.filter(kt=>kt[4]),I=new fi(new Hs(.55,8,6),new Fn({color:new be(n.glow).multiplyScalar(5),toneMapped:!1}),vt.length);vt.forEach(([kt,Tt],qt)=>{G.rotation.set(0,0,0),G.scale.set(1,1.5,1),G.position.set(kt,1.5,-Tt),G.updateMatrix(),I.setMatrixAt(qt,G.matrix)}),r.add(I)}{let V=c.ctx,{X:mt,Y:xt,k:B}=c;for(let[bt,ut,vt,I,kt]of h){if(kt){let qt=V.createRadialGradient(mt(bt),xt(ut),0,mt(bt),xt(ut),6*B);qt.addColorStop(0,"rgba(0,0,0,0.8)"),qt.addColorStop(1,"rgba(0,0,0,0)"),V.fillStyle=qt,V.fillRect(mt(bt)-6*B,xt(ut)-6*B,12*B,12*B)}V.globalCompositeOperation="lighter";let Tt=V.createRadialGradient(mt(bt),xt(ut),0,mt(bt),xt(ut),vt*B);Tt.addColorStop(0,Bn(n.glow,I)),Tt.addColorStop(.4,Bn(n.glow,I*.3)),Tt.addColorStop(1,Bn(n.glow,0)),V.fillStyle=Tt,V.fillRect(mt(bt)-vt*B,xt(ut)-vt*B,2*vt*B,2*vt*B),V.globalCompositeOperation="source-over"}}let Z=Il(c.canvas,!1),tt=new cn({map:Z,roughness:1});ry(tt,n,l,c.kinds,2*a);let et=new We(new li(2*a,2*a),tt);et.rotation.x=-Math.PI/2,et.receiveShadow=!0,r.add(et);let St=new We(new li(9e3,9e3),new cn({color:n.ground[1],roughness:1}));if(St.rotation.x=-Math.PI/2,St.position.y=-.05,St.receiveShadow=!0,r.add(St),c.wet){let V=new di(c.wetMask),mt=new We(new li(2*a,2*a),new cn({color:n.water,roughness:.12,metalness:.1,transparent:!0,opacity:.7,alphaMap:V,depthWrite:!1,emissive:n.waterGlow,emissiveIntensity:s?1.6:0}));mt.rotation.x=-Math.PI/2,mt.position.y=.06,mt.receiveShadow=!0,r.add(mt)}let Ct=new no(n.sun,n.sunPower),k=new ht(...n.sunDir).normalize();Ct.position.copy(k.multiplyScalar(900)),Ct.castShadow=!0,Ct.shadow.mapSize.set(e.shadowSize||4096,e.shadowSize||4096);let Y=Ct.shadow.camera,_t=e.shadowReach||a*1.05;return Y.left=-_t,Y.right=_t,Y.top=_t,Y.bottom=-_t,Y.near=100,Y.far=2e3,Ct.shadow.bias=-4e-4,Ct.shadow.normalBias=.35,Ct.shadow.radius=s?6:2.5,r.add(Ct,Ct.target,new eo(n.skyLight,n.groundLight,n.ambient)),{root:r,theme:n,fog:new jr(n.fog,n.fogDensity)}}function ry(i,t,e,n,s){let r=Object.entries(t.detail||{}).map(([a,[l,c]])=>[a,e[l],c]);if(r.some(([,a])=>!a))return;let o={dKinds:{value:new di(n)},dSize:{value:s}};for(let[a,l,c]of r){let h=new zn(l);h.colorSpace=wn,h.wrapS=h.wrapT=Fs,h.anisotropy=4,h.needsUpdate=!0;let f=document.createElement("canvas");f.width=f.height=16;let u=f.getContext("2d");u.drawImage(l,0,0,16,16);let d=u.getImageData(0,0,16,16).data,p=g=>Math.pow(g/255,2.2),y=[0,0,0];for(let g=0;g<d.length;g+=4)for(let m=0;m<3;m++)y[m]+=p(d[g+m])/256;o[`d_${a}`]={value:h},o[`m_${a}`]={value:new ht(...y)},o[`s_${a}`]={value:c}}i.userData.detail=o,i.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)}}function ia(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n of Object.values(e))n&&n.isTexture&&n.dispose();e.dispose()}t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}function mu(i){let t=[],e=[],n=0;for(let r of i){let o=r.getAttribute("position"),a=r.getIndex();for(let l=0;l<o.count;l++)t.push(o.getX(l),o.getY(l),o.getZ(l));if(a)for(let l=0;l<a.count;l++)e.push(n+a.getX(l));else for(let l=0;l<o.count;l++)e.push(n+l);n+=o.count}let s=new je;return s.setAttribute("position",new Se(t,3)),s.setIndex(e),s}var po=(i,t,e)=>Math.max(t,Math.min(e,i)),Fd=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function oy(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=sn(17),r=(a,l,c,h,f,u)=>{e.save(),e.translate(a,l),e.rotate(f),e.fillStyle=`hsl(${86+s()*30}, ${22+s()*18}%, ${u*.82}%)`,e.beginPath(),e.moveTo(-c/2,0),e.quadraticCurveTo(0,-h,c/2,0),e.quadraticCurveTo(0,h,-c/2,0),e.fill(),e.strokeStyle="rgba(30,40,10,0.35)",e.lineWidth=Math.max(1,h*.12),e.beginPath(),e.moveTo(-c/2,0),e.lineTo(c/2,0),e.stroke(),e.restore()},o=(a,l,c,h,f)=>{let u=a+n/2,d=l+n/2;e.save(),e.beginPath(),e.rect(a+2,l+2,n-4,n-4),e.clip(),e.strokeStyle="#3a2a1c",e.lineWidth=i/300;for(let p=0;p<7;p++){let y=s()*6.28;e.beginPath(),e.moveTo(u,d+n*.25),e.lineTo(u+Math.cos(y)*n*.38,d+Math.sin(y)*n*.38),e.stroke()}for(let p=0;p<c;p++){let y=s()*6.28,g=Math.sqrt(s())*n*.43,m=u+Math.cos(y)*g,b=d+Math.sin(y)*g*.9,M=30+g/(n*.43)*26-(b-d)/n*22+s()*12;r(m,b,h*(.7+s()*.6),f*(.7+s()*.5),y+(s()-.5)*1.4,po(M,18,64))}e.restore()};e.clearRect(0,0,i,i),o(0,0,650,i*.034,i*.015),o(n,0,1e3,i*.021,i*.01);{let l=n,c=0+n/2,h=l+n/2;e.save(),e.beginPath(),e.rect(2,l+2,n-4,n-4),e.clip();for(let f=0;f<40;f++){let u=s()*6.28,d=n*(.2+s()*.22),p=c+Math.cos(u)*d,y=h+Math.sin(u)*d*.7;e.strokeStyle="#2a2016",e.lineWidth=i/400,e.beginPath(),e.moveTo(c,h),e.lineTo(p,y),e.stroke();for(let g=0;g<40;g++){let m=s(),b=c+(p-c)*m,M=h+(y-h)*m,v=u+(s()<.5?1:-1)*(.5+s()*.6),N=n*.05*(1-m*.5);e.strokeStyle=`hsl(${120+s()*30}, ${22+s()*15}%, ${16+s()*22}%)`,e.lineWidth=i/500,e.beginPath(),e.moveTo(b,M),e.lineTo(b+Math.cos(v)*N,M+Math.sin(v)*N),e.stroke()}}e.restore()}{let a=n,l=n;e.fillStyle="#6e6458",e.fillRect(a,l,n,n);for(let c=0;c<900;c++){let h=a+s()*n,f=l+s()*n,u=8+s()*60,d=50+s()*80;e.fillStyle=`rgba(${d},${d*.9},${d*.78},${.25+s()*.4})`,e.fillRect(h,f,1+s()*4,u)}for(let c=0;c<160;c++)e.fillStyle=`rgba(20,16,12,${.3+s()*.4})`,e.fillRect(a+s()*n,l+s()*n,1+s()*2,20+s()*90)}return t}var Bd={broad:[0,.5],small:[.5,.5],needle:[0,0],bark:[.5,0]},gu={oak:{cell:"broad",cards:120,far:16,bark:[.24,.2,.17],tint:[.29,.33,.14],spread:.62,base:.34,top:.98,lumps:6},beech:{cell:"broad",cards:100,far:14,bark:[.4,.39,.37],tint:[.34,.37,.14],spread:.42,base:.3,top:1,lumps:5},birch:{cell:"small",cards:44,far:10,bark:[.85,.83,.78],tint:[.42,.45,.2],spread:.3,base:.42,top:1,lumps:4},pine:{cell:"needle",cards:54,far:12,bark:[.3,.21,.16],tint:[.15,.2,.14],spread:.3,base:.22,top:1,lumps:0},willow:{cell:"small",cards:100,far:14,bark:[.26,.23,.19],tint:[.37,.41,.21],spread:.6,base:.3,top:.85,lumps:6},dead:{cell:"broad",cards:8,far:4,bark:[.36,.33,.29],tint:[.42,.4,.22],spread:.55,base:.3,top:.95,lumps:5},bush:{cell:"broad",cards:26,far:8,bark:[.3,.26,.22],tint:[.25,.29,.12],spread:1,base:0,top:1,lumps:3}},_M=Object.keys(gu);function Od(i,t,e,n){let s=gu[i],r=sn(t*7+(e?1:0)*0+3),o=[],a=[],l=[],c=[],h=[],f=[],u=(w,_,R,$,F,J)=>{o.push(...w),a.push(..._),l.push(...R),c.push(...$),h.push(F),f.push(J)},d=(w,_,R,$,F,J,G,D,j,E,Z,tt,et,St,Ct,k)=>{u(w,$,G,E,et,k),u(_,F,D,Z,St,k),u(R,J,j,tt,Ct,k)},[p,y]=Bd.bark,g=(w,_,R,$,F,J,G)=>{let D=[_[0]-w[0],_[1]-w[1],_[2]-w[2]],j=Math.hypot(...D)||1,E=D.map(Y=>Y/j),Z=Math.abs(E[1])<.9?[0,1,0]:[1,0,0],tt=[E[1]*Z[2]-E[2]*Z[1],E[2]*Z[0]-E[0]*Z[2],E[0]*Z[1]-E[1]*Z[0]],et=Math.hypot(...tt);for(let Y=0;Y<3;Y++)tt[Y]/=et;let St=[E[1]*tt[2]-E[2]*tt[1],E[2]*tt[0]-E[0]*tt[2],E[0]*tt[1]-E[1]*tt[0]],Ct=(Y,_t,V)=>{let mt=V/F*Math.PI*2,xt=Math.cos(mt),B=Math.sin(mt),bt=[tt[0]*xt+St[0]*B,tt[1]*xt+St[1]*B,tt[2]*xt+St[2]*B];return[[Y[0]+bt[0]*_t,Y[1]+bt[1]*_t,Y[2]+bt[2]*_t],bt]},k=s.bark;for(let Y=0;Y<F;Y++){let[_t,V]=Ct(w,R,Y),[mt,xt]=Ct(w,R,Y+1),[B,bt]=Ct(_,$,Y+1),[ut,vt]=Ct(_,$,Y),I=p+.02+Y/F*.46,kt=p+.02+(Y+1)/F*.46,Tt=k.map(Ht=>Ht*.55),qt=k;d(_t,mt,B,V,xt,bt,[I,y+.02],[kt,y+.02],[kt,y+.48],Tt,Tt,qt,J,J,G,0),d(_t,B,ut,V,bt,vt,[I,y+.02],[kt,y+.48],[I,y+.48],Tt,qt,qt,J,G,G,0)}},[m,b]=Bd[s.cell],M=[0,(s.base+s.top)/2+.02,0],v=(w,_,R,$=1,F=0)=>{let J=Math.abs(_[1])<.85?[0,1,0]:[1,0,0],G=[_[1]*J[2]-_[2]*J[1],_[2]*J[0]-_[0]*J[2],_[0]*J[1]-_[1]*J[0]],D=Math.hypot(...G);G=G.map(bt=>bt/D);let j=[_[1]*G[2]-_[2]*G[1],_[2]*G[0]-_[0]*G[2],_[0]*G[1]-_[1]*G[0]],E=r()*6.28,Z=Math.cos(E),tt=Math.sin(E),et=[G[0]*Z+j[0]*tt,G[1]*Z+j[1]*tt,G[2]*Z+j[2]*tt],St=[j[0]*Z-G[0]*tt,j[1]*Z-G[1]*tt,j[2]*Z-G[2]*tt];if(F){j=[0,-1,0],G=[_[2],0,-_[0]];let bt=Math.hypot(...G)||1;G=G.map(ut=>ut/bt),et.splice(0,3,...G),St.splice(0,3,...j)}let Ct=R/2,k=R*$/2,Y=(bt,ut)=>[w[0]+et[0]*Ct*bt+St[0]*k*ut,w[1]+et[1]*Ct*bt+St[1]*k*ut,w[2]+et[2]*Ct*bt+St[2]*k*ut],_t=[Y(-1,-1),Y(1,-1),Y(1,1),Y(-1,1)],V=_t.map(bt=>{let ut=[bt[0]-M[0],(bt[1]-M[1])*1.3,bt[2]-M[2]],vt=Math.hypot(...ut)||1,I=[ut[0]/vt*.75+_[0]*.25,ut[1]/vt*.75+_[1]*.25,ut[2]/vt*.75+_[2]*.25],kt=Math.hypot(...I);return I.map(Tt=>Tt/kt)}),mt=_t.map(bt=>{let ut=Math.hypot(bt[0]-M[0],(bt[1]-M[1])*1.2,bt[2]-M[2])/(s.spread+.05),vt=po((bt[1]-s.base)/(s.top-s.base),0,1),I=po(.14+.86*Math.pow(.55*po(ut,0,1)+.45*vt,1.35),.12,1)*(.62+.38*(_[1]*.5+.5));return[I,I*.98,I*.94]}),xt=[[m+.01,b+.01],[m+.49,b+.01],[m+.49,b+.49],[m+.01,b+.49]],B=_t.map(bt=>po(bt[1],.2,1));d(_t[0],_t[1],_t[2],V[0],V[1],V[2],xt[0],xt[1],xt[2],mt[0],mt[1],mt[2],B[0],B[1],B[2],1),d(_t[0],_t[2],_t[3],V[0],V[2],V[3],xt[0],xt[2],xt[3],mt[0],mt[2],mt[3],B[0],B[2],B[3],1)},N=Math.max(4,Math.round((e?s.far:s.cards)*(n&&!e?.62:1))),T=e?4:6,A=[(r()-.5)*.06,0,(r()-.5)*.06];if(i==="pine"){g([0,0,0],[A[0],1,A[2]],.016,.003,T,0,.6);for(let w=0;w<N;w++){let _=w/N,R=s.base+(s.top-s.base)*(1-Math.pow(1-_,1.2))*.95,$=(1-(R-s.base)/(s.top-s.base))*.27+.03,F=w*2.4+r()*.6,J=$*(.5+r()*.5),G=[Math.cos(F)*J+A[0]*R,R,Math.sin(F)*J+A[2]*R];v(G,[Math.cos(F)*.5,.85,Math.sin(F)*.5],(e?.3:.17)*(.8+$*2),1)}}else if(i==="bush")for(let w=0;w<N;w++){let _=r()*6.28,R=r()*1.3,$=.35+r()*.2,F=[Math.cos(_)*Math.cos(R),Math.sin(R),Math.sin(_)*Math.cos(R)];v([F[0]*$,.35+F[1]*$*.7,F[2]*$],F,e?.75:.5,1)}else{let w=s.base+.04+r()*.06,_=[A[0],w,A[2]],R=i==="birch"?.011:i==="dead"?.026:.02;g([0,-.05,0],_,R*1.35,R,T,0,.15);let $=[],F=s.lumps+Math.floor(r()*2);for(let J=0;J<F;J++){let G=J/F*6.28+r()*.8,D=r(),j=s.spread*(.45+r()*.4)*(i==="beech"||i==="birch"?.75:1),E=s.base+.12+(s.top-s.base-.2)*(i==="beech"?D:.25+D*.6);$.push([Math.cos(G)*j*.7+A[0],E,Math.sin(G)*j*.7+A[2],s.spread*(.3+r()*.16)])}$.push([A[0],s.top-s.spread*.3,A[2],s.spread*.38]);for(let[J,G,D]of $){let j=[_[0]+(J-_[0])*.5+(r()-.5)*.05,_[1]+(G-_[1])*.55,_[2]+(D-_[2])*.5+(r()-.5)*.05];g(_,j,R*.75,R*.5,Math.max(4,T-2),.15,.4),e||g(j,[J*.92,G-.02,D*.92],R*.5,R*.22,4,.4,.7),i==="dead"&&g([J*.92,G-.02,D*.92],[J*1.25+(r()-.5)*.1,G+.1,D*1.25],R*.22,.003,4,.7,.9)}for(let J=0;J<N;J++){let G=$[J%$.length],D=r()*6.28,j=(r()-.3)*1.6,E=G[3]*(.45+.55*Math.sqrt(r())),Z=[Math.cos(D)*Math.cos(j),Math.sin(j),Math.sin(D)*Math.cos(j)],tt=[G[0]+Z[0]*E,G[1]+Z[1]*E*.8,G[2]+Z[2]*E],et=(e?.42:.19)*(i==="birch"?.8:1)*(.85+r()*.3);i==="willow"?v([tt[0]*1.08,tt[1]-.06,tt[2]*1.08],Z,et*.7,2.4,1):v(tt,Z,et,1)}}let P=new je;return P.setAttribute("position",new Se(o,3)),P.setAttribute("normal",new Se(a,3)),P.setAttribute("uv",new Se(l,2)),P.setAttribute("color",new Se(c,3)),P.setAttribute("wind",new Se(h,1)),P.setAttribute("leaf",new Se(f,1)),P.computeBoundingSphere(),P}function ay(i,t,e){let n=new cn({map:i,vertexColors:!0,roughness:.62,side:dn,alphaTest:.42,envMapIntensity:.5});return n.alphaToCoverage=!0,n.customProgramCacheKey=()=>"forest",n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{uSunView:e,uSun:{value:new be(16767144)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}var xu=["oak","beech","birch","pine","willow","dead","bush"],mo=4,zd=2,ly=(i,t)=>{let e=i*2-1,n=t*2-1,s=(e+n)/2,r=(e-n)/2;return new ht(s,Math.max(0,1-Math.abs(s)-Math.abs(r)),r).normalize()},cy=`
  vec2 hemiEnc(vec3 d) {
    d.y = max(d.y, 0.0);
    d /= abs(d.x) + abs(d.y) + abs(d.z);
    return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
  }
  vec3 impRight(vec3 v) { vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;function kd(i,t,e,n,s,r){let o={tImpA:{value:i},tImpN:{value:t},uBox:{value:n},uN:{value:e},uTime:s.uTime,uWind:s.uWind},a=r?new qo({depthPacking:lu}):new cn({roughness:.8,envMapIntensity:.45,alphaTest:.5,side:dn});return r||(a.alphaToCoverage=!0),a.customProgramCacheKey=()=>r?"imp-depth":"imp",a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 tint; attribute float fam; attribute float fade;
      uniform vec4 uBox[${xu.length}]; uniform float uN, uTime, uWind;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      ${cy}`).replace("#include <begin_vertex>",`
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
      vCell = vec2(mod(float(fi), ${mo}.0), floor(float(fi) / ${mo}.0));
      vTint = tint; vFade = fade;
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uN;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      vec2 impUV(vec2 f) { return (vCell * uN + f + clamp(vQ, 0.01, 0.99)) / vec2(${mo}.0 * uN, ${zd}.0 * uN); }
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
            normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>")},a}function hy(i,t,{N:e,F:n}){let s=mo*e*n,r=zd*e*n,o={generateMipmaps:!0,minFilter:ds,magFilter:Ai,depthBuffer:!0},a=new An(s,r,{...o,colorSpace:wn}),l=new An(s,r,o),c=`attribute float leaf; varying vec2 vUv; varying vec3 vCol; varying vec3 vN; varying float vLeaf;
    void main() { vUv = uv; vCol = color; vN = normal; vLeaf = leaf; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,h=(M,v)=>new xn({uniforms:{map:{value:v}},vertexColors:!0,side:dn,vertexShader:c,fragmentShader:M}),f=t[0].map,u=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vCol; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(t.rgb * vCol * mix(1.0, 0.85, vLeaf), 1.0); }`,f),d=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vLeaf); }`,f),p=new ks,y=new ss(-1,1,1,-1,.01,10),g=[],m={rt:i.getRenderTarget(),color:i.getClearColor(new be),alpha:i.getClearAlpha(),auto:i.autoClear,tone:i.toneMapping};i.autoClear=!1,i.toneMapping=Ri;let b=performance.now();for(let[M,v,N]of[[a,u,[0,0,0]],[l,d,[.5,1,.5]]])i.setRenderTarget(M),i.setClearColor(new be(...N),0),i.clear(),xu.forEach((T,A)=>{let w=t.find(D=>D.fam===T).hi;w.computeBoundingSphere();let _=w.boundingSphere,R=_.radius*1.02,$=_.center;g[A]=new Sn($.x,$.y,$.z,R);let F=new We(w,v);p.add(F),y.left=-R,y.right=R,y.top=R,y.bottom=-R,y.near=.01,y.far=R*6,y.updateProjectionMatrix();let J=A%mo,G=Math.floor(A/mo);for(let D=0;D<e;D++)for(let j=0;j<e;j++){let E=ly(j/(e-1),D/(e-1)),Z=new ht(E.z,0,-E.x);Z.length()<1e-4&&Z.set(1,0,0),Z.normalize(),y.up.copy(new ht().crossVectors(E,Z)),y.position.copy($).addScaledVector(E,R*3),y.lookAt($),M.viewport.set((J*e+j)*n,(G*e+D)*n,n,n),M.scissor.copy(M.viewport),M.scissorTest=!0,i.setRenderTarget(M),i.render(p,y)}p.remove(F)}),M.scissorTest=!1,M.viewport.set(0,0,s,r),M.scissor.set(0,0,s,r);return i.setRenderTarget(m.rt),i.setClearColor(m.color,m.alpha),i.autoClear=m.auto,i.toneMapping=m.tone,u.dispose(),d.dispose(),{atlasA:a.texture,atlasN:l.texture,boxes:g,ms:performance.now()-b,bytes:s*r*4*2*4/3,size:[s,r]}}function Hd(i,{phone:t,sunDir:e,bushes:n=[],hAt:s,U:r,nearWater:o,wild:a=null,impostors:l=!0}){let c=new di(oy(t?512:1024));c.colorSpace=wn,c.anisotropy=4;let h={value:new ht},f=ay(c,r,h),u=new Mn,d=[],p=["oak","beech","birch","pine","willow","dead","bush"];for(let k of p)for(let Y=0;Y<(k==="dead"||k==="bush"?2:3);Y++){let _t=p.indexOf(k)*10+Y;d.push({fam:k,map:c,hi:Od(k,_t,!1,t),lo:Od(k,_t,!0,t)})}let y=k=>d.map((Y,_t)=>Y.fam===k?_t:-1).filter(Y=>Y>=0),g=[],m=new Rn,b=sn(29),M=k=>{let Y=gu[k].tint,_t=.78+b()*.42,V=(b()-.5)*.18,mt=b()<.06?1:0;return[Y[0]*_t*(1+V+mt*.6),Y[1]*_t*(1-mt*.15),Y[2]*_t*(1-V)]};function v(k,Y,_t,V,mt,xt=s){let B=y(k),bt=B[Math.floor(b()*B.length)],ut=k==="bush"?V:po(V*1.55+2.5,5,19)*(k==="pine"?1.25:k==="birch"?1.1:1)*(.85+b()*.3),vt=xt(Y,_t);m.position.set(Y,vt-.05,-_t),m.rotation.set((b()-.5)*.08,b()*6.3,(b()-.5)*.08);let I=k==="bush"?1.6+b()*.8:.9+b()*.3;return m.scale.set(ut*I,ut*(k==="bush"?.8:1),ut*I*(.9+b()*.2)),m.updateMatrix(),{id:mt,type:"tree",fam:k,kind:bt,x:Y,y:_t,size:V,H:ut,z:vt,matrix:m.matrix.clone(),tint:M(k),r:ut*.35,blot:0}}i.forEach(([k,Y,_t,V],mt)=>{let xt=Fd(k*.37+Y*1.13),B;o(k,Y)&&xt<.55?B="willow":xt<.03?B="dead":V?B=xt<.42?"oak":xt<.64?"beech":xt<.84?"birch":"pine":B=xt<.45?"oak":xt<.75?"beech":xt<.9?"pine":"birch",g.push(v(B,k,Y,_t,`t${mt}`))}),n.forEach(([k,Y,_t],V)=>g.push(v("bush",k,Y,_t*1.6,`b${V}`)));let N=[];a&&a.list.forEach(([k,Y,_t],V)=>{let mt=Fd(k*.11+Y*.7);N.push(v(mt<.4?"pine":mt<.75?"oak":"beech",k,Y,_t,`w${V}`,a.at))});let T=(k,Y)=>(k.geometry.setAttribute("tint",new ys(new Float32Array(Y*3),3)),k.geometry.setAttribute("fade",new ys(new Float32Array(Y).fill(1),1)),k.count=0,k.frustumCulled=!1,k.userData.items=[],u.add(k),k),A=k=>g.filter(Y=>Y.kind===k).length+64,P=d.map((k,Y)=>{let _t=V=>{let mt=A(Y),xt=T(new fi(V,f,mt),mt);return xt.castShadow=!0,xt.receiveShadow=!0,xt};return{hi:_t(k.hi.clone()),lo:_t(k.lo.clone())}}),w=null,_=null,R=t?150:230,$=t?260:420,F=30,J=new sr,G=new Ke,D=new vs,j={p:new ht(1e9,0,0),q:new ns},E=!0,Z=l,tt=(k,Y,_t)=>{let V=k.count++;k.instanceMatrix.array.set(Y.matrix.elements,V*16),k.geometry.attributes.tint.array.set(Y.tint,V*3),k.geometry.attributes.fade.array[V]=_t,k.geometry.attributes.fam&&(k.geometry.attributes.fam.array[V]=xu.indexOf(Y.fam)),k.userData.items.push(Y)};function et(k){G.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),J.setFromProjectionMatrix(G);let Y=[...P.flatMap(xt=>[xt.hi,xt.lo]),...w?[w]:[]];for(let xt of Y)xt.count=0,xt.userData.items.length=0;let _t=k.position,V=w&&Z,mt=(xt,B)=>{if(xt.edit?.del)return;let bt=xt.matrix.elements;if(D.center.set(bt[12],bt[13]+xt.H*.5,bt[14]),D.radius=xt.H*.7+10,!J.intersectsSphere(D))return;let ut=_t.distanceTo(D.center);if(B){V&&tt(w,xt,1);return}ut<R?tt(P[xt.kind].hi,xt,1):(!V||ut<$)&&tt(P[xt.kind].lo,xt,V&&ut>$-F?($-ut)/F:1),V&&ut>$-F&&tt(w,xt,ut<$?1-($-ut)/F:1)};for(let xt of g)mt(xt,!1);for(let xt of N)mt(xt,!0);for(let xt of Y){xt.instanceMatrix.needsUpdate=!0;for(let B of["tint","fade","fam"])xt.geometry.attributes[B]&&(xt.geometry.attributes[B].needsUpdate=!0);xt.visible=xt.count>0}j.p.copy(_t),j.q.copy(k.quaternion),E=!1}let St=0,Ct={impostorMs:0,impostorBytes:0,atlas:null};return{group:u,count:g.length,items:g,material:f,stats:Ct,lod(k){h.value.copy(e).transformDirection(k.matrixWorldInverse);let Y=k.position.distanceTo(j.p)>Math.max(4,k.position.y*.04)||1-Math.abs(k.quaternion.dot(j.q))>4e-4;(E||Y)&&et(k)},bake(k){if(_||!l)return;_=hy(k,d,t?{N:8,F:64}:{N:8,F:96});let Y=g.length+N.length+64;w=T(new fi(new li(1,1),kd(_.atlasA,_.atlasN,8,_.boxes,r,!1),Y),Y),w.geometry.setAttribute("fam",new ys(new Float32Array(Y),1)),w.customDepthMaterial=kd(_.atlasA,_.atlasN,8,_.boxes,r,!0),w.castShadow=!0,w.receiveShadow=!0,Ct.impostorMs=Math.round(_.ms),Ct.impostorBytes=Math.round(_.bytes),Ct.atlas=_.size,E=!0},setImpostors(k){Z=k,E=!0},get baked(){return!!_},dirty(){E=!0},pickables(){return P.flatMap(k=>[k.hi,k.lo]).filter(k=>k.count>0)},add(k,Y,_t,V){let mt=V?V.fam:k.startsWith("tree:")?k.slice(5):k==="bush"?"bush":["oak","beech","birch","pine"][Math.floor(b()*4)],xt=v(mt,Y,_t,V?V.size:mt==="bush"?2:6,`ta${St++}`);return V&&(xt.kind=V.kind,xt.tint=V.tint.slice()),g.filter(B=>B.kind===xt.kind).length+1>=P[xt.kind].hi.instanceMatrix.count?null:(g.push(xt),E=!0,xt)}}}var vu=i=>i*i*(3-2*i),uy=(i,t,e)=>vu(Math.min(1,Math.max(0,(e-i)/(t-i))));function fy(i,t,e=0){let n=(l,c)=>{let h=Math.sin(l*127.1+c*311.7+e*74.7)*43758.5453;return h-Math.floor(h)},s=Math.floor(i),r=Math.floor(t),o=vu(i-s),a=vu(t-r);return(n(s,r)*(1-o)+n(s+1,r)*o)*(1-a)+(n(s,r+1)*(1-o)+n(s+1,r+1)*o)*a}var Dl=(i,t,e=5)=>{let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*fy(i*r,t*r,o),r*=2.03,s*=.5;return n};function Vd({half:i,phone:t,noiseTex:e,U:n,floor:s=-150}){let r=new Mn,o=i*.92,a=9e3,l=t?56:96,c=t?112:192,h=A=>o*2.1+Math.sin(A*3)*160+Math.sin(A*7+1.3)*70,f=(A,P)=>{let w=Math.hypot(A,P),_=Dl(A/900,P/900)*150+Dl(A/230+7,P/230)*40,R=Math.max(0,(w-1500)/6e3)*380,$=Math.abs(w-h(Math.atan2(P,A))),F=Math.exp(-(($/260)**2))*70,J=Math.min(1,Math.max(0,(w-o)/300));return s-30+(_-60-F)*(.35+.65*J)+R},u=(A,P)=>{let w=Math.hypot(A,P),_=Math.abs(w-h(Math.atan2(P,A))),R=6,$=Math.hypot(f(A+R,P)-f(A-R,P),f(A,P+R)-f(A,P-R))/(2*R),F=Dl(A/1300+3.1,P/1300-1.7,4)*.9+Dl(A/330,P/330,3)*.35+$*1.6;return F+=(f(A,P)-s)/900,F-=Math.exp(-((_/650)**2))*.32,F+=Math.exp(-(((w-o)/220)**2))*.5,uy(.55,.63,F)},d=[],p=[],y=[];for(let A=0;A<=l;A++){let P=A/l,w=o*.35,_=w*Math.pow(a/w,P*P*.4+P*.6);for(let R=0;R<=c;R++){let $=R/c*Math.PI*2,F=Math.cos($)*_,J=Math.sin($)*_;d.push(F,f(F,J),-J),y.push(_<o?1:u(F,J))}}for(let A=0;A<l;A++)for(let P=0;P<c;P++){let w=A*(c+1)+P,_=w+c+1;p.push(w,_,w+1,w+1,_,_+1)}let g=new je;g.setAttribute("position",new Se(d,3)),g.setAttribute("wood",new Se(y,1)),g.setIndex(p),g.computeVertexNormals();let m={tNoise:{value:e},uR0:{value:o},...n},b=new cn({roughness:1,color:16777215});b.customProgramCacheKey=()=>"wild2",b.onBeforeCompile=A=>{Object.assign(A.uniforms,m),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute float wood; varying vec3 vW; varying vec3 vN; varying float vWood;`).replace("#include <project_vertex>",`#include <project_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = normal; vWood = wood;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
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
      }`)};let M=new We(g,b);M.receiveShadow=!1,r.add(M);let v=[];{let A=sn(55),P=t?3e3:9e3;for(let w=0;w<P*4&&v.length<P;w++){let _=A()*Math.PI*2,R=o+20+Math.pow(A(),1.8)*950,$=Math.cos(_)*R,F=Math.sin(_)*R;u($,F)<.55+A()*.3||v.push([$,F,7+A()*7])}for(let w=0;w<(t?120:360);w++){let _=A()*Math.PI*2,R=o+200+A()*900,$=Math.cos(_)*R,F=Math.sin(_)*R;u($,F)>.3||v.push([$,F,8+A()*6])}}{let A=[];for(let F=0;F<=360;F++){let J=F/360*Math.PI*2,G=h(J);A.push([Math.cos(J)*G,Math.sin(J)*G])}let w=[];for(let F=0;F<A.length-1;F++){let[J,G]=A[F],[D,j]=A[F+1],E=Math.hypot(D-J,j-G),Z=-(j-G)/E,tt=(D-J)/E,et=14*(.8+.4*Math.sin(F*.37)),St=14*(.8+.4*Math.sin((F+1)*.37)),Ct=f(J,G)+3,k=f(D,j)+3,Y=[[J-Z*et,G-tt*et,Ct],[J+Z*et,G+tt*et,Ct],[D+Z*St,j+tt*St,k],[D-Z*St,j-tt*St,k]];for(let _t of[0,2,1,0,3,2])w.push(Y[_t][0],Y[_t][2],-Y[_t][1])}let _=new je;_.setAttribute("position",new Se(w,3));let R=new Float32Array(w.length);for(let F=1;F<R.length;F+=3)R[F]=1;_.setAttribute("normal",new pn(R,3));let $=new cn({color:1713190,roughness:.06,metalness:0,envMapIntensity:2.2,side:dn});r.add(new We(_,$))}let N={tNoise:{value:e},uTime:n.uTime,uColor:{value:new be(14208962)},uFog:{value:1},uR0:{value:o}},T=new xn({uniforms:N,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1900.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 700.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w), ang = atan(-w.y, w.x);
        float riv = uR0 * 2.1 + sin(ang * 3.0) * 160.0 + sin(ang * 7.0 + 1.3) * 70.0;
        float valley = exp(-pow((r - riv) / 520.0, 2.0));
        float a = smoothstep(0.32, 0.8, n) * (0.25 + 0.75 * valley) * smoothstep(uR0 * 1.02, uR0 * 1.4, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.18 * uFog);
      }`});for(let A of[s-55,s-25]){let P=new We(new ar(o,a*.95,96,1),T);P.rotation.x=-Math.PI/2,P.position.y=A,P.renderOrder=2,r.add(P)}return{group:r,height:f,trees:v,mist:N}}var Yt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},mi=(i,t,e)=>Math.max(t,Math.min(e,i)),ur=(i,t,e)=>i+(t-i)*e,Si=i=>i*Math.PI/180,pi=0,Jt=(i,t,e)=>[i,e+pi,-t],te=(i,t=1)=>{let e=new be(i);return[e.r*t,e.g*t,e.b*t]},dy=(i,t,e)=>[ur(i[0],t[0],e),ur(i[1],t[1],e),ur(i[2],t[2],e)],ue=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],gi=i=>{let t=0;for(let e=0;e<i.length-1;e++)t+=i[e][0]*i[e+1][1]-i[e+1][0]*i[e][1];return t/2},go=i=>{let t=0,e=0,n=i.length-1;for(let s=0;s<n;s++)t+=i[s][0],e+=i[s][1];return[t/n,e/n]},py={clay:"town-clay.jpg",clayN:"town-clay-n.jpg",slate:"town-slate.jpg",slateN:"town-slate-n.jpg",road:"town-road.jpg",yard:"town-yard.jpg",grass:"town-grass.jpg",meadow:"town-meadow.jpg",stone:"town-stone.jpg",wood:"town-wood.jpg",plaster:"plaster.jpg"};function Yd(i=""){let t={};return Promise.all(Object.entries(py).map(([e,n])=>new Promise(s=>{let r=new Image;r.onload=()=>{t[e]=r,s()},r.onerror=()=>s(),r.src=i+n}))).then(()=>t)}var Ii={sun:16765858,sunPower:3.6,elevation:22,sky:11056320,horizon:15912856,below:6114102,envPower:.62,fog:13217416,fogDensity:.0011};function my(i,t=[0,0]){if(Number.isInteger(i.landmark)&&i.walls[i.landmark])return Math.floor(i.walls[i.landmark].g/64);let e=new Map,n=new Set;for(let o of i.walls){let a=Math.floor(o.g/64);e.has(a)||e.set(a,{pts:[],A:0});let l=e.get(a);l.pts.push(...o.p.slice(0,-1)),l.A+=Math.abs(gi(o.p));for(let c=0;c<o.p.length-1;c++)Gn(t[0],t[1],...o.p[c],...o.p[c+1])<10&&n.add(a)}let s=-1,r=-1;for(let[o,a]of e){if(a.A<180||n.has(o))continue;let l=rs(a.pts,a.A);if(!l||l.fill<.6||l.a>32||l.b<4)continue;let c=Math.hypot(l.c[0]-t[0],l.c[1]-t[1]),h=Math.min(a.A,600)*Math.exp(-c/70)*(.8+.4*Yt(o*1.37+.2));h>r&&(r=h,s=o)}return s}function Gd(i,t){let e=[],n=0;for(let s of i.walls)Math.floor(s.g/64)===t&&(e.push(...s.p.slice(0,-1)),n+=Math.abs(gi(s.p)));return e.length?rs(e,n):null}function gy(i,{exaggerate:t=1,area:e=null}={}){let n=i.height,s=i.half,r=2,o=Math.ceil(2*s/r)+1,a=new Float32Array(o*o),l=(p,y,g,m)=>{g=mi(g,0,y-1.001),m=mi(m,0,y-1.001);let b=Math.floor(g),M=Math.floor(m),v=g-b,N=m-M,T=M*y+b;return(p[T]*(1-v)+p[T+1]*v)*(1-N)+(p[T+y]*(1-v)+p[T+y+1]*v)*N},c=()=>0;if(n){let p=n.n,y=n.step,g=new Float32Array(p*p),m=new Float32Array(p*p);for(let M=0;M<p*p;M++)g[M]=n.min+n.d[M]*n.q;for(let M=0;M<2;M++){for(let v=0;v<p;v++)for(let N=0;N<p;N++){let T=0,A=0;for(let P=-1;P<=1;P++)for(let w=-1;w<=1;w++){let _=N+w,R=v+P;_>=0&&R>=0&&_<p&&R<p&&(T+=g[R*p+_],A++)}m[v*p+N]=T/A}[g,m]=[m,g]}let b=l(g,p,(p-1)/2,(p-1)/2);c=(M,v)=>(l(g,p,(M+s)/y,(v+s)/y)-b)*t}let h=(p,y,g,m)=>{for(let b=0;b<p.length-1;b++){let[M,v]=p[b],[N,T]=p[b+1],A=y/2+m,P=Math.max(0,Math.floor((Math.min(M,N)-A+s)/r)),w=Math.min(o-1,Math.ceil((Math.max(M,N)+A+s)/r)),_=Math.max(0,Math.floor((Math.min(v,T)-A+s)/r)),R=Math.min(o-1,Math.ceil((Math.max(v,T)+A+s)/r));for(let $=_;$<=R;$++)for(let F=P;F<=w;F++){let J=Gn(-s+F*r,-s+$*r,M,v,N,T);if(J>=A)continue;let G=J<y/2?1:1-(J-y/2)/m,D=G*G*(3-2*G),j=$*o+F;g*D>a[j]&&(a[j]=g*D)}}};for(let p of i.waterLines||[])h(p.p,p.w+1,1.5,6);for(let p of[...i.water||[],...i.pools||[]])for(let y of p){h(y,1,.9,3);let g=1e9,m=1e9,b=-1e9,M=-1e9;for(let[v,N]of y)g=Math.min(g,v),b=Math.max(b,v),m=Math.min(m,N),M=Math.max(M,N);for(let v=m;v<=M;v+=r)for(let N=g;N<=b;N+=r)if(sa(y,N,v)){let T=Math.round((v+s)/r)*o+Math.round((N+s)/r);T>=0&&T<a.length&&(a[T]=Math.max(a[T],1.2))}}for(let p of i.lines)p.k!=="trail"&&h(p.p,p.w,.12,1.5);let f=(p,y)=>c(p,y)-l(a,o,(p+s)/r,(y+s)/r);if(!e)return{at:f,flat:!n};let u=1e9;for(let p=0;p<e.length;p++)u=Math.min(u,Gn(0,0,...e[p],...e[(p+1)%e.length]));return{at:(p,y)=>{let g=f(p,y);if(Math.hypot(p,y)<u-8)return g;let m=_u(e,p,y);if(m>-5)return g;let b=Math.sin(p*.031+y*.017)*Math.sin(y*.027-p*.013),M=(Ll(p*.06+1,y*.055+2)-.5)*2,v=Math.max(0,-m-5+b*10+M*4),N=Math.min(1,v/60),T=Math.sin(p*.0041+y*.0027)*.9+Math.sin(y*.011-p*.007)*.35,A=Ul(.55,.85,Math.sin(p*.057+y*.021+b*2)*Math.sin(y*.049-p*.033)*.5+.5),P=N*5+T+M*.3,w=P-Math.floor(P),_=(Math.floor(P)-T+ur(Ul(.5,1,w),w,A))/5,R=mi(_*.7+N*.3,0,1),$=Ul(0,.08,N)*R,F=((Ll(p*.045+y*.012,y*.05-p*.01)-.5)*1.6+(Ll(p*.17+3.1,y*.15-p*.06)-.5)*.9+(Ll(p*.43-y*.2,y*.39+5.7)-.5)*.4)*6;return g-$*(150+F*2)-Math.min(v,4)*.6+F*$-Math.min(140,Math.max(0,v-58)*1.5)},flat:!n,floor:-150}}function Ll(i,t){let e=(c,h)=>{let f=Math.sin(c*127.1+h*311.7)*43758.5453;return f-Math.floor(f)},n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o);return(e(n,s)*(1-a)+e(n+1,s)*a)*(1-l)+(e(n,s+1)*(1-a)+e(n+1,s+1)*a)*l}var Ul=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Ms(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function os(i,{repeat:t=!0,srgb:e=!0,aniso:n=8}={}){let s=i instanceof HTMLCanvasElement?new di(i):new zn(i);return e&&(s.colorSpace=wn),t&&(s.wrapS=s.wrapT=Fs),s.anisotropy=n,s.needsUpdate=!0,s}function xy(i=256,t=9){let e=Ms(i),n=e.getContext("2d"),s=n.createImageData(i,i),r=sn(t),o=l=>{let c=new Float32Array(l*l);for(let h=0;h<c.length;h++)c[h]=r();return(h,f)=>{let u=h/i*l,d=f/i*l,p=Math.floor(u),y=Math.floor(d),g=u-p,m=d-y,b=(N,T)=>c[(T%l+l)%l*l+(N%l+l)%l],M=g*g*(3-2*g),v=m*m*(3-2*m);return ur(ur(b(p,y),b(p+1,y),M),ur(b(p,y+1),b(p+1,y+1),M),v)}},a=[[o(4),o(8),o(16)],[o(8),o(16),o(32)],[o(16),o(32),o(64)]];for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(l*i+c)*4;for(let f=0;f<3;f++){let[u,d,p]=a[f];s.data[h+f]=mi((u(c,l)*.55+d(c,l)*.3+p(c,l)*.15)*255,0,255)}s.data[h+3]=255}return n.putImageData(s,0,0),e}var vy=(()=>{let t=(n,s,r,o,a={})=>({x:n/512,y:1-s/512,w:r/512,h:o/512,...a}),e=(n,s,r)=>({x:n/512,y:r/2/512,w:s/512,h:r/512,door:!0});return{timber:[t(66,88,48,56),t(320,88,48,56),t(192,214,44,46),t(448,214,44,46),t(66,344,48,56),t(448,344,48,56),e(260,46,150)],stone:[t(128,110,34,64,{arch:!0}),t(384,110,34,64,{arch:!0}),t(100,370,34,64,{arch:!0}),e(330,52,150)],plank:[t(150,100,40,40),t(400,110,40,40),t(120,360,40,40),e(330,60,160)]}})();function yy(i,t){let s=Ms(512,512),r=s.getContext("2d"),o=sn(i.length*7+3),a=(u,d,p,y=1)=>{if(u){r.globalAlpha=y;for(let g=0;g<512;g+=p)for(let m=0;m<512;m+=d)r.drawImage(u,m,g,d,p);r.globalAlpha=1}},l=[],c=(u,d,p,y,g=!1)=>{if(r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-p/2-4,d-y/2-4,p+8,y+8),r.fillStyle="#0e0c0b",r.beginPath(),g?(r.moveTo(u-p/2,d+y/2),r.lineTo(u-p/2,d-y/2+p/2),r.arc(u,d-y/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+y/2)):r.rect(u-p/2,d-y/2,p,y),r.fill(),r.fillStyle="rgba(70,52,36,0.9)",r.fillRect(u-1.5,d-y/2,3,y),r.fillRect(u-p/2,d-1.5,p,3),r.fillStyle="rgba(150,140,120,0.55)",r.fillRect(u-p/2-6,d+y/2+2,p+12,5),!g&&o()<.7){let m=["#3f5a4a","#5a3f30","#44505e","#6a5a3a","#4a3a2a"][Math.floor(o()*5)];r.fillStyle=m,r.fillRect(u-p/2-4-p*.48,d-y/2-2,p*.46,y+4),r.fillRect(u+p/2+4,d-y/2-2,p*.46,y+4),r.fillStyle="rgba(0,0,0,0.25)";for(let b of[u-p/2-4-p*.48,u+p/2+4])for(let M=1;M<4;M++)r.fillRect(b,d-y/2+M*y/4,p*.46,2)}l.push([u,d,p,y,g])},h=(u,d,p)=>{r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-d/2-4,512-p-4,d+8,p+4),r.fillStyle="#4a3424",r.fillRect(u-d/2,512-p,d,p),r.fillStyle="rgba(0,0,0,0.3)";for(let y=1;y<4;y++)r.fillRect(u-d/2+y*d/4,512-p,2,p);r.fillStyle="#1c1814",r.fillRect(u+d/4,512-p/2,4,4)};if(i==="timber"){r.fillStyle="#e9e2d2",r.fillRect(0,0,512,512),a(t.plaster,256,256,.75);for(let d=0;d<1800;d++)r.fillStyle=`rgba(${80+o()*50},${62+o()*40},${40+o()*30},${o()*.08})`,r.fillRect(o()*512,o()*512,3+o()*30,2+o()*12);let u=(d,p,y,g,m)=>{r.strokeStyle="#2e2219",r.lineWidth=m,r.beginPath(),r.moveTo(d,p),r.lineTo(y,g),r.stroke()};for(let d of[0,256]){for(let y of[5,128,256,384,507])u(y,d,y,d+256,10);u(0,d+5,512,d+5,11),u(0,d+168,512,d+168,9),u(0,d+251,512,d+251,11);let p=d?1:-1;for(let[y,g]of[[5,128],[256,384]])u(p>0?y:g,d+168,p>0?g:y,d+8,7);for(let[y,g]of[[128,256],[507,384]])u(y,d+168,g,d+8,7)}t.wood&&(r.save(),r.globalCompositeOperation="multiply",r.globalAlpha=.35,a(t.wood,128,128),r.restore()),c(66,88,48,56),c(320,88,48,56),c(192,214,44,46),c(448,214,44,46),c(66,344,48,56),c(448,344,48,56),h(260,46,150)}else if(i==="stone")r.fillStyle="#b8ab98",r.fillRect(0,0,512,512),a(t.stone,256,256),c(128,110,34,64,!0),c(384,110,34,64,!0),c(100,370,34,64,!0),h(330,52,150);else{if(r.fillStyle="#7a6650",r.fillRect(0,0,512,512),t.wood){r.save(),r.translate(512,0),r.rotate(Math.PI/2);for(let u=0;u<512;u+=256)for(let d=0;d<768;d+=256)r.drawImage(t.wood,d-128,u,256,256);r.restore()}r.fillStyle="rgba(255,235,200,0.16)",r.fillRect(0,0,512,512),c(150,100,40,40),c(400,110,40,40),c(120,360,40,40),h(330,60,160)}for(let u=0;u<120;u++){let d=o()*512,p=4+o()*26,y=o()<.5?0:256,g=r.createLinearGradient(0,y,0,y+60+o()*120);g.addColorStop(0,`rgba(40,30,20,${.08+o()*.15})`),g.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=g,r.fillRect(d,y,p,200)}let f=r.createLinearGradient(0,422,0,512);f.addColorStop(0,"rgba(40,32,22,0)"),f.addColorStop(1,"rgba(40,32,22,0.35)"),r.fillStyle=f,r.fillRect(0,422,512,90),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="rgba(0,0,0,0.55)";for(let[u,d,p,y,g]of l)r.beginPath(),g?(r.moveTo(u-p/2,d+y/2),r.lineTo(u-p/2,d-y/2+p/2),r.arc(u,d-y/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+y/2)):r.rect(u-p/2+2,d-y/2+2,p-4,y-4),r.fill();return r.restore(),s}function _y(i){let t=Ms(256),e=t.getContext("2d");return e.fillStyle="#6a5440",e.fillRect(0,0,256,256),i.wood&&e.drawImage(i.wood,0,0,256,256),t}function My(i,t){let s=Ms(256,128),r=s.getContext("2d"),o=h=>`#${new be(h).getHexString()}`,a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,o(Ii.sky)),a.addColorStop(.42,o(14206632)),a.addColorStop(.5,o(Ii.horizon)),a.addColorStop(.52,o(9074008)),a.addColorStop(1,o(Ii.below)),r.fillStyle=a,r.fillRect(0,0,256,128);let l=((-i+90)/360%1+1)%1,c=.5-t/180;for(let h of[-256,0,256]){let f=r.createRadialGradient(l*256+h,c*128,0,l*256+h,c*128,56.32);f.addColorStop(0,"rgba(255,236,190,1)"),f.addColorStop(.08,"rgba(255,214,150,0.85)"),f.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=f,r.fillRect(0,0,256,128)}return s}var Nl=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}get count(){return this.pos.length/9}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],y=n[1]-t[1],g=n[2]-t[2],m=u*g-d*y,b=d*p-f*g,M=f*y-u*p;if(!s){let v=Math.hypot(m,b,M)||1;s=[m/v,b/v,M/v],s[1]<-.01&&(s=s.map(N=>-N))}m*s[0]+b*s[1]+M*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}box(t,e,n,s,r,o,a,l,c=l,h=1){let f=Math.cos(a),u=Math.sin(a),d=-u,p=f,y=(m,b,M)=>Jt(t+f*m+d*b,e+u*m+p*b,M),g=[[-r,-o],[r,-o],[r,o],[-r,o]];for(let m=0;m<4;m++){let[b,M]=g[m],[v,N]=g[(m+1)%4],T=(b+v)/2,A=(M+N)/2,P=Math.hypot(T,A),w=[(f*T+d*A)/P,0,-(u*T+p*A)/P],_=Math.hypot(v-b,N-M)/h,R=(s-n)/h;this.quad(y(b,M,n),y(v,N,n),y(v,N,s),y(b,M,s),w,[0,0],[_,0],[_,R],[0,R],ue(l,.8),ue(l,.8),l,l)}this.quad(y(-r,-o,s),y(r,-o,s),y(r,o,s),y(-r,o,s),[0,1,0],[0,0],[2*r/h,0],[2*r/h,2*o/h],[0,2*o/h],c)}geometry(){let t=new je;return t.setAttribute("position",new Se(this.pos,3)),t.setAttribute("normal",new Se(this.nor,3)),t.setAttribute("uv",new Se(this.uv,2)),t.setAttribute("color",new Se(this.col,3)),t}mesh(t){let e=new We(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},by=["#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;`],yu=["#include <project_vertex>",`#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
    vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
    vWorld = (modelMatrix * wp).xyz; vWorldN = normalize(mat3(modelMatrix) * wn); }`];function xo(i,t,e,n){return i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace(...by).replace(yu[0],i.isMeshBasicMaterial?yu[1].replace("objectNormal","vec3(0.0, 1.0, 0.0)"):yu[1]),e.vhead&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
  }`;function hr(i,t,{roof:e=!1,tiles:n=8,key:s,windows:r=!1,U:o={},noTile:a=!1}){return xo(i,{tNoise:{value:t},...o},{head:"uniform sampler2D tNoise; uniform float uNight, uWet; float gWin; float gThatch = 0.0;"+$d,[a?"=map_fragment":"map_fragment"]:(a?`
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
    }`:""},s+(a?"-nt":"")+(r?"-w":""))}function wy(i,t){let e=t||i.boundary;if(e&&e.length>2)return gi([...e,e[0]])<0?[...e].reverse():e.slice();let n=i.half-58,s=4.2,r=[];for(let o=0;o<112;o++){let a=o/112*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=n/Math.pow(Math.abs(l)**s+Math.abs(c)**s,1/s);r.push([Math.round(l*h*10)/10,Math.round(c*h*10)/10])}return r}function _u(i,t,e){let n=1e9,s=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[r],[c,h]=i[o];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s),n=Math.min(n,Gn(t,e,a,l,c,h))}return s?n:-n}function Sy(i,t={},e=[]){let n=[],s=(i.waterLines||[]).map(u=>({...u})),r=[...i.water||[]],o=(u,d)=>{let p=t[d];if(!p?.del){if(p?.k==="water"){s.push({p:u.p,w:Math.max(2.5,(p.w??u.w)*.7),i:d});return}n.push({...u,w:p?.w??u.w,i:d})}};i.lines.forEach(o),e.forEach((u,d)=>{!u?.p||u.p.length<2||(u.k==="road"?o({k:"road",w:u.w||5,p:u.p,drawn:d},`d${d}`):u.k==="river"?s.push({p:u.p,w:u.w||6,i:`d${d}`,drawn:d}):u.k==="lake"&&u.p.length>2&&r.push([[...u.p,u.p[0]]]))});let a=n.filter(u=>u.k!=="trail").map(u=>{let d=1e9,p=1e9,y=-1e9,g=-1e9;for(let[m,b]of u.p)d=Math.min(d,m),y=Math.max(y,m),p=Math.min(p,b),g=Math.max(g,b);return{l:u,x0:d,y0:p,x1:y,y1:g,m:u.w/2+8}}),l=u=>{let d=0,p=0;for(let y=1;y<u.p.length;y++){let[g,m]=u.p[y-1],[b,M]=u.p[y],v=Math.max(1,Math.ceil(Math.hypot(b-g,M-m)/3));for(let N=0;N<v;N++){let T=g+(b-g)*N/v,A=m+(M-m)*N/v;d++,a.some(P=>T>P.x0-P.m&&T<P.x1+P.m&&A>P.y0-P.m&&A<P.y1+P.m&&P.l.p.some((w,_)=>_>0&&Gn(T,A,...P.l.p[_-1],...w)<P.m))&&p++}}return d>0&&p/d>.7},c=n.filter(u=>u.k!=="trail"||u.drawn!==void 0||!l(u)),h=u=>{let d=u.slice(0,-1);for(let p=0;p<2;p++){let y=[];for(let g=0;g<d.length;g++){let m=d[g],b=d[(g+1)%d.length];y.push([m[0]*.75+b[0]*.25,m[1]*.75+b[1]*.25],[m[0]*.25+b[0]*.75,m[1]*.25+b[1]*.75])}d=y}return[...d,d[0]]},f=(i.pools||[]).map(u=>[h(u[0]),...u.slice(1)]);return{...i,lines:c,waterLines:s,water:r,pools:f}}function Zd(i,t={}){let e=t.art||{},n=t.tier==="phone",s=!n,r=t.edits||{},o=Sy(i,r.roads,r.drawn),a=o.half,l=new Mn,c=sn(21),h=wy(o,t.boundary),f=gy(o,{exaggerate:t.exaggerate??1,area:h}),u=f.at,d=(x,U,z=0)=>_u(h,x,U)>z,p=t.landmark??my(o,t.centre||[0,0]),y=t.sunAzimuth??235,g=t.sunElevation??Ii.elevation,m=new ht(Math.sin(Si(y))*Math.cos(Si(g)),Math.sin(Si(g)),-Math.cos(Si(y))*Math.cos(Si(g))).normalize(),b={buildings:0,trees:0,clutter:0,infill:0,types:{}},M=os(xy(),{srgb:!1,aniso:1}),v=new ni(a),N=new ni(a),T=[],A=[],P=[],w=[],_=[],R=[],$=new ni(a);for(let x of o.wood)$.fill(x);{let x=new ni(a);x.fill([h]);for(let U=0;U<v.d.length;U++)x.d[U]||(v.d[U]=1);v.stroke(h,11,!0)}let F=(x,U=!0)=>e[x]?os(e[x],{repeat:U}):null,J=x=>e[x]?os(e[x],{srgb:!1}):null,G={uNight:{value:0},uWet:{value:0},uRain:{value:0},uTime:{value:0},uWind:{value:1},uSkyC:{value:new be(9414082)},uCloudSh:{value:1}},D={};for(let x of["timber","stone","plank"])D[x]=hr(new cn({map:os(yy(x,e)),vertexColors:!0,roughness:.93}),M,{key:"wall",windows:!0,U:G});let j={clay:hr(new cn({map:F("clay"),normalMap:J("clayN"),normalScale:new Kt(2.4,2.4),vertexColors:!0,roughness:.78}),M,{roof:!0,tiles:8,key:"clay",U:G,noTile:!0}),slate:hr(new cn({map:F("slate"),normalMap:J("slateN"),normalScale:new Kt(1.3,1.3),vertexColors:!0,roughness:.7}),M,{roof:!0,tiles:24,key:"slate",U:G,noTile:!0})},E=hr(new cn({map:os(_y(e)),vertexColors:!0,roughness:.9}),M,{key:"trim",U:G}),Z=hr(new cn({map:F("stone"),vertexColors:!0,roughness:.95}),M,{key:"stone",U:G,noTile:!0}),tt=xo(new Fn({vertexColors:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),G,{head:"uniform float uNight;",color_fragment:"diffuseColor.rgb = mix(vec3(0.03, 0.026, 0.022), diffuseColor.rgb * 2.2, uNight) + diffuseColor.rgb * 0.06;"},"glow"),et=["timber","stone","plank","clay","slate","trim","masonry","glow","detail"],St=x=>x in D?D[x]:x in j?j[x]:x==="trim"||x==="detail"?E:x==="glow"?tt:Z,Ct=128,k=new Map,Y=[],_t=new Map,V=[.035,.03,.026],mt=()=>{let x=Object.fromEntries(et.map(z=>[z,new Nl])),U=x.glow.tri.bind(x.glow);return x.glow.tri=(z,H,lt,st,rt,X,Et,O,nt,K)=>{U(z,H,lt,st,rt,X,Et,O,nt,K),x.trim.tri(z,H,lt,st,rt,X,Et,V)},x},xt=(x,U)=>{let z=`${Math.floor(x/Ct)}:${Math.floor(U/Ct)}`;return k.has(z)||k.set(z,mt()),k.get(z)},B=null,bt=null;function ut(x,U,z,H,lt,st,rt){B=rt||xt(z,H);let X=u(z,H),Et=X;for(let[O,nt]of st||[]){let K=u(O,nt);X=Math.max(X,K),Et=Math.min(Et,K)}return pi=X,bt={id:x,type:U,x:z,y:H,r:lt,z:X,drop:Et-X,T:B,start:et.map(O=>B[O].pos.length/3)},b.types[U]=(b.types[U]||0)+1,bt}function vt(x={}){let U=Object.assign(bt,x);return U.end=et.map(z=>U.T[z].pos.length/3),Y.push(U),_t.set(U.id,U),bt=null,pi=0,U}let I=6.4,kt=6.4,Tt=[15853263,15259316,15722972,14468768,15127232,14077368,13615784].map(x=>te(x,1)),qt=[16777215,15260875,13682876,15786184,13156532].map(x=>te(x)),Ht=[16777215,14206124,12101780,10128508].map(x=>te(x)),wt=[[1.35,1,.82],[1.2,1.02,.9],[1.05,.86,.74],[1.4,1,.74],[.9,.8,.7],[1.25,.92,.78],[.8,.72,.64],[1.15,.78,.6]],Gt=[[.56,.6,.68],[.46,.5,.57],[.52,.52,.55],[.62,.58,.56],[.4,.44,.5]],C=(x,U)=>x[Math.floor(U*x.length)%x.length],S=te(13486271),ft=te(1183500),Q=te(13616046);function gt(x,U,z,H,lt=0,st={}){let rt=x.length-1,X=gi(x)>0?1:-1,Et=B[z],O=st.jetty?Math.min(3,U-1.4):0,nt=O?Wd(x,.42):x,K=dt=>dt/Math.max(kt,U+.1),q=Math.min(0,st.drop??bt?.drop??0)-.25,at=(dt,Rt,Vt,It,Pt,Ft)=>{let Ut=lt;for(let ne=0;ne<rt;ne++){let[fe,Zt]=dt[ne],[Nt,he]=dt[ne+1],$t=Math.hypot(Nt-fe,he-Zt);if($t<.1)continue;let Xt=(he-Zt)/$t*X,ce=-(Nt-fe)/$t*X,_e=Ut/I,Ne=(Ut+$t)/I;if(Et.quad(Jt(fe,Zt,Rt),Jt(Nt,he,Rt),Jt(Nt,he,Vt),Jt(fe,Zt,Vt),[Xt,0,-ce],[_e,K(Rt)],[Ne,K(Rt)],[Ne,K(Vt)],[_e,K(Vt)],It,It,Pt,Pt),Ft){let le=z==="stone"?.02:.07,Qt=z==="stone"?.25:.6;B.masonry.quad(Jt(fe+Xt*le,Zt+ce*le,q),Jt(Nt+Xt*le,he+ce*le,q),Jt(Nt+Xt*le,he+ce*le,Qt),Jt(fe+Xt*le,Zt+ce*le,Qt),[Xt,0,-ce],[Ut/2,q/2],[(Ut+$t)/2,q/2],[(Ut+$t)/2,Qt/2],[Ut/2,Qt/2],te(6971476),te(6971476),te(10523780),te(10523780))}Ut+=$t}},it=ue(H,.5),W=ue(H,.97),ot=ue(H,.78);if(O){at(x,0,1,it,W,!0),at(x,1,O,W,ue(H,.8)),at(nt,O,U,ue(H,.95),ot);for(let dt=0;dt<rt;dt++){let Rt=x[dt],Vt=x[dt+1],It=nt[dt],Pt=nt[dt+1],Ft=Math.hypot(Vt[0]-Rt[0],Vt[1]-Rt[1]);if(Ft<.1)continue;let Ut=(Vt[1]-Rt[1])/Ft*X,ne=-(Vt[0]-Rt[0])/Ft*X;B.trim.quad(Jt(Rt[0],Rt[1],O),Jt(Vt[0],Vt[1],O),Jt(Pt[0],Pt[1],O),Jt(It[0],It[1],O),[0,-1,0],[0,0],[Ft/1.5,0],[Ft/1.5,.2],[0,.2],te(2760728)),B.trim.quad(Jt(It[0]+Ut*.03,It[1]+ne*.03,O-.02),Jt(Pt[0]+Ut*.03,Pt[1]+ne*.03,O-.02),Jt(Pt[0]+Ut*.03,Pt[1]+ne*.03,O+.3),Jt(It[0]+Ut*.03,It[1]+ne*.03,O+.3),[Ut,0,-ne],[0,0],[Ft/1.5,0],[Ft/1.5,.15],[0,.15],te(4864040))}}else at(x,0,1,it,W,!0),at(x,1,U,W,ot);st.quoins&&At(x,U,X),(s||st.detail)&&ct(O?[[x,0,O],[nt,O,U]]:[[x,0,U]],z,lt,X,U)}function ct(x,U,z,H,lt){let st=vy[U];if(!st)return;let rt=Math.max(kt,lt+.1),X=B.detail,Et=Math.abs(z*13.7+lt*3.1),O=[te(11024938),te(14200896),te(9067168),te(15261904),te(12081770)],nt=[te(3820092),te(5913130),te(4081232),te(5917748),te(4864554),te(6960166)];for(let[K,q,at]of x){let it=z;for(let W=0;W<K.length-1;W++){let[ot,dt]=K[W],[Rt,Vt]=K[W+1],It=Math.hypot(Rt-ot,Vt-dt);if(It<.1)continue;let Pt=(Rt-ot)/It,Ft=(Vt-dt)/It,Ut=Ft*H,ne=-Pt*H;for(let fe of st){let Zt=fe.y*rt,Nt=Zt+fe.h*rt/2,he=Zt-fe.h*rt/2;if(!(he<q+.2||Nt>at-.15))for(let $t=Math.floor((it-z)/I)-1;$t*I+z<it+It+I;$t++){let Xt=($t+fe.x)*I+z-it,ce=fe.w*I/2;if(Xt-ce<.45||Xt+ce>It-.45)continue;let _e=Yt(Et+$t*7.1+fe.x*31+W*3.3),Ne=ot+Pt*Xt,le=dt+Ft*Xt,Qt=(Ue,ze,ln)=>Jt(Ne+Pt*Ue+Ut*ze,le+Ft*Ue+ne*ze,ln),Pe=[Ut,0,-ne];if(fe.door){let Ue=ce+.25,ze=Nt+.12,ln=.65;X.quad(Qt(-Ue,.02,ze+.35),Qt(Ue,.02,ze+.35),Qt(Ue,ln,ze),Qt(-Ue,ln,ze),[Ut*.5,.86,-ne*.5],[0,0],[1,0],[1,.3],[0,.3],te(6961704));for(let Je of[-1,1])X.tri(Qt(Je*Ue,.02,ze+.35),Qt(Je*Ue,ln,ze),Qt(Je*Ue,.02,ze-.3),[Pt*Je,0,-Ft*Je],[0,0],[.2,0],[0,.2],te(3811870));continue}{let Ue=U==="stone",ze=te(Ue?11576462:4863526),ln=Math.atan2(Ft,Pt),Je=ce+.14,en=.13;X.quad(Qt(-Je,en,he-.16),Qt(Je,en,he-.16),Qt(Je,en,he-.02),Qt(-Je,en,he-.02),Pe,[0,0],[.2,0],[.2,.05],[0,.05],ue(ze,.75)),Ue&&X.quad(Qt(-Je-.06,.05,Nt+.02),Qt(Je+.06,.05,Nt+.02),Qt(Je+.06,.05,Nt+.2),Qt(-Je-.06,.05,Nt+.2),Pe,[0,0],[.2,0],[.2,.05],[0,.05],ue(ze,.95))}if(!fe.arch){if(_e<.8){let Ue=ce*.95,ze=1.2+Yt(_e*9.1)*.9,ln=nt[Math.floor(Yt(_e*3.7)*6)];for(let Je of[-1,1]){let en=Je*(ce+.04),Ei=Math.cos(ze),ge=Math.sin(ze),Ve=en+Je*Ue*Ei,Ie=.04+Ue*ge,Fe=[Pt*Je*ge-Ut*Ei,0,-(Ft*Je*ge-ne*Ei)];for(let we=0;we<2;we++){let Me=we/2+.015,He=(we+1)/2-.015,de=en+(Ve-en)*Me,De=en+(Ve-en)*He,yn=.04+(Ie-.04)*Me+.005,un=.04+(Ie-.04)*He+.005;X.quad(Qt(de,yn,he-.02),Qt(De,un,he-.02),Qt(De,un,Nt+.02),Qt(de,yn,Nt+.02),Fe,[0,0],[.25,0],[.25,.5],[0,.5],ue(ln,.62+.22*Yt(_e*11.3+we+Je)))}X.quad(Qt(Ve,Ie,he-.02),Qt(en,.04,he-.02),Qt(en,.04,Nt+.02),Qt(Ve,Ie,Nt+.02),[-Pt*Je*ge,0,Ft*Je*ge],[0,0],[.25,0],[.25,.5],[0,.5],ue(ln,.7))}}if(_e>.45&&he>1.6){let Ue=ce+.05,ze=he-.05;X.box(Ne+Ut*.14,le+ne*.14,ze-.2,ze,Ue,.12,Math.atan2(Ft,Pt),te(4863012),te(3811868),.5);let ln=O[Math.floor(Yt(_e*5.3)*5)];X.box(Ne+Ut*.16,le+ne*.16,ze,ze+.16,Ue*.92,.13,Math.atan2(Ft,Pt),ue(te(3824170),.9),ln,.5)}}}}it+=It}}}function At(x,U,z){let H=x.length-1;for(let lt=0;lt<H;lt++){let st=x[lt],rt=x[(lt-1+H)%H],X=x[lt+1],Et=[rt[0]-st[0],rt[1]-st[1]],O=[X[0]-st[0],X[1]-st[1]],nt=Math.hypot(...Et),K=Math.hypot(...O);if(!(nt<1.5||K<1.5||Math.abs((Et[0]*O[0]+Et[1]*O[1])/(nt*K))>.5))for(let[q,at,it,W]of[[Et,nt,rt,st],[O,K,st,X]]){let ot=(W[1]-it[1])/at*z,dt=-(W[0]-it[0])/at*z,Rt=q[0]/at,Vt=q[1]/at,It=0;for(let Pt=.6;Pt<U-.3;Pt+=.34,It++){let Ft=(It%2?.32:.6)*(.9+Yt(lt+Pt)*.2),Ut=st[0]+ot*.035,ne=st[1]+dt*.035,fe=ue(te(14866112),.85+Yt(Pt*7+lt)*.25);B.masonry.quad(Jt(Ut,ne,Pt),Jt(Ut+Rt*Ft,ne+Vt*Ft,Pt),Jt(Ut+Rt*Ft,ne+Vt*Ft,Pt+.3),Jt(Ut,ne,Pt+.3),[ot,0,-dt],[0,Pt/2],[Ft/2,Pt/2],[Ft/2,(Pt+.3)/2],[0,(Pt+.3)/2],fe)}}}}function Dt(x){let[U,z]=x.c,[H,lt]=x.u,st=-lt,rt=H,X=(Zt,Nt,he)=>Jt(U+H*Zt+st*Nt,z+lt*Zt+rt*Nt,he),Et=B[x.mat],O=x.mat==="clay"?2.6:2.2,nt=x.seed??0,K=x.eave+x.rise,q=x.oe??.5,at=x.og??.3,it=x.eave-x.rise*q/x.b,W=x.b+q,ot=x.a+at,dt=Math.hypot(W,K-it),Rt=ue(x.tint,.8),Vt=x.tint,It=x.hip?Math.max(0,ot-W):ot,Pt=Math.max(1,Math.min(6,Math.round(ot/2.2))),Ft=x.sag??0,Ut=Zt=>K-Ft*Math.sin(Math.PI*Zt),ne=Zt=>it-Ft*.35*Math.sin(Math.PI*Zt);for(let Zt of[1,-1]){for(let Nt=0;Nt<Pt;Nt++){let he=Nt/Pt,$t=(Nt+1)/Pt,Xt=-ot+2*ot*he,ce=-ot+2*ot*$t,_e=Xt*It/ot,Ne=ce*It/ot,le=.86+.28*Yt(nt*3.7+Nt*5.1+Zt),Qt=.94+.12*Yt(nt+Nt*1.9-Zt),Pe=[Rt[0]*le*Qt,Rt[1]*le,Rt[2]*le/Qt],Ue=[Vt[0]*le*Qt,Vt[1]*le,Vt[2]*le/Qt];Et.quad(X(Xt,Zt*W,ne(he)),X(ce,Zt*W,ne($t)),X(Ne,0,Ut($t)),X(_e,0,Ut(he)),null,[Xt/O,0],[ce/O,0],[Ne/O,dt/O],[_e/O,dt/O],Pe,Pe,Ue,Ue)}B.trim.quad(X(-ot,Zt*W,it),X(ot,Zt*W,it),X(ot,Zt*W,it-.22),X(-ot,Zt*W,it-.22),[st*Zt,0,-rt*Zt],[0,0],[2*ot/1.5,0],[2*ot/1.5,.15],[0,.15],te(4864556))}if(x.tint[0]>5){let Zt=ue(x.tint,1),Nt=[x.tint[0],x.tint[1]*.85,x.tint[2]*.85],he=($t,Xt)=>[[$t-.55,Xt+(K-it)*(.55/W)+.04],[$t+.12,Xt+.26],[$t+.3,Xt-.02],[$t+.12,Xt-.32],[$t-.25,Xt-.36]];for(let $t of[1,-1])for(let Xt=0;Xt<Pt;Xt++){let ce=Xt/Pt,_e=(Xt+1)/Pt,Ne=-ot+2*ot*ce,le=-ot+2*ot*_e,Qt=he(W,ne(ce)),Pe=he(W,ne(_e));for(let Ue=0;Ue<Qt.length-1;Ue++){let ze=[X(Ne,$t*Qt[Ue][0],Qt[Ue][1]),X(le,$t*Pe[Ue][0],Pe[Ue][1]),X(le,$t*Pe[Ue+1][0],Pe[Ue+1][1]),X(Ne,$t*Qt[Ue+1][0],Qt[Ue+1][1])],ln=Qt[Ue+1][0]-Qt[Ue][0],Je=Qt[Ue+1][1]-Qt[Ue][1],en=Math.hypot(ln,Je)||1,Ei=-Je/en,ge=ln/en;Et.quad(...ze,[st*$t*Ei,ge,-rt*$t*Ei],[Ne/O,0],[le/O,0],[le/O,.05],[Ne/O,.05],Zt)}}if(x.hip)for(let $t of[1,-1]){let Xt=he(ot,it);for(let ce=0;ce<Xt.length-1;ce++){let _e=Xt[ce+1][0]-Xt[ce][0],Ne=Xt[ce+1][1]-Xt[ce][1],le=Math.hypot(_e,Ne)||1,Qt=-Ne/le,Pe=_e/le;Et.quad(X($t*Xt[ce][0],-W,Xt[ce][1]),X($t*Xt[ce][0],W,Xt[ce][1]),X($t*Xt[ce+1][0],W,Xt[ce+1][1]),X($t*Xt[ce+1][0],-W,Xt[ce+1][1]),[H*$t*Qt,Pe,-lt*$t*Qt],[-W/O,0],[W/O,0],[W/O,.05],[-W/O,.05],Zt)}}if(It>.3){let $t=[[-.6,-.28],[-.36,.14],[0,.3],[.36,.14],[.6,-.28]];for(let Xt=0;Xt<Pt;Xt++){let ce=Xt/Pt,_e=(Xt+1)/Pt,Ne=(-ot+2*ot*ce)*It/ot,le=(-ot+2*ot*_e)*It/ot;for(let Qt=0;Qt<$t.length-1;Qt++){let Pe=$t[Qt+1][0]-$t[Qt][0],Ue=$t[Qt+1][1]-$t[Qt][1],ze=Math.hypot(Pe,Ue),ln=-Ue/ze,Je=Pe/ze;Et.quad(X(Ne,$t[Qt+1][0],Ut(ce)+$t[Qt+1][1]),X(le,$t[Qt+1][0],Ut(_e)+$t[Qt+1][1]),X(le,$t[Qt][0],Ut(_e)+$t[Qt][1]),X(Ne,$t[Qt][0],Ut(ce)+$t[Qt][1]),[st*ln,Je,-rt*ln],[Ne/O,1.2],[le/O,1.2],[le/O,1.3],[Ne/O,1.3],Nt)}}}}if(x.hip){let Zt=Math.hypot(ot-It,K-it);for(let he of[1,-1])Et.tri(X(he*ot,-W,it),X(he*ot,W,it),X(he*It,0,K),null,[-W/O,0],[W/O,0],[0,Zt/O],Rt,Rt,Vt);let Nt=ue(x.tint,.62);if(x.tint[0]<5)for(let he of[1,-1])for(let $t of[1,-1]){let Xt=X(he*It,0,K+.08),ce=X(he*ot,$t*W,it+.06),_e=[st*.12,0,-rt*.12];Et.quad([Xt[0]-_e[0],Xt[1],Xt[2]-_e[2]],[Xt[0]+_e[0],Xt[1],Xt[2]+_e[2]],[ce[0]+_e[0],ce[1],ce[2]+_e[2]],[ce[0]-_e[0],ce[1],ce[2]-_e[2]],null,[0,.1],[.1,.1],[.1,.2],[0,.2],Nt)}}else for(let Zt of[1,-1]){let Nt=B[x.wall],he=Zt*x.a,$t=.56;Nt.tri(X(he,-x.b,x.eave),X(he,x.b,x.eave),X(he,0,K-.05),[H*Zt,0,-lt*Zt],[0,$t],[2*x.b/I,$t],[x.b/I,Math.min(.98,$t+(K-x.eave)/kt)],x.gable,x.gable,ue(x.gable,1.05));for(let Xt of[1,-1])B.trim.quad(X(Zt*ot,Xt*W,it),X(Zt*ot,0,K),X(Zt*ot,0,K-.25),X(Zt*ot,Xt*W,it-.25),[H*Zt,0,-lt*Zt],[0,0],[1,0],[1,.1],[0,.1],te(4075556))}if(It>.3){let Zt=ue(x.tint,.62);for(let Nt=0;Nt<Pt;Nt++){let he=Nt/Pt,$t=(Nt+1)/Pt,Xt=(-ot+2*ot*he)*It/ot,ce=(-ot+2*ot*$t)*It/ot;for(let _e of[1,-1])Et.quad(X(Xt,0,Ut(he)+.12),X(ce,0,Ut($t)+.12),X(ce,_e*.22,Ut($t)-.06),X(Xt,_e*.22,Ut(he)-.06),null,[0,.1],[(ce-Xt)/O,.1],[(ce-Xt)/O,.18],[0,.18],Zt)}}let fe=Zt=>K-(K-x.eave)*Zt/x.b;for(let Zt of x.dormers||[]){let{s:Nt,side:he}=Zt,$t=.75,Xt=x.b*.72,ce=fe(Xt)-.1,_e=ce+1.15,Ne=_e+.62;if(Ne>K-.3)continue;let le=(K-Ne)*x.b/(K-x.eave),Qt=(K-_e)*x.b/(K-x.eave),Pe=(ze,ln,Je)=>X(Nt+ze,he*ln,Je),Ue=dy(x.gable,[.3,.25,.2],.25);B.trim.quad(Pe(-$t,Xt,ce),Pe($t,Xt,ce),Pe($t,Xt,_e),Pe(-$t,Xt,_e),[st*he,0,-rt*he],[0,0],[1,0],[1,.7],[0,.7],Ue),B.trim.tri(Pe(-$t,Xt,_e),Pe($t,Xt,_e),Pe(0,Xt,Ne),[st*he,0,-rt*he],[0,0],[1,0],[.5,.4],Ue),B.glow.quad(Pe(-$t*.55,Xt+.02,ce+.2),Pe($t*.55,Xt+.02,ce+.2),Pe($t*.55,Xt+.02,_e-.15),Pe(-$t*.55,Xt+.02,_e-.15),[st*he,0,-rt*he],[0,0],[.1,0],[.1,.1],[0,.1],[.9,.55,.22]);for(let ze of[1,-1])B.trim.tri(Pe(ze*$t,Xt,ce),Pe(ze*$t,Xt,_e),Pe(ze*$t,Qt,_e),[H*ze,0,-lt*ze],[0,0],[0,.5],[.8,.5],ue(Ue,.8));for(let ze of[1,-1])Et.quad(Pe(ze*($t+.18),Xt+.18,_e-.1),Pe(0,Xt+.18,Ne+.04),Pe(0,le,Ne+.04),Pe(ze*($t+.18),le,_e-.1),null,[0,0],[.4,0],[.4,.6],[0,.6],ue(x.tint,.92))}for(let Zt of x.chimneys||[]){let Nt=Zt.t,he=fe(Math.abs(Nt))-.6,$t=K+.9+Zt.up,Xt=Zt.big?.7:.42,ce=U+H*Zt.s+st*Nt,_e=z+lt*Zt.s+rt*Nt;B.masonry.box(ce,_e,he,$t,Xt,Xt*.8,Math.atan2(lt,H),te(11839638),te(3814448),1.6),B.masonry.box(ce,_e,$t,$t+.14,Xt+.08,Xt*.8+.08,Math.atan2(lt,H),te(9076848),te(2499102),1.6),w.push({x:ce,y:_e,z:$t+.2+pi,owner:bt?.id,dark:!!Zt.big})}}function Wt(x,U,z,H,lt={}){let st=lt.sides||14,rt=B.masonry,X=Math.min(0,bt?.drop??0)-.5,Et=lt.tint||S;for(let O=0;O<st;O++){let nt=O/st*Math.PI*2,K=(O+1)/st*Math.PI*2,q=(nt+K)/2,at=(W,ot,dt=1)=>Jt(x+Math.cos(W)*z*dt,U+Math.sin(W)*z*dt,ot),it=z*2*Math.PI/st/3;if(rt.quad(at(nt,X),at(K,X),at(K,H),at(nt,H),[Math.cos(q),0,-Math.sin(q)],[O*it,X/3],[(O+1)*it,X/3],[(O+1)*it,H/3],[O*it,H/3],ue(Et,.55),ue(Et,.55),Et,Et),lt.slits&&O%3===0)for(let W of lt.slits)B.glow.quad(at(q-.04,W,1.01),at(q+.04,W,1.01),at(q+.04,W+1.1,1.01),at(q-.04,W+1.1,1.01),[Math.cos(q),0,-Math.sin(q)],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}if(lt.cone){let O=lt.cone,nt=1.18,K=lt.coneMat||"slate",q=lt.coneTint||[.6,.6,.66];for(let at=0;at<st;at++){let it=at/st*Math.PI*2,W=(at+1)/st*Math.PI*2;B[K].tri(Jt(x+Math.cos(it)*z*nt,U+Math.sin(it)*z*nt,H-.3),Jt(x+Math.cos(W)*z*nt,U+Math.sin(W)*z*nt,H-.3),Jt(x,U,H+O),null,[at*.6,0],[(at+1)*.6,0],[(at+.5)*.6,O/2],ue(q,.8),ue(q,.8),q)}B.trim.box(x,U,H+O,H+O+1.2,.05,.05,0,te(2762274))}else{rt.box(x,U,H,H+.3,z+.35,z+.35,0,te(11576464),te(9076848),1.6);let O=Math.max(8,Math.round(z*2*Math.PI/1.9));for(let nt=0;nt<O;nt+=2){let K=nt/O*Math.PI*2;rt.box(x+Math.cos(K)*(z+.05),U+Math.sin(K)*(z+.05),H+.3,H+1.5,.45,.35,K+Math.PI/2,ue(Et,.95),ue(Et,.8),1.6)}}}let ee=(x,U,z,H,lt,st="lamp")=>_.push({x,y:U,z:z+pi,c:H,s:lt,kind:st,owner:bt?.id});function zt(x,U,z,H){let[lt,st]=U.u,rt=-st,X=lt,Et=(nt,K)=>[U.c[0]+lt*nt+rt*K,U.c[1]+st*nt+X*K],O=Yt(H*2.2)<.5?1:-1;if(x==="tavern"){let[nt,K]=Et(U.a*.6,O*(U.b+.1)),[q,at]=Et(U.a*.6,O*(U.b+1.4));B.trim.quad(Jt(nt,K,3.25),Jt(q,at,3.25),Jt(q,at,3.33),Jt(nt,K,3.33),[lt,0,-st],[0,0],[.5,0],[.5,.05],[0,.05],te(1709844));let[it,W]=Et(U.a*.6,O*(U.b+1));B.trim.box(it,W,2.25,3.2,.04,.45,Math.atan2(st,lt),te(6965802),te(6965802),.5),B.glow.box(it,W,2.4,2.75,.06,.2,Math.atan2(st,lt),[.8,.6,.15]);let[ot,dt]=Et(-U.a*.3,O*(U.b+.35));B.glow.box(ot,dt,2.4,2.75,.13,.13,0,[1.4,.9,.4]),ee(ot,dt,2.6,[1,.62,.3],4.5);let[Rt,Vt]=Et(-U.a*.1,O*(U.b+.8));B.trim.box(Rt,Vt,0,.45,1.2,.2,Math.atan2(st,lt),te(5914672),te(8018496),.6)}else if(x==="smithy"){let[nt,K]=Et(U.a*.2,O*(U.b+.05)),q=(W,ot,dt)=>{let[Rt,Vt]=Et(U.a*.2+W,O*(U.b+ot));return Jt(Rt,Vt,dt)};B.glow.quad(q(-1.1,.06,.2),q(1.1,.06,.2),q(1.1,.06,1.9),q(-1.1,.06,1.9),[rt*O,0,-X*O],[0,0],[0,0],[0,0],[0,0],[1.6,.55,.12],[1.6,.55,.12],[.5,.15,.03],[.5,.15,.03]),B.clay.quad(q(-2,-.1,2.9),q(2,-.1,2.9),q(2,2.2,2.2),q(-2,2.2,2.2),null,[0,1],[1.5,1],[1.5,0],[0,0],[.9,.75,.62]);for(let W of[-1.9,1.9]){let[ot,dt]=Et(U.a*.2+W,O*(U.b+2.1));B.trim.box(ot,dt,0,2.25,.09,.09,0,te(4864040))}let[at,it]=Et(U.a*.2+1.2,O*(U.b+1.4));B.masonry.box(at,it,0,.55,.3,.2,.3,te(3814964)),ee(nt,K,1,[1,.45,.12],6,"forge")}else if(x==="mill"){let nt=null,K=1e9;for(let Rt of o.waterLines||[])for(let Vt=0;Vt<Rt.p.length-1;Vt++){let It=Gn(U.c[0],U.c[1],...Rt.p[Vt],...Rt.p[Vt+1]);It<K&&(K=It,nt=[...Rt.p[Vt],...Rt.p[Vt+1]])}let q=nt&&Math.sign(((nt[0]+nt[2])/2-U.c[0])*rt+((nt[1]+nt[3])/2-U.c[1])*X)||1,[at,it]=Et(0,q*(U.b+.7)),W=2.6,ot=Math.atan2(st,lt),dt=Math.max(1.2,W-.6+Math.min(0,bt.drop));if(K<30){R.push({x:at,y:it,z:dt+pi,ang:ot,R:W,owner:bt?.id}),B.trim.box(at,it,dt-.3,dt+.3,.3,.6,ot,te(3812384));return}if(K>=30)return;for(let Rt=0;Rt<12;Rt++){let Vt=Rt/12*Math.PI*2,It=Math.cos(Vt),Pt=Math.sin(Vt);B.trim.box(at+lt*It*W,it+st*It*W,dt+Pt*W-.08,dt+Pt*W+.5,.55,.06,ot+Math.PI/2,te(5915696)),B.trim.box(at+lt*It*W*.5,it+st*It*W*.5,dt+Pt*W*.5-.05,dt+Pt*W*.5+.05,W*.5,.05,ot,te(4864040))}B.trim.box(at,it,dt-.3,dt+.3,.3,.6,ot,te(3812384))}else if(x==="manor"){let[nt,K]=Et(U.a,O*U.b);Wt(nt,K,2.2,z+3.5,{cone:5.5,sides:12,coneTint:[.55,.56,.62],slits:[3,6]})}else if(x==="hall"||x==="barn"){let nt=(K,q,at)=>{let[it,W]=Et(K,O*(U.b+q));return Jt(it,W,at)};B.trim.quad(nt(-1.4,.05,0),nt(1.4,.05,0),nt(1.4,.05,Math.min(3.2,z-.4)),nt(-1.4,.05,Math.min(3.2,z-.4)),[rt*O,0,-X*O],[0,0],[1.5,0],[1.5,1.5],[0,1.5],te(3812384))}}let se=(x,U)=>x==="timber"?C(Tt,Yt(U*2.2)):x==="stone"?C(qt,Yt(U)):C(Ht,Yt(U*3.1)),ie=x=>U=>Yt(U*x),ve={cottage:{kind:x=>ie(1)(x)<.62?"timber":ie(1.9)(x)<.6?"stone":"plank",mat:x=>ie(4.4)(x)<.3?"slate":"clay",eave:x=>3.4+ie(5.1)(x)*1.6,pitch:50,hip:x=>ie(7.3)(x)<.2,dormers:!0,chimney:!0},townhouse:{kind:x=>ie(1)(x)<.8?"timber":"stone",mat:x=>ie(4.4)(x)<.35?"slate":"clay",eave:x=>6.2+ie(5.1)(x)*1.2,pitch:56,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},hall:{kind:x=>ie(1)(x)<.5?"plank":"stone",mat:x=>ie(4.4)(x)<.4?"slate":"clay",eave:x=>3.8+ie(5.1)(x)*.8,pitch:54,hip:x=>ie(7.3)(x)<.5},barn:{kind:()=>"plank",mat:x=>ie(4.4)(x)<.3?"slate":"clay",eave:x=>3.2+ie(5.1)(x)*.8,pitch:52,hip:x=>ie(7.3)(x)<.6},manor:{kind:()=>"stone",mat:x=>ie(4.4)(x)<.6?"slate":"clay",eave:x=>6.4+ie(5.1)(x),pitch:52,hip:x=>ie(7.3)(x)<.6,dormers:!0,chimney:!0},tavern:{kind:()=>"timber",mat:()=>"clay",eave:x=>5.8+ie(5.1)(x)*.8,pitch:54,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},smithy:{kind:()=>"stone",mat:x=>ie(4.4)(x)<.5?"slate":"clay",eave:()=>3,pitch:44,hip:()=>!1},mill:{kind:x=>ie(1)(x)<.6?"stone":"timber",mat:()=>"clay",eave:x=>5+ie(5.1)(x),pitch:52,hip:()=>!1},shed:{kind:x=>ie(1)(x)<.6?"plank":ie(1.9)(x)<.6?"timber":"stone",mat:x=>ie(4.4)(x)<.25?"slate":"clay",eave:x=>2.3+ie(5.1)(x),pitch:42,hip:()=>!1}},oe={market(x,U){let[z,H]=x.u,lt=-H,st=z,rt=(O,nt)=>[x.c[0]+z*O+lt*nt,x.c[1]+H*O+st*nt];B.masonry.box(x.c[0],x.c[1],-.3,.35,x.a+.4,x.b+.4,Math.atan2(H,z),te(11576464),te(12629152),2);let X=2*x.a/Math.max(2,Math.round(x.a/2));for(let O=-x.a;O<=x.a+.01;O+=X)for(let nt of[-x.b,x.b]){let[K,q]=rt(O,nt);B.trim.box(K,q,.35,3.6,.17,.17,Math.atan2(H,z),te(4864040))}Dt({c:x.c,u:x.u,a:x.a,b:x.b,eave:3.6,rise:Math.min(x.b*1.3,6),hip:!0,mat:"clay",tint:C(wt,Yt(U)),wall:"timber",gable:S,oe:.7,og:.6,seed:U,sag:.1});let Et=[[1.2,.5,.35],[.4,.5,.75],[.9,.8,.45],[.4,.6,.4]];for(let O=0;O<4;O++){let[nt,K]=rt((O-1.5)*x.a*.45,(Yt(U+O)-.5)*x.b);B.trim.box(nt,K,.35,1.2,.8,.45,Math.atan2(H,z),te(6966324),ue(Et[O],.6))}},windmill(x,U){let[z,H]=x.c,lt=3.2,st=11;Wt(z,H,lt,st,{cone:3.2,sides:10,coneTint:[.62,.5,.42],coneMat:"clay",slits:[3,7]});let rt=Yt(U)*6.28,X=Math.cos(rt),Et=Math.sin(rt),O=z+X*(lt+.6),nt=H+Et*(lt+.6),K=st+.9;B.trim.box(O,nt,K-.35,K+.35,.4,.35,rt,te(3812384));for(let q=0;q<4;q++){let at=q*Math.PI/2+.4,it=Math.cos(at),W=Math.sin(at);for(let ot=.6;ot<8.5;ot+=.5)B.trim.box(O-Et*it*ot,nt+X*it*ot,K+W*ot-.06,K+W*ot+.06,.06,ot>2?.8:.08,rt,te(5916726))}},watchtower(x){let[U,z]=x.c,H=Math.atan2(x.u[1],x.u[0]),lt=15;B.masonry.box(U,z,Math.min(0,bt.drop)-.5,lt,2.4,2.4,H,S,te(9076848),3),B.masonry.box(U,z,lt,lt+.4,2.8,2.8,H,te(11576464),te(9076848),3);for(let[st,rt]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]])B.masonry.box(U+Math.cos(H)*st*2.5-Math.sin(H)*rt*2.5,z+Math.sin(H)*st*2.5+Math.cos(H)*rt*2.5,lt+.4,lt+1.6,.4,.4,H,ue(S,.95),ue(S,.8),3);ee(U,z,lt+1,[1,.6,.3],5)},wizard(x){let[U,z]=x.c;Wt(U,z,3.4,20,{cone:11,sides:16,coneTint:[.42,.42,.55],slits:[4,9,14,18],tint:te(13616824)}),Wt(U+3.2,z+1.2,1.4,14,{cone:5,sides:10,coneTint:[.42,.42,.55]}),ee(U,z,18.5,[.55,.7,1.4],6,"magic")},well(x){let[U,z]=x.c;for(let H=0;H<10;H++){let lt=H/10*Math.PI*2;B.masonry.box(U+Math.cos(lt)*.95,z+Math.sin(lt)*.95,-.2,.85,.32,.2,lt+Math.PI/2,ue(S,.8+Yt(H)*.3),te(10129020),1)}for(let H of[-1,1])B.trim.box(U+H*1,z,0,2.3,.08,.08,0,te(4864040));B.trim.box(U,z,2,2.1,1.1,.05,0,te(3812384));for(let H of[-1,1])B.clay.quad(Jt(U-1.3,z+H*.9,2.1),Jt(U+1.3,z+H*.9,2.1),Jt(U+1.3,z,2.7),Jt(U-1.3,z,2.7),null,[0,0],[1,0],[1,.5],[0,.5],[1.1,.85,.7]);B.trim.quad(Jt(U-.75,z-.75,.6),Jt(U+.75,z-.75,.6),Jt(U+.75,z+.75,.6),Jt(U-.75,z+.75,.6),[0,1,0],[0,0],[0,0],[0,0],[0,0],te(658444))},stones(x,U){let[z,H]=x.c,lt=9,st=6.5;for(let rt=0;rt<lt;rt++){let X=rt/lt*Math.PI*2+Yt(U+rt)*.2,Et=2.2+Yt(U*3+rt)*1.6,O=z+Math.cos(X)*st,nt=H+Math.sin(X)*st;B.masonry.box(O,nt,-.4,Et,.55,.32,X+Math.PI/2+(Yt(rt)-.5)*.3,ue(te(10131084),.8+Yt(rt*7)*.3),te(6973022),1.5),B.glow.box(O-Math.cos(X)*.34,nt-Math.sin(X)*.34,Et*.4,Et*.7,.12,.02,X+Math.PI/2,[.15,.3,.6])}B.masonry.box(z,H,-.3,.9,1.4,.7,Yt(U)*3,te(9078396),te(6973022),1.5),ee(z,H,1.2,[.45,.65,1.3],7,"magic")},lantern(x){let[U,z]=x.c;B.trim.box(U,z,0,3.1,.07,.07,0,te(1973274)),B.trim.box(U+.35,z,3,3.06,.38,.03,0,te(1973274)),B.glow.box(U+.62,z,2.55,2.9,.11,.11,0,[1.5,1,.45]),ee(U+.62,z,2.7,[1,.66,.32],5)}},Le={shed:[1.6,2.6,1.4,1.3],cottage:[2.8,2.4,2.4,1.2],townhouse:[3.2,1.4,3,1],barn:[5.5,3,4,1.5],hall:[7,4,3.6,1],manor:[7,3,5,1.5],tavern:[5,2,3.4,.8],smithy:[3,1,2.6,.6],mill:[4,1.5,3.2,.8],market:[6,2,3.5,1],windmill:[3.4,0,3.4,0],watchtower:[2.8,0,2.8,0],wizard:[4.5,0,4.5,0],well:[1.3,0,1.3,0],stones:[7.5,0,7.5,0],lantern:[.8,0,.8,0]},Ee=(x,U,z)=>{let[H,lt,st,rt]=Le[x];return[H+U*lt,st+z*rt]};function Be(x,U,z,H,lt,st,rt,X){let Et=Math.cos(lt),O=Math.sin(lt),nt=Math.abs(z*3.7+H*1.3)+1,K=[[-st,-rt],[st,-rt],[st,rt],[-st,rt],[-st,-rt]].map(([fe,Zt])=>[z+Et*fe-O*Zt,H+O*fe+Et*Zt]),q={c:[z,H],u:[Et,O],a:st,b:rt};if(ut(x,U,z,H,Math.hypot(st,rt)+(U==="windmill"?7:0),K,X),oe[U])return oe[U](q,nt),vt({rings:[K]});let at=ve[U]||ve.cottage,it=at.kind(nt),W=se(it,nt),ot=at.mat(nt),dt=at.eave(nt),Rt=$i(U,z,H,nt,ot,C(ot==="clay"?wt:Gt,Yt(nt*6.6))),Vt=Rt.mat,It=Rt.rtint;gt(K,dt,it,W,Yt(nt)*I,{jetty:at.jetty&&it==="timber"&&dt>5,quoins:s&&it==="stone"&&U!=="shed"});let Pt=Si(at.pitch+Yt(nt*6.2)*8+(Rt.thatch?6:0)),Ft=Math.min(rt*Math.tan(Pt),7.5),Ut=at.dormers&&st>3&&Yt(nt*2.1)<.5?[{s:(Yt(nt*4.4)-.5)*st*.6,side:Yt(nt*3.3)<.5?1:-1}]:[],ne=U==="smithy"?[{s:-st+.8,t:0,up:1.2,big:!0}]:at.chimney&&Yt(nt*8.1)<.8?[{s:(Yt(nt*9.1)<.5?1:-1)*(st-.4),t:0,up:Yt(nt)*.5}]:[];return Dt({c:[z,H],u:[Et,O],a:st,b:rt,eave:dt,rise:Ft,hip:at.hip(nt)||Rt.thatch&&Yt(nt*4.1)<.4,mat:Vt,tint:It,wall:it,gable:W,oe:Rt.thatch?.7:U==="shed"?.3:.45,og:.28,seed:nt,sag:s?.05+Yt(nt*8.8)*.15:.05,dormers:Ut,chimneys:ne}),zt(U,q,dt,nt),vt({rings:[K]})}function pt(x,U,z,H,lt,st,rt,X,Et){let O=Yt(Et*6.3)<.5?1:-1,nt=mi(x.a*.3,1.5,2.6),K=mi((Yt(Et*7.9)-.5)*2*(x.a-nt),-(x.a-nt-.3),x.a-nt-.3),[q,at]=x.u,it=-at,W=q,ot=(Pt,Ft)=>[x.c[0]+q*Pt+it*Ft,x.c[1]+at*Pt+W*Ft],dt=1.3+Yt(Et*8.3)*1.9;for(let Pt=K-nt-.5;Pt<=K+nt+.5&&dt;Pt+=1)for(let Ft=x.b+.6;Ft<=x.b+dt+.8;Ft+=1){let[Ut,ne]=ot(Pt,O*Ft);if(v.at(Ut,ne)){dt=0;break}}let Rt=null;dt&&(Rt=[ot(K-nt,O*(x.b-.3)),ot(K+nt,O*(x.b-.3)),ot(K+nt,O*(x.b+dt)),ot(K-nt,O*(x.b+dt)),ot(K-nt,O*(x.b-.3))],gt(Rt,U,lt,st,0,{quoins:s&&lt==="stone"}),v.fill([Rt.slice(0,-1)]),N.fill([Rt.slice(0,-1)]));let Vt=Math.min(nt*Math.tan(H),z*.82),It=(x.b+dt)/2;return Dt({c:ot(K,O*It),u:[it*O,W*O],a:It,b:nt,eave:U,rise:Vt,hip:!1,mat:rt,tint:ue(X,.96),wall:lt,gable:ue(st,.95),oe:.35,og:dt?.3:.12,seed:Et+5,sag:0}),Rt}function ae(x,U,z,H,lt,st,rt){let X=Yt(rt*2.7)<.5?1:-1,Et=1.9+Yt(rt*3.9)*.9,O=x.a*(.4+Yt(rt*4.7)*.4),[nt,K]=x.u,q=-K,at=nt,it=(Yt(rt*5.3)-.5)*(x.a-O),W=(Ft,Ut)=>[x.c[0]+nt*Ft+q*Ut,x.c[1]+K*Ft+at*Ut];for(let Ft=it-O;Ft<=it+O;Ft+=1)for(let Ut=x.b+.6;Ut<=x.b+Et+.6;Ut+=1){let[ne,fe]=W(Ft,X*Ut);if(v.at(ne,fe))return null}let ot=Math.min(U-.35,3.3),dt=Math.max(1.9,ot-Et*.6),Rt=[W(it-O,X*x.b),W(it+O,X*x.b),W(it+O,X*(x.b+Et)),W(it-O,X*(x.b+Et)),W(it-O,X*x.b)];gt(Rt,dt,z,H,0);for(let Ft of[-1,1]){let[Ut,ne]=W(it+Ft*O,X*x.b),[fe,Zt]=W(it+Ft*O,X*(x.b+Et));B[z].tri(Jt(Ut,ne,dt),Jt(fe,Zt,dt),Jt(Ut,ne,ot),[nt*Ft,0,-K*Ft],[0,.3],[Et/I,.3],[0,.3+(ot-dt)/kt],ue(H,.8))}let Vt=lt==="clay"?2.6:2.2,It=Math.hypot(Et+.4,ot-dt),Pt=(Ft,Ut,ne)=>{let[fe,Zt]=W(Ft,X*Ut);return Jt(fe,Zt,ne)};return B[lt].quad(Pt(it-O-.2,x.b-.05,ot+.12),Pt(it+O+.2,x.b-.05,ot+.12),Pt(it+O+.2,x.b+Et+.35,dt-.12),Pt(it-O-.2,x.b+Et+.35,dt-.12),null,[0,It/Vt],[2*O/Vt,It/Vt],[2*O/Vt,0],[0,0],ue(st,.95),ue(st,.95),ue(st,.78),ue(st,.78)),v.fill([Rt.slice(0,-1)]),N.fill([Rt.slice(0,-1)]),Rt}function Ot(x,U,z){let H=new Pi(x.slice(0,-1).map(([X,Et])=>new Kt(X,Et))),lt=new _s(H),st=lt.getAttribute("position"),rt=lt.getIndex();for(let X=0;X<rt.count;X+=3){let Et=[0,1,2].map(O=>{let nt=rt.getX(X+O);return Jt(st.getX(nt),st.getY(nt),U)});B.trim.tri(Et[0],Et[1],Et[2],[0,1,0],[0,0],[.3,0],[0,.3],z)}lt.dispose()}for(let x of o.lines)v.stroke(x.p,x.k==="trail"?x.w/2+.3:x.w/2+.8);for(let x of o.waterLines||[])v.stroke(x.p,x.w/2+1.2);let jt=(r.drawn||[]).filter(x=>x?.k==="wall"&&x.p?.length>1);for(let x of jt)v.stroke(x.p,2.6);let pe=(r.drawn||[]).filter(x=>x?.p?.length>1),ye=x=>pe.some(U=>{let z=U.k==="wall"?2.2:U.k==="lake"?0:(U.w||5)/2+.6;return U.k==="lake"?x.some(([H,lt])=>sa([...U.p,U.p[0]],H,lt)):x.some(([H,lt])=>U.p.some((st,rt)=>rt&&Gn(H,lt,...U.p[rt-1],...st)<z))||U.p.some(([H,lt])=>sa(x,H,lt))});for(let x of[...o.water,...o.pools])v.fill(x);let ke=null;{let x=p>=0?Gd(o,p):null;if(x&&d(x.c[0],x.c[1],25)){let U=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([z,H])=>[x.c[0]+x.u[0]*z*x.a-x.u[1]*H*x.b,x.c[1]+x.u[1]*z*x.a+x.u[0]*H*x.b]);ut("church","church",x.c[0],x.c[1],Math.hypot(x.a,x.b)+4,U),ke=Ae(x),vt({rings:[ke.yard.concat([ke.yard[0]])]}),v.fill([ke.yard])}}let _n=x=>x.s?2.7:mi(.5+(x.h>=9?2.4:x.h>=6.4?1.9:1.5)*2.75+(Yt(x.g*3.1)-.5)*.7+x.h%1*.3,3.4,7.6),Ln=new Map;for(let x of o.roofs)Ln.has(x.g)||Ln.set(x.g,[]),Ln.get(x.g).push(x);let on=(x,U)=>Si((U==="slate"?54:50)+Yt(x*5.3)*8),$n=(()=>{let x=p>=0?Gd(o,p):null;return x?x.c:[0,0]})(),ci=0;for(let[x,U]of h)ci=Math.max(ci,Math.hypot(x-$n[0],U-$n[1]));let Mo=(x,U)=>1-Ul(ci*.12,ci*.8,Math.hypot(x-$n[0],U-$n[1])),ca={cottage:1,shed:1,barn:1,smithy:.8,mill:.7,hall:.4,townhouse:.3};function $i(x,U,z,H,lt,st){let rt=ca[x]||0,X=rt*Math.pow(1-Mo(U,z),1.6)*.6;if(Yt(H*13.7+.21)<X){b.thatch=(b.thatch||0)+1;let Et=.8+Yt(H*3.1)*.35;return{mat:"slate",rtint:[10,Et,Et],thatch:!0}}return lt==="clay"&&Yt(H*5.9)<Mo(U,z)*.2?{mat:"slate",rtint:C(Gt,Yt(H*2.2))}:{mat:lt,rtint:st}}let bs=o.walls.map(x=>{let[U,z]=go(x.p);return d(U,z,14)});o.walls.forEach((x,U)=>{bs[U]&&(v.fill([x.p.slice(0,-1)]),N.fill([x.p.slice(0,-1)]))});let ha=(x,U,z,H)=>o.lines.some(lt=>z(lt)&&lt.p.some((st,rt)=>rt&&Gn(x,U,...lt.p[rt-1],...st)<H+lt.w/2)),bo=(x,U,z)=>(o.waterLines||[]).some(H=>H.p.some((lt,st)=>st&&Gn(x,U,...H.p[st-1],...lt)<z)),Zn=0,wo=-1,mr=["timber","stone","plank"],ua=420,So=1700,fa=new Set;{let x=o.walls.map((H,lt)=>[lt,Math.abs(gi(H.p)),go(H.p)]).filter(([,H])=>H>=So).sort((H,lt)=>lt[1]-H[1]),U=[],z=Math.max(1,Math.round(a*a/8e4));for(let[H,,lt]of x)U.length<z&&U.every(st=>Math.hypot(st[0]-lt[0],st[1]-lt[1])>320)&&(U.push(lt),fa.add(H))}let da=[te(10103328),te(2768778),te(11569712),te(2779706)];function pa(x,U,z,H,lt=!0){let st=x.length,rt=S;for(let X=0;X<(lt?st:st-1);X++){let[Et,O]=x[X],[nt,K]=x[(X+1)%st],q=Math.hypot(nt-Et,K-O);if(q<.5)continue;let at=(Et+nt)/2,it=(O+K)/2,W=Math.atan2(K-O,nt-Et),ot=(K-O)/q*H,dt=-(nt-Et)/q*H;B.masonry.box(at,it,Math.min(0,bt.drop)-.5,U,q/2+.05,z/2,W,rt,te(10129020),3);for(let Rt=-q/2+.6;Rt<q/2-.3;Rt+=1.9)B.masonry.box(at+Math.cos(W)*Rt+ot*(z/2-.3),it+Math.sin(W)*Rt+dt*(z/2-.3),U,U+1.1,.5,.3,W,ue(rt,.92+Yt(Rt+at)*.12),ue(rt,.75),1.6)}}function L(x,U){let z=[];for(let H=0;H<x.length-1;H++){let lt=x[H];(!z.length||Math.hypot(lt[0]-z[z.length-1][0],lt[1]-z[z.length-1][1])>U)&&z.push(lt)}return z}function Mt(x,U,z,H,lt,st,rt){ut(x,"castle",z,H,lt,U);let X=gi(U)>0?1:-1,Et=Wd(U,-1.6),O=L(Et,2.5),nt=9+Yt(rt)*3;pa(O,nt,2.6,X);let K=[];for(let It=0;It<O.length;It++){let Pt=O[(It-1+O.length)%O.length],Ft=O[It],Ut=O[(It+1)%O.length],ne=Math.atan2(Ft[1]-Pt[1],Ft[0]-Pt[0]),fe=Math.atan2(Ut[1]-Ft[1],Ut[0]-Ft[0]),Zt=Math.abs(fe-ne);Zt>Math.PI&&(Zt=2*Math.PI-Zt),Zt>.5&&K.every(Nt=>Math.hypot(Nt[0]-Ft[0],Nt[1]-Ft[1])>14)&&K.push(Ft)}for(let It=0;It<O.length&&K.length<16;It++){let Pt=O[It];K.every(Ft=>Math.hypot(Ft[0]-Pt[0],Ft[1]-Pt[1])>34)&&K.push(Pt)}K.slice(0,16).forEach(([It,Pt],Ft)=>{let Ut=Yt(rt+Ft*1.7)<.5;if(Wt(It,Pt,3.4,nt+4.5,Ut?{cone:6,coneTint:[.5,.52,.58],slits:[4,8,11]}:{slits:[4,8,11]}),Ft%2===0){let ne=da[Math.floor(Yt(rt)*4)];B.trim.box(It,Pt,nt+5.5,nt+(Ut?12.5:9),.04,.04,0,te(2762274)),B.trim.quad(Jt(It,Pt,nt+(Ut?12:8.5)),Jt(It+1.6,Pt,nt+(Ut?12:8.5)),Jt(It+1.6,Pt,nt+(Ut?11:7.5)),Jt(It,Pt,nt+(Ut?11:7.5)),[0,0,1],[0,0],[0,0],[0,0],[0,0],ne)}});let q=0,at=1e9;for(let It=0;It<O.length;It++){let Pt=O[It],Ft=O[(It+1)%O.length],Ut=(Pt[0]+Ft[0])/2,ne=(Pt[1]+Ft[1])/2;for(let fe of o.lines)for(let Zt=1;Zt<fe.p.length;Zt++){let Nt=Gn(Ut,ne,...fe.p[Zt-1],...fe.p[Zt]);Nt<at&&(at=Nt,q=It)}}{let It=O[q],Pt=O[(q+1)%O.length],Ft=(It[0]+Pt[0])/2,Ut=(It[1]+Pt[1])/2,ne=Math.hypot(Pt[0]-It[0],Pt[1]-It[1])||1,fe=(Pt[0]-It[0])/ne,Zt=(Pt[1]-It[1])/ne,Nt=Math.atan2(Zt,fe);for(let Xt of[-1,1])Wt(Ft+fe*Xt*4.6,Ut+Zt*Xt*4.6,2.9,nt+6,{slits:[5,9,12],sides:12});B.masonry.box(Ft,Ut,nt-3,nt+3,4.2,2.2,Nt,S,te(10129020),3);let he=Zt*X,$t=-fe*X;B.trim.quad(Jt(Ft-fe*1.9+he*2.25,Ut-Zt*1.9+$t*2.25,0),Jt(Ft+fe*1.9+he*2.25,Ut+Zt*1.9+$t*2.25,0),Jt(Ft+fe*1.9+he*2.25,Ut+Zt*1.9+$t*2.25,5),Jt(Ft-fe*1.9+he*2.25,Ut-Zt*1.9+$t*2.25,5),[he,0,-$t],[0,0],[0,0],[0,0],[0,0],te(920586));for(let Xt of[-1,1])ee(Ft+fe*Xt*2.4+he*2.6,Ut+Zt*Xt*2.4+$t*2.6,4.5,[1,.6,.28],5,"torch")}let it=z,W=H;sa(U,it,W)||(it=(U[0][0]+U[Math.floor(U.length/2)][0])/2,W=(U[0][1]+U[Math.floor(U.length/2)][1])/2);let ot=1e9;for(let It=0;It<O.length;It++)ot=Math.min(ot,Gn(it,W,...O[It],...O[(It+1)%O.length]));let dt=mi(Math.min(ot-6,Math.sqrt(st)*.18),5,11),Rt=nt+12+Yt(rt*3)*6,Vt=Math.atan2(O[1][1]-O[0][1],O[1][0]-O[0][0]);if(ot>9){B.masonry.box(it,W,Math.min(0,bt.drop)-.5,Rt,dt,dt,Vt,S,te(10129020),3);for(let Pt=0;Pt<4;Pt++){let Ft=Vt+Pt*Math.PI/2;for(let Ut=-dt+.6;Ut<dt-.3;Ut+=1.9)B.masonry.box(it+Math.cos(Ft)*Ut-Math.sin(Ft)*(dt-.3),W+Math.sin(Ft)*Ut+Math.cos(Ft)*(dt-.3),Rt,Rt+1.2,.5,.3,Ft,S,ue(S,.8),1.6)}for(let[Pt,Ft]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Ut=it+Math.cos(Vt)*Pt*dt-Math.sin(Vt)*Ft*dt,ne=W+Math.sin(Vt)*Pt*dt+Math.cos(Vt)*Ft*dt;pi+=Rt-3,Wt(Ut,ne,1.8,6,{cone:4,coneTint:[.5,.52,.58],sides:10}),pi-=Rt-3}for(let Pt=0;Pt<4;Pt++){let Ft=Vt+Pt*Math.PI/2,Ut=Math.cos(Ft),ne=Math.sin(Ft);for(let fe of[Rt*.45,Rt*.7]){let Zt=it+Ut*(dt+.02),Nt=W+ne*(dt+.02);B.glow.quad(Jt(Zt-ne*.35,Nt+Ut*.35,fe),Jt(Zt+ne*.35,Nt-Ut*.35,fe),Jt(Zt+ne*.35,Nt-Ut*.35,fe+1.6),Jt(Zt-ne*.35,Nt+Ut*.35,fe+1.6),[Ut,0,-ne],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}}let It=da[Math.floor(Yt(rt*7)*4)];B.trim.box(it,W,Rt,Rt+7,.06,.06,0,te(2762274)),B.trim.quad(Jt(it,W,Rt+6.8),Jt(it+2.6,W,Rt+6.5),Jt(it+2.6,W,Rt+5),Jt(it,W,Rt+5.2),[0,0,1],[0,0],[0,0],[0,0],[0,0],It),w.push({x:it+dt*.5,y:W,z:Rt+1+pi,owner:x})}return b.castles=(b.castles||0)+1,vt({rings:[U]})}function Bt(x,U,z,H,lt,st,rt,X){let Et=rt.a/Math.max(rt.b,.5),O=Yt(X*1.91),K=Et>1.7?O<.4?"chapel":O<.7?"greathall":"tithebarn":O<.45?"courtyard":O<.72?"covered":"guildhall";if(ut(x,K,z,H,lt,U),K==="chapel"){let ot=Ae({...rt,a:Math.min(rt.a,17),b:mi(rt.b,5.5,7)},!0);return b.big=(b.big||0)+1,vt({rings:[U,ot.yard.concat([ot.yard[0]])]})}if(K==="covered")return oe.market({c:rt.c,u:rt.u,a:rt.a*.92,b:rt.b*.92},X),b.big=(b.big||0)+1,vt({rings:[U]});let q=K==="guildhall"||K==="courtyard"?"stone":"timber",at=se(q,X),it=K==="tithebarn"?"clay":Yt(X*2.2)<.5?"slate":"clay",W=C(it==="clay"?wt:Gt,Yt(X*3.3));if(K==="courtyard"){let ot=L(U,4),dt=gi(U)>0?1:-1,Rt=3.6,Vt=6+Yt(X)*1.5;for(let It=0;It<ot.length;It++){let[Pt,Ft]=ot[It],[Ut,ne]=ot[(It+1)%ot.length],fe=Math.hypot(Ut-Pt,ne-Ft);if(fe<6)continue;let Zt=(Ut-Pt)/fe,Nt=(ne-Ft)/fe,he=-Nt*dt,$t=Zt*dt,Xt=[(Pt+Ut)/2+he*Rt,(Ft+ne)/2+$t*Rt],ce=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([_e,Ne])=>[Xt[0]+Zt*_e*fe/2-Nt*Ne*Rt,Xt[1]+Nt*_e*fe/2+Zt*Ne*Rt]);gt(ce,Vt,It%3?q:"timber",at,It*2.1,{quoins:s}),Dt({c:Xt,u:[Zt,Nt],a:fe/2+.3,b:Rt,eave:Vt,rise:Rt*1.1,hip:!1,mat:it,tint:W,wall:q,gable:at,oe:.4,og:.25,seed:X+It,sag:.08,dormers:fe>14?[{s:0,side:1}]:[],chimneys:Yt(X+It)<.5?[{s:fe/2-1,t:0,up:.6}]:[]})}oe.well({c:rt.c,u:rt.u,a:1.3,b:1.3},X)}else{let ot=K==="guildhall"?8.5:K==="greathall"?7.5:5.5;gt(U,ot,q,at,Yt(X)*I,{quoins:s&&q==="stone"});for(let dt of Xd(U)){let Rt=Math.min(dt.b*1.25,11),Vt=K!=="tithebarn"&&Yt(X+dt.a)<.5,It={b:dt.b,mat:it,wall:q,gable:at,oe:.5,og:.3,dormers:[]};if(dt.a>7){let[Pt,Ft]=dt.u,Ut=.2+Yt(X*4.1)*.35,ne=-dt.a+2*dt.a*Ut,fe=(ne+dt.a)/2,Zt=(dt.a-ne)/2,Nt=[dt.c[0]+Pt*(ne-fe),dt.c[1]+Ft*(ne-fe)],he=[dt.c[0]+Pt*(ne+Zt),dt.c[1]+Ft*(ne+Zt)],$t=Yt(X*5.7)<.5,Xt=.7+Yt(X*6.1)*.9;Dt({...It,c:Nt,u:dt.u,a:fe+.15,eave:ot-($t?Xt:0),rise:Rt*($t?.86:1),hip:Vt&&Yt(X*2.9)<.5,tint:ue(W,.9+Yt(X*7.3)*.2),seed:X+dt.a,sag:K==="tithebarn"?.3:.14,chimneys:[]}),Dt({...It,c:he,u:dt.u,a:Zt+.15,eave:ot-($t?0:Xt),rise:Rt*($t?1:.86),hip:Vt,tint:ue(W,.92+Yt(X*8.9)*.18),seed:X+dt.a+3,sag:K==="tithebarn"?.2:.08,chimneys:K==="tithebarn"?[]:[{s:Zt*.5,t:0,up:1}]}),pt({...dt,c:dt.c},ot-.4,Rt,Si(52),q,at,it,W,X*1.7),Yt(X*9.1)<.75&&ae(dt,ot,q,at,it,ue(W,.95),X*2.3)}else Dt({...It,c:dt.c,u:dt.u,a:dt.a,eave:ot,rise:Rt,hip:Vt,tint:W,seed:X+dt.a,sag:K==="tithebarn"?.25:.1,chimneys:K==="tithebarn"?[]:[{s:dt.a*.6,t:0,up:1}]})}if(K==="guildhall"){let[dt,Rt]=rt.u,Vt=rt.c[0]+dt*(rt.a+.5)-Rt*(rt.b*.5),It=rt.c[1]+Rt*(rt.a+.5)+dt*(rt.b*.5);Wt(Vt,It,2.6,ot+9,{cone:6,coneTint:[.5,.52,.58],slits:[4,8,12]})}if(K==="tithebarn"){let[dt,Rt]=rt.u;for(let Vt of[-1,1]){let It=rt.c[0]-Rt*Vt*(rt.b+.05),Pt=rt.c[1]+dt*Vt*(rt.b+.05);B.trim.quad(Jt(It-dt*2,Pt-Rt*2,0),Jt(It+dt*2,Pt+Rt*2,0),Jt(It+dt*2,Pt+Rt*2,4.5),Jt(It-dt*2,Pt-Rt*2,4.5),[-Rt*Vt,0,-dt*Vt],[0,0],[0,0],[0,0],[0,0],te(2760728))}}}return b.big=(b.big||0)+1,vt({rings:[U]})}o.walls.forEach((x,U)=>{let z=x.p,H=Math.floor(x.g/64);if(H===p||!bs[U]||pe.length&&ye(z))return;{let Nt=Math.abs(gi(z)),he=t.home&&Math.hypot(z[0][0]-t.home[0],z[0][1]-t.home[1])<70;if(Nt>=ua&&!x.s&&!he){let[$t,Xt]=go(z),ce=0;for(let[Ne,le]of z)ce=Math.max(ce,Math.hypot(Ne-$t,le-Xt));let _e=rs(z.slice(0,-1),Nt);if(Nt>=So&&fa.has(U)){Mt(`w${U}`,z,$t,Xt,ce,Nt,x.g*1.37+3);return}if(_e){Bt(`w${U}`,z,$t,Xt,ce,Nt,_e,x.g*1.37+3);return}}}H!==wo?(Zn=0,wo=H):Zn++,b.buildings++;let[lt,st]=go(z),rt=Math.abs(gi(z)),X=rs(z.slice(0,-1),rt),Et=0;for(let[Nt,he]of z)Et=Math.max(Et,Math.hypot(Nt-lt,he-st));let O=Ln.get(x.g),nt=!!(O&&O.some(Nt=>Nt.row)),K=X?X.a/Math.max(X.b,.5):1,q=Yt(x.g*2.71+.13),at="house";x.s||rt<32?at="shed":!nt&&rt<320&&bo(lt,st,18)?at="mill":!nt&&rt>230&&K<2.2&&q<.55?at="manor":!nt&&K>2.5&&rt>100?at=q<.5?"hall":"barn":rt>60&&rt<260&&q<.14&&ha(lt,st,Nt=>Nt.k!=="trail"&&Nt.w>=5,9)?at="tavern":!nt&&rt<110&&q>.93&&(at="smithy"),ut(`w${U}`,at==="house"?nt?"townhouse":"cottage":at,lt,st,Et,z);let it=at==="house"?null:ve[at],W=at==="shed"?2.7:it?Math.min(it.eave(x.g),_n(x)+1.5):_n(x),ot=it&&at!=="shed"?it.kind(x.g):x.s?"plank":nt?mr[(Math.floor(Yt(H*1.7)*3)+Zn)%3]:Yt(H*1.7+.3)<.62?"timber":Yt(H*2.9)<.6?"stone":"plank",dt=se(ot,x.g*.37+H+Zn),Rt=it?it.mat(x.g):Yt(H*4.1+.7)<.3!=(Zn%3===2)?"slate":"clay",Vt=$i(at==="house"?nt?"townhouse":"cottage":at,lt,st,x.g*1.7+Zn,Rt,Rt==="clay"?C(wt,Yt(x.g*2.3+.1)+Zn*.37):C(Gt,Yt(x.g*2.3+.1)+Zn*.41)),It=Vt.mat,Pt=Vt.rtint,Ft=[],Ut=[],ne=0;if(O&&O.length)for(let Nt of O)Nt.row&&Nt.a>1.8&&Nt.a<4.6&&Yt(x.g*6.1+.4)<.38?(Ft.push({c:Nt.c,u:[-Nt.u[1],Nt.u[0]],a:Nt.b,b:Nt.a,row:!0,front:!0}),ne=.9):Ft.push({c:Nt.c,u:Nt.u,a:Nt.a,b:Nt.b,row:!!Nt.row});else for(let Nt of Xd(z))Ft.push(Nt);W+=ne+(nt?(Yt(x.g*1.3+Zn)-.5)*1.2:0);let fe=(at==="house"||at==="tavern")&&ot==="timber"&&W>5&&Yt(H*3.3+Zn*.7)<.75;gt(z,W,ot,dt,Yt(x.g)*I,{jetty:fe,quoins:s&&ot==="stone"});let Zt=0;for(let Nt of Ft){Zt+=4*Nt.a*Nt.b;let he=Nt.b>10?Math.min(3,Math.ceil(Nt.b/7)):1;for(let $t=0;$t<he;$t++){let Xt=Nt.b/he,ce=-Nt.b+Xt*(2*$t+1),_e=[Nt.c[0]-Nt.u[1]*ce,Nt.c[1]+Nt.u[0]*ce],Ne=(it?Si(it.pitch+Yt(x.g+$t)*6):on(x.g+$t+Zn,It))+(Vt.thatch?Si(5):0),le=Math.min(Xt*Math.tan(Ne),7.5),Qt=x.g*7.7+$t,Pe=Nt.a*Xt>120,Ue=it?it.hip(Qt):!Nt.row&&he===1&&(Pe||Yt(Qt*1.3)<.32&&Nt.a<Xt*2.4),ze=[];if((!it||it.dormers||Nt.a>12)&&Nt.a>3.2&&Xt>2.6&&(Nt.a>12||Yt(Qt*2.1)<(Nt.row?.42:.55))){let en=Nt.a>12?Math.min(6,Math.floor(Nt.a/4.5)):Nt.a>7?2:1,Ei=Yt(Qt*3.3)<.5?1:-1;for(let ge=0;ge<en;ge++)ze.push({s:en===1?(Yt(Qt*4.4)-.5)*Nt.a*.6:en===2?(ge?1:-1)*Nt.a*.45:-Nt.a*.75+1.5*Nt.a*ge/(en-1)+(Yt(Qt+ge)-.5)*1.2,side:en>2&&Yt(Qt*7.7+ge)<.35?-Ei:Ei});Yt(Qt*5.5)<.3&&ze.push({s:(Yt(Qt*6.6)-.5)*Nt.a*.5,side:-Ei})}let ln=[];at==="smithy"?ln.push({s:-Nt.a+.8,t:0,up:1.2,big:!0}):it&&!it.chimney||(Nt.row?Yt(Qt*8.8)<.65&&ln.push({s:(Yt(Qt*9.1)<.5?1:-1)*(Nt.a-.35),t:0,up:Yt(Qt)*.6}):Yt(Qt*8.8)<.7&&Nt.a>2.5&&ln.push({s:(Yt(Qt*9.1)-.5)*Nt.a*1.2,t:(Yt(Qt*9.9)-.5)*Xt*.7,up:Yt(Qt)*.8}));let Je=s?(.04+Yt(Qt*7.1)*.2)*Math.min(2.2,Nt.a/6):.06;if(Dt({c:_e,u:Nt.u,a:Nt.a,b:Xt,eave:W,rise:le,hip:Ue,mat:It,tint:Pt,wall:ot,gable:ue(dt,.95),oe:Nt.front?.05:fe?.8:Vt.thatch?.7:.5,og:Nt.front?.45:Nt.row?.04:.32,dormers:Nt.front?[]:ze,chimneys:ln,seed:Qt,sag:Je}),at==="house"&&!Nt.row&&he===1&&!Pe&&Ft.length===1){if(Nt.a>3.8&&Xt>2.4&&Yt(Qt*4.9)<.5){let en=pt({...Nt,b:Xt},W,le,Ne,ot,dt,It,Pt,Qt);en&&Ut.push(en)}else if(Nt.a>2.8&&Yt(Qt*5.9)<.45){let en=ae({...Nt,b:Xt},W,ot,dt,It,Pt,Qt);en&&Ut.push(en)}}}}at!=="house"&&at!=="shed"&&Ft[0]&&zt(at,Ft[0],W,x.g),(!O||Zt<rt*.98)&&Ot(z,W+.05,te(It==="clay"?6964784:4868684)),vt({rings:[z,...Ut]})});let Lt=(x,U,z,H,lt,st,rt)=>{for(let X=-lt-rt;X<=lt+rt;X+=1)for(let Et=-st-rt;Et<=st+rt;Et+=1){let O=x+z*X-H*Et,nt=U+H*X+z*Et;if(v.at(O,nt)||$.at(O,nt))return!1}return!0},yt=x=>{for(let U of x.rings)v.fill([U.slice(0,-1)]),N.fill([U.slice(0,-1)])},re=new ni(a);o.walls.forEach((x,U)=>{bs[U]&&re.stroke(x.p,40,!0)});{let x=sn(303),U=(K,q)=>{for(let at=0;at<K;at++){let it=(x()-.5)*2*a,W=(x()-.5)*2*a;if(q(it,W))return[it,W]}return null},z=(K,q,at=x()*Math.PI)=>{if(!q)return;let[it,W]=Ee(K,.5,.5),ot=Math.cos(at),dt=Math.sin(at);Lt(q[0],q[1],ot,dt,it,W,1)&&yt(Be(`k${K}${Y.length}`,K,q[0],q[1],at,it,W))},H=null,lt=-1e9;for(let K=0;K<1500;K++){let q=(x()-.5)*2*a,at=(x()-.5)*2*a;if(!d(q,at,30)||v.at(q,at)||$.at(q,at))continue;let it=u(q,at);it>lt&&Lt(q,at,1,0,4,4,2)&&(lt=it,H=[q,at])}z("windmill",H);let st=new ni(a);for(let K of o.wood)st.stroke(K[0],12,!0);z("wizard",U(4e3,(K,q)=>d(K,q,40)&&st.at(K,q)&&!$.at(K,q)&&Lt(K,q,1,0,5,5,2))),z("stones",U(4e3,(K,q)=>d(K,q,40)&&!re.at(K,q)&&Lt(K,q,1,0,8,8,1))||U(4e3,(K,q)=>d(K,q,40)&&Lt(K,q,1,0,8,8,1)));let rt=null,X=0;for(let K of o.lawns){if(K.k==="play")continue;let[q,at]=go(K.p[0]),it=Math.abs(gi(K.p[0])),W=it*Math.exp(-Math.hypot(q,at)/250);it>150&&W>X&&d(q,at,30)&&(X=W,rt=[q,at])}z("market",rt||U(4e3,(K,q)=>d(K,q,30)&&re.at(K,q)&&Lt(K,q,1,0,7,4.5,1.5)),.3);for(let K=0;K<2;K++)z("watchtower",U(4e3,(q,at)=>d(q,at,20)&&_u(h,q,at)<90&&re.at(q,at)&&Lt(q,at,1,0,3,3,1)));let Et=new Map;for(let K of o.lines)for(let q of[K.p[0],K.p[K.p.length-1]]){let at=`${Math.round(q[0]/4)}:${Math.round(q[1]/4)}`;Et.set(at,(Et.get(at)||[]).concat([q]))}let O=0;for(let K of Et.values()){if(K.length<3||O>=(n?5:9))continue;let[q,at]=K[0];for(let it of[.8,2.4,4,5.5]){let W=q+Math.cos(it)*7,ot=at+Math.sin(it)*7;if(re.at(W,ot)&&Lt(W,ot,1,0,1.4,1.4,.5)){yt(Be(`well${O++}`,"well",W,ot,0,1.3,1.3));break}}}let nt=0;for(let K of o.lines){if(K.k==="trail"||K.w<5)continue;let q=x()*20;for(let at=0;at<K.p.length-1;at++){let[it,W]=K.p[at],[ot,dt]=K.p[at+1],Rt=Math.hypot(ot-it,dt-W),Vt=(ot-it)/Rt,It=(dt-W)/Rt;for(let Pt=q;Pt<Rt&&nt<(n?50:120);Pt+=32){let Ft=nt%2*2-1,Ut=it+Vt*Pt-It*Ft*(K.w/2+1.2),ne=W+It*Pt+Vt*Ft*(K.w/2+1.2);re.at(Ut,ne)&&!v.at(Ut,ne)&&(Be(`lamp${nt++}`,"lantern",Ut,ne,Math.atan2(It,Vt)+(Ft>0?Math.PI/2:-Math.PI/2),.4,.4),v.stroke([[Ut,ne],[Ut,ne]],1))}q=0}}}{let x=sn(77),U=n?420:900,z=0,H=["cottage","cottage","townhouse","cottage","smithy","cottage","townhouse","tavern","cottage","hall"];for(let lt of o.lines)if(!(lt.k==="trail"||z>=U))for(let st of[1,-1]){let rt=x()*6;for(let X=0;X<lt.p.length-1&&z<U;X++){let[Et,O]=lt.p[X],[nt,K]=lt.p[X+1],q=Math.hypot(nt-Et,K-O);if(q<4)continue;let at=(nt-Et)/q,it=(K-O)/q,W=Math.atan2(it,at),ot=rt;for(;ot<q-2;){let dt=x()<.9?H[Math.floor(x()*7)]:H[7+Math.floor(x()*3)],[Rt,Vt]=Ee(dt,x(),x()),It=lt.w/2+1.8+Vt+x()*1.2,Pt=Et+at*(ot+Rt)-it*st*It,Ft=O+it*(ot+Rt)+at*st*It;re.at(Pt,Ft)&&Lt(Pt,Ft,at,it,Rt,Vt,.6)?(yt(Be(`f${z}`,dt,Pt,Ft,W+(st<0?Math.PI:0),Rt,Vt)),z++,ot+=2*Rt+.15+(x()<.25?2+x()*7:0)):ot+=2.5}rt=Math.max(0,ot-q)}}b.infill=z}{let x=new Map,U=12;for(let O of o.roofs)x.set(`${Math.floor(O.c[0]/U)}:${Math.floor(O.c[1]/U)}`,Math.atan2(O.u[1],O.u[0]));let z=(O,nt)=>{let K=Math.floor(O/U),q=Math.floor(nt/U);for(let at=0;at<3;at++)for(let it=-at;it<=at;it++)for(let W=-at;W<=at;W++){let ot=x.get(`${K+it}:${q+W}`);if(ot!==void 0)return ot}return null},H=new ni(a);o.walls.forEach((O,nt)=>{bs[nt]&&H.stroke(O.p,20,!0)});let lt=n?420:1e3,st=5,rt=sn(55),X=[];for(let O=-a+8;O<a-8;O+=st)for(let nt=-a+8;nt<a-8;nt+=st)X.push([O+(rt()-.5)*3,nt+(rt()-.5)*3,rt()]);X.sort((O,nt)=>O[2]-nt[2]);let Et=0;for(let[O,nt]of X){if(Et>=lt)break;let K=rt();if(!H.at(O,nt)||$.at(O,nt)||v.at(O,nt))continue;let q=z(O,nt)??rt()*Math.PI,at=Math.cos(q),it=Math.sin(q);if(K>.55){K>.86&&!v.at(O+2,nt)&&!v.at(O-2,nt)?T.push([O,nt,4.5+rt()*3.5,1]):K>.7&&A.push([O,nt,.9+rt()*1.4]);continue}if(K<.08){let Rt=3+rt()*3,Vt=2.4+rt()*1.8;if(Lt(O,nt,at,it,Rt,Vt,.8)){P.push({c:[O,nt],u:[at,it],a:Rt,b:Vt});let It=[[-Rt,-Vt],[Rt,-Vt],[Rt,Vt],[-Rt,Vt]].map(([Pt,Ft])=>[O+at*Pt-it*Ft,nt+it*Pt+at*Ft]);v.fill([It])}continue}let W=K<.11?"barn":K<.14?"hall":K<.2?"cottage":"shed",[ot,dt]=Ee(W,rt(),rt());Lt(O,nt,at,it,ot,dt,W==="shed"?.7:1)&&(yt(Be(`s${Et}`,W,O,nt,q,ot,dt)),Et++)}b.sheds=Et}{let x=(H,lt,st,rt)=>{let X=[lt[0]-H[0],lt[1]-H[1]],Et=[rt[0]-st[0],rt[1]-st[1]],O=X[0]*Et[1]-X[1]*Et[0];if(Math.abs(O)<1e-9)return null;let nt=((st[0]-H[0])*Et[1]-(st[1]-H[1])*Et[0])/O,K=((st[0]-H[0])*X[1]-(st[1]-H[1])*X[0])/O;return nt>=0&&nt<=1&&K>=0&&K<=1?[H[0]+X[0]*nt,H[1]+X[1]*nt]:null},U=0,z=[];for(let H of o.lines)for(let lt=1;lt<H.p.length;lt++)for(let st of o.waterLines||[])for(let rt=1;rt<st.p.length;rt++){let X=x(H.p[lt-1],H.p[lt],st.p[rt-1],st.p[rt]);if(!X||!d(X[0],X[1],4)||z.some(Ut=>Math.hypot(Ut[0]-X[0],Ut[1]-X[1])<8))continue;z.push(X);let Et=H.p[lt][0]-H.p[lt-1][0],O=H.p[lt][1]-H.p[lt-1][1],nt=Math.hypot(Et,O)||1,K=Et/nt,q=O/nt,at=st.w+5,it=H.w/2+.4,W=Math.atan2(q,K),ot=H.k==="main",dt=u(X[0]-K*at/2,X[1]-q*at/2),Rt=u(X[0]+K*at/2,X[1]+q*at/2),Vt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([Ut,ne])=>[X[0]+K*Ut*at/2-q*ne*it,X[1]+q*Ut*at/2+K*ne*it]);ut(`br${U++}`,"bridge",X[0],X[1],at/2+2,Vt);let It=Math.max(dt,Rt)-bt.z+.45,Pt=ot?B.masonry:B.trim,Ft=ot?S:te(9071178);Pt.box(X[0],X[1],It-(ot?1.4:.35),It,at/2,it,W,Ft,ue(Ft,.9),ot?3:1.2);for(let Ut of[-1,1]){let ne=X[0]-q*Ut*(it-.15),fe=X[1]+K*Ut*(it-.15);if(ot)Pt.box(ne,fe,It,It+.9,at/2,.22,W,Ft,ue(Ft,.85),3);else{B.trim.box(ne,fe,It+.85,It+.95,at/2,.06,W,te(5915696));for(let Zt=-at/2;Zt<=at/2+.01;Zt+=1.6)B.trim.box(ne+K*Zt,fe+q*Zt,It-.3,It+.95,.07,.07,W,te(4864040))}}if(ot)for(let Ut of[-at/4,at/4])B.masonry.box(X[0]+K*Ut,X[1]+q*Ut,Math.min(0,bt.drop)-1.5,It-1.4,.7,it-.2,W,ue(S,.8),S,3);else for(let Ut of[-at/3,0,at/3])for(let ne of[-1,1])B.trim.box(X[0]+K*Ut-q*ne*(it-.5),X[1]+q*Ut+K*ne*(it-.5),Math.min(0,bt.drop)-1.5,It-.3,.12,.12,W,te(3812384));vt({rings:[Vt]})}b.bridges=U}(r.drawn||[]).forEach((x,U)=>{if(x?.k!=="wall"||!x.p||x.p.length<2)return;let z=[],H=[];for(let W=1;W<x.p.length;W++){let[ot,dt]=x.p[W-1],[Rt,Vt]=x.p[W],It=Math.hypot(Rt-ot,Vt-dt),Pt=Math.max(1,Math.ceil(It/2));for(let Ft=W===1?0:1;Ft<=Pt;Ft++)z.push([ot+(Rt-ot)*Ft/Pt,dt+(Vt-dt)*Ft/Pt])}let lt=(W,ot)=>o.lines.some(dt=>dt.p.some((Rt,Vt)=>Vt&&Gn(W,ot,...dt.p[Vt-1],...Rt)<dt.w/2+1.2)),st=0,rt=0;for(let[W,ot]of z)st+=W,rt+=ot;st/=z.length,rt/=z.length;let X=0;for(let[W,ot]of z)X=Math.max(X,Math.hypot(W-st,ot-rt));ut(`dw${U}`,"wall",st,rt,X+4,z);let Et=x.h||8,O=2.2,nt=[],K=()=>{nt.length>1&&pa(nt,Et,O,1,!1),nt=[]},q=!1;for(let W of z){let ot=lt(...W);ot&&!q&&(nt.length&&H.push(nt[nt.length-1]),K(),q=!0),!ot&&q&&(H.push(W),q=!1),ot||nt.push(W)}K();let at=[z[0],z[z.length-1],...H],it=0;for(let W=1;W<z.length-1;W++){it+=Math.hypot(z[W][0]-z[W-1][0],z[W][1]-z[W-1][1]);let ot=Math.atan2(z[W][1]-z[W-1][1],z[W][0]-z[W-1][0]),dt=Math.atan2(z[W+1][1]-z[W][1],z[W+1][0]-z[W][0]),Rt=Math.abs(dt-ot);Rt>Math.PI&&(Rt=2*Math.PI-Rt),(Rt>.6||it>34)&&at.every(Vt=>Math.hypot(Vt[0]-z[W][0],Vt[1]-z[W][1])>10)&&(at.push(z[W]),it=0)}at.forEach(([W,ot],dt)=>Wt(W,ot,2.8,Et+4,Yt(W+ot+dt)<.4?{cone:5,coneTint:[.5,.52,.58],slits:[3,7]}:{slits:[3,7]}));for(let W of H)ee(W[0],W[1],4.5,[1,.6,.28],5,"torch");vt({rings:[]})});let xe=(()=>{let x=mt();B=x,pi=0;let U=h.length,z=12,H=4.4,lt=B.masonry,st=S,rt=[];for(let q of o.lines)if(q.k!=="trail")for(let at=0;at<q.p.length-1;at++){let[it,W]=q.p[at],[ot,dt]=q.p[at+1];if(d(it,W)===d(ot,dt))continue;let Rt=0,Vt=1;for(let Ft=0;Ft<20;Ft++){let Ut=(Rt+Vt)/2;d(it+(ot-it)*Ut,W+(dt-W)*Ut)===d(it,W)?Rt=Ut:Vt=Ut}let It=it+(ot-it)*Rt,Pt=W+(dt-W)*Rt;rt.every(Ft=>Math.hypot(Ft.x-It,Ft.y-Pt)>140)&&rt.push({x:It,y:Pt,w:q.w,score:q.w+(q.k==="main"?10:0)})}rt.sort((q,at)=>at.score-q.score),rt.length=Math.min(rt.length,4);let X=[];for(let q=0;q<U;q++){let at=h[q],it=h[(q+1)%U],W=Math.hypot(it[0]-at[0],it[1]-at[1]),ot=Math.max(1,Math.round(W/6));for(let dt=0;dt<ot;dt++)X.push([at[0]+(it[0]-at[0])*dt/ot,at[1]+(it[1]-at[1])*dt/ot])}let Et=(q,at)=>rt.find(it=>Math.hypot(it.x-q,it.y-at)<it.w/2+4.5),O=0,nt=30,K=[];for(let q=0;q<X.length;q++){let[at,it]=X[q],[W,ot]=X[(q+1)%X.length],dt=Math.hypot(W-at,ot-it),Rt=(ot-it)/dt,Vt=-(W-at)/dt,It=(at+W)/2,Pt=(it+ot)/2;if(O+=dt,nt+=dt,Et(It,Pt))continue;let Ft=Math.min(u(at,it),u(W,ot)),Ut=Math.max(u(at,it),u(W,ot))+z,ne=(Pe,Ue,ze)=>[Pe+Rt*ze,Ue+Vt*ze],[fe,Zt]=ne(at,it,H/2),[Nt,he]=ne(W,ot,H/2),[$t,Xt]=ne(at,it,-H/2),[ce,_e]=ne(W,ot,-H/2),Ne=O/4.5,le=(O+dt)/4.5,Qt=Ft-7;lt.quad(Jt(fe,Zt,Qt),Jt(Nt,he,Qt),Jt(Nt,he,Ut+1.5),Jt(fe,Zt,Ut+1.5),[Rt,0,-Vt],[Ne,Qt/4.5],[le,Qt/4.5],[le,(Ut+1.5)/4.5],[Ne,(Ut+1.5)/4.5],ue(st,.4),ue(st,.4),st,st),lt.quad(Jt(ce,_e,Ft-1),Jt($t,Xt,Ft-1),Jt($t,Xt,Ut),Jt(ce,_e,Ut),[-Rt,0,Vt],[le,0],[Ne,0],[Ne,z/3.1],[le,z/3.1],ue(st,.5),ue(st,.5),ue(st,.92),ue(st,.92)),lt.quad(Jt($t,Xt,Ut),Jt(fe,Zt,Ut),Jt(Nt,he,Ut),Jt(ce,_e,Ut),[0,1,0],[Ne,0],[Ne,1.4],[le,1.4],[le,0],te(10129020)),lt.box(...ne(It,Pt,-H/2+.2),Ut,Ut+.7,dt/2,.2,Math.atan2(ot-it,W-at),ue(st,.85),ue(st,.7),1.6);for(let Pe=-dt/2+.7;Pe<dt/2-.4;Pe+=2.2){let Ue=It+(W-at)/dt*Pe,ze=Pt+(ot-it)/dt*Pe,[ln,Je]=ne(Ue,ze,H/2-.35);lt.box(ln,Je,Ut+1.5,Ut+2.7,.6,.35,Math.atan2(ot-it,W-at),ue(st,.9+Yt(Ue)*.15),ue(st,.75),1.6)}nt>72&&(K.push([It,Pt,Rt,Vt]),nt=0)}for(let[q,at,it,W]of K)pi=u(q,at),bt={drop:-8},Wt(q+it*2,at+W*2,5.4,18+Yt(q)*4,Yt(at)<.35?{cone:9,coneTint:[.5,.52,.58],slits:[5,10,15]}:{slits:[5,10,15]}),bt=null;for(let q of rt){pi=u(q.x,q.y);let at=1e9,it=[1,0];for(let dt=0;dt<U;dt++){let Rt=h[dt],Vt=h[(dt+1)%U],It=Gn(q.x,q.y,...Rt,...Vt);if(It<at){at=It;let Pt=Math.hypot(Vt[0]-Rt[0],Vt[1]-Rt[1]);it=[(Vt[0]-Rt[0])/Pt,(Vt[1]-Rt[1])/Pt]}}let W=q.w/2+4.5,ot=Math.atan2(it[1],it[0]);bt={drop:-8};for(let dt of[-1,1])Wt(q.x+it[0]*dt*(W+2),q.y+it[1]*dt*(W+2),4.6,20,{sides:12,slits:[6,12,16]});B.masonry.box(q.x,q.y,6.5,17,W+1,H/2+1,ot,st,te(10129020),3);for(let dt=-W;dt<=W;dt+=2.2)B.masonry.box(q.x+it[0]*dt-it[1]*(H/2+.7),q.y+it[1]*dt+it[0]*(H/2+.7),17,18.2,.6,.35,ot,ue(st,.9),ue(st,.75),1.6);for(let dt of[-1,1]){let Rt=-it[1]*dt,Vt=it[0]*dt,It=(Pt,Ft)=>Jt(q.x+it[0]*Pt+Rt*(H/2+1.02),q.y+it[1]*Pt+Vt*(H/2+1.02),Ft);B.trim.quad(It(-q.w/2-.6,0),It(q.w/2+.6,0),It(q.w/2+.6,6.5),It(-q.w/2-.6,6.5),[Rt,0,-Vt],[0,0],[0,0],[0,0],[0,0],te(920586));for(let Pt=-q.w/2;Pt<=q.w/2;Pt+=.5)B.trim.box(q.x+it[0]*Pt+Rt*(H/2+1.1),q.y+it[1]*Pt+Vt*(H/2+1.1),5,6.4,.04,.04,ot,te(1841688))}for(let dt of[-1,1])ee(q.x-it[1]*dt*(H/2+2),q.y+it[0]*dt*(H/2+2),5.5,[1,.6,.28],6,"torch");bt=null}pi=0;for(let q of et)if(x[q].count){let at=x[q].mesh(St(q));q==="glow"&&(at.castShadow=!1),l.add(at)}return{gates:rt,towers:K}})();function Ae(x,U=!1){let[z,H]=x.u,lt=-H,st=z,rt=Math.min(x.a,U?17:24),X=mi(x.b,5.5,8),Et=mi(X*1.45,7.5,10.5),O=rt-Et/2,nt=(2*rt-Et)/2-.5,K=-rt+nt,q=(ge,Ve)=>[x.c[0]+z*ge+lt*Ve,x.c[1]+H*ge+st*Ve],at=Math.min(0,bt?.drop??0)-.3,it=(ge,Ve,Ie,Fe,we,Me,He=B.masonry,de=te(14208960))=>{let De=[q(ge,Ie),q(Ve,Ie),q(Ve,Fe),q(ge,Fe),q(ge,Ie)],yn=gi(De)>0?1:-1,un=we===0?at:we;for(let On=0;On<4;On++){let[Un,si]=De[On],[kn,hi]=De[On+1],Fi=Math.hypot(kn-Un,hi-si),Ss=(hi-si)/Fi*yn,xr=-(kn-Un)/Fi*yn;He.quad(Jt(Un,si,un),Jt(kn,hi,un),Jt(kn,hi,Me),Jt(Un,si,Me),[Ss,0,-xr],[0,un/4.5],[Fi/4.5,un/4.5],[Fi/4.5,Me/4.5],[0,Me/4.5],ue(de,.55),ue(de,.55),de,de)}He.quad(Jt(...De[0],Me),Jt(...De[1],Me),Jt(...De[2],Me),Jt(...De[3],Me),[0,1,0],[0,0],[1,0],[1,1],[0,1],ue(de,.7))},W=te(15789284),ot=(ge,Ve,Ie,Fe,we,Me,He=!0)=>{let de=(yn,un,On)=>{let[Un,si]=He?q(ge+yn,Ve+Ie*On):q(ge+Ie*On,Ve+yn);return Jt(Un,si,un)},De=He?[lt*Ie,0,-st*Ie]:[z*Ie,0,-H*Ie];B.masonry.quad(de(-Me-.22,Fe-.25,.06),de(Me+.22,Fe-.25,.06),de(Me+.22,we,.06),de(-Me-.22,we,.06),De,[0,0],[.3,0],[.3,1],[0,1],Q),B.masonry.tri(de(-Me-.22,we,.06),de(Me+.22,we,.06),de(0,we+Me*1.6+.3,.06),De,[0,0],[.3,0],[.15,.4],Q),B.masonry.quad(de(-Me-.3,Fe-.3,.2),de(Me+.3,Fe-.3,.2),de(Me+.3,Fe-.15,.2),de(-Me-.3,Fe-.15,.2),De,[0,0],[.3,0],[.3,.05],[0,.05],ue(Q,1.1)),B.glow.quad(de(-Me,Fe,.1),de(Me,Fe,.1),de(Me,we,.1),de(-Me,we,.1),De,[0,0],[0,0],[0,0],[0,0],[.8,.5,.25]),B.glow.tri(de(-Me,we,.1),de(Me,we,.1),de(0,we+Me*1.5,.1),De,[0,0],[0,0],[0,0],[.8,.5,.25])},dt=10.5,Rt=U?0:3.2,Vt=Rt>0,It=5,Pt=8,Ft=X+(Vt?Rt:0);it(K-nt,K+nt,-X,X,0,dt,B.masonry,W),it(K-nt-.12,K+nt+.12,-X-.12,X+.12,dt-.7,dt-.4,B.masonry,te(12102808));let Ut=K+nt*(.12+Yt(x.c[0]*.37)*.2),ne=2.4+(U?0:.6);if(Vt)for(let ge of[-1,1]){it(K-nt+.4,K+nt-.4,ge>0?X:-X-Rt,ge>0?X+Rt:-X,0,It,B.masonry,ue(W,.96));let Ve=[.47,.49,.53],Ie=2.2;for(let[Fe,we,Me]of[[K-nt+.1,Ut,0],[Ut,K+nt-.1,.25]]){let He=It-.25-Me*.4,de=Pt+Me,De=ge*(X+Rt+.45),yn=ge*X,un=(kn,hi,Fi)=>{let[Ss,xr]=q(kn,hi);return Jt(Ss,xr,Fi)},On=Math.hypot(Rt+.45,de-He),Un=.9+.2*Yt(Fe*1.3+ge),si=ge>0?[un(Fe,De,He),un(we,De,He),un(we,yn,de),un(Fe,yn,de)]:[un(we,De,He),un(Fe,De,He),un(Fe,yn,de),un(we,yn,de)];B.slate.quad(...si,null,[0,0],[(we-Fe)/Ie,0],[(we-Fe)/Ie,On/Ie],[0,On/Ie],ue(Ve,.8*Un),ue(Ve,.8*Un),ue(Ve,Un),ue(Ve,Un));for(let kn of[Fe,we])if(kn===K-nt+.1||kn===K+nt-.1){let[hi,Fi]=q(kn,De),[Ss,xr]=q(kn,yn),Hu=kn<Ut?-1:1;B.masonry.tri(Jt(hi,Fi,He),Jt(Ss,xr,He),Jt(Ss,xr,de),[z*Hu,0,-H*Hu],[0,0],[.5,0],[.5,.5],ue(W,.9))}}for(let Fe=K-nt+3.2;Fe<K+nt-2;Fe+=4.4+Yt(Fe*3.1)*1.4)Math.abs(Fe-Ut)>ne+1.4&&(ot(Fe,ge*(X+Rt),ge,1.7,3.6,.5),ot(Fe+.4,ge*X,ge,Pt+.7,dt-1.3,.38))}else for(let ge=K-nt+4.8;ge<K+nt-2;ge+=4.6)for(let Ve of[-1,1])Math.abs(ge-Ut)>ne+1.2&&ot(ge,Ve*X,Ve,3,7.6,.62);let fe=Ut,Zt=(fe-(K-nt))/2,Nt=(K+nt-fe)/2,he=Math.min(X*Math.tan(Si(56)),11);Dt({c:q(K-nt+Zt,0),u:x.u,a:Zt,b:X,eave:dt,rise:he,hip:!1,mat:"slate",tint:[.47,.49,.53],wall:"stone",gable:W,oe:.4,og:.1,seed:3,sag:.35,dormers:Zt>6?[{s:-Zt*.5,side:1},{s:-Zt*.05,side:-1},{s:Zt*.45,side:1}]:[]}),Dt({c:q(fe+Nt,0),u:x.u,a:Nt,b:X,eave:dt,rise:he-.35,hip:!1,mat:"slate",tint:[.58,.56,.55],wall:"stone",gable:W,oe:.4,og:.3,seed:7,sag:.18,dormers:Nt>6?[{s:-Nt*.3,side:1},{s:Nt*.3,side:-1}]:[]});{let ge=Ft+2.2,Ve=dt-1.2,Ie=Math.min(ne*Math.tan(Si(58)),he-.8);it(Ut-ne,Ut+ne,-ge,ge,0,Ve,B.masonry,ue(W,.97)),Dt({c:q(Ut,0),u:[lt,st],a:ge,b:ne,eave:Ve,rise:Ie,hip:!1,mat:"slate",tint:[.5,.51,.55],wall:"stone",gable:W,oe:.35,og:.3,seed:11,sag:.1});for(let Fe of[-1,1])ot(Ut,Fe*ge,Fe,2.4,Ve-1.6,.9)}{let ge=Ft+.45,Ve=Vt?It-.4:7.4;for(let Ie=K-nt+1.6+Yt(x.c[1])*1.2,Fe=0;Ie<K+nt-1.2;Ie+=3.6+Yt(Ie*7.7+Fe)*2.6,Fe++)if(!(Math.abs(Ie-Ut)<ne+.9))for(let we of[-1,1]){if(Yt(Ie*1.7+we*3.3)<.18)continue;let Me=we*ge,He=.36+Yt(Ie+we)*.14,de=.42+Yt(Ie*2.3+we)*.2,De=Ve-Yt(Ie*5.1+we)*.9;it(Ie-He,Ie+He,Me-de,Me+de,0,De*.55,B.masonry,ue(W,.88+Yt(Ie)*.08)),it(Ie-He*.8,Ie+He*.8,Me-de*.55-we*.15,Me+de*.55-we*.15,De*.55,De,B.masonry,ue(W,.86));let[yn,un]=q(Ie-He*.8,Me+we*de*.4),[On,Un]=q(Ie+He*.8,Me+we*de*.4),[si,kn]=q(Ie+He*.8,Me-we*de*.7),[hi,Fi]=q(Ie-He*.8,Me-we*de*.7),Ss=we>0?[Jt(yn,un,De),Jt(On,Un,De),Jt(si,kn,De+.7),Jt(hi,Fi,De+.7)]:[Jt(On,Un,De),Jt(yn,un,De),Jt(hi,Fi,De+.7),Jt(si,kn,De+.7)];B.masonry.quad(...Ss,null,[0,0],[.2,0],[.2,.2],[0,.2],ue(W,.8))}}let $t=3.2,Xt=X*.72,ce=K-nt-$t+.2;it(ce-$t,ce+$t,-Xt,Xt,0,7.5,B.masonry,W),ot(ce-$t,0,-1,2.6,5.6,.75,!1),Dt({c:q(ce,0),u:x.u,a:$t,b:Xt,eave:7.5,rise:Xt*Math.tan(Si(54)),hip:!0,mat:"slate",tint:[.48,.5,.53],wall:"stone",gable:W,oe:.35,og:.2,seed:4});let _e=mi(Ut+(Ut<K?1:-1)*(ne+3.2),K-nt+2.2,K+nt-2.2),Ne=Ft;it(_e-1.8,_e+1.8,Ne,Ne+3.6,0,3.6,B.masonry,W),Dt({c:q(_e,Ne+1.9),u:[lt,st],a:1.9,b:1.8,eave:3.6,rise:2.4,hip:!1,mat:"slate",tint:[.52,.54,.58],wall:"stone",gable:W,oe:.3,og:.3,seed:5});{let ge=(Ie,Fe,we)=>{let[Me,He]=q(_e+Ie,Fe);return Jt(Me,He,we)},Ve=[lt,0,-st];B.trim.quad(ge(-.7,Ne+3.62,0),ge(.7,Ne+3.62,0),ge(.7,Ne+3.62,2.6),ge(-.7,Ne+3.62,2.6),Ve,[0,0],[.1,0],[.1,.1],[0,.1],ft),it(_e-1.4,_e+1.4,Ne+3.6,Ne+4.4,0,.18,B.masonry,te(11576464)),it(_e-1.2,_e+1.2,Ne+3.6,Ne+4,.18,.36,B.masonry,te(12102808))}let le=Et/2,Qt=U?12:21,Pe=U?17:31;it(O-le,O+le,-le,le,0,Qt,B.masonry,W),it(O-le*.92,O+le*.92,-le*.92,le*.92,Qt,Pe,B.masonry,ue(W,.95));for(let ge of[7,14])it(O-le-.12,O+le+.12,-le-.12,le+.12,ge,ge+.3,B.masonry,te(12102808));it(O-le-.25,O+le+.25,-le-.25,le+.25,Qt-.6,Qt,B.masonry,te(11576464)),it(O-le*.92-.3,O+le*.92+.3,-le*.92-.3,le*.92+.3,Pe,Pe+.7,B.masonry,te(11576464));for(let ge of[-1,1])for(let Ve of[-1,1])it(O+ge*le-.65,O+ge*le+.65,Ve*le-.65,Ve*le+.65,0,9,B.masonry,ue(W,.9)),it(O+ge*le-.5,O+ge*le+.5,Ve*le-.5,Ve*le+.5,9,Qt-2,B.masonry,ue(W,.88));let Ue=le*.92;for(let ge=0;ge<4;ge++){let Ve=ge*Math.PI/2,Ie=Math.cos(Ve),Fe=Math.sin(Ve),we=[z*Ie-lt*Fe,0,-(H*Ie-st*Fe)];for(let He of[-.42,.42]){let de=(De,yn,un)=>{let On=O+Ie*(Ue+un)-Fe*(He*Ue+De),Un=Fe*(Ue+un)+Ie*(He*Ue+De),[si,kn]=q(On,Un);return Jt(si,kn,yn)};B.masonry.quad(de(-.8,Qt+2.7,.04),de(.8,Qt+2.7,.04),de(.8,Qt+7.6,.04),de(-.8,Qt+7.6,.04),we,[0,0],[.4,0],[.4,1],[0,1],Q),B.masonry.tri(de(-.8,Qt+7.6,.04),de(.8,Qt+7.6,.04),de(0,Qt+8.6,.04),we,[0,0],[.4,0],[.2,.3],Q),B.trim.quad(de(-.55,Qt+3,.08),de(.55,Qt+3,.08),de(.55,Qt+7.4,.08),de(-.55,Qt+7.4,.08),we,[0,0],[.1,0],[.1,.1],[0,.1],ft),B.trim.tri(de(-.55,Qt+7.4,.08),de(.55,Qt+7.4,.08),de(0,Qt+8.1,.08),we,[0,0],[.1,0],[0,.1],ft);for(let De=Qt+3.4;De<Qt+7.2;De+=.55)B.trim.quad(de(-.5,De,.14),de(.5,De,.14),de(.5,De+.12,.1),de(-.5,De+.12,.1),[we[0],.5,we[2]],[0,0],[.2,0],[.2,.05],[0,.05],te(3812900))}let Me=(He,de,De)=>{let yn=O+Ie*(le+De)-Fe*He,un=Fe*(le+De)+Ie*He,[On,Un]=q(yn,un);return Jt(On,Un,de)};B.masonry.quad(Me(-.7,8.7,.04),Me(.7,8.7,.04),Me(.7,13.2,.04),Me(-.7,13.2,.04),we,[0,0],[.3,0],[.3,1],[0,1],Q),B.trim.quad(Me(-.45,9,.08),Me(.45,9,.08),Me(.45,13,.08),Me(-.45,13,.08),we,[0,0],[.1,0],[.1,.1],[0,.1],ft);for(let He=0;He<12;He++){let de=He/12*Math.PI*2,De=(He+1)/12*Math.PI*2;B.masonry.tri(Me(0,17,.05),Me(Math.cos(de),17+Math.sin(de),.05),Me(Math.cos(De),17+Math.sin(De),.05),we,[0,0],[.1,0],[0,.1],te(15722192))}}let ze=(ge,Ve,Ie,Fe,we,Me,He,de)=>{for(let De=0;De<Me;De++){let yn=De/Me*Math.PI*2+Math.PI/Me,un=(De+1)/Me*Math.PI*2+Math.PI/Me,On=Jt(ge+Math.cos(yn)*we,Ve+Math.sin(yn)*we,Ie),Un=Jt(ge+Math.cos(un)*we,Ve+Math.sin(un)*we,Ie),si=Jt(ge,Ve,Fe),kn=Math.hypot(we,Fe-Ie),hi=2*we*Math.sin(Math.PI/Me);B[He].tri(On,Un,si,null,[0,0],[hi/2.4,0],[hi/4.8,kn/2.4],ue(de,.85),ue(de,.85),de)}};for(let ge of[-1,1])for(let Ve of[-1,1]){let[Ie,Fe]=q(O+ge*(le*.92+.05),Ve*(le*.92+.05));B.masonry.box(Ie,Fe,Pe,Pe+1.6,.45,.45,Math.atan2(H,z),te(13155238),te(13155238),1.6),ze(Ie,Fe,Pe+1.6,Pe+5.2,.5,4,"masonry",te(12628636))}let[ln,Je]=q(O,0),en=Et*(U?1:2.35);ze(ln,Je,Pe+.6,Pe+.6+en,le,8,"slate",[.5,.52,.56]);for(let ge=0;ge<4;ge++){let Ve=ge*Math.PI/2+Math.atan2(H,z),Ie=Math.cos(Ve),Fe=Math.sin(Ve),we=le*.62,Me=Pe+.6+en*.28,He=(de,De,yn)=>Jt(ln+Ie*de-Fe*De,Je+Fe*de+Ie*De,yn);B.trim.quad(He(we,-.5,Me),He(we,.5,Me),He(we,.5,Me+1.3),He(we,-.5,Me+1.3),[Ie,0,-Fe],[0,0],[.1,0],[.1,.1],[0,.1],te(1380622));for(let de of[1,-1])B.slate.quad(He(we+.3,de*.7,Me+1.2),He(we+.3,0,Me+1.9),He(we-.9,0,Me+1.9),He(we-.9,de*.7,Me+1.2),null,[0,0],[.3,0],[.3,.4],[0,.4],[.55,.56,.6])}B.trim.box(ln,Je,Pe+.6+en,Pe+2.4+en,.06,.06,0,te(2762274)),B.trim.box(ln,Je,Pe+1.6+en,Pe+1.75+en,.5,.05,Math.atan2(H,z),te(2762274));let Ei=[q(-rt-6,-X-6),q(rt+4,-X-6),q(rt+4,X+6),q(-rt-6,X+6)];return{centre:q(O,0),top:Pe+.6+en+pi,yard:Ei,ring:[q(-rt-7,-Ft-2.5),q(rt,-Ft-2.5),q(rt,Ft+4),q(-rt-7,Ft+4)]}}let Re=new Mn,Oe=[];l.add(Re);function Ge(x,U){let z={};for(let H of et){let lt=x[H];if(!lt.count)continue;let st=lt.mesh(St(H));if(H==="glow"&&(st.castShadow=!1,tn.push(st),st.visible=G.uNight.value>.02),st.userData.ranges=[],U.add(st),Oe.push(st),z[H]=st,H==="detail"){st.castShadow=!0,st.geometry.computeBoundingSphere();let rt=st.geometry.boundingSphere.center;st.userData.centre=[rt.x,rt.y,rt.z],Ce.push(st)}}for(let H of Y)H.T===x&&(H.ranges=[],et.forEach((lt,st)=>{let rt=H.end[st]-H.start[st];if(rt>0){let X={mesh:z[lt],start:H.start[st],count:rt};H.ranges.push(X),z[lt].userData.ranges.push([X.start,X.start+rt,H])}}),delete H.T,delete H.start,delete H.end);for(let H of et)x[H]=null;return z}let Ce=[],tn=[];for(let x of k.values())Ge(x,Re);b.buildings+=b.infill+(b.sheds||0);let an=Vd({half:a,phone:n,noiseTex:M,U:G,floor:f.floor??-150});l.add(an.group);let mn=Y.filter(x=>x.rings).flatMap(x=>x.rings),Jn=o.trees.filter(([x,U])=>!N.at(x,U)&&d(x,U,8)).concat(T),Xe=Hd(Jn,{phone:n,sunDir:m,bushes:A.filter(([x,U])=>d(x,U,8)),hAt:u,U:G,nearWater:(x,U)=>bo(x,U,14),wild:{list:an.trees,at:an.height},impostors:t.impostors!==!1});l.add(Xe.group),b.trees=Xe.count;let Te=Zy(o,{occ:v,houses:N,r:c,art:e,noiseTex:M,church:ke,phone:n,plots:P,hAt:u,U:G,inside:d,rings:mn,markets:Y.filter(x=>x.type==="market"||x.type==="covered"),gates:xe?.gates||[]});l.add(Te.group),b.clutter=Te.count;for(let x of[...Xe.items,...Te.items])Y.push(x),_t.set(x.id,x);Oe.push(...Te.pickables);let yi=()=>({rings:Y.filter(x=>x.rings&&!x.edit?.del).flatMap(x=>x.edit?x.rings.map(U=>U.map(z=>gr(x,z))):x.rings),trees:Y.filter(x=>x.type==="tree"&&!x.edit?.del).map(x=>{let[U,z]=x.edit?gr(x,[x.x,x.y]):[x.x,x.y];return[U,z,x.H*.6*(x.edit?.s??1)]}),blots:Y.filter(x=>x.blot&&!x.edit?.del).map(x=>{let[U,z]=x.edit?gr(x,[x.x,x.y]):[x.x,x.y];return[U,z,x.blot*(x.edit?.s??1)]})}),$e=Jy(o,{art:e,size:t.groundSize||(n?2048:4096),noiseTex:M,church:ke,half:a,plots:P,hAt:u,phone:n,U:G,...yi()});l.add($e.mesh),$e.water&&l.add($e.water);let gn=new no(Ii.sun,Ii.sunPower);gn.castShadow=!0;let Zi=t.shadowSize||(n?2048:4096);gn.shadow.mapSize.set(Zi,Zi),gn.shadow.bias=-3e-4,gn.shadow.normalBias=.25,gn.shadow.camera.near=1,gn.shadow.camera.far=1800;let Kn=new eo(9345248,6968384,.5);l.add(gn,gn.target,Kn);let ws=os(My(y,g),{repeat:!1,aniso:1});ws.mapping=Ho;let Ze=null,jn=new Ml,qs=new zi(new ht(0,1,0),0),ii=new ht;function Ji(x,U){x.updateMatrixWorld();let z=1e9,H=1e9,lt=-1e9,st=-1e9;for(let[q,at]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){jn.setFromCamera(new Kt(q,at),x);let it=jn.ray.direction,W;it.y<-.05&&jn.ray.intersectPlane(qs,ii)?W=ii.clone():W=jn.ray.origin.clone().addScaledVector(new ht(it.x,0,it.z).normalize(),900);let ot=jn.ray.origin;W.distanceTo(ot)>1100&&(W=ot.clone().add(W.sub(ot).setLength(1100))),z=Math.min(z,W.x),lt=Math.max(lt,W.x),H=Math.min(H,W.z),st=Math.max(st,W.z)}let rt=(z+lt)/2,X=(H+st)/2,Et=Math.max(40,Math.hypot(lt-z,st-H)/2)*1.1+30;if(Et=Math.min(Et,n?380:520),!U&&Ze&&Math.hypot(Ze.x-rt,Ze.z-X)<Ze.R*.22&&Et<Ze.R*1&&Et>Ze.R*.6)return!1;Et=Math.ceil(Et/20)*20;let O=2*Et/Zi,nt=q=>Math.round(q/O)*O;Ze={x:nt(rt),z:nt(X),R:Et};let K=gn.shadow.camera;return K.left=-Et,K.right=Et,K.top=Et,K.bottom=-Et,K.updateProjectionMatrix(),gn.target.position.set(Ze.x,u(Ze.x,-Ze.z),Ze.z),gn.position.copy(gn.target.position).addScaledVector(m,800),gn.target.updateMatrixWorld(),gn.updateMatrixWorld(),!0}let Ki=new Ke,ma=new Ke,yp=new Ke,_p=new Ke,Mp=new Ke;function gr(x,[U,z]){let H=x.edit||{},lt=Math.cos(H.rot||0),st=Math.sin(H.rot||0),rt=H.s??1,X=U-x.x,Et=z-x.y;return[x.x+(H.dx||0)+rt*(lt*X-st*Et),x.y+(H.dy||0)+rt*(st*X+lt*Et)]}function bp(x,U,z){let H=U.del?1e-4:U.s??1,lt=x.x+(U.dx||0),st=x.y+(U.dy||0),rt=u(lt,st)-u(x.x,x.y)+(U.lift||0);return z.makeTranslation(lt,x.z0+rt,-st),z.multiply(ma.makeRotationY(U.rot||0)).multiply(yp.makeScale(H,H,H)).multiply(_p.makeTranslation(-x.x,-x.z0,x.y)),z}function Ou(x){x.z0===void 0&&(x.z0=x.z??u(x.x,x.y));let U=x.edit||{},z=bp(x,U,Ki),H=z.elements,lt=Math.cos(U.rot||0),st=Math.sin(U.rot||0);for(let rt of x.ranges||[]){let X=rt.mesh.geometry,Et=X.attributes.position,O=X.attributes.normal,nt=rt.start*3,K=(rt.start+rt.count)*3;rt.base||(rt.base={p:Et.array.slice(nt,K),n:O.array.slice(nt,K)});let q=rt.base.p,at=rt.base.n,it=Et.array,W=O.array;for(let ot=0;ot<q.length;ot+=3){let dt=q[ot],Rt=q[ot+1],Vt=q[ot+2];it[nt+ot]=H[0]*dt+H[4]*Rt+H[8]*Vt+H[12],it[nt+ot+1]=H[1]*dt+H[5]*Rt+H[9]*Vt+H[13],it[nt+ot+2]=H[2]*dt+H[6]*Rt+H[10]*Vt+H[14];let It=at[ot],Pt=at[ot+2];W[nt+ot]=lt*It+st*Pt,W[nt+ot+1]=at[ot+1],W[nt+ot+2]=-st*It+lt*Pt}Et.addUpdateRange(nt,K-nt),Et.needsUpdate=!0,O.addUpdateRange(nt,K-nt),O.needsUpdate=!0,rt.mesh.userData.dirty=!0}if(x.inst){let[rt,X]=x.inst;x.baseM||(x.baseM=new Ke,rt.getMatrixAt(X,x.baseM)),rt.setMatrixAt(X,Mp.multiplyMatrices(z,x.baseM)),rt.instanceMatrix.needsUpdate=!0,rt.userData.dirty=!0}x.matrix&&(x.baseM||(x.baseM=x.matrix.clone()),x.matrix.multiplyMatrices(z,x.baseM),Xe.dirty())}let ql=new Mn;l.add(ql);function ku(x){let{id:U,x:z,y:H}=x;if(_t.has(U))return _t.get(U);let lt=null;if(x.from){let st=_t.get(x.from);if(!st)return null;if(st.ranges){lt={id:U,type:st.type,x:z,y:H,r:st.r,z:u(z,H),ranges:[],rings:st.rings&&st.rings.map(O=>O.map(([nt,K])=>[nt+z-st.x,K+H-st.y]))};let rt=lt.z-(st.z0??st.z),X=z-st.x,Et=H-st.y;for(let O of st.ranges){let nt=O.mesh.geometry,K=O.start*3,q=(O.start+O.count)*3,at=new je,it=(O.base?O.base.p:nt.attributes.position.array.slice(K,q)).slice();for(let ot=0;ot<it.length;ot+=3)it[ot]+=X,it[ot+1]+=rt,it[ot+2]-=Et;at.setAttribute("position",new pn(it,3)),at.setAttribute("normal",new pn((O.base?O.base.n:nt.attributes.normal.array.slice(K,q)).slice(),3)),at.setAttribute("uv",new pn(nt.attributes.uv.array.slice(O.start*2,(O.start+O.count)*2),2)),at.setAttribute("color",new pn(nt.attributes.color.array.slice(K,q),3));let W=new We(at,O.mesh.material);W.castShadow=O.mesh.castShadow,W.receiveShadow=!0,W.userData.ranges=[[0,O.count,lt]],ql.add(W),Oe.push(W),lt.ranges.push({mesh:W,start:0,count:O.count})}}else st.type==="tree"?lt=Xe.add(st.kind,z,H,st):st.inst&&(lt=Te.add(st.kind,z,H,st))}else if(Le[x.type]||x.type==="church"){let st=mt(),rt=x.rot0??0;if(x.type==="church"){let Et={c:[z,H],u:[Math.cos(rt),Math.sin(rt)],a:17,b:6.5,fill:1},O=[[-17,-6.5],[17,-6.5],[17,6.5],[-17,6.5]].map(([K,q])=>[z+Et.u[0]*K-Et.u[1]*q,H+Et.u[1]*K+Et.u[0]*q]);ut(U,"church",z,H,22,O,st);let nt=Ae(Et);lt=vt({rings:[nt.yard.concat([nt.yard[0]])]})}else{let[Et,O]=Ee(x.type,.5,.5);lt=Be(U,x.type,z,H,rt,Et,O,st)}Y.pop(),_t.delete(U),lt.T=st;let X=Y.length;Y.push(lt),Ge(st,ql),Y.length=X}else x.type==="tree"||x.type==="bush"||x.type.startsWith("tree:")?lt=Xe.add(x.type,z,H,null):lt=Te.add(x.type,z,H,null);return lt?(lt.id=U,lt.added=!0,Y.push(lt),_t.set(U,lt),lt):null}for(let x of r.added||[])ku(x);for(let[x,U]of Object.entries(r.objects||{})){let z=_t.get(x);z&&(z.edit=U,Ou(z))}let zu=()=>{for(let x of Oe)x.userData.dirty&&(x.geometry.computeBoundingSphere(),x.isInstancedMesh&&x.computeBoundingSphere(),x.userData.dirty=!1)};(Object.keys(r.objects||{}).length||(r.added||[]).length)&&(zu(),$e.repaint(yi()));let wp=(x,U)=>{let z=x.userData.ranges,H=0,lt=z.length-1;for(;H<=lt;){let st=H+lt>>1;if(U<z[st][0])lt=st-1;else if(U>=z[st][1])H=st+1;else return z[st][2]}return null};return{root:l,sun:gn,fill:Kn,sunDir:m,sky:ws,stats:b,church:ke,scene:o,objects:Y,plots:P,byId:_t,hAt:u,ground:$e,U:G,smoke:w,glows:_,area:h,wall:xe,inside:d,trees:Xe,wild:an,land:f,fog:new jr(Ii.fog,Ii.fogDensity),background:new be(Ii.fog),update(x,U=!1){Xe.lod(x);let z=n?80:100,H=G.uNight.value>.02;for(let lt of tn)lt.visible=H;for(let lt of Ce){let st=lt.userData.centre;lt.visible=Math.hypot(x.position.x-st[0],x.position.y-st[1],x.position.z-st[2])<z+Ct*.71}return Ji(x,U)},setSun(x){m.copy(x),Ze=null},materials:[Xe.material],pick(x){let U=x.intersectObjects([...Oe,...Xe.pickables()],!1);for(let X of U){let Et=X.object.userData.ranges?wp(X.object,X.faceIndex*3):X.object.userData.items?.[X.instanceId];if(Et&&!Et.edit?.del)return{object:Et,point:X.point}}let z=x.intersectObject($e.mesh,!1)[0];if(!z)return null;let H=z.point.x,lt=-z.point.z,st=null,rt=1e9;for(let X of[...o.lines,...o.waterLines||[]])if(X.i!==void 0)for(let Et=0;Et<X.p.length-1;Et++){let O=Gn(H,lt,...X.p[Et],...X.p[Et+1])-X.w/2;O<rt&&(rt=O,st=X)}return{point:z.point,line:rt<1.5?st:null}},groundAt(x){let U=x.intersectObject($e.mesh,!1)[0];return U?U.point:null},onBuilding(x,U){return N.at(x,U)===1},edit(x,U){x.edit=U,Ou(x)},add:ku,commit({ground:x=!0}={}){zu(),x&&$e.repaint(yi())},smokeNow(){return w.map(x=>{let U=x.owner&&_t.get(x.owner);if(!U||!U.edit)return x;if(U.edit.del)return null;let[z,H]=gr(U,[x.x,x.y]);return{...x,x:z,y:H,z:x.z+u(z,H)-u(x.x,x.y)}}).filter(Boolean)},wheelsNow(){return R.map(x=>{let U=x.owner&&_t.get(x.owner);if(!U||!U.edit)return x;if(U.edit.del)return null;let[z,H]=gr(U,[x.x,x.y]);return{...x,x:z,y:H,z:x.z+u(z,H)-u(x.x,x.y),ang:x.ang+(U.edit.rot||0),R:x.R*(U.edit.s??1)}}).filter(Boolean)},glowsNow(){return _.map(x=>{let U=x.owner&&_t.get(x.owner);if(!U||!U.edit)return x;if(U.edit.del)return null;let[z,H]=gr(U,[x.x,x.y]);return{...x,x:z,y:H,z:x.z+u(z,H)-u(x.x,x.y)}}).filter(Boolean)}}}function Wd(i,t){let e=i.length-1,n=gi(i)>0?1:-1,s=[],r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[1]-o[1])/l*n,-(a[0]-o[0])/l*n]};for(let o=0;o<e;o++){let a=i[(o-1+e)%e],l=i[o],c=i[o+1],h=r(a,l),f=r(l,c),u=1+h[0]*f[0]+h[1]*f[1],d=t/Math.max(u,.3);s.push([l[0]+(h[0]+f[0])*d,l[1]+(h[1]+f[1])*d])}return s.push(s[0]),s}function sa(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function Xd(i){let t=i.slice(0,-1),e=Math.abs(gi(i)),n=rs(t,e);if(!n)return[];if(n.fill>.9||e<40)return[{c:n.c,u:n.u,a:n.a,b:n.b}];let[s,r]=n.u,o=-r,a=s,l=.5,c=Math.ceil(2*n.a/l),h=Math.ceil(2*n.b/l),f=t.map(([y,g])=>[(y-n.c[0])*s+(g-n.c[1])*r,(y-n.c[0])*o+(g-n.c[1])*a]),u=new Uint8Array(c*h);for(let y=0;y<h;y++){let g=-n.b+(y+.5)*l,m=[];for(let b=0;b<f.length;b++){let M=f[b],v=f[(b+1)%f.length];M[1]>g!=v[1]>g&&m.push(M[0]+(g-M[1])/(v[1]-M[1])*(v[0]-M[0]))}m.sort((b,M)=>b-M);for(let b=0;b+1<m.length;b+=2)for(let M=Math.max(0,Math.ceil((m[b]+n.a)/l-.5));M<Math.min(c,Math.floor((m[b+1]+n.a)/l+.5));M++)u[y*c+M]=1}let d=[],p=new Int32Array(c);for(let y=0;y<5;y++){let g=null;p.fill(0);for(let T=0;T<h;T++){for(let P=0;P<c;P++)p[P]=u[T*c+P]?p[P]+1:0;let A=[];for(let P=0;P<=c;P++){let w=P<c?p[P]:0,_=P;for(;A.length&&A[A.length-1][1]>=w;){let[R,$]=A.pop(),F=$*(P-R);$>0&&(!g||F>g.area)&&(g={area:F,i0:R,i1:P,j0:T-$+1,j1:T+1}),_=R}A.push([_,w])}}if(!g)break;let m=(g.i1-g.i0)*l,b=(g.j1-g.j0)*l;if(Math.min(m,b)<2.6||m*b<14)break;for(let T=g.j0;T<g.j1;T++)for(let A=g.i0;A<g.i1;A++)u[T*c+A]=0;let M=-n.a+(g.i0+g.i1)/2*l,v=-n.b+(g.j0+g.j1)/2*l,N=[n.c[0]+s*M+o*v,n.c[1]+r*M+a*v];d.push(m>=b?{c:N,u:[s,r],a:m/2,b:b/2}:{c:N,u:[o,a],a:b/2,b:m/2})}return d}function rn(i,t){let e=i.getAttribute("position").count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t[0],n[s*3+1]=t[1],n[s*3+2]=t[2];return i.setAttribute("color",new pn(n,3)),i.index?i.toNonIndexed():i}function Ey(){let i=new Pn(.32,.32,.92,12,4),t=i.getAttribute("position"),e=t.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){let r=t.getY(s),o=1+.12*Math.cos(r/.46*Math.PI*.5);t.setX(s,t.getX(s)*o),t.setZ(s,t.getZ(s)*o);let a=Math.abs(Math.abs(r)-.3)<.05||Math.abs(r)>.44?.45:1;n[s*3]=n[s*3+1]=n[s*3+2]=a}return i.translate(0,.46,0),i.computeVertexNormals(),i.setAttribute("color",new pn(n,3)),i.toNonIndexed()}function Ty(){let i=[],t=new Cn(2.3,.18,1.25);t.translate(0,.72,0),i.push(rn(t,[1,1,1]));for(let s of[-.6,.6]){let r=new Cn(2.3,.4,.07);r.translate(0,.98,s),i.push(rn(r,[.9,.9,.9]))}for(let s of[-1.12,1.12]){let r=new Cn(.07,.4,1.25);r.translate(s,.98,0),i.push(rn(r,[.9,.9,.9]))}for(let s of[-.72,.72]){let r=new Pn(.55,.55,.09,14);r.rotateX(Math.PI/2),r.translate(.15,.55,s),i.push(rn(r,[.5,.45,.4]))}for(let s of[-.35,.35]){let r=new Cn(1.9,.08,.08);r.rotateZ(.28),r.translate(2,.42,s),i.push(rn(r,[.8,.8,.8]))}let e=new Cn(1.4,.4,.9);e.translate(-.2,1,0),i.push(rn(e,[1.3,1.15,.8]));let n=Xn(i);return n.computeVertexNormals(),n}function Ay(){let i=[],t=[[4,0],[3,1],[2,2]];for(let[e,n]of t)for(let s=0;s<e;s++){let r=new Pn(.13,.13,1.6,7);r.rotateX(Math.PI/2),r.translate((s-(e-1)/2)*.27,.13+n*.23,0),i.push(rn(r,[.85+s%2*.15,.8,.72]))}return Xn(i)}function qd(i){let t=new or(.5,0),e=t.getAttribute("position"),n=sn(i);for(let r=0;r<e.count;r++){let o=.75+n()*.4;e.setXYZ(r,e.getX(r)*o,e.getY(r)*o*.6,e.getZ(r)*o)}let s=ea(t,.001);return s.computeVertexNormals(),rn(s.toNonIndexed(),[1,1,1])}function Ry(){return rn(new Cn(.8,.7,.8).translate(0,.35,0),[1,1,1])}function Cy(){let i=new Hs(.32,8,6);return i.scale(1,.75,.8),i.translate(0,.22,0),rn(i,[1.5,1.35,1.05])}function Py(i){let t=sn(i),e=[],n=[];for(let o=0;o<9;o++){let a=t()*6.28,l=t()*.12,c=Math.cos(a)*l,h=Math.sin(a)*l,f=.25+t()*.35,u=.025+t()*.02,d=.1+t()*.18,p=a+(t()-.5),y=c+Math.cos(p)*d,g=h+Math.sin(p)*d,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,y,f,g);let M=.75+t()*.5;n.push(.35,.35,.3,.35,.35,.3,M,M,M*.9)}let s=new je;s.setAttribute("position",new Se(e,3)),s.setAttribute("color",new Se(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function Iy(){let i=[],t=new Cn(.11,1.05,.11);t.translate(-1.25,.52,0),i.push(rn(t,[.8,.8,.8]));for(let[e,n]of[[.42,.02],[.82,-.03]]){let s=new Cn(2.55,.07,.05);s.rotateZ(n),s.translate(0,e,0),i.push(rn(s,[1,1,1]))}return Xn(i)}function Dy(){let i=[];for(let t=0;t<5;t++){let e=new Pn(.03,.035,.9,4);e.translate(-1+t*.5,.45,0),i.push(rn(e.toNonIndexed(),[.7,.7,.7]))}for(let t=0;t<6;t++){let e=new Cn(2,.09,.07);e.translate(0,.12+t*.13,t%2?.02:-.02),i.push(rn(e,[.95-t%2*.12,.92,.85]))}return Xn(i)}function Ly(){let i=new Hs(1.3,10,7,0,Math.PI*2,0,Math.PI*.62);i.scale(1,1.25,1);let t=i.attributes.position;for(let n=0;n<t.count;n++){let s=1+Math.sin(t.getX(n)*7+t.getY(n)*5)*.04;t.setXYZ(n,t.getX(n)*s,t.getY(n),t.getZ(n)*s)}i.translate(0,-.35,0),i.computeVertexNormals();let e=[];for(let n=0;n<t.count;n++){let s=t.getY(n),r=.55+.45*Math.min(1,Math.max(0,(s+.35)/1.6)),o=.9+.2*Math.sin(t.getX(n)*13+t.getZ(n)*11);e.push(.95*r*o,.8*r*o,.52*r*o)}return i.setAttribute("color",new Se(e,3)),i.index?i.toNonIndexed():i}function Uy(){let i=[],t=new Cn(2,.5,.7);t.translate(0,.35,0),i.push(rn(t,[.9,.9,.9]));let e=new Cn(1.85,.05,.55);return e.translate(0,.58,0),i.push(rn(e,[.18,.2,.2])),Xn(i)}function vn(i,t,e,n,s,r,o,a=0,l=0){let c=new Cn(i,t,e);return a&&c.rotateX(a),l&&c.rotateZ(l),c.translate(n,s,r),rn(c,o)}function Ny(){let i=[],t=Math.atan2(.9,3.8);for(let e of[-.22,.22])i.push(vn(.06,3.9,.06,e,1.95,.5,[.9,.85,.75],t));for(let e=0;e<11;e++){let n=.3+e*.33;i.push(vn(.5,.04,.04,0,n,.95-n/3.9*.9,[.8,.75,.66]))}return Xn(i)}function Fy(){return Xn([vn(1.6,.07,.34,0,.45,.35,[1,.95,.85]),vn(.08,.45,.3,-.65,.22,.35,[.8,.75,.68]),vn(.08,.45,.3,.65,.22,.35,[.8,.75,.68])])}function By(i){let t=sn(i),e=[],n=[],s=[];for(let o=0;o<52;o++){let a=Math.pow(t(),1.3)*4.4,l=(t()-.5)*(2.4-a*.35),c=.16+t()*.2,h=.05+t()*.12,f=t()*6.3,u=.4+t()*.45;for(let d=0;d<3;d++){let p=f+d*2.09+(t()-.5)*.9,y=c*(.6+t()*.7);n.push(l+Math.cos(p)*y,a+.15+Math.sin(p)*y,h+(t()-.5)*.08),s.push(.06*u,.095*u,.035*u)}}let r=new je;return r.setAttribute("position",new Se(n,3)),r.setAttribute("color",new Se(s,3)),r.setAttribute("uv",new Se(new Array(n.length/3*2).fill(.5),2)),r.computeVertexNormals(),r}function Oy(i){let t=sn(i),e=[],n=[];for(let o=0;o<16;o++){let a=t()*6.28,l=t()*.35,c=Math.cos(a)*l,h=Math.sin(a)*l,f=.9+t()*.9,u=.02+t()*.015,d=a+(t()-.5),p=.08+t()*.25,y=c+Math.cos(d)*p,g=h+Math.sin(d)*p,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,y,f,g);let M=.7+t()*.4,v=t()<.3;if(n.push(.3,.32,.22,.3,.32,.22,v?.9*M:.55*M,v?.75*M:.62*M,v?.45*M:.32*M),o%5===0){let N=f*.82,T=f*.97,A=.035;for(let[P,w]of[[A,0],[0,A]])e.push(y*.85-P,N,g*.85-w,y*.85+P,N,g*.85+w,y*.9,T,g*.9),n.push(.22,.14,.08,.22,.14,.08,.26,.17,.1)}}let s=new je;s.setAttribute("position",new Se(e,3)),s.setAttribute("color",new Se(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function ky(){let i=new Cn(2.4,1.6,1.2);i.translate(0,.8,0);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.getY(r)>1&&s.getZ(r)>0&&s.setZ(r,s.getZ(r)-.7)}i.computeVertexNormals();let t=new Pn(.55,.55,.3,12);t.rotateX(Math.PI/2-.35),t.translate(0,.95,.42);let e=new zs(.2,10);e.rotateX(-.35),e.translate(0,.98,.6);let n=new zs(.07,8);return n.rotateX(-.35),n.translate(0,.98,.61),Xn([rn(i.toNonIndexed(),[.32,.36,.18]),rn(t.toNonIndexed(),[.9,.75,.45]),rn(e.toNonIndexed(),[1.3,1.3,1.25]),rn(n.toNonIndexed(),[.08,.06,.05])])}function zy(){let i=[vn(1.3,.8,1,0,.75,0,[1,.92,.8]),vn(1.5,.06,1.25,0,1.25,0,[.7,.6,.5],.25),vn(.3,.04,1,.55,.2,.75,[.85,.8,.7],-.45)];for(let[t,e]of[[-.55,-.4],[.55,-.4],[-.55,.4],[.55,.4]])i.push(vn(.07,.4,.07,t,.18,e,[.7,.65,.58]));return Xn(i)}function Hy(){let i=[];for(let t=0;t<5;t++){i.push(vn(3.4,.12,.42,0,.06,-1.1+t*.55,[.42,.3,.2]));for(let e=0;e<8;e++){let n=new Hs(.17,5,3);n.scale(1,.7,1),n.translate(-1.5+e*.43,.2,-1.1+t*.55),i.push(rn(n,t%2?[.38,.55,.2]:[.3,.46,.22]))}}return Xn(i)}function Vy(){let i=[vn(.08,2.2,.08,-2.4,1.1,0,[.7,.62,.52]),vn(.08,2.2,.08,2.4,1.1,0,[.7,.62,.52]),vn(4.8,.015,.015,0,2.05,0,[.5,.48,.45])],t=[[1.6,1.55,1.45],[1.5,1.4,1.2],[1.2,.5,.4],[1.45,1.45,1.5],[.6,.7,1.1]];for(let e=0;e<5;e++){let n=.5+e%3*.2,s=.6+e%2*.35,r=new li(n,s);r.translate(-1.8+e*.9,2.04-s/2,0),i.push(rn(r,t[e]))}return Xn(i)}function Gy(){let i=[];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,n=new Qr(.17,0);n.scale(1.2,.7,1),n.translate(Math.cos(e)*.62,.08,Math.sin(e)*.62),i.push(rn(n,[.26+t%3*.04,.24,.22]))}for(let t=0;t<3;t++){let e=new Pn(.06,.07,.9,5);e.rotateZ(Math.PI/2-.25),e.rotateY(t/3*Math.PI*2),e.translate(0,.16,0),i.push(rn(e,[.12,.09,.07]))}i.push(rn(new Pn(.4,.45,.05,8).translate(0,.03,0),[.08,.06,.05]));for(let t=0;t<3;t++){let e=t/3*Math.PI*2+.5,n=new Pn(.025,.03,1.5,4);n.rotateX(.32),n.translate(0,.72,.24),n.rotateY(e),i.push(rn(n,[.42,.34,.26]))}return i.push(rn(new Pn(.2,.15,.24,8).translate(0,.6,0),[.16,.15,.15])),Xn(i.map(t=>t.index?t.toNonIndexed():t).map(t=>(t.deleteAttribute("uv"),t)))}function Wy(){let i=[];for(let e=0;e<3;e++){let n=e/3*Math.PI*2,s=new Pn(.025,.03,.95,4);s.rotateZ(.18),s.translate(.18,.47,0),s.rotateY(n),i.push(rn(s,[.14,.13,.13]))}let t=new Pn(.36,.2,.26,10,1,!0);return t.translate(0,1,0),i.push(rn(t,[.16,.14,.13])),i.push(rn(new Pn(.33,.33,.04,10).translate(0,1.08,0),[.35,.12,.05])),Xn(i.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute("uv"),e)))}function Xy(){let i=[];for(let[n,s]of[[-1.2,-.8],[1.2,-.8],[-1.2,.8],[1.2,.8]])i.push(vn(.08,s<0?2.5:2.1,.08,n,(s<0?2.5:2.1)/2,s,[.5,.42,.34]));let t=[[1,.93,.78],[.78,.36,.26]];for(let n=0;n<6;n++){let s=new li(.44,1.9);s.rotateX(-Math.PI/2+.21),s.translate(-1.1+n*.44,2.33,0),i.push(rn(s,t[n%2]))}i.push(vn(2.4,.06,1,0,.85,.25,[.75,.62,.48]));for(let n of[-1,1])i.push(vn(.06,.85,.9,n,.42,.25,[.45,.38,.3]));let e=[[.9,.55,.25],[.55,.62,.3],[.95,.85,.6],[.7,.32,.22],[.6,.5,.35]];for(let n=0;n<7;n++){let s=new Pn(.15,.12,.14+n%3*.05,6);s.translate(-.95+n*.32,.95,.15+n%2*.25),i.push(rn(s,e[n%5]))}return i.push(vn(.5,.35,.4,-.6,.17,.9,[.85,.75,.58]),vn(.4,.3,.4,.7,.15,.95,[.8,.72,.55])),Xn(i.map(n=>n.index?n.toNonIndexed():n).map(n=>(n.getAttribute("uv")&&n.deleteAttribute("uv"),n)))}function qy(){return Xn([vn(.06,.06,1,0,3.3,.5,[.35,.3,.26]),vn(.04,.5,.04,0,3.05,.95,[.35,.3,.26]),vn(.05,.55,.75,0,2.6,.75,[1.1,.9,.6])])}function Yy(){return Xn([vn(.12,1.1,.12,-.9,.55,0,[.8,.72,.62]),vn(.12,1.1,.12,.9,.55,0,[.8,.72,.62]),vn(2,.09,.09,0,1,0,[.9,.82,.7])])}function $y(){let i=[];for(let t=0;t<3;t++)i.push(vn(3.2,.06,.28,(t-1)*.05,.05,(t-1)*.31,[.95-t*.07,.85,.72]));return i.push(vn(.2,.08,1,-1.3,.02,0,[.6,.55,.48]),vn(.2,.08,1,1.3,.02,0,[.6,.55,.48])),Xn(i)}function Zy(i,{occ:t,houses:e,r:n,art:s,noiseTex:r,church:o,phone:a,plots:l=[],hAt:c,U:h,inside:f,rings:u,markets:d=[],gates:p=[]}){let y=s.wood?os(s.wood):null,g=hr(new cn({map:y,vertexColors:!0,roughness:.9}),r,{key:"prop",U:h}),m=hr(new cn({vertexColors:!0,roughness:.95}),r,{key:"rock",U:h}),b=xo(new cn({vertexColors:!0,roughness:1,side:dn,color:9083472}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); transformed.xz += vec2(sin(uTime * 1.7 + ip.x * 0.3), cos(uTime * 1.3 + ip.z * 0.3)) * 0.05 * uWind * position.y; }"},"tuft"),M={barrel:{geo:Ey(),mat:g,list:[],pal:[10516560,9071176,11569760],blot:.7},crate:{geo:Ry(),mat:g,list:[],pal:[13149304,11045476,14203018],blot:.7},cart:{geo:Ty(),mat:g,list:[],pal:[10123864,8808522],blot:1.8},woodpile:{geo:Ay(),mat:g,list:[],pal:[12095592,10517076],blot:1.1},fence:{geo:Iy(),mat:g,list:[],pal:[9075300,10126440,8022614],blot:.8},wattle:{geo:Dy(),mat:g,list:[],pal:[10126432,9074262],blot:.6},sack:{geo:Cy(),mat:m,list:[],pal:[12101768,11049080,13154456],blot:.5},rock:{geo:qd(3),mat:m,list:[],pal:[9077880,10261640,7104094,11577496],blot:.6},haystack:{geo:Ly(),mat:m,list:[],pal:[10521184,9337944,8154188],blot:1.6},trough:{geo:Uy(),mat:g,list:[],pal:[9075300,8022614],blot:1},pebble:{geo:qd(7),mat:m,list:[],pal:[9077364,8024678,10130050,6972506],small:!0},ladder:{geo:Ny(),mat:g,list:[],pal:[10123864,9071176],blot:.5},bench:{geo:Fy(),mat:g,list:[],pal:[10123864,9071176,10518624],blot:.6},coop:{geo:zy(),mat:g,list:[],pal:[10520680,9073752],blot:.9},veg:{geo:Hy(),mat:m,list:[],pal:[16777215,15790304],blot:0},washing:{geo:Vy(),mat:m,list:[],pal:[16777215,16052198],blot:.3},hitch:{geo:Yy(),mat:g,list:[],pal:[9075300,8022614],blot:.5},walkway:{geo:$y(),mat:g,list:[],pal:[10126440,9073752,10521712],blot:0},ivy:{geo:By(3),mat:m,list:[],pal:[16777215,15266016,14213320],small:!0,noShadow:!0},sign:{geo:qy(),mat:g,list:[],pal:[11567168,9067066,6978186,10107434],small:!0},tuft:{geo:Py(5),mat:b,list:[],pal:[8029256,6978112,9079376,5925432,8419912],small:!0,noShadow:!0},reed:{geo:Oy(9),mat:b,list:[],pal:[10132080,9079392,11051128],small:!0,noShadow:!0},butts:{geo:ky(),mat:m,list:[],pal:[16777215,15789280],blot:1.4},fire:{geo:Gy(),mat:m,list:[],pal:[16777215,15261912],blot:.9},brazier:{geo:Wy(),mat:m,list:[],pal:[16777215],blot:.4},stall:{geo:Xy(),mat:m,list:[],pal:[16777215,15266047,16773336,14745568],blot:1.8}};M.washing.mat=xo(new cn({vertexColors:!0,roughness:.95,side:dn}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); float hang = abs(position.x) < 2.2 ? max(0.0, 2.04 - position.y) : 0.0; float w = sin(uTime * 2.3 + ip.x * 0.7 + position.x * 1.7) * 0.6 + sin(uTime * 4.1 + position.x * 3.1) * 0.25 + 0.5; transformed.z += hang * w * 0.32 * min(uWind, 2.5); transformed.y += hang * abs(w) * 0.06 * min(uWind, 2.5); }"},"wash");let v=(D,j,E=.6)=>f(D,j,6)&&!t.at(D,j)&&!t.at(D+E,j)&&!t.at(D-E,j)&&!t.at(D,j+E)&&!t.at(D,j-E),N=new ni(i.half);for(let D of u)N.stroke(D,9,!0);let T=(D,j,E,Z,tt=1,et=0)=>{M[D].list.push([j,E,Z,tt,et])},A=a?.65:1;for(let D of i.lines){if(D.k==="trail"&&n()<.5)continue;let j=n()*8;for(let E=0;E<D.p.length-1;E++){let[Z,tt]=D.p[E],[et,St]=D.p[E+1],Ct=Math.hypot(et-Z,St-tt),k=(et-Z)/Ct,Y=(St-tt)/Ct,_t=Math.atan2(Y,k);for(let V=j;V<Ct;V+=5+n()*9){if(n()>A)continue;let mt=n()<.5?1:-1,xt=D.w/2+1.2+n()*2.2,B=Z+k*V-Y*mt*xt,bt=tt+Y*V+k*mt*xt;if(!v(B,bt,.9))continue;let ut=N.at(B,bt),vt=n();if(!ut){vt<.25?T("rock",B,bt,n()*6.3,.5+n()*.7):vt<.36?T("fence",B,bt,_t+(n()-.5)*.2):vt<.42&&T("haystack",B,bt,n()*6.3,.8+n()*.4);continue}if(vt<.06&&D.k!=="trail")T("cart",B,bt,_t+(n()<.5?0:Math.PI)+(n()-.5)*.4);else if(vt<.3){let I=1+Math.floor(n()*4);for(let kt=0;kt<I;kt++)T("barrel",B+(n()-.5)*1.6,bt+(n()-.5)*1.6,n()*6.3,.9+n()*.25)}else if(vt<.5){let I=1+Math.floor(n()*3);for(let kt=0;kt<I;kt++){let Tt=B+(n()-.5)*1.8,qt=bt+(n()-.5)*1.8,Ht=_t+(n()-.5)*.6;T("crate",Tt,qt,Ht,.85+n()*.35),n()<.35&&T("crate",Tt,qt,Ht+(n()-.5)*.5,.75,.7)}}else if(vt<.62)T("woodpile",B,bt,_t+(n()-.5)*.3,.9+n()*.3);else if(vt<.72){let I=2+Math.floor(n()*4);for(let kt=0;kt<I;kt++)T("sack",B+(n()-.5)*1.4,bt+(n()-.5)*1.4,n()*6.3,.9+n()*.3)}else vt<.78?T("trough",B,bt,_t+(n()-.5)*.2):vt<.92?T("fence",B,bt,_t+(n()-.5)*.15):T("rock",B,bt,n()*6.3,.6+n()*.6)}j=0}}for(let{c:[D,j],u:[E,Z],a:tt,b:et}of l){let St=Math.atan2(Z,E),Ct=Math.floor(n()*4);[[tt,et,0],[et,tt,Math.PI/2],[tt,et,Math.PI],[et,tt,-Math.PI/2]].forEach(([k,Y,_t],V)=>{let mt=Math.cos(St+_t),xt=Math.sin(St+_t),B=-xt,bt=mt;for(let ut=-k+1;ut<=k-1+.001;ut+=2)V===Ct&&Math.abs(ut)<1.1||T("wattle",D+mt*ut-B*Y,j+xt*ut-bt*Y,St+_t+(n()-.5)*.05)})}{let D=sn(91);for(let j of[...i.pools||[],...i.water||[]]){let E=j[0];for(let Z=0;Z<E.length-1;Z++){let[tt,et]=E[Z],[St,Ct]=E[Z+1],k=Math.hypot(St-tt,Ct-et);for(let Y=D()*1.5;Y<k;Y+=.9+D()*1.6){if(D()<.25)continue;let _t=Y/k,V=(D()-.3)*1.2,mt=-(Ct-et)/k,xt=(St-tt)/k,B=tt+(St-tt)*_t+mt*V,bt=et+(Ct-et)*_t+xt*V;f(B,bt,6)&&!e.at(B,bt)&&T("reed",B,bt,D()*6.3,.8+D()*.6)}}}for(let j of i.lawns){if(j.k!=="pitch")continue;let E=j.p[0].slice(0,-1),Z=Math.abs(gi(j.p[0])),tt=Z>300?rs(E,Z):null;if(!tt||!f(tt.c[0],tt.c[1],10))continue;let[et,St]=tt.u,Ct=mi(Math.floor(tt.b/6),1,4);for(let k=0;k<Ct;k++){let Y=(k-(Ct-1)/2)*6,_t=tt.c[0]+et*(tt.a-3)-St*Y,V=tt.c[1]+St*(tt.a-3)+et*Y;e.at(_t,V)||T("butts",_t,V,Math.atan2(-St,-et)+Math.PI/2,1)}}}{let D=sn(77),j=new ni(i.half);for(let E of i.lines)(E.k==="main"||E.k==="road")&&j.stroke(E.p,E.w/2+6);for(let E of u){let Z=E.length-1;if(Z<3)continue;let tt=0;for(let Ct=0;Ct<Z;Ct++)tt+=E[Ct][0]*E[Ct+1][1]-E[Ct+1][0]*E[Ct][1];if(Math.abs(tt/2)>700||Math.abs(tt/2)<25)continue;let et=tt>0?1:-1,St=D()<.3;for(let Ct=0;Ct<Z;Ct++){let[k,Y]=E[Ct],[_t,V]=E[Ct+1],mt=Math.hypot(_t-k,V-Y);if(mt<3)continue;let xt=(_t-k)/mt,B=(V-Y)/mt,bt=B*et,ut=-xt*et,vt=Math.atan2(ut,bt)+Math.PI/2;for(let I=.9+D()*1.5;I<mt-.8;I+=2.2+D()*2.5){let kt=k+xt*I+bt*.05,Tt=Y+B*I+ut*.05,qt=kt+bt*.8,Ht=Tt+ut*.8;if(e.at(qt,Ht)||!f(qt,Ht,4))continue;let wt=D();St&&wt<.4?T("ivy",kt,Tt,vt,.8+D()*.6):wt<.07?T("ladder",kt,Tt,vt,1):wt<.17?T("bench",kt,Tt,vt,1):wt<.27?T("barrel",kt+bt*.4,Tt+ut*.4,D()*6.3,.95):wt<.36&&j.at(qt,Ht)&&T("sign",kt,Tt,vt,1)}}}for(let E=0;E<(a?900:2200);E++){let Z=(D()-.5)*2*i.half,tt=(D()-.5)*2*i.half;if(!N.at(Z,tt)||!v(Z,tt,2.2))continue;let et=D(),St=D()*6.3;et<.035&&v(Z,tt,3)?T("fire",Z,tt,St,.9+D()*.2):et<.25?T("coop",Z,tt,St,.9+D()*.2):et<.6?T("veg",Z,tt,St,.8+D()*.4):et<.85?T("washing",Z,tt,St,.9+D()*.2):T("hitch",Z,tt,St,1)}for(let E of i.lines)if(E.k!=="trail")for(let Z=1;Z<E.p.length;Z++){let[tt,et]=E.p[Z-1],[St,Ct]=E.p[Z],k=Math.hypot(St-tt,Ct-et),Y=(St-tt)/k,_t=(Ct-et)/k;for(let V=D()*20;V<k;V+=18+D()*30){let mt=D()<.5?1:-1,xt=E.w/2-.6,B=tt+Y*V-_t*mt*xt,bt=et+_t*V+Y*mt*xt;N.at(B,bt)&&!e.at(B,bt)&&T("walkway",B,bt,Math.atan2(_t,Y)+(D()-.5)*.15,1)}}}for(let D of i.lines)for(let j=0;j<D.p.length-1;j++){let[E,Z]=D.p[j],[tt,et]=D.p[j+1],St=Math.hypot(tt-E,et-Z),Ct=(tt-E)/St,k=(et-Z)/St;for(let Y=n()*2;Y<St;Y+=(a?2.6:1.5)+n()*2){let _t=(n()-.5)*(D.w+4),V=E+Ct*Y-k*_t,mt=Z+k*Y+Ct*_t;e.at(V,mt)||!f(V,mt,6)||o&&sa(o.yard,V,mt)||T("pebble",V,mt,n()*6.3,.22+n()*.4)}for(let Y=n()*3;Y<St;Y+=(a?2.2:1.1)+n()*1.5){let _t=n()<.5?1:-1,V=D.w/2+.2+n()*1.8,mt=E+Ct*Y-k*_t*V,xt=Z+k*Y+Ct*_t*V;if(t.at(mt,xt)||!f(mt,xt,6))continue;let B=1+Math.floor(n()*3);for(let bt=0;bt<B;bt++)T("tuft",mt+(n()-.5)*.8,xt+(n()-.5)*.8,n()*6.3,.7+n()*.8)}}{let D=sn(91),j=a?3500:9e3;for(let E=0;E<j;E++){let Z=(D()-.5)*2*i.half,tt=(D()-.5)*2*i.half;if(!N.at(Z,tt)||t.at(Z,tt)||!f(Z,tt,6))continue;let et=D();et<.4?T("pebble",Z,tt,D()*6.3,.25+D()*.45):et<.75?T("tuft",Z,tt,D()*6.3,.7+D()*.9):et<.84?T("rock",Z,tt,D()*6.3,.4+D()*.5):et<.9?T("barrel",Z,tt,D()*6.3,.9+D()*.2):et<.95?T("crate",Z,tt,D()*6.3,.8+D()*.3):et<.98?T("sack",Z,tt,D()*6.3,1):T("haystack",Z,tt,D()*6.3,.7+D()*.3)}}let P=new Mn,w=new Rn,_=new be,R=[],$=[],F=0;for(let D of d){let[j,E]=[D.x,D.y],Z=(D.r||8)+2.5,tt=0;for(let et=0;et<40&&tt<(a?4:7);et++){let St=et*2.399%(Math.PI*2),Ct=Z+et%3*2.2,k=j+Math.cos(St)*Ct,Y=E+Math.sin(St)*Ct;if(v(k,Y,1.9)&&(T("stall",k,Y,Math.atan2(E-Y,j-k)+Math.PI/2,1),t.fill([[[k-1.6,Y-1.6],[k+1.6,Y-1.6],[k+1.6,Y+1.6],[k-1.6,Y+1.6]]]),tt++,tt%3===1)){let _t=k+Math.cos(St+.5)*2.4,V=Y+Math.sin(St+.5)*2.4;v(_t,V,.6)&&T("brazier",_t,V,0,1)}}}for(let D of p)for(let j of[-1,1]){let E=D.x+j*(D.w/2+2.2),Z=D.y+3;v(E,Z,.5)&&T("brazier",E,Z,0,1)}let J={};for(let[D,j]of Object.entries(M)){let E=j.small?0:48;if(!j.list.length&&!E)continue;let Z=new fi(j.geo,j.mat,j.list.length+E);Z.userData.items=[],j.list.forEach(([tt,et,St,Ct,k],Y)=>{let _t=c(tt,et);if(w.position.set(tt,_t+k-.03,-et),w.rotation.set(D==="rock"||D==="pebble"?n()*.5:0,St,0),w.scale.setScalar(Ct),w.updateMatrix(),Z.setMatrixAt(Y,w.matrix),Z.setColorAt(Y,_.setHex(j.pal[Math.floor(n()*j.pal.length)]).multiplyScalar(.85+n()*.3)),!j.small){let V={id:`p${D}${Y}`,type:"prop",kind:D,x:tt,y:et,z:_t,r:(j.blot||.6)*Ct*1.3,blot:k?0:j.blot*Ct,inst:[Z,Y]};R.push(V),Z.userData.items[Y]=V}}),Z.count=j.list.length,Z.instanceColor||Z.setColorAt(0,_.set(1,1,1)),Z.castShadow=!j.noShadow&&D!=="pebble",Z.receiveShadow=!0,Z.computeBoundingSphere(),P.add(Z),J[D]=Z,j.small||$.push(Z),F+=j.list.length}let G=0;return{group:P,count:F,items:R,pickables:$,add(D,j,E,Z){let tt=Z?Z.kind:D,et=J[tt];if(!et||et.count>=et.instanceMatrix.count)return null;let St=et.count++,Ct=c(j,E);if(Z){let Y=new Ke;Z.inst[0].getMatrixAt(Z.inst[1],Y),Y.elements[12]=j,Y.elements[13]=Ct-.03,Y.elements[14]=-E,et.setMatrixAt(St,Y),Z.inst[0].getColorAt(Z.inst[1],_)}else w.position.set(j,Ct-.03,-E),w.rotation.set(0,n()*6.3,0),w.scale.setScalar(1),w.updateMatrix(),et.setMatrixAt(St,w.matrix),_.setHex(M[tt].pal[0]);et.setColorAt(St,_),et.instanceMatrix.needsUpdate=!0,et.instanceColor.needsUpdate=!0,et.userData.dirty=!0;let k={id:`pa${G++}`,type:"prop",kind:tt,x:j,y:E,z:Ct,r:M[tt].blot*1.3,blot:M[tt].blot,inst:[et,St]};return et.userData.items[St]=k,R.push(k),k}}}function Jy(i,{art:t,size:e,noiseTex:n,church:s,half:r,plots:o=[],hAt:a,phone:l,U:c,rings:h,trees:f,blots:u}){let d=e,p=d/(2*r),y=wt=>(wt+r)*p,g=wt=>(r-wt)*p,m=Ms(d),b=m.getContext("2d"),M=Ms(d),v=M.getContext("2d"),N=Math.min(d,2048),T=N/(2*r),A=Ms(N),P=A.getContext("2d"),w=wt=>(wt+r)*T,_=wt=>(r-wt)*T,R=(wt,Gt,C=y,S=g)=>{wt.beginPath();for(let ft of Gt)for(let Q of ft)Q.forEach(([gt,ct],At)=>At?wt.lineTo(C(gt),S(ct)):wt.moveTo(C(gt),S(ct))),wt.closePath()},$=(wt,Gt)=>{wt.beginPath(),Gt.forEach(([C,S],ft)=>ft?wt.lineTo(y(C),g(S)):wt.moveTo(y(C),g(S)))},F=(wt,Gt)=>{let C=Math.ceil(d/wt),S=Ms(C),ft=S.getContext("2d");ft.lineCap=ft.lineJoin="round",ft.scale(1/wt,1/wt),Gt(ft),v.imageSmoothingEnabled=!0,v.drawImage(S,0,0,d,d)},J=wt=>{v.globalCompositeOperation="multiply",v.fillStyle=wt,v.fillRect(0,0,d,d),v.globalCompositeOperation="source-over",b.globalCompositeOperation="lighter",b.drawImage(M,0,0),b.globalCompositeOperation="source-over",v.fillStyle="#000",v.fillRect(0,0,d,d)},G=i.lines.filter(wt=>wt.k!=="trail"),D=i.lines.filter(wt=>wt.k==="trail"),j=i.waterLines||[],E=(wt,Gt,C,S)=>{let ft=sn(S),Q=[],gt=0;for(let ct=0;ct<wt.length;ct++){let At=wt[Math.max(0,ct-1)],Dt=wt[Math.min(wt.length-1,ct+1)],Wt=Math.hypot(Dt[0]-At[0],Dt[1]-At[1])||1,ee=-(Dt[1]-At[1])/Wt,zt=(Dt[0]-At[0])/Wt;ct&&(gt+=Math.hypot(wt[ct][0]-wt[ct-1][0],wt[ct][1]-wt[ct-1][1]));let se=Gt+Math.sin(gt/9+S)*C+(ft()-.5)*C*.5;Q.push([wt[ct][0]+ee*se,wt[ct][1]+zt*se])}return Q},Z=(wt,Gt=2.5)=>{let C=[wt[0]];for(let S=1;S<wt.length;S++){let[ft,Q]=wt[S-1],[gt,ct]=wt[S],At=Math.max(1,Math.ceil(Math.hypot(gt-ft,ct-Q)/Gt));for(let Dt=1;Dt<=At;Dt++)C.push([ft+(gt-ft)*Dt/At,Q+(ct-Q)*Dt/At])}return C},tt=(wt,Gt,C,S,ft)=>{let Q=Z(Gt.p,3),gt=sn(S);wt.strokeStyle=`rgba(255,255,255,${ft})`;for(let ct=0;ct<Q.length-1;ct++){let At=(Gt.w+C)*(.8+.5*gt())*(1+.3*Math.sin(ct*.7+S));wt.lineWidth=Math.max(1,At*p),wt.beginPath(),wt.moveTo(y(Q[ct][0]),g(Q[ct][1])),wt.lineTo(y(Q[ct+1][0]),g(Q[ct+1][1])),wt.stroke()}},et=(wt,Gt=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,S])=>[wt.c[0]+wt.u[0]*C*(wt.a-Gt)-wt.u[1]*S*(wt.b-Gt),wt.c[1]+wt.u[1]*C*(wt.a-Gt)+wt.u[0]*S*(wt.b-Gt)]),St=null,Ct=null;function k({rings:wt,trees:Gt,blots:C}){let S=sn(77);b.globalCompositeOperation="source-over",b.fillStyle="#000",b.fillRect(0,0,d,d),v.lineCap=v.lineJoin="round",v.fillStyle="rgb(165,165,165)",v.fillRect(0,0,d,d),v.fillStyle="#fff",R(v,i.wood),v.fill("evenodd");for(let Q of i.lawns)v.fillStyle=Q.k==="play"?"rgb(120,120,120)":Q.k==="pitch"?"rgb(200,200,200)":"rgb(175,175,175)",R(v,[Q.p]),v.fill("evenodd");F(6,Q=>{Q.strokeStyle="rgba(0,0,0,0.9)";for(let gt of G)Q.lineWidth=(gt.w+4)*p,$(Q,gt.p),Q.stroke();for(let gt of D)Q.lineWidth=(gt.w+1.5)*p,$(Q,gt.p),Q.stroke();Q.lineWidth=3*p,Q.fillStyle="rgba(0,0,0,0.85)",R(Q,wt.map(gt=>[gt])),Q.stroke(),Q.fill();for(let gt of o)R(Q,[[et(gt)]]),Q.fill();s&&(Q.fillStyle="#000",R(Q,[[s.yard]]),Q.fill())}),J("#00ff00"),F(4,Q=>{Q.strokeStyle="rgba(255,255,255,0.35)";for(let gt of G)Q.lineWidth=(gt.w+6)*p,$(Q,gt.p),Q.stroke();Q.strokeStyle="rgba(255,255,255,0.4)",Q.lineWidth=5*p,R(Q,wt.map(gt=>[gt])),Q.stroke(),s&&(Q.fillStyle="rgba(255,255,255,0.55)",R(Q,[[s.yard]]),Q.fill());for(let gt of G)for(let ct of[gt.p[0],gt.p[gt.p.length-1]]){let At=(gt.w+4)*p,Dt=Q.createRadialGradient(y(ct[0]),g(ct[1]),0,y(ct[0]),g(ct[1]),At);Dt.addColorStop(0,"rgba(255,255,255,0.7)"),Dt.addColorStop(1,"rgba(255,255,255,0)"),Q.fillStyle=Dt,Q.fillRect(y(ct[0])-At,g(ct[1])-At,2*At,2*At)}}),G.forEach((Q,gt)=>tt(v,Q,.8,gt*13+1,1)),F(2,Q=>{Q.strokeStyle="rgba(255,255,255,0.55)",Q.lineWidth=1.5*p;for(let gt of wt){let[ct,At]=go(gt),Dt=null;for(let zt of G)for(let se=1;se<zt.p.length;se++){let[ie,ve]=zt.p[se-1],[oe,Le]=zt.p[se],Ee=oe-ie,Be=Le-ve,pt=Ee*Ee+Be*Be||1,ae=mi(((ct-ie)*Ee+(At-ve)*Be)/pt,0,1),Ot=ie+Ee*ae,jt=ve+Be*ae,pe=Math.hypot(Ot-ct,jt-At);pe<30&&(!Dt||pe<Dt.d)&&(Dt={d:pe,px:Ot,py:jt})}if(!Dt)continue;let Wt=(ct+Dt.px)/2+(Yt(ct)-.5)*2,ee=(At+Dt.py)/2+(Yt(At)-.5)*2;Q.beginPath(),Q.moveTo(y(ct),g(At)),Q.quadraticCurveTo(y(Wt),g(ee),y(Dt.px),g(Dt.py)),Q.stroke()}}),D.forEach((Q,gt)=>tt(v,Q,.2,gt*7+3,.75)),v.fillStyle="rgba(255,255,255,0.9)";for(let Q of o)R(v,[[et(Q,.3)]]),v.fill();J("#ff0000");let ft=[];i.lines.forEach((Q,gt)=>{let ct=Z(Q.p),At=Q.k==="trail"?.45:Math.min(Q.w/2-.3,.9);if((Q.k==="trail"?[-At,At]:[-At,At,(S()-.5)*2.4,(S()-.5)*1.6]).forEach((Wt,ee)=>{v.strokeStyle=`rgba(255,255,255,${(Q.k==="trail"?.3:.5)*(ee<2?1:.6)})`,v.lineWidth=(ee<2?.45:.32)*p,ee>=2&&(v.setLineDash([(6+S()*14)*p,(1+S()*6)*p]),v.lineDashOffset=S()*50*p),$(v,E(ct,Wt,ee<2?.22:.8,gt*7+ee)),v.stroke(),v.setLineDash([])}),Q.k!=="trail")for(let Wt=0;Wt<ct.length;Wt++){if(S()>.14)continue;let ee=ct[Math.max(0,Wt-1)],zt=ct[Math.min(ct.length-1,Wt+1)],se=Math.hypot(zt[0]-ee[0],zt[1]-ee[1])||1;if(a(ct[Wt][0],ct[Wt][1])-(a(ee[0],ee[1])+a(zt[0],zt[1]))/2>.05&&S()<.6)continue;let ve=Math.atan2(zt[1]-ee[1],zt[0]-ee[0]),oe=-(zt[1]-ee[1])/se,Le=(zt[0]-ee[0])/se,Ee=S()<.6?S()<.5?-At:At:(S()-.5)*Q.w*.8;ft.push([ct[Wt][0]+oe*Ee,ct[Wt][1]+Le*Ee,.8+S()*2.8,.4+S()*.8,ve])}});for(let[Q,gt,ct,At,Dt]of ft){v.save(),v.translate(y(Q),g(gt)),v.rotate(-Dt);let Wt=3+Math.floor(S()*5),ee=-ct*.8*p;for(let zt=0;zt<Wt;zt++){ee+=(.25+S()*.5)*ct*.55*p;let se=(S()-.5)*At*.5*p,ie=(.3+S()*.6)*p*Math.min(1.4,ct*.5),ve=(.18+S()*.3)*p*Math.min(1.3,At*1.1),oe=v.createRadialGradient(ee,se,0,ee,se,ie);oe.addColorStop(0,"rgba(255,255,255,1)"),oe.addColorStop(.7,"rgba(255,255,255,0.9)"),oe.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=oe,v.save(),v.translate(ee,se),v.scale(1,ve/ie),v.translate(-ee,-se),v.beginPath(),v.arc(ee,se,ie,0,7),v.fill(),v.restore()}v.restore()}v.strokeStyle="rgba(255,255,255,0.35)",v.lineWidth=.25*p;for(let Q of o)for(let gt=-Q.b+.6;gt<Q.b-.4;gt+=.7){let ct=Q.a-.5;$(v,[[Q.c[0]-Q.u[0]*ct-Q.u[1]*gt,Q.c[1]-Q.u[1]*ct+Q.u[0]*gt],[Q.c[0]+Q.u[0]*ct-Q.u[1]*gt,Q.c[1]+Q.u[1]*ct+Q.u[0]*gt]]),v.stroke()}F(4,Q=>{Q.strokeStyle="rgba(255,255,255,0.5)";for(let gt of j)Q.lineWidth=(gt.w+6)*p,$(Q,gt.p),Q.stroke()}),v.strokeStyle="#fff";for(let Q of j)v.lineWidth=(Q.w+.6)*p,$(v,Q.p),v.stroke();v.fillStyle="#fff",R(v,i.water),v.fill("evenodd"),R(v,i.pools),v.fill("evenodd"),J("#0000ff"),P.fillStyle="#fff",P.fillRect(0,0,N,N);{let gt=Math.ceil(N/3),ct=Ms(gt),At=ct.getContext("2d");At.fillStyle="#fff",At.fillRect(0,0,gt,gt),At.scale(1/3,1/3),At.strokeStyle="rgba(40,30,20,0.6)",At.fillStyle="rgba(40,30,20,0.85)",At.lineWidth=2.4*T,At.lineJoin="round",R(At,wt.map(Dt=>[Dt]),w,_),At.stroke(),At.fill(),P.drawImage(ct,0,0,N,N)}for(let[Q,gt,ct]of Gt){let At=Math.max(2,ct*.55*T),Dt=P.createRadialGradient(w(Q),_(gt),0,w(Q),_(gt),At);Dt.addColorStop(0,"rgba(30,26,16,0.5)"),Dt.addColorStop(1,"rgba(30,26,16,0)"),P.fillStyle=Dt,P.fillRect(w(Q)-At,_(gt)-At,2*At,2*At)}for(let[Q,gt,ct]of C){let At=Math.max(1.2,ct*1.7*T),Dt=P.createRadialGradient(w(Q),_(gt),0,w(Q),_(gt),At);Dt.addColorStop(0,"rgba(30,22,14,0.6)"),Dt.addColorStop(1,"rgba(30,22,14,0)"),P.fillStyle=Dt,P.fillRect(w(Q)-At,_(gt)-At,2*At,2*At)}St&&(St.needsUpdate=!0,Ct.needsUpdate=!0)}k({rings:h,trees:f,blots:u}),St=os(m,{repeat:!1,srgb:!1,aniso:4}),Ct=os(A,{repeat:!1,srgb:!1,aniso:4});let Y=wt=>t[wt]?os(t[wt]):null,_t={tMask:{value:St},tAO:{value:Ct},tNoise:{value:n},uHalf:{value:r},tRoad:{value:Y("road")},tYard:{value:Y("yard")},tGrass:{value:Y("grass")},tMeadow:{value:Y("meadow")},tRock:{value:Y("stone")},uRoad:{value:new be(11573888)},uYard:{value:new be(8745056)},uSky:{value:new be(13157564)},...c},V=xo(new cn({roughness:.95,color:16777215}),_t,{head:"uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow, tRock; uniform float uHalf, uWet, uRain, uTime; uniform vec3 uRoad, uYard, uSky, uSkyC; uniform float uNight; float gWet, gPud, gRut = 0.0;"+$d,map_fragment:`{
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
    }`},"ground"),mt=l?4:2.5,xt=Math.round(2*r/mt),B=140,bt=10,ut=[];for(let wt=0;wt<bt;wt++)ut.push(-r-B+B*wt/bt);for(let wt=0;wt<=xt;wt++)ut.push(-r+2*r*wt/xt);for(let wt=1;wt<=bt;wt++)ut.push(r+B*wt/bt);let vt=ut.length,I=new Float32Array(vt*vt*3),kt=[];for(let wt=0;wt<vt;wt++)for(let Gt=0;Gt<vt;Gt++){let C=(wt*vt+Gt)*3,S=ut[Gt],ft=-ut[wt];I[C]=S,I[C+1]=a(S,ft),I[C+2]=-ft}for(let wt=0;wt<vt-1;wt++)for(let Gt=0;Gt<vt-1;Gt++){let C=wt*vt+Gt,S=C+vt;kt.push(C,S,C+1,C+1,S,S+1)}let Tt=new je;Tt.setAttribute("position",new pn(I,3)),Tt.setIndex(vt*vt>65535?new Zr(kt,1):new $r(kt,1)),Tt.computeVertexNormals(),Tt.computeBoundingSphere(),Tt.computeBoundingBox();let qt=new We(Tt,V);qt.receiveShadow=!0;let Ht=null;if(j.length||i.water.length||i.pools.length){let wt=new Nl,Gt=[1,1,1];for(let S of j){let ft=Z(S.p,3),Q=S.w*.45,gt=ft.map(([At,Dt])=>a(At,Dt)),ct=gt.map((At,Dt)=>{let Wt=1e9;for(let ee=Math.max(0,Dt-4);ee<=Math.min(gt.length-1,Dt+4);ee++)Wt=Math.min(Wt,gt[ee]);return Wt+.35});for(let At=0;At<ft.length-1;At++){let[Dt,Wt]=ft[At],[ee,zt]=ft[At+1],se=Math.hypot(ee-Dt,zt-Wt)||1,ie=-(zt-Wt)/se,ve=(ee-Dt)/se;if(gt[At]<-40||gt[At+1]<-40)continue;let oe=Q*(.85+.3*Yt(At+Dt)),Le=Q*(.85+.3*Yt(At+1+ee)),Ee=ct[At],Be=ct[At+1];wt.quad(Jt(Dt-ie*oe,Wt-ve*oe,Ee),Jt(Dt+ie*oe,Wt+ve*oe,Ee),Jt(ee+ie*Le,zt+ve*Le,Be),Jt(ee-ie*Le,zt-ve*Le,Be),[0,1,0],[0,0],[1,0],[1,1],[0,1],Gt);for(let pt=0;pt<6;pt++){let ae=pt/6*Math.PI*2,Ot=(pt+1)/6*Math.PI*2;wt.tri(Jt(ee,zt,Be),Jt(ee+Math.cos(ae)*Le,zt+Math.sin(ae)*Le,Be),Jt(ee+Math.cos(Ot)*Le,zt+Math.sin(Ot)*Le,Be),[0,1,0],[0,0],[0,0],[0,0],Gt)}}}for(let S of[...i.water,...i.pools]){let ft=1e9;for(let[Dt,Wt]of S[0]){let ee=a(Dt,Wt);ee>-40&&(ft=Math.min(ft,ee))}if(ft>1e8)continue;let Q=new Pi(S[0].map(([Dt,Wt])=>new Kt(Dt,Wt))),gt=new _s(Q),ct=gt.getAttribute("position"),At=gt.getIndex();for(let Dt=0;Dt<At.count;Dt+=3){let Wt=[0,1,2].map(ee=>{let zt=At.getX(Dt+ee);return Jt(ct.getX(zt),ct.getY(zt),ft-.15)});wt.tri(Wt[0],Wt[1],Wt[2],[0,1,0],[0,0],[0,0],[0,0],Gt)}}let C=xo(new cn({color:1844768,roughness:.04,metalness:0,envMapIntensity:1.7}),c,{head:"uniform float uTime, uRain;",normal_fragment_maps:"{ vec2 w = vWorld.xz; vec2 rip = vec2(sin(w.x * 1.7 + w.y * 0.6 + uTime * 1.9) + sin(w.x * 4.1 - uTime * 2.7), cos(w.y * 1.9 - w.x * 0.4 + uTime * 1.6) + cos(w.y * 4.7 + uTime * 3.1)) * (0.03 + uRain * 0.06); normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz); }"},"water");Ht=new We(wt.geometry(),C),Ht.receiveShadow=!0}return{mesh:qt,water:Ht,repaint:k,material:V}}var Mu="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Fl=class{constructor(t,{samples:e=4,rays:n=!0}={}){this.renderer=t,this.rays=n,this.target=new An(4,4,{type:ei,samples:e,depthBuffer:!0}),this.small=[0,1].map(()=>new An(4,4,{type:ei,depthBuffer:!1})),this.quad=new We(new li(2,2)),this.quad.frustumCulled=!1,this.flat=new ks,this.flat.add(this.quad),this.cam=new ss(-1,1,1,-1,0,1),this.sunUV=new Kt(.2,1.4),this.bright=new xn({uniforms:{tScene:{value:null}},vertexShader:Mu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.3, 1.2, l) * (0.35 + 0.65 * vUv.y) + c * smoothstep(1.6, 4.0, l), 1.0); }`}),this.smear=new xn({uniforms:{tSrc:{value:null},uSun:{value:this.sunUV},uAspect:{value:1}},vertexShader:Mu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = (uSun - vUv); float L = length(d * vec2(uAspect, 1.0)); d *= min(1.0, 0.55 / max(L, 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 24; i++) { s += texture2D(tSrc, p).rgb * w; tot += w; w *= 0.93; p += d / 24.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`}),this.final=new xn({uniforms:{tScene:{value:null},tRays:{value:null},uRays:{value:n?1:0},uSun:{value:this.sunUV},uAspect:{value:1},uExposure:{value:1.45},uTop:{value:1},uGrain:{value:.012},uHaze:{value:new be(1,.78,.5)},uRaysK:{value:1},uRain:{value:0},uTime:{value:0},uNight:{value:0},uDim:{value:0},tBright:{value:null},uPx:{value:new Kt(1,1)}},vertexShader:Mu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene, tRays, tBright; uniform float uRays, uAspect, uExposure, uTop, uGrain, uRaysK, uRain, uTime, uNight, uDim; uniform vec2 uSun, uPx; uniform vec3 uHaze; varying vec2 vUv;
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
        }`})}setSize(t,e){this.target.setSize(t,e);for(let n of this.small)n.setSize(Math.max(4,Math.round(t/4)),Math.max(4,Math.round(e/4)));this.final.uniforms.uAspect.value=this.smear.uniforms.uAspect.value=t/e,this.final.uniforms.uPx.value.set(4/t,4/e)}aim(t,e){let n=t.position.clone().addScaledVector(e,5e3).project(t),s=t.getWorldDirection(new ht).dot(e)<-.2;this.sunUV.set(n.x*.5+.5,n.y*.5+.5),(s||!isFinite(n.x))&&this.sunUV.set(.5,3),this.final.uniforms.uTop.value=xd.clamp((t.getWorldDirection(new ht).y+.98)*6,0,1)}mood({exposure:t,haze:e,rays:n,rain:s,night:r}){let o=this.final.uniforms;o.uExposure.value=t,o.uHaze.value.copy(e),o.uRaysK.value=n,o.uRain.value=s,o.uNight.value=r}render(t,e,n=0){let s=this.renderer;this.final.uniforms.uTime.value=n,s.setRenderTarget(this.target),s.render(t,e),this.quad.material=this.bright,this.bright.uniforms.tScene.value=this.target.texture,s.setRenderTarget(this.small[0]),s.render(this.flat,this.cam),this.rays&&(this.quad.material=this.smear,this.smear.uniforms.tSrc.value=this.small[0].texture,s.setRenderTarget(this.small[1]),s.render(this.flat,this.cam)),this.quad.material=this.final,this.final.uniforms.tScene.value=this.target.texture,this.final.uniforms.tRays.value=this.small[1].texture,this.final.uniforms.tBright.value=this.small[0].texture,s.setRenderTarget(null),s.render(this.flat,this.cam)}dispose(){this.target.dispose();for(let t of this.small)t.dispose();this.quad.geometry.dispose();for(let t of[this.bright,this.smear,this.final])t.dispose()}};var Ky=12,jy=32,Kd=new TextDecoder,Qy=0,t_=1,Jd=2,e_=5,Bl=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,n_(s,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?Ky:jy)?Kd.decode(this.buf.subarray(e,t)):i_(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd(),s=this.buf,r=this.pos;for(;r<n;){let o=s[r];if(o<128){t.push(o),r++;continue}let a=s[r+1];if(a<128){t.push(o&127|a<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Jd?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===Qy)for(;this.buf[this.pos++]>127;);else if(e===Jd)this.pos=this.readVarint()+this.pos;else if(e===e_)this.pos+=4;else if(e===t_)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function n_(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return vo(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function vo(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function i_(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){let o=i[s+1]^128,a=i[s+2]^128;if(r>=194&&r<224&&o<64&&s+1<e)r=(r&31)<<6|o,s++;else if((r&240)===224&&o<64&&a<64&&s+2<e&&(r=(r&15)<<12|o<<6|a)>=2048&&(r<55296||r>57343))s+=2;else return Kd.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}function Xi(i,t){this.x=i,this.y=t}Xi.prototype={clone(){return new Xi(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Xi};Xi.convert=function(i){if(i instanceof Xi)return i;if(Array.isArray(i))return new Xi(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Xi(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var Ol=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Xi(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Xi(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let f=t.readVarint();if(n=f&7,s=f>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(u){return[(u.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(u.y+o)*2/s)*Math.PI))-90]}function c(u){return u.map(l)}let h;if(this.type===1){let u=[];for(let p of a)u.push(p[0]);let d=c(u);h=u.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let u=a.map(c);h=u.length===1?{type:"LineString",coordinates:u[0]}:{type:"MultiLineString",coordinates:u}}else if(this.type===3){let u=s_(a),d=[];for(let p of u)d.push(p.map(c));h=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let f={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(f.id=this.id),f}};Ol.types=["Unknown","Point","LineString","Polygon"];function s_(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=r_(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function r_(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var bu=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(o_(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new Ol(this._pbf,e,this.extent,this._keys,this._values)}};function o_(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var kl=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new bu(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var a_="https://tiles.openfreemap.org/planet",tp="\xA9 OpenStreetMap contributors \xB7 OpenMapTiles \xB7 OpenFreeMap",zl=14,yo=6371e3,Di=Math.PI/180,wu=["building","transportation","water","waterway","landcover","landuse","park"],jd=i=>(i+180)/360*2**zl,Qd=i=>(1-Math.log(Math.tan(i*Di)+1/Math.cos(i*Di))/Math.PI)/2*2**zl;function l_(i,t,e){let n=e/yo/Di,s=e/(yo*Math.cos(t*Di))/Di,r=Math.floor(jd(i-s)),o=Math.floor(jd(i+s)),a=Math.floor(Qd(t+n)),l=Math.floor(Qd(t-n)),c=[];for(let h=r;h<=o;h++)for(let f=a;f<=l;f++)c.push({z:zl,x:h,y:f});return c}function c_(i,t,e){let n=i;for(let[s,r,o]of[[0,t,!1],[0,e,!0],[1,t,!1],[1,e,!0]]){let a=[],l=c=>o?c[s]<=r:c[s]>=r;for(let c=0;c<n.length;c++){let h=n[c],f=n[(c+1)%n.length],u=l(h),d=l(f);if(u&&a.push(h),u!==d){let p=(r-h[s])/(f[s]-h[s]);a.push([h[0]+(f[0]-h[0])*p,h[1]+(f[1]-h[1])*p])}}if(n=a,n.length<3)return[]}return n}function Hl(i,t,e,n,s){let r=[],o=null;for(let a=0;a<i.length-1;a++){let l=i[a],c=i[a+1],h=c[0]-l[0],f=c[1]-l[1],u=0,d=1,p=!0;for(let[m,b]of[[-h,l[0]-t],[h,n-l[0]],[-f,l[1]-e],[f,s-l[1]]])if(m===0)b<0&&(p=!1);else{let M=b/m;m<0?M>d?p=!1:M>u&&(u=M):M<u?p=!1:M<d&&(d=M)}if(!p||u>=d){o=null;continue}let y=[l[0]+h*u,l[1]+f*u],g=[l[0]+h*d,l[1]+f*d];o&&u===0?o.push(g):(o=[y,g],r.push(o)),d<1&&(o=null)}return r}var h_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2};function u_(i,{x:t,y:e},n,s=[0,0]){let r=new kl(new Bl(new Uint8Array(i))),o=yo*Di*Math.cos(n.lat*Di),a=yo*Di,l=2**zl,c={};for(let h of wu){let f=r.layers[h],u=c[h]=[];if(!f)continue;let d=f.extent,p=([y,g])=>{let m=(t+y/d)/l*360-180,b=Math.atan(Math.sinh(Math.PI*(1-2*(e+g/d)/l)))/Di;return[(m-n.lng)*o-s[0],(b-n.lat)*a-s[1]]};for(let y=0;y<f.length;y++){let g=f.feature(y),m=g.loadGeometry().map(b=>b.map(M=>[M.x,M.y]));if(g.type===2)for(let b of m)for(let M of Hl(b,0,0,d,d))u.push({line:M.map(p),props:g.properties});else if(g.type===3){let b=0,M=null;for(let v of m){v.length>1&&v[0][0]===v[v.length-1][0]&&v[0][1]===v[v.length-1][1]&&v.pop();let N=h_(v);b||(b=Math.sign(N));let T=c_(v,0,d).map(p);Math.sign(N)===b?(M=T.length?[T]:null,M&&u.push({poly:M,props:g.properties})):M&&T.length&&M.push(T)}}}}return c}async function Su(i,t,e=fetch,n=[0,0]){let s={lat:i.lat+n[1]/yo/Di,lng:i.lng+n[0]/(yo*Math.cos(i.lat*Di))/Di},o=(await(await e(a_)).json()).tiles[0],a=l_(s.lng,s.lat,t),l=await Promise.all(a.map(async h=>{let f=await e(o.replace("{z}",h.z).replace("{x}",h.x).replace("{y}",h.y));if(f.status===204||f.status===404)return null;if(!f.ok)throw new Error(`map data: ${f.status}`);return u_(await f.arrayBuffer(),h,i,n)})),c=Object.fromEntries(wu.map(h=>[h,[]]));for(let h of l)if(h)for(let f of wu)c[f].push(...h[f]);return c}var En=(i,t=2)=>Math.round(i*10**t)/10**t,f_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},ra=i=>{let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i)r<t&&(t=r),r>n&&(n=r),o<e&&(e=o),o>s&&(s=o);return[t,e,n,s]};function d_(i){let t=[];for(let e=0;e<i.length;e++){let n=t.length?t[t.length-1]:i[(e+i.length-1)%i.length],s=i[e],r=i[(e+1)%i.length];Math.hypot(s[0]-n[0],s[1]-n[1])<.12||Gn(s[0],s[1],n[0],n[1],r[0],r[1])<.12&&(s[0]-n[0])*(r[0]-s[0])+(s[1]-n[1])*(r[1]-s[1])>0||t.push(s)}return t}var p_={motorway:["main",16],trunk:["main",14],primary:["main",13],secondary:["main",10],tertiary:["main",8.5],minor:["road",6.5],busway:["road",6.5],raceway:["road",6.5],service:["road",3.8],track:["trail",2.6],path:["trail",1.7]};function Eu(i,t=400,{canopy:e=null}={}){let n=sn(7),s=(_,R=0)=>_[2]>-t-R&&_[0]<t+R&&_[3]>-t-R&&_[1]<t+R,r=_=>_.map(([R,$])=>[En(R),En($)]),o=[];for(let _ of i.transportation){if(!_.line||_.props.brunnel==="tunnel")continue;let R=p_[_.props.class];if(!R)continue;let[$,F]=R;_.props.class==="path"&&_.props.subclass==="pedestrian"&&(F=3),_.props.class==="path"&&_.props.subclass==="cycleway"&&(F=2.2);for(let J of Hl(_.line,-t,-t,t,t)){let G=0;for(let D=1;D<J.length;D++)G+=Math.hypot(J[D][0]-J[D-1][0],J[D][1]-J[D-1][1]);G>4&&o.push({k:$,w:F,p:r(J)})}}let a=[],l=[],c=[];for(let _ of i.water)!_.poly||_.props.brunnel==="tunnel"||!s(ra(_.poly[0]))||(_.props.class==="swimming_pool"?l:a).push(_.poly.map(r));for(let _ of i.waterway)if(!(!_.line||_.props.brunnel==="tunnel"))for(let R of Hl(_.line,-t,-t,t,t))c.push({w:_.props.class==="river"?6.4:4.4,p:r(R)});let h=[];for(let _ of i.building){if(!_.poly||_.props.hide_3d)continue;let R=d_(_.poly[0]),$=Math.abs(f_(R));if(R.length<3||$<6)continue;let F=ra(R);if(!s([(F[0]+F[2])/2,(F[1]+F[3])/2,(F[0]+F[2])/2,(F[1]+F[3])/2]))continue;let J=+_.props.render_height;h.push({ring:R,A:$,b:F,h:J&&J!==5?J:0})}let f=h.map((_,R)=>R),u=_=>{for(;f[_]!==_;)f[_]=f[f[_]],_=f[_];return _};{let R=new Map;h.forEach((F,J)=>{for(let G=Math.floor((F.b[0]-1)/40);G<=Math.floor((F.b[2]+1)/40);G++)for(let D=Math.floor((F.b[1]-1)/40);D<=Math.floor((F.b[3]+1)/40);D++){let j=G*100003+D;R.has(j)||R.set(j,[]),R.get(j).push(J)}});let $=(F,J)=>{if(F.b[0]>J.b[2]+.45||J.b[0]>F.b[2]+.45||F.b[1]>J.b[3]+.45||J.b[1]>F.b[3]+.45)return!1;for(let[G,D]of[[F.ring,J.ring],[J.ring,F.ring]])for(let[j,E]of G)for(let Z=0;Z<D.length;Z++){let tt=D[Z],et=D[(Z+1)%D.length];if(Gn(j,E,tt[0],tt[1],et[0],et[1])<.45)return!0}return!1};for(let F of R.values())for(let J=0;J<F.length;J++)for(let G=J+1;G<F.length;G++){let D=u(F[J]),j=u(F[G]);D!==j&&$(h[F[J]],h[F[G]])&&(f[Math.max(D,j)]=Math.min(D,j))}}let d=new Map;h.forEach((_,R)=>{let $=u(R);d.has($)||d.set($,[]),d.get($).push(_)});let p=[],y=[],g=[],m=0;for(let _ of d.values()){let R=_.map(et=>et.h).filter(Boolean).sort((et,St)=>et-St),$=_.reduce((et,St)=>et+St.A,0),F=_.every(et=>et.A<28),J=$>900||R.length&&R[R.length>>1]>13,G=Math.max(2.4,R.length?R[R.length>>1]:F?2.6:J?9.5:6.4+n()*1.6),D=n(),j=J?null:rs(_.flatMap(et=>et.ring),$),E=!!j&&j.fill>.72&&j.b<9,Z=0,tt=0;E&&(Z=Math.min(4.2,Math.max(1.2,j.b*.62)),tt=Math.max(2.2,G-Z*.55)),_.forEach((et,St)=>{let Ct=E||J?null:rs(et.ring,et.A),k=!!Ct&&Ct.fill>.7&&Ct.b<9,Y=E?tt:G,_t=m*64+St%64;if(E){let mt=1e9,xt=-1e9;for(let[B,bt]of et.ring){let ut=(B-j.c[0])*j.u[0]+(bt-j.c[1])*j.u[1];ut<mt&&(mt=ut),ut>xt&&(xt=ut)}if(mt=Math.max(-j.a,mt),xt=Math.min(j.a,xt),xt-mt>1){let B=(mt+xt)/2;Y=tt+(n()-.5)*1.1;let bt=n()<.8?D:n();y.push({c:[En(j.c[0]+j.u[0]*B),En(j.c[1]+j.u[1]*B)],u:j.u,a:En((xt-mt)/2),b:j.b,h:En(Y),r:En(Z*(.9+n()*.25)),t:En(bt,3),g:_t,row:1})}}if(k){let mt=Math.min(4.2,Math.max(1,Ct.b*.62));Y=Math.max(2.2,G-mt*.55),y.push({c:Ct.c,u:Ct.u,a:Ct.a,b:Ct.b,h:En(Y),r:En(mt),t:En(D,3),g:_t})}let V=r([...et.ring,et.ring[0]]);p.push({p:V,h:En(Y),t:En((D+n()*.25)%1,3),s:F?1:0,g:_t}),!E&&!k&&g.push({p:V,h:En(Y),t:En(D,3),g:m})}),m++}let b=[],M=[];for(let _ of i.landcover)!_.poly||!s(ra(_.poly[0]))||(_.props.class==="wood"?b.push(_.poly.map(r)):_.props.class==="grass"&&M.push({k:"lawn",p:_.poly.map(r)}));for(let _ of i.landuse){if(!_.poly||!s(ra(_.poly[0])))continue;let R=_.props.class==="pitch"||_.props.class==="stadium"?"pitch":_.props.class==="playground"?"play":_.props.class==="cemetery"?"lawn":null;R&&M.push({k:R,p:_.poly.map(r)})}for(let _ of i.park)_.poly&&s(ra(_.poly[0]))&&M.push({k:"lawn",p:_.poly.map(r)});let v=new ni(t),N=new ni(t),T=new ni(t);for(let _ of o)v.stroke(_.p,_.w/2+(_.k==="trail"?.6:2));for(let _ of p)v.fill([_.p]),v.stroke(_.p,3.2),T.stroke(_.p,18);for(let _ of a)v.fill(_),v.stroke(_[0],.8,!0);for(let _ of c)v.stroke(_.p,_.w/2+.8);for(let _ of l)v.fill(_);for(let _ of M)_.k!=="lawn"&&v.fill(_.p);for(let _ of b)N.fill(_);let A=[],P=6.5,w=Math.floor(2*t/P);for(let _=0;_<w;_++)for(let R=0;R<w;R++){let $=-t+(_+.5+(n()-.5)*.9)*P,F=-t+(R+.5+(n()-.5)*.9)*P,J=n(),G=n();if(v.at($,F))continue;let D=N.at($,F);e?e($,F)&&J<.9&&A.push([En($,1),En(F,1),En((D?5.5:4.5)+G*4.5,1),D?0:1]):D?J<.86&&A.push([En($,1),En(F,1),En(5.5+G*4.5,1),0]):J<(T.at($,F)?.17:.06)&&A.push([En($,1),En(F,1),En(4+G*3.5,1),1])}return{half:t,walls:p,roofs:y,flats:g,lines:o,water:a,waterLines:c,pools:l,wood:b,lawns:M,trees:A}}var m_="https://nominatim.openstreetmap.org/search",ip="Search \xA9 OpenStreetMap contributors (Nominatim)",g_="https://s3.amazonaws.com/elevation-tiles-prod/terrarium",ep=6371e3,oa=Math.PI/180;function x_(i){let t=String(i).trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(!t)return null;let e=+t[1],n=+t[2];return Math.abs(e)<=85&&Math.abs(n)<=180?{lat:e,lng:n,name:`${e.toFixed(4)}, ${n.toFixed(4)}`}:null}var np=0;async function sp(i,t=fetch){let e=x_(i);if(e)return e;let n=np+1100-Date.now();n>0&&await new Promise(l=>setTimeout(l,n)),np=Date.now();let s=`${m_}?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,r=await t(s,{headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`search: ${r.status}`);let o=await r.json();if(!o.length)return null;let a=o.find(l=>l.category==="place")||o.find(l=>l.category!=="boundary")||o[0];return{lat:+a.lat,lng:+a.lon,name:v_(a.display_name||i)}}var v_=i=>i.split(",").slice(0,3).map(t=>t.trim()).join(", ");async function rp(i,t,e=fetch,n=8){let o=ep*oa*Math.cos(i.lat*oa),a=ep*oa,l=G=>(G+180)/360*8388608,c=G=>(1-Math.log(Math.tan(G*oa)+1/Math.cos(G*oa))/Math.PI)/2*8388608,h=l(i.lng-t/o),f=l(i.lng+t/o),u=c(i.lat+t/a),d=c(i.lat-t/a),p=Math.floor(h/256),y=Math.floor(f/256),g=Math.floor(u/256),m=Math.floor(d/256),b=(y-p+1)*256,M=(m-g+1)*256,N=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(b,M):Object.assign(document.createElement("canvas"),{width:b,height:M})).getContext("2d",{willReadFrequently:!0}),T=[];for(let G=p;G<=y;G++)for(let D=g;D<=m;D++)T.push((async()=>{let j=await e(`${g_}/15/${G}/${D}.png`,{mode:"cors"});if(!j.ok)throw new Error(`heights: ${j.status}`);let E=await createImageBitmap(await j.blob());N.drawImage(E,(G-p)*256,(D-g)*256)})());try{await Promise.all(T)}catch{return null}let A;try{A=N.getImageData(0,0,b,M).data}catch{return null}let P=(G,D)=>{let j=(Math.min(M-1,Math.max(0,D))*b+Math.min(b-1,Math.max(0,G)))*4;return A[j]*256+A[j+1]+A[j+2]/256-32768},w=Math.floor(2*t/n)+1,_=new Array(w*w);for(let G=0;G<w;G++)for(let D=0;D<w;D++){let j=-t+D*n,E=-t+G*n,Z=l(i.lng+j/o)-p*256,tt=c(i.lat+E/a)-g*256,et=Math.floor(Z),St=Math.floor(tt),Ct=Z-et,k=tt-St;_[G*w+D]=(P(et,St)*(1-Ct)+P(et+1,St)*Ct)*(1-k)+(P(et,St+1)*(1-Ct)+P(et+1,St+1)*Ct)*k}let R=_.filter(G=>G>-100);if(!R.length)return null;let $=Math.min(...R);for(let G=0;G<_.length;G++)_[G]<$&&(_[G]=$);let F=$,J=.1;return{n:w,step:n,min:Math.round(F*10)/10,q:J,d:_.map(G=>Math.round((G-F)/J))}}var Pu=400,y_=230,Iu=i=>i!=="waste",la={high:{ground:4096,shadow:4096,ratio:2,bloom:!0,trees:"near",rays:!0},mid:{ground:2048,shadow:2048,ratio:1.5,bloom:!0,trees:1,rays:!0},low:{ground:2048,shadow:2048,ratio:1.25,bloom:!1,trees:1,rays:!1}},__=[{dist:150,pitch:62,ahead:16},{dist:330,pitch:52,ahead:40}],Du=38,Xl=i=>{try{window.webkit.messageHandlers.layr.postMessage(i)}catch{(window.__said||=[]).push(i)}},aa=i=>i*Math.PI/180,Xs=(i,t=1)=>new be(i).multiplyScalar(t),Dn,Yi,Wl,xi,Ui,dr,Vl,Ws=null,Yn=null,In=null,Lu=[0,0],Uu=!1,Nu=!1,fr=null,op="",pr=0,Fu=!1,Qe={x:0,y:0,h:0,dist:150,pitch:62,ahead:16,top:0,set:!1},vi={pins:new Map,rings:new Map,lines:new Map},_o=new Map,Ni,Li,qi;function up(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,Vl.ratio);if(Dn.setPixelRatio(e),Dn.setSize(i,t),Yi&&(Yi.setPixelRatio(e),Yi.setSize(i,t)),Ws){let n=Dn.getDrawingBufferSize(new Kt);Ws.setSize(n.x,n.y)}Ui.aspect=i/t,Ui.updateProjectionMatrix(),pr=performance.now()+500}function Bu(i){dr=i,Vl=la[i],Yi=null,Ws&&(Ws.dispose(),Ws=null),Yn&&Iu(Yn.theme)?Ws=new Fl(Dn,{samples:i==="low"?0:2,rays:Vl.rays}):Vl.bloom&&(Yi=new Rl(Dn,new An(4,4,{type:ei,samples:4})),Yi.addPass(new Cl(xi,Ui)),Wl=new lo(new Kt(256,256),In?In.theme.bloom:.5,.7,.9),Yi.addPass(Wl),Yi.addPass(new Pl),Yi.addPass(new ao({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.9, 0.3, length(d * vec2(0.9, 1.0)));
          c.rgb *= mix(0.8, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.02; gl_FragColor = c; }`}))),up(),Xl({t:"tier",tier:i})}function M_(){Dn||(Dn=new rl({canvas:document.getElementById("world"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__keep}),Dn.info.autoReset=!1,Dn.shadowMap.enabled=!0,Dn.shadowMap.type=Zh,Dn.shadowMap.autoUpdate=!1,Dn.toneMapping=io,xi=new ks,Ui=new ai(Du,1,2,6e3),Ni=new Mn,xi.add(Ni),Dn.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),fp("The graphics were taken away.")}),addEventListener("resize",up),requestAnimationFrame(vp))}function fp(i){Nu||(Nu=!0,Xl({t:"failed",why:String(i)}))}var b_=["ash","mud","cracked","asphalt","stained","rust"],ap=null,lp=null,dp=!1;function w_(){let i={};return Promise.all(b_.map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{i[t]=n,e()},n.onerror=()=>e(),n.src=`${t}.jpg`}))).then(()=>i)}function S_(i,t){let n=Math.PI/180,s={lat:i.lat+t[1]/6371e3/n,lng:i.lng+t[0]/(6371e3*Math.cos(i.lat*n))/n};return rp(s,Pu).catch(()=>null)}async function Tu(i){Uu=!0;let t=performance.now();try{let e=Yn.scene;if(!e){let[o,a]=await Promise.all([Su(Yn.origin,Pu,fetch,i),Iu(Yn.theme)?S_(Yn.origin,i):null]);e=Eu(o,Pu),a&&(e.height=a)}let n=Iu(Yn.theme);n?lp||=await Yd():ap||=await w_();let s=performance.now(),r=null;for(let o of Object.keys(la).slice(Object.keys(la).indexOf(dr)))try{let a=la[o];if(n){let l=Zd(e,{art:lp,tier:"phone",groundSize:a.ground,shadowSize:a.shadow,sunAzimuth:235,centre:[0,0]});r={root:l.root,fog:l.fog,town:l,theme:{fog:Ii.fog,exposure:1,bloom:0}}}else r=Nd(e,"apocalypse",{groundSize:a.ground,shadowSize:a.shadow,treeDetail:a.trees,chunk:130,art:ap});o!==dr&&Bu(o);break}catch(a){if(o==="low")throw a}if(In&&(xi.remove(In.root),ia(In.root)),In=r,Lu=i,In.root.position.set(i[0],0,-i[1]),xi.add(In.root),xi.fog=In.fog,xi.background=new be(In.theme.fog),Dn.toneMappingExposure=In.theme.exposure,Dn.toneMapping=n?Ri:io,n){let o=new Kr(Dn);xi.environment&&xi.environment.dispose(),xi.environment=o.fromEquirectangular(In.town.sky).texture,xi.environmentIntensity=Ii.envPower,o.dispose(),In.town.trees.bake(Dn)}else xi.environment=null;Wl&&(Wl.strength=In.theme.bloom),Dn.shadowMap.needsUpdate=!0,pr=performance.now()+1500,Xl({t:"ready",fetch:Math.round(s-t),build:Math.round(performance.now()-s),houses:e.walls.length,trees:e.trees.length,tier:dr,credit:`${tp} \xB7 Heights: Mapzen / USGS${dp?` \xB7 ${ip}`:""}`})}catch(e){In||fp(e&&e.message?e.message:e)}Uu=!1}function pp(){let i=document.createElement("canvas");i.width=4,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,128,0,0);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.12,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,4,128);let n=new di(i);return n.colorSpace=wn,n}var mp;function gp(i,t,e,n,s=1){let r=[],o=[],a=[],l=n?i.length:i.length-1;for(let h=0;h<l;h++){let f=i[h],u=i[(h+1)%i.length],d=r.length/3;r.push(f[0],0,-f[1],u[0],0,-u[1],u[0],t,-u[1],f[0],t,-f[1]),o.push(0,0,1,0,1,1,0,1),a.push(d,d+1,d+2,d,d+2,d+3)}let c=new je;return c.setAttribute("position",new Se(r,3)),c.setAttribute("uv",new Se(o,2)),c.setIndex(a),new We(c,new Fn({map:mp||=pp(),color:Xs(e,1.6*s),transparent:!0,blending:Ns,side:dn,depthWrite:!1,toneMapped:!1,fog:!1}))}function Gl(i,t,e,n,s=1){let r=[],o=[],a=n?i.length:i.length-1;for(let h=0;h<a;h++){let f=i[h],u=i[(h+1)%i.length],d=Math.hypot(u[0]-f[0],u[1]-f[1])||1,p=-(u[1]-f[1])/d*t/2,y=(u[0]-f[0])/d*t/2,g=r.length/3;r.push(f[0]-p,0,-(f[1]-y),f[0]+p,0,-(f[1]+y),u[0]+p,0,-(u[1]+y),u[0]-p,0,-(u[1]-y)),o.push(g,g+1,g+2,g,g+2,g+3)}let l=new je;l.setAttribute("position",new Se(r,3)),l.setIndex(o);let c=new We(l,new Fn({color:Xs(e,1.5),transparent:!0,opacity:s,side:dn,depthWrite:!1,toneMapped:!1}));return c.position.y=.3,c}function E_(){qi&&(Ni.remove(qi),ia(qi)),qi=new Mn;let i=Yn.field;if(i&&i.boundary&&i.boundary.length>2){(i.lands||[]).forEach((e,n)=>{let s=new Pi(e.map(([a,l])=>new Kt(a,l))),r=new _s(s);r.rotateX(-Math.PI/2);let o=new We(r,new Fn({color:Xs(i.colors[n]??16777215,.7),transparent:!0,opacity:.045,depthWrite:!1}));o.position.y=.14,qi.add(o,Gl(e,.45,i.colors[n]??16777215,!0,.4))});let t=Gl(i.boundary,4,i.edge??15779434,!0);qi.userData.wide=t,qi.add(gp(i.boundary,9,i.edge??15779434,!0),Gl(i.boundary,.7,i.edge??15779434,!0),t)}Ni.add(qi)}function T_(){let i=new Mn,t=new Pi;t.moveTo(0,1.25),t.lineTo(.85,-.9),t.lineTo(0,-.42),t.lineTo(-.85,-.9),t.closePath();let e=new We(new ml(t,{depth:.28,bevelEnabled:!1}),new Fn({color:16777215,toneMapped:!1,transparent:!0}));e.rotation.x=-Math.PI/2,e.position.y=1.4;let n=new We(new ar(2.05,2.3,64),new Fn({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:dn}));n.rotation.x=-Math.PI/2,n.position.y=.35;let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,0.55)"),o.addColorStop(.5,"rgba(255,255,255,0.16)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new We(new zs(5,48),new Fn({map:new di(s),transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ns}));return a.rotation.x=-Math.PI/2,a.position.y=.3,i.add(a,n,e),i.userData={arrow:e,halo:n,pool:a},i.visible=!1,i}function A_(i,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),s="#"+new be(i).getHexString();if(t==="ping"){let o=n.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,s),o.addColorStop(.25,s),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,96,96)}else n.translate(48,48),n.rotate(Math.PI/4),n.fillStyle="rgba(10,9,8,0.85)",n.fillRect(-30,-30,60,60),n.strokeStyle=s,n.lineWidth=5,n.strokeRect(-30,-30,60,60),n.fillStyle=s,n.fillRect(-9,-9,18,18);let r=new di(e);return r.colorSpace=wn,r}function R_(){let i=new Pn(.1,.32,1,10,1,!0);return i.translate(0,.5,0),i}var C_;function cp(i){let t=new Set;for(let e of i){t.add(e.id);let n=vi.pins.get(e.id);if(!n){let r=new al(new $o({depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1,transparent:!0}));r.renderOrder=10;let o=new We(C_||=R_(),new Fn({map:mp||=pp(),transparent:!0,blending:Ns,depthWrite:!1,toneMapped:!1,side:dn,fog:!1}));n={group:new Mn,sprite:r,beam:o,art:null},n.group.add(o,r),Ni.add(n.group),vi.pins.set(e.id,n)}n.group.position.set(e.x,0,-e.y);let s=_o.has(e.art)?e.art:`plain:${e.kind}:${e.tint}`;n.art!==s&&(_o.has(s)||_o.set(s,{tex:A_(e.tint,e.kind),w:e.kind==="ping"?26:e.size,h:e.kind==="ping"?26:e.size,plain:!0}),n.art=s,n.sprite.material.map=_o.get(s).tex,n.sprite.material.needsUpdate=!0),n.pin=e,n.sprite.material.opacity=e.faded?.45:1,n.beam.material.color.copy(Xs(e.tint,e.faded?.5:1.3)),n.beam.visible=e.kind!=="ping",n.sprite.center.set(.5,e.kind==="ping"?.5:0)}for(let[e,n]of vi.pins)t.has(e)||(Ni.remove(n.group),n.sprite.material.dispose(),n.beam.material.dispose(),vi.pins.delete(e))}var P_,I_;function D_(i){let t=new Set;for(let e of i){t.add(e.id);let n=vi.rings.get(e.id);if(!n){let s=new We(P_||=new zs(1,64),new Fn({transparent:!0,depthWrite:!1,toneMapped:!1,side:dn})),r=new We(I_||=new ar(.955,1,96),new Fn({transparent:!0,depthWrite:!1,toneMapped:!1,side:dn}));n=new Mn,n.add(s,r),n.rotation.x=-Math.PI/2,n.userData={disc:s,rim:r},Ni.add(n),vi.rings.set(e.id,n)}n.position.set(e.x,.22,-e.y),n.scale.setScalar(e.r),n.userData.disc.material.color.copy(Xs(e.tint)),n.userData.disc.material.opacity=e.fill,n.userData.rim.material.color.copy(Xs(e.tint,1.5)),n.userData.rim.material.opacity=.9}for(let[e,n]of vi.rings)t.has(e)||(Ni.remove(n),n.userData.disc.material.dispose(),n.userData.rim.material.dispose(),vi.rings.delete(e))}function L_(i){let t=new Set;for(let e of i){let n=e.id+JSON.stringify(e.pts)+e.tint;t.add(e.id);let s=vi.lines.get(e.id);if(s&&s.key===n)continue;s&&(Ni.remove(s.group),ia(s.group));let r=new Mn;r.add(Gl(e.pts,Math.max(.35,e.w*.16),e.tint,!1,.9)),e.tall&&r.add(gp(e.pts,2.4,e.tint,!1,1.4)),Ni.add(r),vi.lines.set(e.id,{key:n,group:r})}for(let[e,n]of vi.lines)t.has(e)||(Ni.remove(n.group),ia(n.group),vi.lines.delete(e))}var Au=0,Ru=0,Cu=0,hp=0,xp=0;function vp(i){requestAnimationFrame(vp);let t=Math.min(.1,(i-Au)/1e3);if(i-hp<30||Fu||!In||!fr){(Fu||!In||!fr)&&(Au=i);return}Au=i;let e=fr.me,n=fr.zoom|0,s=n===2&&Yn.field?1:0,r=__[Math.min(n,1)],o=Qe.set?1-Math.exp(-t*5):1,a=Qe.set?1-Math.exp(-t*3.2):1,l=s?0:e.x,c=s?0:e.y,f=(((s?0:e.h)-Qe.h)%360+540)%360-180,u=Qe.x+Qe.y+Qe.h+Qe.dist+Qe.pitch;Qe.x+=(l-Qe.x)*o,Qe.y+=(c-Qe.y)*o,Qe.h+=f*o;let p=(Yn.field?Yn.field.radius*2.7:300)/(2*Math.tan(aa(Du)/2)*Math.min(1,Ui.aspect));if(Qe.dist+=((s?p:r.dist)-Qe.dist)*a,Qe.pitch+=((s?.5:r.pitch)-Qe.pitch)*a,Qe.ahead+=((s?0:r.ahead)-Qe.ahead)*a,Qe.set=!0,Math.abs(Qe.x+Qe.y+Qe.h+Qe.dist+Qe.pitch-u)>.002&&(pr=Math.max(pr,i+250)),i>pr&&!window.__keep)return;hp=i;let y=aa(Qe.h),g=Math.sin(y),m=-Math.cos(y),b=aa(Qe.pitch),M=Qe.x+g*Qe.ahead,v=-Qe.y+m*Qe.ahead;Ui.position.set(M-g*Qe.dist*Math.sin(b),Qe.dist*Math.cos(b),v-m*Qe.dist*Math.sin(b)),Ui.up.set(g,0,m),Ui.lookAt(M,0,v),qi&&qi.userData.wide&&(qi.userData.wide.visible=Qe.dist>420);let N=Qe.dist/150;if(Li.visible=!!e.show,e.show){Li.position.set(e.x,0,-e.y),Li.rotation.y=-aa(e.h),Li.scale.setScalar(Math.max(1.5,N*1.5));let A=Xs(e.tint,1.9);Li.userData.arrow.material.color.copy(A),Li.userData.halo.material.color.copy(A),Li.userData.pool.material.color.copy(Xs(e.tint)),Li.userData.arrow.material.opacity=e.faded?.4:1,Li.userData.halo.material.opacity=e.faded?.3:.8}let T=2*Math.tan(aa(Du)/2)/innerHeight;for(let A of vi.pins.values()){let P=_o.get(A.art),w=A.pin.kind==="ping"?1.5:7*N;A.sprite.position.y=w,A.sprite.scale.set(P.w*T,P.h*T,1),A.beam.scale.set(N,w,N)}if(Dn.info.reset(),xp++,In.town){let A=In.town,P=Ui.clone();P.position.x-=In.root.position.x,P.position.z-=In.root.position.z,P.updateMatrixWorld(),A.update(P)&&(Dn.shadowMap.needsUpdate=!0),Ws.aim(Ui,A.sunDir),Ws.render(xi,Ui)}else Yi?Yi.render():Dn.render(xi,Ui);Cu++,t>.055&&Ru++,Cu>=90&&(Ru>55&&dr!=="low"&&!window.__keep&&Bu(dr==="high"?"mid":"low"),Cu=Ru=0)}window.LayrWorld={async goTo(i){return!Yn||!i||!isFinite(i.lat)||!isFinite(i.lng)?null:(Yn={...Yn,origin:{lat:+i.lat,lng:+i.lng},scene:null},await Tu([0,0]),i)},async goToAddress(i){dp=!0;let t=await sp(i);return t?this.goTo(t):null},start(i){Yn=i,Nu=!1,M_(),Li||(Li=T_(),Ni.add(Li)),Bu(la[i.tier]?i.tier:"mid"),E_(),Tu(i.centre||[0,0])},update(i){if(!Yn)return;let t=JSON.stringify(i);t!==op&&(op=t,fr=i,Fu=!!i.hidden,cp(i.pins||[]),D_(i.rings||[]),L_(i.lines||[]),pr=performance.now()+400,!Yn.scene&&In&&!Uu&&Math.hypot(i.me.x-Lu[0],i.me.y-Lu[1])>y_&&Tu([i.me.x,i.me.y]))},stats(){let i=Dn.info;return{triangles:i.render.triangles,calls:i.render.calls,textures:i.memory.textures,geometries:i.memory.geometries,tier:dr,frames:xp}},art(i,t,e,n){new vl().load(t,s=>{s.colorSpace=wn,_o.set(i,{tex:s,w:e,h:n});for(let r of vi.pins.values())r.pin.art===i&&(r.art=null);fr&&cp(fr.pins||[]),pr=performance.now()+400})}};Xl({t:"loaded"});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
