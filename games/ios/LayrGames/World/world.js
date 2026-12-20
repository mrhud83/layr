(()=>{var op=0,Eu=1,ap=2;var zf=1,Lh=2,ji=3,ys=0,Zn=1,en=2,ki=0,Tr=1,_s=2,Tu=3,Au=4,lp=5,Vs=100,cp=101,hp=102,up=103,fp=104,dp=200,pp=201,mp=202,gp=203,hc=204,uc=205,xp=206,vp=207,yp=208,_p=209,Mp=210,bp=211,wp=212,Sp=213,Ep=214,fc=0,dc=1,pc=2,Ir=3,mc=4,gc=5,xc=6,vc=7,Hf=0,Tp=1,Ap=2,pi=0,Uh=1,Nh=2,Fh=3,Vr=4,Rp=5,Bh=6,Oh=7;var Vf=300,Pr=301,Dr=302,Eo=303,yc=304,ol=306,Ms=1e3,Ws=1001,_c=1002,oi=1003,Cp=1004;var jo=1005;var di=1006,Pl=1007;var Qi=1008;var ns=1009,Gf=1010,Wf=1011,To=1012,kh=1013,Xs=1014,Oi=1015,Bn=1016,zh=1017,Hh=1018,Lr=1020,Xf=35902,qf=1021,Yf=1022,Ri=1023,$f=1024,Zf=1025,Ar=1026,Ur=1027,Vh=1028,Gh=1029,Jf=1030,Wh=1031;var Xh=1033,Ra=33776,Ca=33777,Ia=33778,Pa=33779,Mc=35840,bc=35841,wc=35842,Sc=35843,Ec=36196,Tc=37492,Ac=37496,Rc=37808,Cc=37809,Ic=37810,Pc=37811,Dc=37812,Lc=37813,Uc=37814,Nc=37815,Fc=37816,Bc=37817,Oc=37818,kc=37819,zc=37820,Hc=37821,Da=36492,Vc=36494,Gc=36495,Kf=36283,Wc=36284,Xc=36285,qc=36286;var La=2300,Yc=2301,Dl=2302,Ru=2400,Cu=2401,Iu=2402;var Ip=3200,qh=3201;var jf=0,Pp=1,gs="",fn="srgb",Gr="srgb-linear",al="linear",je="srgb";var rr=7680;var Pu=519,Dp=512,Lp=513,Up=514,Qf=515,Np=516,Fp=517,Bp=518,Op=519,$c=35044;var Du="300 es",ts=2e3,Ua=2001,bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lu=1234567,_o=Math.PI/180,Ao=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Ln(i,t,e){return Math.max(t,Math.min(e,i))}function Yh(i,t){return(i%t+t)%t}function kp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function zp(i,t,e){return i!==t?(e-i)/(t-i):0}function Mo(i,t,e){return(1-e)*i+e*t}function Hp(i,t,e,n){return Mo(i,t,1-Math.exp(-e*n))}function Vp(i,t=1){return t-Math.abs(Yh(i,t*2)-t)}function Gp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qp(i,t){return i+Math.random()*(t-i)}function Yp(i){return i*(.5-Math.random())}function $p(i){i!==void 0&&(Lu=i);let t=Lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zp(i){return i*_o}function Jp(i){return i*Ao}function Kp(i){return(i&i-1)===0&&i!==0}function jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function t0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ai(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var td={DEG2RAD:_o,RAD2DEG:Ao,generateUUID:zi,clamp:Ln,euclideanModulo:Yh,mapLinear:kp,inverseLerp:zp,lerp:Mo,damp:Hp,pingpong:Vp,smoothstep:Gp,smootherstep:Wp,randInt:Xp,randFloat:qp,randFloatSpread:Yp,seededRandom:$p,degToRad:Zp,radToDeg:Jp,isPowerOfTwo:Kp,ceilPowerOfTwo:jp,floorPowerOfTwo:Qp,setQuaternionFromProperEuler:t0,normalize:tn,denormalize:Ai},Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],b=s[1],M=s[4],x=s[7],U=s[2],C=s[5],T=s[8];return r[0]=o*v+a*b+l*U,r[3]=o*g+a*M+l*C,r[6]=o*m+a*x+l*T,r[1]=c*v+h*b+f*U,r[4]=c*g+h*M+f*C,r[7]=c*m+h*x+f*T,r[2]=u*v+d*b+p*U,r[5]=u*g+d*M+p*C,r[8]=u*m+d*x+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new Be;function ed(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function e0(){let i=Ro("canvas");return i.style.display="block",i}var Uu={};function vo(i){i in Uu||(Uu[i]=!0,console.warn(i))}function n0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function i0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function s0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var We={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===je&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===je&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gs?al:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nu=[.64,.33,.3,.6,.15,.06],Fu=[.2126,.7152,.0722],Bu=[.3127,.329],Ou=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[Gr]:{primaries:Nu,whitePoint:Bu,transfer:al,toXYZ:Ou,fromXYZ:ku,luminanceCoefficients:Fu,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:Nu,whitePoint:Bu,transfer:je,toXYZ:Ou,fromXYZ:ku,luminanceCoefficients:Fu,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var or,Zc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{or===void 0&&(or=Ro("canvas")),or.width=t.width,or.height=t.height;let n=or.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=or}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},r0=0,Na=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ul(s[o].image)):r.push(Ul(s[o]))}else r=Ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var o0=0,An=class i extends bs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ws,s=Ws,r=di,o=Qi,a=Ri,l=ns,c=i.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=zi(),this.name="",this.source=new Na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case Ws:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case Ws:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Vf;An.DEFAULT_ANISOTROPY=1;var dn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(d+1)/2,U=(m+1)/2,C=(h+u)/4,T=(f+v)/4,R=(p+g)/4;return M>x&&M>U?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=C/n,r=T/n):x>U?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=C/s,r=R/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=T/r,s=R/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends bs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new dn(0,0,t,e),this.scissorTest=!1,this.viewport=new dn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new An(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Na(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Jc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fa=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(f!==v||l!==u||c!==d||h!==p){let g=1-a,m=l*u+c*d+h*p+f*v,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let U=Math.sqrt(M),C=Math.atan2(U,m*b);g=Math.sin(g*C)/U,a=Math.sin(a*C)/U}let x=a*b;if(l=l*g+u*x,c=c*g+d*x,h=h*g+p*x,f=f*g+v*x,g===1-a){let U=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=U,c*=U,h*=U,f*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ln(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ct=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new ct,zu=new Hi,is=class{constructor(t=new ct(1/0,1/0,1/0),e=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lo),ta.subVectors(this.max,lo),ar.subVectors(t.a,lo),lr.subVectors(t.b,lo),cr.subVectors(t.c,lo),hs.subVectors(lr,ar),us.subVectors(cr,lr),Ns.subVectors(ar,cr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ns.z,Ns.y,hs.z,0,-hs.x,us.z,0,-us.x,Ns.z,0,-Ns.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ns.y,Ns.x,0];return!Fl(e,ar,lr,cr,ta)||(e=[1,0,0,0,1,0,0,0,1],!Fl(e,ar,lr,cr,ta))?!1:(ea.crossVectors(hs,us),e=[ea.x,ea.y,ea.z],Fl(e,ar,lr,cr,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Yi=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],wi=new ct,Qo=new is,ar=new ct,lr=new ct,cr=new ct,hs=new ct,us=new ct,Ns=new ct,lo=new ct,ta=new ct,ea=new ct,Fs=new ct;function Fl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fs.fromArray(i,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var a0=new is,co=new ct,Bl=new ct,ss=class{constructor(t=new ct,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):a0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);let e=co.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(co,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(Bl)),this.expandByPoint(co.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new ct,Ol=new ct,na=new ct,fs=new ct,kl=new ct,ia=new ct,zl=new ct,Ba=class{constructor(t=new ct,e=new ct(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ol.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),fs.copy(this.origin).sub(Ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=fs.dot(this.direction),l=-fs.dot(na),c=fs.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ol).addScaledVector(na,u),d}intersectSphere(t,e){$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){kl.subVectors(e,t),ia.subVectors(n,t),zl.crossVectors(kl,ia);let o=this.direction.dot(zl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,t);let l=a*this.direction.dot(ia.crossVectors(fs,ia));if(l<0)return null;let c=a*this.direction.dot(kl.cross(fs));if(c<0||l+c>o)return null;let h=-a*fs.dot(zl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),o=1/hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l0,t,c0)}lookAt(t,e,n){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),ds.crossVectors(n,si),ds.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ds.crossVectors(n,si)),ds.normalize(),sa.crossVectors(si,ds),s[0]=ds.x,s[4]=sa.x,s[8]=si.x,s[1]=ds.y,s[5]=sa.y,s[9]=si.y,s[2]=ds.z,s[6]=sa.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],b=n[3],M=n[7],x=n[11],U=n[15],C=s[0],T=s[4],R=s[8],w=s[12],y=s[1],A=s[5],X=s[9],O=s[13],P=s[2],F=s[6],k=s[10],W=s[14],E=s[3],j=s[7],ht=s[11],lt=s[15];return r[0]=o*C+a*y+l*P+c*E,r[4]=o*T+a*A+l*F+c*j,r[8]=o*R+a*X+l*k+c*ht,r[12]=o*w+a*O+l*W+c*lt,r[1]=h*C+f*y+u*P+d*E,r[5]=h*T+f*A+u*F+d*j,r[9]=h*R+f*X+u*k+d*ht,r[13]=h*w+f*O+u*W+d*lt,r[2]=p*C+v*y+g*P+m*E,r[6]=p*T+v*A+g*F+m*j,r[10]=p*R+v*X+g*k+m*ht,r[14]=p*w+v*O+g*W+m*lt,r[3]=b*C+M*y+x*P+U*E,r[7]=b*T+M*A+x*F+U*j,r[11]=b*R+M*X+x*k+U*ht,r[15]=b*w+M*O+x*W+U*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+v*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],b=f*g*c-v*u*c+v*l*d-a*g*d-f*l*m+a*u*m,M=p*u*c-h*g*c-p*l*d+o*g*d+h*l*m-o*u*m,x=h*v*c-p*f*c+p*a*d-o*v*d-h*a*m+o*f*m,U=p*f*l-h*v*l-p*a*u+o*v*u+h*a*g-o*f*g,C=e*b+n*M+s*x+r*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return t[0]=b*T,t[1]=(v*u*r-f*g*r-v*s*d+n*g*d+f*s*m-n*u*m)*T,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*T,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*T,t[4]=M*T,t[5]=(h*g*r-p*u*r+p*s*d-e*g*d-h*s*m+e*u*m)*T,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*T,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*T,t[8]=x*T,t[9]=(p*f*r-h*v*r-p*n*d+e*v*d+h*n*m-e*f*m)*T,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*T,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*T,t[12]=U*T,t[13]=(h*v*s-p*f*s+p*n*u-e*v*u-h*n*g+e*f*g)*T,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*T,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,v=o*h,g=o*f,m=a*f,b=l*c,M=l*h,x=l*f,U=n.x,C=n.y,T=n.z;return s[0]=(1-(v+m))*U,s[1]=(d+x)*U,s[2]=(p-M)*U,s[3]=0,s[4]=(d-x)*C,s[5]=(1-(u+m))*C,s[6]=(g+b)*C,s[7]=0,s[8]=(p+M)*T,s[9]=(g-b)*T,s[10]=(1-(u+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),a=hr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Si.copy(this);let c=1/r,h=1/o,f=1/a;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,e.setFromRotationMatrix(Si),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ts){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,p;if(a===ts)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ua)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ts){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,d=(n+s)*h,p,v;if(a===ts)p=(o+r)*f,v=-2*f;else if(a===Ua)p=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hr=new ct,Si=new He,l0=new ct(0,0,0),c0=new ct(1,1,1),ds=new ct,sa=new ct,si=new ct,Hu=new He,Vu=new Hi,Vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ln(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},h0=0,Gu=new ct,ur=new Hi,Zi=new He,ra=new ct,ho=new ct,u0=new ct,f0=new Hi,Wu=new ct(1,0,0),Xu=new ct(0,1,0),qu=new ct(0,0,1),Yu={type:"added"},d0={type:"removed"},fr={type:"childadded",child:null},Hl={type:"childremoved",child:null},xn=class i extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ct,e=new Vi,n=new Hi,s=new ct(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new Be}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(ho,ra,this.up):Zi.lookAt(ra,ho,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Zi),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(d0),Hl.child=t,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,t,u0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,f0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};xn.DEFAULT_UP=new ct(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new ct,Ji=new ct,Vl=new ct,Ki=new ct,dr=new ct,pr=new ct,$u=new ct,Gl=new ct,Wl=new ct,Xl=new ct,ql=new dn,Yl=new dn,$l=new dn,xs=class i{constructor(t=new ct,e=new ct,n=new ct){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ei.subVectors(t,e),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ei.subVectors(s,e),Ji.subVectors(n,e),Vl.subVectors(t,e);let o=Ei.dot(Ei),a=Ei.dot(Ji),l=Ei.dot(Vl),c=Ji.dot(Ji),h=Ji.dot(Vl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ql.setScalar(0),Yl.setScalar(0),$l.setScalar(0),ql.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,n),$l.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ql,r.x),o.addScaledVector(Yl,r.y),o.addScaledVector($l,r.z),o}static isFrontFacing(t,e,n,s){return Ei.subVectors(n,e),Ji.subVectors(t,e),Ei.cross(Ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Ei.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,n),pr.subVectors(r,n),Gl.subVectors(t,n);let l=dr.dot(Gl),c=pr.dot(Gl);if(l<=0&&c<=0)return e.copy(n);Wl.subVectors(t,s);let h=dr.dot(Wl),f=pr.dot(Wl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(dr,o);Xl.subVectors(t,r);let d=dr.dot(Xl),p=pr.dot(Xl);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(pr,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return $u.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector($u,a);let m=1/(g+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(dr,o).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=We.workingColorSpace){return this.r=t,this.g=e,this.b=n,We.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=We.workingColorSpace){if(t=Yh(t,1),e=Ln(e,0,1),n=Ln(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zl(o,r,t+1/3),this.g=Zl(o,r,t),this.b=Zl(o,r,t-1/3)}return We.toWorkingColorSpace(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return We.fromWorkingColorSpace(Fn.copy(this),t),Math.round(Ln(Fn.r*255,0,255))*65536+Math.round(Ln(Fn.g*255,0,255))*256+Math.round(Ln(Fn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.fromWorkingColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=We.workingColorSpace){return We.fromWorkingColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=fn){We.fromWorkingColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(oa);let n=Mo(ps.h,oa.h,e),s=Mo(ps.s,oa.s,e),r=Mo(ps.l,oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new _e;_e.NAMES=nd;var p0=0,ws=class extends bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=zi(),this.name="",this.blending=Tr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(n.blending=this.blending),this.side!==ys&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hc&&(n.blendSrc=this.blendSrc),this.blendDst!==uc&&(n.blendDst=this.blendDst),this.blendEquation!==Vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},En=class extends ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Sn=new ct,aa=new Xt,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$c&&(t.usage=this.usage),t}};var Nr=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fr=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},m0=0,fi=new He,Jl=new xn,mr=new ct,ri=new is,uo=new is,Dn=new ct,Ve=class i extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ed(t)?Fr:Nr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(t){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Dn.addVectors(ri.min,uo.min),ri.expandByPoint(Dn),Dn.addVectors(ri.max,uo.max),ri.expandByPoint(Dn)):(ri.expandByPoint(uo.min),ri.expandByPoint(uo.max))}ri.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Dn.fromBufferAttribute(a,c),l&&(mr.fromBufferAttribute(t,c),Dn.add(mr)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new ct,l[R]=new ct;let c=new ct,h=new ct,f=new ct,u=new Xt,d=new Xt,p=new Xt,v=new ct,g=new ct;function m(R,w,y){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,y),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(A),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),a[R].add(v),a[w].add(v),a[y].add(v),l[R].add(g),l[w].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,w=b.length;R<w;++R){let y=b[R],A=y.start,X=y.count;for(let O=A,P=A+X;O<P;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new ct,x=new ct,U=new ct,C=new ct;function T(R){U.fromBufferAttribute(s,R),C.copy(U);let w=a[R];M.copy(w),M.sub(U.multiplyScalar(U.dot(w))).normalize(),x.crossVectors(C,w);let A=x.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,A)}for(let R=0,w=b.length;R<w;++R){let y=b[R],A=y.start,X=y.count;for(let O=A,P=A+X;O<P;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new ct,r=new ct,o=new ct,a=new ct,l=new ct,c=new ct,h=new ct,f=new ct;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new nn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zu=new He,Bs=new Ba,la=new ss,Ju=new ct,ca=new ct,ha=new ct,ua=new ct,Kl=new ct,fa=new ct,Ku=new ct,da=new ct,Fe=class extends xn{constructor(t=new Ve,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Kl.fromBufferAttribute(f,t),o?fa.addScaledVector(Kl,h):fa.addScaledVector(Kl.sub(e),h))}e.add(fa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(la.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(la,Ju)===null||Bs.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&(Zu.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,U=M;x<U;x+=3){let C=a.getX(x),T=a.getX(x+1),R=a.getX(x+2);s=pa(this,m,t,n,c,h,f,C,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=pa(this,o,t,n,c,h,f,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,U=M;x<U;x+=3){let C=x,T=x+1,R=x+2;s=pa(this,m,t,n,c,h,f,C,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=g,M=g+1,x=g+2;s=pa(this,o,t,n,c,h,f,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function g0(i,t,e,n,s,r,o,a){let l;if(t.side===Zn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ys,a),l===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(da);return c<e.near||c>e.far?null:{distance:c,point:da.clone(),object:i}}function pa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ca),i.getVertexPosition(l,ha),i.getVertexPosition(c,ua);let h=g0(i,t,e,n,ca,ha,ua,Ku);if(h){let f=new ct;xs.getBarycoord(Ku,ca,ha,ua,f),s&&(h.uv=xs.getInterpolatedAttribute(s,a,l,c,f,new Xt)),r&&(h.uv1=xs.getInterpolatedAttribute(r,a,l,c,f,new Xt)),o&&(h.normal=xs.getInterpolatedAttribute(o,a,l,c,f,new ct),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new ct,materialIndex:0};xs.getNormal(ca,ha,ua,u.normal),h.face=u,h.barycoord=f}return h}var vn=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(f,2));function p(v,g,m,b,M,x,U,C,T,R,w){let y=x/T,A=U/R,X=x/2,O=U/2,P=C/2,F=T+1,k=R+1,W=0,E=0,j=new ct;for(let ht=0;ht<k;ht++){let lt=ht*A-O;for(let St=0;St<F;St++){let Tt=St*y-X;j[v]=Tt*b,j[g]=lt*M,j[m]=P,c.push(j.x,j.y,j.z),j[v]=0,j[g]=0,j[m]=C>0?1:-1,h.push(j.x,j.y,j.z),f.push(St/T),f.push(1-ht/R),W+=1}}for(let ht=0;ht<R;ht++)for(let lt=0;lt<T;lt++){let St=u+lt+F*ht,Tt=u+lt+F*(ht+1),z=u+(lt+1)+F*(ht+1),K=u+(lt+1)+F*ht;l.push(St,Tt,K),l.push(Tt,z,K),E+=6}a.addGroup(d,E,w),d+=E,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Gn(i){let t={};for(let e=0;e<i.length;e++){let n=Br(i[e]);for(let s in n)t[s]=n[s]}return t}function x0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function id(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var As={clone:Br,merge:Gn},v0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=x0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Oa=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=ts}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new ct,ju=new Xt,Qu=new Xt,Wn=class extends Oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,ju,Qu),e.subVectors(Qu,ju)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gr=-90,xr=1,jc=class extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new Wn(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new Wn(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new Wn(gr,xr,t,e);a.layers=this.layers,this.add(a);let l=new Wn(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new Wn(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ts)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ka=class extends An{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Pr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qc=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ka(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:ki});r.uniforms.tEquirect.value=e;let o=new Fe(s,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=di),new jc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jl=new ct,_0=new ct,M0=new Be,Ti=class{constructor(t=new ct(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jl.subVectors(n,e).cross(_0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||M0.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new ss,ma=new ct,qs=class{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ts){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],v=s[10],g=s[11],m=s[12],b=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-r,u-c,g-d,x-m).normalize(),n[1].setComponents(l+r,u+c,g+d,x+m).normalize(),n[2].setComponents(l+o,u+h,g+p,x+b).normalize(),n[3].setComponents(l-o,u-h,g-p,x-b).normalize(),n[4].setComponents(l-a,u-f,g-v,x-M).normalize(),e===ts)n[5].setComponents(l+a,u+f,g+v,x+M).normalize();else if(e===Ua)n[5].setComponents(a,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){return Os.center.set(0,0,0),Os.radius=.7071067811865476,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xn=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let b=m*u-o;for(let M=0;M<c;M++){let x=M*f-r;p.push(x,-b,0),v.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let M=b+c*m,x=b+c*(m+1),U=b+1+c*(m+1),C=b+1+c*m;d.push(M,x,C),d.push(x,U,C)}this.setIndex(d),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},w0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,Mm=`struct PhysicalMaterial {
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
}`,bm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,kg=`#define LAMBERT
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
}`,zg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,Zg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:w0,alphahash_pars_fragment:S0,alphamap_fragment:E0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:I0,batching_pars_vertex:P0,batching_vertex:D0,begin_vertex:L0,beginnormal_vertex:U0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:B0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:H0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:$0,displacementmap_pars_vertex:Z0,displacementmap_vertex:J0,emissivemap_fragment:K0,emissivemap_pars_fragment:j0,colorspace_fragment:Q0,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:om,fog_pars_vertex:am,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:fm,lights_lambert_pars_fragment:dm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:vm,lights_phong_pars_fragment:ym,lights_physical_fragment:_m,lights_physical_pars_fragment:Mm,lights_fragment_begin:bm,lights_fragment_maps:wm,lights_fragment_end:Sm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Im,map_particle_fragment:Pm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Um,morphinstance_vertex:Nm,morphcolor_vertex:Fm,morphnormal_vertex:Bm,morphtarget_pars_vertex:Om,morphtarget_vertex:km,normal_fragment_begin:zm,normal_fragment_maps:Hm,normal_pars_fragment:Vm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Zm,opaque_fragment:Jm,packing:Km,premultiplied_alpha_fragment:jm,project_vertex:Qm,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:vg,uv_pars_vertex:yg,uv_vertex:_g,worldpos_vertex:Mg,background_vert:bg,background_frag:wg,backgroundCube_vert:Sg,backgroundCube_frag:Eg,cube_vert:Tg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distanceRGBA_vert:Ig,distanceRGBA_frag:Pg,equirect_vert:Dg,equirect_frag:Lg,linedashed_vert:Ug,linedashed_frag:Ng,meshbasic_vert:Fg,meshbasic_frag:Bg,meshlambert_vert:Og,meshlambert_frag:kg,meshmatcap_vert:zg,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:$g,meshtoon_frag:Zg,points_vert:Jg,points_frag:Kg,shadow_vert:jg,shadow_frag:Qg,sprite_vert:tx,sprite_frag:ex},fe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Bi={basic:{uniforms:Gn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Gn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new _e(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Gn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Gn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Gn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new _e(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Gn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Gn([fe.points,fe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Gn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Gn([fe.common,fe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Gn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Gn([fe.sprite,fe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Gn([fe.common,fe.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Gn([fe.lights,fe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Bi.physical={uniforms:Gn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var ga={r:0,b:0,g:0},ks=new Vi,nx=new He;function ix(i,t,e,n,s,r,o){let a=new _e(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function v(b){let M=!1,x=p(b);x===null?m(a,l):x&&x.isColor&&(m(x,1),M=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let x=p(M);x&&(x.isCubeTexture||x.mapping===ol)?(h===void 0&&(h=new Fe(new vn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Br(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ks.copy(M.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(ks)),h.material.toneMapped=We.getTransfer(x.colorSpace)!==je,(f!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Fe(new Xn(2,2),new rn({name:"BackgroundMaterial",uniforms:Br(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=We.getTransfer(x.colorSpace)!==je,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(ga,id(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:v,addToRenderList:g}}function sx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,A,X,O,P){let F=!1,k=f(O,X,A);r!==k&&(r=k,c(r.object)),F=d(y,O,X,P),F&&p(y,O,X,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(y,A,X,O),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,A,X){let O=X.wireframe===!0,P=n[y.id];P===void 0&&(P={},n[y.id]=P);let F=P[A.id];F===void 0&&(F={},P[A.id]=F);let k=F[O];return k===void 0&&(k=u(l()),F[O]=k),k}function u(y){let A=[],X=[],O=[];for(let P=0;P<e;P++)A[P]=0,X[P]=0,O[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:X,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,A,X,O){let P=r.attributes,F=A.attributes,k=0,W=X.getAttributes();for(let E in W)if(W[E].location>=0){let ht=P[E],lt=F[E];if(lt===void 0&&(E==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),E==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),ht===void 0||ht.attribute!==lt||lt&&ht.data!==lt.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function p(y,A,X,O){let P={},F=A.attributes,k=0,W=X.getAttributes();for(let E in W)if(W[E].location>=0){let ht=F[E];ht===void 0&&(E==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),E==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));let lt={};lt.attribute=ht,ht&&ht.data&&(lt.data=ht.data),P[E]=lt,k++}r.attributes=P,r.attributesNum=k,r.index=O}function v(){let y=r.newAttributes;for(let A=0,X=y.length;A<X;A++)y[A]=0}function g(y){m(y,0)}function m(y,A){let X=r.newAttributes,O=r.enabledAttributes,P=r.attributeDivisors;X[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),P[y]!==A&&(i.vertexAttribDivisor(y,A),P[y]=A)}function b(){let y=r.newAttributes,A=r.enabledAttributes;for(let X=0,O=A.length;X<O;X++)A[X]!==y[X]&&(i.disableVertexAttribArray(X),A[X]=0)}function M(y,A,X,O,P,F,k){k===!0?i.vertexAttribIPointer(y,A,X,P,F):i.vertexAttribPointer(y,A,X,O,P,F)}function x(y,A,X,O){v();let P=O.attributes,F=X.getAttributes(),k=A.defaultAttributeValues;for(let W in F){let E=F[W];if(E.location>=0){let j=P[W];if(j===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){let ht=j.normalized,lt=j.itemSize,St=t.get(j);if(St===void 0)continue;let Tt=St.buffer,z=St.type,K=St.bytesPerElement,Rt=z===i.INT||z===i.UNSIGNED_INT||j.gpuType===kh;if(j.isInterleavedBufferAttribute){let q=j.data,N=q.stride,st=j.offset;if(q.isInstancedInterleavedBuffer){for(let wt=0;wt<E.locationSize;wt++)m(E.location+wt,q.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let wt=0;wt<E.locationSize;wt++)g(E.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let wt=0;wt<E.locationSize;wt++)M(E.location+wt,lt/E.locationSize,z,ht,N*K,(st+lt/E.locationSize*wt)*K,Rt)}else{if(j.isInstancedBufferAttribute){for(let q=0;q<E.locationSize;q++)m(E.location+q,j.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let q=0;q<E.locationSize;q++)g(E.location+q);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let q=0;q<E.locationSize;q++)M(E.location+q,lt/E.locationSize,z,ht,lt*K,lt/E.locationSize*q*K,Rt)}}else if(k!==void 0){let ht=k[W];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(E.location,ht);break;case 3:i.vertexAttrib3fv(E.location,ht);break;case 4:i.vertexAttrib4fv(E.location,ht);break;default:i.vertexAttrib1fv(E.location,ht)}}}}b()}function U(){R();for(let y in n){let A=n[y];for(let X in A){let O=A[X];for(let P in O)h(O[P].object),delete O[P];delete A[X]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let X in A){let O=A[X];for(let P in O)h(O[P].object),delete O[P];delete A[X]}delete n[y.id]}function T(y){for(let A in n){let X=n[A];if(X[y.id]===void 0)continue;let O=X[y.id];for(let P in O)h(O[P].object),delete O[P];delete X[y.id]}}function R(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function rx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ox(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Ri&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ns&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Oi&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=p>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:U,maxSamples:C}}function ax(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ti,a=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,x=m.clippingState||null;l.value=x,x=h(p,u,M,d);for(let U=0;U!==M;++U)x[U]=e[U];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,x=d;M!==v;++M,x+=4)o.copy(f[M]).applyMatrix4(b,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function lx(i){let t=new WeakMap;function e(o,a){return a===Eo?o.mapping=Pr:a===yc&&(o.mapping=Dr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Eo||a===yc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Gi=class extends Oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sr=4,tf=[.125,.215,.35,.446,.526,.582],Gs=20,Ql=new Gi,ef=new _e,tc=null,ec=0,nc=0,ic=!1,Hs=(1+Math.sqrt(5))/2,vr=1/Hs,nf=[new ct(-Hs,vr,0),new ct(Hs,vr,0),new ct(-vr,0,Hs),new ct(vr,0,Hs),new ct(0,Hs,-vr),new ct(0,Hs,vr),new ct(-1,1,-1),new ct(1,1,-1),new ct(-1,1,1),new ct(1,1,1)],Or=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pr||t.mapping===Dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:Bn,format:Ri,colorSpace:Gr,depthBuffer:!1},s=sf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cx(r)),this._blurMaterial=hx(r,t,e)}return s}_compileMaterial(t){let e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,Ql)}_sceneToCubeUV(t,e,n,s){let a=new Wn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(ef),h.toneMapping=pi,h.autoClear=!1;let d=new En({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1}),p=new Fe(new vn,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(ef),v=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;xa(s,b*M,m>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Pr||t.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;xa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ql)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nf[(s-r-1)%nf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Fe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gs-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):Gs;g>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gs}`);let m=[],b=0;for(let T=0;T<Gs;++T){let R=T/v,w=Math.exp(-R*R/2);m.push(w),T===0?b+=w:T<g&&(b+=2*w)}for(let T=0;T<m.length;T++)m[T]=m[T]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let x=this._sizeLods[s],U=3*x*(s>M-Sr?s-M+Sr:0),C=4*(this._cubeSize-x);xa(e,U,C,3*x,2*x),l.setRenderTarget(e),l.render(f,Ql)}};function cx(i){let t=[],e=[],n=[],s=i,r=i-Sr+1+tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Sr?l=tf[o-i+Sr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,g=2,m=1,b=new Float32Array(v*p*d),M=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let C=0;C<d;C++){let T=C%3*2/3-1,R=C>2?0:-1,w=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];b.set(w,v*p*C),M.set(u,g*p*C);let y=[C,C,C,C,C,C];x.set(y,m*p*C)}let U=new Ve;U.setAttribute("position",new nn(b,v)),U.setAttribute("uv",new nn(M,g)),U.setAttribute("faceIndex",new nn(x,m)),t.push(U),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sf(i,t,e){let n=new gn(i,t,e);return n.texture.mapping=ol,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hx(i,t,e){let n=new Float32Array(Gs),s=new ct(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$h(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function rf(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$h(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function of(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function $h(){return`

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
	`}function ux(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Eo||l===yc,h=l===Pr||l===Dr;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Or(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Or(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function fx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dx(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let v=u.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let v=d[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let M=0,x=b.length;M<x;M+=3){let U=b[M+0],C=b[M+1],T=b[M+2];u.push(U,C,C,T,T,U)}}else if(p!==void 0){let b=p.array;v=p.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let U=M+0,C=M+1,T=M+2;u.push(U,C,C,T,T,U)}}else return;let g=new(ed(u)?Fr:Nr)(u,1);g.version=v;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function px(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function f(u,d,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,p);let m=0;for(let b=0;b<p;b++)m+=d[b]*v[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function mx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gx(i,t,e){let n=new WeakMap,s=new dn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,U=1;x>t.maxTextureSize&&(U=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let C=new Float32Array(x*U*4*f),T=new Fa(C,x,U,f);T.type=Oi,T.needsUpdate=!0;let R=M*4;for(let y=0;y<f;y++){let A=g[y],X=m[y],O=b[y],P=x*U*4*y;for(let F=0;F<A.count;F++){let k=F*R;d===!0&&(s.fromBufferAttribute(A,F),C[P+k+0]=s.x,C[P+k+1]=s.y,C[P+k+2]=s.z,C[P+k+3]=0),p===!0&&(s.fromBufferAttribute(X,F),C[P+k+4]=s.x,C[P+k+5]=s.y,C[P+k+6]=s.z,C[P+k+7]=0),v===!0&&(s.fromBufferAttribute(O,F),C[P+k+8]=s.x,C[P+k+9]=s.y,C[P+k+10]=s.z,C[P+k+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new Xt(x,U)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function xx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var za=class extends An{constructor(t,e,n,s,r,o,a,l,c,h=Ar){if(h!==Ar&&h!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ar&&(n=Xs),n===void 0&&h===Ur&&(n=Lr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:oi,this.minFilter=l!==void 0?l:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},rd=new An,af=new za(1,1),od=new Fa,ad=new Kc,ld=new ka,lf=[],cf=[],hf=new Float32Array(16),uf=new Float32Array(9),ff=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lf[s];if(r===void 0&&(r=new Float32Array(s),lf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ll(i,t){let e=cf[t];e===void 0&&(e=new Int32Array(t),cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;ff.set(n),i.uniformMatrix2fv(this.addr,!1,ff),Cn(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),Cn(e,n)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),Cn(e,n)}}function Ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function Cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(af.compareFunction=Qf,r=af):r=rd,e.setTexture2D(t||r,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ad,s)}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ld,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||od,s)}function Bx(i){switch(i){case 5126:return vx;case 35664:return yx;case 35665:return _x;case 35666:return Mx;case 35674:return bx;case 35675:return wx;case 35676:return Sx;case 5124:case 35670:return Ex;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Ix;case 36295:return Px;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Fx}}function Ox(i,t){i.uniform1fv(this.addr,t)}function kx(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function zx(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Hx(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function Vx(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gx(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wx(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xx(i,t){i.uniform1iv(this.addr,t)}function qx(i,t){i.uniform2iv(this.addr,t)}function Yx(i,t){i.uniform3iv(this.addr,t)}function $x(i,t){i.uniform4iv(this.addr,t)}function Zx(i,t){i.uniform1uiv(this.addr,t)}function Jx(i,t){i.uniform2uiv(this.addr,t)}function Kx(i,t){i.uniform3uiv(this.addr,t)}function jx(i,t){i.uniform4uiv(this.addr,t)}function Qx(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rd,r[o])}function tv(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ad,r[o])}function ev(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ld,r[o])}function nv(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||od,r[o])}function iv(i){switch(i){case 5126:return Ox;case 35664:return kx;case 35665:return zx;case 35666:return Hx;case 35674:return Vx;case 35675:return Gx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return $x;case 5125:return Zx;case 36294:return Jx;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}var th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}},eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function df(i,t){i.seq.push(t),i.map[t.id]=t}function sv(i,t,e){let n=i.name,s=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),o=sc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){df(e,c===void 0?new th(a,i,t):new eh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new nh(a),df(e,f)),e=f}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rv=37297,ov=0;function av(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mf=new Be;function lv(i){We._getMatrix(mf,We.workingColorSpace,i);let t=`mat3( ${mf.elements.map(e=>e.toFixed(4))} )`;switch(We.getTransfer(i)){case al:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+av(i.getShaderSource(t),o)}else return s}function cv(i,t){let e=lv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hv(i,t){let e;switch(t){case Uh:e="Linear";break;case Nh:e="Reinhard";break;case Fh:e="Cineon";break;case Vr:e="ACESFilmic";break;case Bh:e="AgX";break;case Oh:e="Neutral";break;case Rp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var va=new ct;function uv(){We.getLuminanceCoefficients(va);let i=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function dv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yo(i){return i!==""}function xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(mv,xv)}var gv=new Map;function xv(i,t){let e=Oe[t];if(e===void 0){let n=gv.get(t);if(n!==void 0)e=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ih(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(i){return i.replace(vv,yv)}function yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _f(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _v(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function Mv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pr:case Dr:t="ENVMAP_TYPE_CUBE";break;case ol:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Dr&&(t="ENVMAP_MODE_REFRACTION"),t}function wv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hf:t="ENVMAP_BLENDING_MULTIPLY";break;case Tp:t="ENVMAP_BLENDING_MIX";break;case Ap:t="ENVMAP_BLENDING_ADD";break}return t}function Sv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ev(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=_v(e),c=Mv(e),h=bv(e),f=wv(e),u=Sv(e),d=fv(e),p=dv(r),v=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(g=[_f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[_f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Oe.tonemapping_pars_fragment:"",e.toneMapping!==pi?hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),uv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),o=ih(o),o=xf(o,e),o=vf(o,e),a=ih(a),a=xf(a,e),a=vf(a,e),o=yf(o),a=yf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+g+o,x=b+m+a,U=pf(s,s.VERTEX_SHADER,M),C=pf(s,s.FRAGMENT_SHADER,x);s.attachShader(v,U),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(A){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(U).trim(),P=s.getShaderInfoLog(C).trim(),F=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,U,C);else{let W=gf(s,U,"vertex"),E=gf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+X+`
`+W+`
`+E)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(O===""||P==="")&&(k=!1);k&&(A.diagnostics={runnable:F,programLog:X,vertexShader:{log:O,prefix:g},fragmentShader:{log:P,prefix:m}})}s.deleteShader(U),s.deleteShader(C),R=new Cr(s,v),w=pv(s,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,rv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ov++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=C,this}var Tv=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rh(t),e.set(t,n)),n}},rh=class{constructor(t){this.id=Tv++,this.code=t,this.usedTimes=0}};function Av(i,t,e,n,s,r,o){let a=new Co,l=new sh,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,y,A,X,O){let P=X.fog,F=O.geometry,k=w.isMeshStandardMaterial?X.environment:null,W=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),E=W&&W.mapping===ol?W.image.height:null,j=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ht=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,lt=ht!==void 0?ht.length:0,St=0;F.morphAttributes.position!==void 0&&(St=1),F.morphAttributes.normal!==void 0&&(St=2),F.morphAttributes.color!==void 0&&(St=3);let Tt,z,K,Rt;if(j){let Xe=Bi[j];Tt=Xe.vertexShader,z=Xe.fragmentShader}else Tt=w.vertexShader,z=w.fragmentShader,l.update(w),K=l.getVertexShaderID(w),Rt=l.getFragmentShaderID(w);let q=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),st=O.isInstancedMesh===!0,wt=O.isBatchedMesh===!0,Lt=!!w.map,at=!!w.matcap,xt=!!W,L=!!w.aoMap,Ht=!!w.lightMap,At=!!w.bumpMap,Wt=!!w.normalMap,Gt=!!w.displacementMap,yt=!!w.emissiveMap,zt=!!w.metalnessMap,I=!!w.roughnessMap,S=w.anisotropy>0,dt=w.clearcoat>0,J=w.dispersion>0,gt=w.iridescence>0,it=w.sheen>0,Mt=w.transmission>0,Ut=S&&!!w.anisotropyMap,Yt=dt&&!!w.clearcoatMap,ie=dt&&!!w.clearcoatNormalMap,It=dt&&!!w.clearcoatRoughnessMap,ne=gt&&!!w.iridescenceMap,pe=gt&&!!w.iridescenceThicknessMap,ye=it&&!!w.sheenColorMap,re=it&&!!w.sheenRoughnessMap,Te=!!w.specularMap,Re=!!w.specularColorMap,Ne=!!w.specularIntensityMap,pt=Mt&&!!w.transmissionMap,le=Mt&&!!w.thicknessMap,Ot=!!w.gradientMap,qt=!!w.alphaMap,he=w.alphaTest>0,me=!!w.alphaHash,Le=!!w.extensions,cn=pi;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(cn=i.toneMapping);let bn={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:Tt,fragmentShader:z,defines:w.defines,customVertexShaderID:K,customFragmentShaderID:Rt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:wt,batchingColor:wt&&O._colorsTexture!==null,instancing:st,instancingColor:st&&O.instanceColor!==null,instancingMorph:st&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Gr,alphaToCoverage:!!w.alphaToCoverage,map:Lt,matcap:at,envMap:xt,envMapMode:xt&&W.mapping,envMapCubeUVHeight:E,aoMap:L,lightMap:Ht,bumpMap:At,normalMap:Wt,displacementMap:u&&Gt,emissiveMap:yt,normalMapObjectSpace:Wt&&w.normalMapType===Pp,normalMapTangentSpace:Wt&&w.normalMapType===jf,metalnessMap:zt,roughnessMap:I,anisotropy:S,anisotropyMap:Ut,clearcoat:dt,clearcoatMap:Yt,clearcoatNormalMap:ie,clearcoatRoughnessMap:It,dispersion:J,iridescence:gt,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:it,sheenColorMap:ye,sheenRoughnessMap:re,specularMap:Te,specularColorMap:Re,specularIntensityMap:Ne,transmission:Mt,transmissionMap:pt,thicknessMap:le,gradientMap:Ot,opaque:w.transparent===!1&&w.blending===Tr&&w.alphaToCoverage===!1,alphaMap:qt,alphaTest:he,alphaHash:me,combine:w.combine,mapUv:Lt&&v(w.map.channel),aoMapUv:L&&v(w.aoMap.channel),lightMapUv:Ht&&v(w.lightMap.channel),bumpMapUv:At&&v(w.bumpMap.channel),normalMapUv:Wt&&v(w.normalMap.channel),displacementMapUv:Gt&&v(w.displacementMap.channel),emissiveMapUv:yt&&v(w.emissiveMap.channel),metalnessMapUv:zt&&v(w.metalnessMap.channel),roughnessMapUv:I&&v(w.roughnessMap.channel),anisotropyMapUv:Ut&&v(w.anisotropyMap.channel),clearcoatMapUv:Yt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:re&&v(w.sheenRoughnessMap.channel),specularMapUv:Te&&v(w.specularMap.channel),specularColorMapUv:Re&&v(w.specularColorMap.channel),specularIntensityMapUv:Ne&&v(w.specularIntensityMap.channel),transmissionMapUv:pt&&v(w.transmissionMap.channel),thicknessMapUv:le&&v(w.thicknessMap.channel),alphaMapUv:qt&&v(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Wt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Lt||qt),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:N,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:St,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:cn,decodeVideoTexture:Lt&&w.map.isVideoTexture===!0&&We.getTransfer(w.map.colorSpace)===je,decodeVideoTextureEmissive:yt&&w.emissiveMap.isVideoTexture===!0&&We.getTransfer(w.emissiveMap.colorSpace)===je,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===en,flipSided:w.side===Zn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return bn.vertexUv1s=c.has(1),bn.vertexUv2s=c.has(2),bn.vertexUv3s=c.has(3),c.clear(),bn}function m(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)y.push(A),y.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(b(y,w),M(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function b(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let y=p[w.type],A;if(y){let X=Bi[y];A=As.clone(X.uniforms)}else A=w.uniforms;return A}function U(w,y){let A;for(let X=0,O=h.length;X<O;X++){let P=h[X];if(P.cacheKey===y){A=P,++A.usedTimes;break}}return A===void 0&&(A=new Ev(i,y,w,r),h.push(A)),A}function C(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:U,releaseProgram:C,releaseShaderCache:T,programs:h,dispose:R}}function Rv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Cv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Mf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,p,v,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:v,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=v,m.group=g),t++,m}function a(f,u,d,p,v,g){let m=o(f,u,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,u,d,p,v,g){let m=o(f,u,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,u){e.length>1&&e.sort(f||Cv),n.length>1&&n.sort(u||Mf),s.length>1&&s.sort(u||Mf)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Iv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new bf,i.set(n,[o])):s>=r.length?(o=new bf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ct,color:new _e};break;case"SpotLight":e={position:new ct,direction:new ct,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ct,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ct,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return i[t.id]=e,e}}}function Dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lv=0;function Uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nv(i){let t=new Pv,e=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ct);let s=new ct,r=new He,o=new He;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,b=0,M=0,x=0,U=0,C=0,T=0;c.sort(Uv);for(let w=0,y=c.length;w<y;w++){let A=c[w],X=A.color,O=A.intensity,P=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=X.r*O,f+=X.g*O,u+=X.b*O;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],O);T++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,E=e.get(A);E.shadowIntensity=W.intensity,E.shadowBias=W.bias,E.shadowNormalBias=W.normalBias,E.shadowRadius=W.radius,E.shadowMapSize=W.mapSize,n.directionalShadow[d]=E,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=A.shadow.matrix,b++}n.directional[d]=k,d++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(X).multiplyScalar(O),k.distance=P,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[v]=k;let W=A.shadow;if(A.map&&(n.spotLightMap[U]=A.map,U++,W.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[v]=W.matrix,A.castShadow){let E=e.get(A);E.shadowIntensity=W.intensity,E.shadowBias=W.bias,E.shadowNormalBias=W.normalBias,E.shadowRadius=W.radius,E.shadowMapSize=W.mapSize,n.spotShadow[v]=E,n.spotShadowMap[v]=F,x++}v++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(X).multiplyScalar(O),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=k,g++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let W=A.shadow,E=e.get(A);E.shadowIntensity=W.intensity,E.shadowBias=W.bias,E.shadowNormalBias=W.normalBias,E.shadowRadius=W.radius,E.shadowMapSize=W.mapSize,E.shadowCameraNear=W.camera.near,E.shadowCameraFar=W.camera.far,n.pointShadow[p]=E,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=A.shadow.matrix,M++}n.point[p]=k,p++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(O),k.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[m]=k,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==b||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==U||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,R.directionalLength=d,R.pointLength=p,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=b,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=U,R.numLightProbes=T,n.version=Lv++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function wf(i){let t=new Nv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Fv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wf(i),t.set(s,[a])):r>=o.length?(a=new wf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Io=class extends ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oh=class extends ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`;function kv(i,t,e){let n=new qs,s=new Xt,r=new Xt,o=new dn,a=new Io({depthPacking:qh}),l=new oh,c={},h=e.maxTextureSize,f={[ys]:Zn,[Zn]:ys,[en]:en},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Bv,fragmentShader:Ov}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ve;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Fe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zf;let m=this.type;this.render=function(C,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ki),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let O=m!==ji&&this.type===ji,P=m===ji&&this.type!==ji;for(let F=0,k=C.length;F<k;F++){let W=C[F],E=W.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let j=E.getFrameExtents();if(s.multiply(j),r.copy(E.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,E.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,E.mapSize.y=r.y)),E.map===null||O===!0||P===!0){let lt=this.type!==ji?{minFilter:oi,magFilter:oi}:{};E.map!==null&&E.map.dispose(),E.map=new gn(s.x,s.y,lt),E.map.texture.name=W.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();let ht=E.getViewportCount();for(let lt=0;lt<ht;lt++){let St=E.getViewport(lt);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),X.viewport(o),E.updateMatrices(W,lt),n=E.getFrustum(),x(T,R,E.camera,W,this.type)}E.isPointLightShadow!==!0&&this.type===ji&&b(E,R),E.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,y,A)};function b(C,T){let R=t.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new gn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(T,null,R,u,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(T,null,R,d,v,null)}function M(C,T,R,w){let y=null,A=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)y=A;else if(y=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let X=y.uuid,O=T.uuid,P=c[X];P===void 0&&(P={},c[X]=P);let F=P[O];F===void 0&&(F=y.clone(),P[O]=F,T.addEventListener("dispose",U)),y=F}if(y.visible=T.visible,y.wireframe=T.wireframe,w===ji?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:f[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let X=i.properties.get(y);X.light=R}return y}function x(C,T,R,w,y){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===ji)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let O=t.update(C),P=C.material;if(Array.isArray(P)){let F=O.groups;for(let k=0,W=F.length;k<W;k++){let E=F[k],j=P[E.materialIndex];if(j&&j.visible){let ht=M(C,j,w,y);C.onBeforeShadow(i,C,T,R,O,ht,E),i.renderBufferDirect(R,null,O,ht,C,E),C.onAfterShadow(i,C,T,R,O,ht,E)}}}else if(P.visible){let F=M(C,P,w,y);C.onBeforeShadow(i,C,T,R,O,F,null),i.renderBufferDirect(R,null,O,F,C,null),C.onAfterShadow(i,C,T,R,O,F,null)}}let X=C.children;for(let O=0,P=X.length;O<P;O++)x(X[O],T,R,w,y)}function U(C){C.target.removeEventListener("dispose",U);for(let R in c){let w=c[R],y=C.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var zv={[fc]:dc,[pc]:xc,[mc]:vc,[Ir]:gc,[dc]:fc,[xc]:pc,[vc]:mc,[gc]:Ir};function Hv(i,t){function e(){let pt=!1,le=new dn,Ot=null,qt=new dn(0,0,0,0);return{setMask:function(he){Ot!==he&&!pt&&(i.colorMask(he,he,he,he),Ot=he)},setLocked:function(he){pt=he},setClear:function(he,me,Le,cn,bn){bn===!0&&(he*=cn,me*=cn,Le*=cn),le.set(he,me,Le,cn),qt.equals(le)===!1&&(i.clearColor(he,me,Le,cn),qt.copy(le))},reset:function(){pt=!1,Ot=null,qt.set(-1,0,0,0)}}}function n(){let pt=!1,le=!1,Ot=null,qt=null,he=null;return{setReversed:function(me){if(le!==me){let Le=t.get("EXT_clip_control");le?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);let cn=he;he=null,this.setClear(cn)}le=me},getReversed:function(){return le},setTest:function(me){me?q(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(me){Ot!==me&&!pt&&(i.depthMask(me),Ot=me)},setFunc:function(me){if(le&&(me=zv[me]),qt!==me){switch(me){case fc:i.depthFunc(i.NEVER);break;case dc:i.depthFunc(i.ALWAYS);break;case pc:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qt=me}},setLocked:function(me){pt=me},setClear:function(me){he!==me&&(le&&(me=1-me),i.clearDepth(me),he=me)},reset:function(){pt=!1,Ot=null,qt=null,he=null,le=!1}}}function s(){let pt=!1,le=null,Ot=null,qt=null,he=null,me=null,Le=null,cn=null,bn=null;return{setTest:function(Xe){pt||(Xe?q(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(Xe){le!==Xe&&!pt&&(i.stencilMask(Xe),le=Xe)},setFunc:function(Xe,qn,bi){(Ot!==Xe||qt!==qn||he!==bi)&&(i.stencilFunc(Xe,qn,bi),Ot=Xe,qt=qn,he=bi)},setOp:function(Xe,qn,bi){(me!==Xe||Le!==qn||cn!==bi)&&(i.stencilOp(Xe,qn,bi),me=Xe,Le=qn,cn=bi)},setLocked:function(Xe){pt=Xe},setClear:function(Xe){bn!==Xe&&(i.clearStencil(Xe),bn=Xe)},reset:function(){pt=!1,le=null,Ot=null,qt=null,he=null,me=null,Le=null,cn=null,bn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,b=null,M=null,x=null,U=null,C=null,T=new _e(0,0,0),R=0,w=!1,y=null,A=null,X=null,O=null,P=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,W=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(E)[1]),k=W>=1):E.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),k=W>=2);let j=null,ht={},lt=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),Tt=new dn().fromArray(lt),z=new dn().fromArray(St);function K(pt,le,Ot,qt){let he=new Uint8Array(4),me=i.createTexture();i.bindTexture(pt,me),i.texParameteri(pt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(pt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Ot;Le++)pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,qt,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(le+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return me}let Rt={};Rt[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Ir),At(!1),Wt(Eu),q(i.CULL_FACE),L(ki);function q(pt){h[pt]!==!0&&(i.enable(pt),h[pt]=!0)}function N(pt){h[pt]!==!1&&(i.disable(pt),h[pt]=!1)}function st(pt,le){return f[pt]!==le?(i.bindFramebuffer(pt,le),f[pt]=le,pt===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=le),pt===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=le),!0):!1}function wt(pt,le){let Ot=d,qt=!1;if(pt){Ot=u.get(le),Ot===void 0&&(Ot=[],u.set(le,Ot));let he=pt.textures;if(Ot.length!==he.length||Ot[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Le=he.length;me<Le;me++)Ot[me]=i.COLOR_ATTACHMENT0+me;Ot.length=he.length,qt=!0}}else Ot[0]!==i.BACK&&(Ot[0]=i.BACK,qt=!0);qt&&i.drawBuffers(Ot)}function Lt(pt){return p!==pt?(i.useProgram(pt),p=pt,!0):!1}let at={[Vs]:i.FUNC_ADD,[cp]:i.FUNC_SUBTRACT,[hp]:i.FUNC_REVERSE_SUBTRACT};at[up]=i.MIN,at[fp]=i.MAX;let xt={[dp]:i.ZERO,[pp]:i.ONE,[mp]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[Mp]:i.SRC_ALPHA_SATURATE,[yp]:i.DST_COLOR,[xp]:i.DST_ALPHA,[gp]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[_p]:i.ONE_MINUS_DST_COLOR,[vp]:i.ONE_MINUS_DST_ALPHA,[bp]:i.CONSTANT_COLOR,[wp]:i.ONE_MINUS_CONSTANT_COLOR,[Sp]:i.CONSTANT_ALPHA,[Ep]:i.ONE_MINUS_CONSTANT_ALPHA};function L(pt,le,Ot,qt,he,me,Le,cn,bn,Xe){if(pt===ki){v===!0&&(N(i.BLEND),v=!1);return}if(v===!1&&(q(i.BLEND),v=!0),pt!==lp){if(pt!==g||Xe!==w){if((m!==Vs||x!==Vs)&&(i.blendEquation(i.FUNC_ADD),m=Vs,x=Vs),Xe)switch(pt){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",pt);break}else switch(pt){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",pt);break}b=null,M=null,U=null,C=null,T.set(0,0,0),R=0,g=pt,w=Xe}return}he=he||le,me=me||Ot,Le=Le||qt,(le!==m||he!==x)&&(i.blendEquationSeparate(at[le],at[he]),m=le,x=he),(Ot!==b||qt!==M||me!==U||Le!==C)&&(i.blendFuncSeparate(xt[Ot],xt[qt],xt[me],xt[Le]),b=Ot,M=qt,U=me,C=Le),(cn.equals(T)===!1||bn!==R)&&(i.blendColor(cn.r,cn.g,cn.b,bn),T.copy(cn),R=bn),g=pt,w=!1}function Ht(pt,le){pt.side===en?N(i.CULL_FACE):q(i.CULL_FACE);let Ot=pt.side===Zn;le&&(Ot=!Ot),At(Ot),pt.blending===Tr&&pt.transparent===!1?L(ki):L(pt.blending,pt.blendEquation,pt.blendSrc,pt.blendDst,pt.blendEquationAlpha,pt.blendSrcAlpha,pt.blendDstAlpha,pt.blendColor,pt.blendAlpha,pt.premultipliedAlpha),o.setFunc(pt.depthFunc),o.setTest(pt.depthTest),o.setMask(pt.depthWrite),r.setMask(pt.colorWrite);let qt=pt.stencilWrite;a.setTest(qt),qt&&(a.setMask(pt.stencilWriteMask),a.setFunc(pt.stencilFunc,pt.stencilRef,pt.stencilFuncMask),a.setOp(pt.stencilFail,pt.stencilZFail,pt.stencilZPass)),yt(pt.polygonOffset,pt.polygonOffsetFactor,pt.polygonOffsetUnits),pt.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(pt){y!==pt&&(pt?i.frontFace(i.CW):i.frontFace(i.CCW),y=pt)}function Wt(pt){pt!==op?(q(i.CULL_FACE),pt!==A&&(pt===Eu?i.cullFace(i.BACK):pt===ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),A=pt}function Gt(pt){pt!==X&&(k&&i.lineWidth(pt),X=pt)}function yt(pt,le,Ot){pt?(q(i.POLYGON_OFFSET_FILL),(O!==le||P!==Ot)&&(i.polygonOffset(le,Ot),O=le,P=Ot)):N(i.POLYGON_OFFSET_FILL)}function zt(pt){pt?q(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function I(pt){pt===void 0&&(pt=i.TEXTURE0+F-1),j!==pt&&(i.activeTexture(pt),j=pt)}function S(pt,le,Ot){Ot===void 0&&(j===null?Ot=i.TEXTURE0+F-1:Ot=j);let qt=ht[Ot];qt===void 0&&(qt={type:void 0,texture:void 0},ht[Ot]=qt),(qt.type!==pt||qt.texture!==le)&&(j!==Ot&&(i.activeTexture(Ot),j=Ot),i.bindTexture(pt,le||Rt[pt]),qt.type=pt,qt.texture=le)}function dt(){let pt=ht[j];pt!==void 0&&pt.type!==void 0&&(i.bindTexture(pt.type,null),pt.type=void 0,pt.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function gt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function Ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function Yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function It(){try{i.texStorage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function ne(){try{i.texImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function pe(){try{i.texImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function ye(pt){Tt.equals(pt)===!1&&(i.scissor(pt.x,pt.y,pt.z,pt.w),Tt.copy(pt))}function re(pt){z.equals(pt)===!1&&(i.viewport(pt.x,pt.y,pt.z,pt.w),z.copy(pt))}function Te(pt,le){let Ot=c.get(le);Ot===void 0&&(Ot=new WeakMap,c.set(le,Ot));let qt=Ot.get(pt);qt===void 0&&(qt=i.getUniformBlockIndex(le,pt.name),Ot.set(pt,qt))}function Re(pt,le){let qt=c.get(le).get(pt);l.get(le)!==qt&&(i.uniformBlockBinding(le,qt,pt.__bindingPointIndex),l.set(le,qt))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,ht={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,b=null,M=null,x=null,U=null,C=null,T=new _e(0,0,0),R=0,w=!1,y=null,A=null,X=null,O=null,P=null,Tt.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:N,bindFramebuffer:st,drawBuffers:wt,useProgram:Lt,setBlending:L,setMaterial:Ht,setFlipSided:At,setCullFace:Wt,setLineWidth:Gt,setPolygonOffset:yt,setScissorTest:zt,activeTexture:I,bindTexture:S,unbindTexture:dt,compressedTexImage2D:J,compressedTexImage3D:gt,texImage2D:ne,texImage3D:pe,updateUBOMapping:Te,uniformBlockBinding:Re,texStorage2D:ie,texStorage3D:It,texSubImage2D:it,texSubImage3D:Mt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Yt,scissor:ye,viewport:re,reset:Ne}}function Sf(i,t,e,n){let s=Vv(n);switch(e){case qf:return i*t;case $f:return i*t;case Zf:return i*t*2;case Vh:return i*t/s.components*s.byteLength;case Gh:return i*t/s.components*s.byteLength;case Jf:return i*t*2/s.components*s.byteLength;case Wh:return i*t*2/s.components*s.byteLength;case Yf:return i*t*3/s.components*s.byteLength;case Ri:return i*t*4/s.components*s.byteLength;case Xh:return i*t*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:case Sc:return Math.max(i,16)*Math.max(t,8)/4;case Mc:case wc:return Math.max(i,8)*Math.max(t,8)/2;case Ec:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Da:case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kf:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vv(i){switch(i){case ns:case Gf:return{byteLength:1,components:1};case To:case Wf:case Bn:return{byteLength:2,components:1};case zh:case Hh:return{byteLength:2,components:4};case Xs:case kh:case Oi:return{byteLength:4,components:1};case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Gv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,S){return d?new OffscreenCanvas(I,S):Ro("canvas")}function v(I,S,dt){let J=1,gt=zt(I);if((gt.width>dt||gt.height>dt)&&(J=dt/Math.max(gt.width,gt.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let it=Math.floor(J*gt.width),Mt=Math.floor(J*gt.height);f===void 0&&(f=p(it,Mt));let Ut=S?p(it,Mt):f;return Ut.width=it,Ut.height=Mt,Ut.getContext("2d").drawImage(I,0,0,it,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+it+"x"+Mt+")."),Ut}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,S,dt,J,gt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let it=S;if(S===i.RED&&(dt===i.FLOAT&&(it=i.R32F),dt===i.HALF_FLOAT&&(it=i.R16F),dt===i.UNSIGNED_BYTE&&(it=i.R8)),S===i.RED_INTEGER&&(dt===i.UNSIGNED_BYTE&&(it=i.R8UI),dt===i.UNSIGNED_SHORT&&(it=i.R16UI),dt===i.UNSIGNED_INT&&(it=i.R32UI),dt===i.BYTE&&(it=i.R8I),dt===i.SHORT&&(it=i.R16I),dt===i.INT&&(it=i.R32I)),S===i.RG&&(dt===i.FLOAT&&(it=i.RG32F),dt===i.HALF_FLOAT&&(it=i.RG16F),dt===i.UNSIGNED_BYTE&&(it=i.RG8)),S===i.RG_INTEGER&&(dt===i.UNSIGNED_BYTE&&(it=i.RG8UI),dt===i.UNSIGNED_SHORT&&(it=i.RG16UI),dt===i.UNSIGNED_INT&&(it=i.RG32UI),dt===i.BYTE&&(it=i.RG8I),dt===i.SHORT&&(it=i.RG16I),dt===i.INT&&(it=i.RG32I)),S===i.RGB_INTEGER&&(dt===i.UNSIGNED_BYTE&&(it=i.RGB8UI),dt===i.UNSIGNED_SHORT&&(it=i.RGB16UI),dt===i.UNSIGNED_INT&&(it=i.RGB32UI),dt===i.BYTE&&(it=i.RGB8I),dt===i.SHORT&&(it=i.RGB16I),dt===i.INT&&(it=i.RGB32I)),S===i.RGBA_INTEGER&&(dt===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),dt===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),dt===i.UNSIGNED_INT&&(it=i.RGBA32UI),dt===i.BYTE&&(it=i.RGBA8I),dt===i.SHORT&&(it=i.RGBA16I),dt===i.INT&&(it=i.RGBA32I)),S===i.RGB&&dt===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),S===i.RGBA){let Mt=gt?al:We.getTransfer(J);dt===i.FLOAT&&(it=i.RGBA32F),dt===i.HALF_FLOAT&&(it=i.RGBA16F),dt===i.UNSIGNED_BYTE&&(it=Mt===je?i.SRGB8_ALPHA8:i.RGBA8),dt===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),dt===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(I,S){let dt;return I?S===null||S===Xs||S===Lr?dt=i.DEPTH24_STENCIL8:S===Oi?dt=i.DEPTH32F_STENCIL8:S===To&&(dt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xs||S===Lr?dt=i.DEPTH_COMPONENT24:S===Oi?dt=i.DEPTH_COMPONENT32F:S===To&&(dt=i.DEPTH_COMPONENT16),dt}function U(I,S){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==oi&&I.minFilter!==di?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function C(I){let S=I.target;S.removeEventListener("dispose",C),R(S),S.isVideoTexture&&h.delete(S)}function T(I){let S=I.target;S.removeEventListener("dispose",T),y(S)}function R(I){let S=n.get(I);if(S.__webglInit===void 0)return;let dt=I.source,J=u.get(dt);if(J){let gt=J[S.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&w(I),Object.keys(J).length===0&&u.delete(dt)}n.remove(I)}function w(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let dt=I.source,J=u.get(dt);delete J[S.__cacheKey],o.memory.textures--}function y(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let gt=0;gt<S.__webglFramebuffer[J].length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[J][gt]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let dt=I.textures;for(let J=0,gt=dt.length;J<gt;J++){let it=n.get(dt[J]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(dt[J])}n.remove(I)}let A=0;function X(){A=0}function O(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function P(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function F(I,S){let dt=n.get(I);if(I.isVideoTexture&&Gt(I),I.isRenderTargetTexture===!1&&I.version>0&&dt.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(dt,I,S);return}}e.bindTexture(i.TEXTURE_2D,dt.__webglTexture,i.TEXTURE0+S)}function k(I,S){let dt=n.get(I);if(I.version>0&&dt.__version!==I.version){z(dt,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,dt.__webglTexture,i.TEXTURE0+S)}function W(I,S){let dt=n.get(I);if(I.version>0&&dt.__version!==I.version){z(dt,I,S);return}e.bindTexture(i.TEXTURE_3D,dt.__webglTexture,i.TEXTURE0+S)}function E(I,S){let dt=n.get(I);if(I.version>0&&dt.__version!==I.version){K(dt,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture,i.TEXTURE0+S)}let j={[Ms]:i.REPEAT,[Ws]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},ht={[oi]:i.NEAREST,[Cp]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},lt={[Dp]:i.NEVER,[Op]:i.ALWAYS,[Lp]:i.LESS,[Qf]:i.LEQUAL,[Up]:i.EQUAL,[Bp]:i.GEQUAL,[Np]:i.GREATER,[Fp]:i.NOTEQUAL};function St(I,S){if(S.type===Oi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===di||S.magFilter===Pl||S.magFilter===jo||S.magFilter===Qi||S.minFilter===di||S.minFilter===Pl||S.minFilter===jo||S.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ht[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ht[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===oi||S.minFilter!==jo&&S.minFilter!==Qi||S.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Tt(I,S){let dt=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",C));let J=S.source,gt=u.get(J);gt===void 0&&(gt={},u.set(J,gt));let it=P(S);if(it!==I.__cacheKey){gt[it]===void 0&&(gt[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,dt=!0),gt[it].usedTimes++;let Mt=gt[I.__cacheKey];Mt!==void 0&&(gt[I.__cacheKey].usedTimes--,Mt.usedTimes===0&&w(S)),I.__cacheKey=it,I.__webglTexture=gt[it].texture}return dt}function z(I,S,dt){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let gt=Tt(I,S),it=S.source;e.bindTexture(J,I.__webglTexture,i.TEXTURE0+dt);let Mt=n.get(it);if(it.version!==Mt.__version||gt===!0){e.activeTexture(i.TEXTURE0+dt);let Ut=We.getPrimaries(We.workingColorSpace),Yt=S.colorSpace===gs?null:We.getPrimaries(S.colorSpace),ie=S.colorSpace===gs||Ut===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let It=v(S.image,!1,s.maxTextureSize);It=yt(S,It);let ne=r.convert(S.format,S.colorSpace),pe=r.convert(S.type),ye=M(S.internalFormat,ne,pe,S.colorSpace,S.isVideoTexture);St(J,S);let re,Te=S.mipmaps,Re=S.isVideoTexture!==!0,Ne=Mt.__version===void 0||gt===!0,pt=it.dataReady,le=U(S,It);if(S.isDepthTexture)ye=x(S.format===Ur,S.type),Ne&&(Re?e.texStorage2D(i.TEXTURE_2D,1,ye,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,ye,It.width,It.height,0,ne,pe,null));else if(S.isDataTexture)if(Te.length>0){Re&&Ne&&e.texStorage2D(i.TEXTURE_2D,le,ye,Te[0].width,Te[0].height);for(let Ot=0,qt=Te.length;Ot<qt;Ot++)re=Te[Ot],Re?pt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,re.width,re.height,ne,pe,re.data):e.texImage2D(i.TEXTURE_2D,Ot,ye,re.width,re.height,0,ne,pe,re.data);S.generateMipmaps=!1}else Re?(Ne&&e.texStorage2D(i.TEXTURE_2D,le,ye,It.width,It.height),pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It.width,It.height,ne,pe,It.data)):e.texImage2D(i.TEXTURE_2D,0,ye,It.width,It.height,0,ne,pe,It.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Re&&Ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,ye,Te[0].width,Te[0].height,It.depth);for(let Ot=0,qt=Te.length;Ot<qt;Ot++)if(re=Te[Ot],S.format!==Ri)if(ne!==null)if(Re){if(pt)if(S.layerUpdates.size>0){let he=Sf(re.width,re.height,S.format,S.type);for(let me of S.layerUpdates){let Le=re.data.subarray(me*he/re.data.BYTES_PER_ELEMENT,(me+1)*he/re.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,me,re.width,re.height,1,ne,Le)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,re.width,re.height,It.depth,ne,re.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ot,ye,re.width,re.height,It.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,re.width,re.height,It.depth,ne,pe,re.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ot,ye,re.width,re.height,It.depth,0,ne,pe,re.data)}else{Re&&Ne&&e.texStorage2D(i.TEXTURE_2D,le,ye,Te[0].width,Te[0].height);for(let Ot=0,qt=Te.length;Ot<qt;Ot++)re=Te[Ot],S.format!==Ri?ne!==null?Re?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ot,0,0,re.width,re.height,ne,re.data):e.compressedTexImage2D(i.TEXTURE_2D,Ot,ye,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?pt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,re.width,re.height,ne,pe,re.data):e.texImage2D(i.TEXTURE_2D,Ot,ye,re.width,re.height,0,ne,pe,re.data)}else if(S.isDataArrayTexture)if(Re){if(Ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,ye,It.width,It.height,It.depth),pt)if(S.layerUpdates.size>0){let Ot=Sf(It.width,It.height,S.format,S.type);for(let qt of S.layerUpdates){let he=It.data.subarray(qt*Ot/It.data.BYTES_PER_ELEMENT,(qt+1)*Ot/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,It.width,It.height,1,ne,pe,he)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,ne,pe,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,It.width,It.height,It.depth,0,ne,pe,It.data);else if(S.isData3DTexture)Re?(Ne&&e.texStorage3D(i.TEXTURE_3D,le,ye,It.width,It.height,It.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,ne,pe,It.data)):e.texImage3D(i.TEXTURE_3D,0,ye,It.width,It.height,It.depth,0,ne,pe,It.data);else if(S.isFramebufferTexture){if(Ne)if(Re)e.texStorage2D(i.TEXTURE_2D,le,ye,It.width,It.height);else{let Ot=It.width,qt=It.height;for(let he=0;he<le;he++)e.texImage2D(i.TEXTURE_2D,he,ye,Ot,qt,0,ne,pe,null),Ot>>=1,qt>>=1}}else if(Te.length>0){if(Re&&Ne){let Ot=zt(Te[0]);e.texStorage2D(i.TEXTURE_2D,le,ye,Ot.width,Ot.height)}for(let Ot=0,qt=Te.length;Ot<qt;Ot++)re=Te[Ot],Re?pt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,ne,pe,re):e.texImage2D(i.TEXTURE_2D,Ot,ye,ne,pe,re);S.generateMipmaps=!1}else if(Re){if(Ne){let Ot=zt(It);e.texStorage2D(i.TEXTURE_2D,le,ye,Ot.width,Ot.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ne,pe,It)}else e.texImage2D(i.TEXTURE_2D,0,ye,ne,pe,It);g(S)&&m(J),Mt.__version=it.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function K(I,S,dt){if(S.image.length!==6)return;let J=Tt(I,S),gt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+dt);let it=n.get(gt);if(gt.version!==it.__version||J===!0){e.activeTexture(i.TEXTURE0+dt);let Mt=We.getPrimaries(We.workingColorSpace),Ut=S.colorSpace===gs?null:We.getPrimaries(S.colorSpace),Yt=S.colorSpace===gs||Mt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let ie=S.isCompressedTexture||S.image[0].isCompressedTexture,It=S.image[0]&&S.image[0].isDataTexture,ne=[];for(let qt=0;qt<6;qt++)!ie&&!It?ne[qt]=v(S.image[qt],!0,s.maxCubemapSize):ne[qt]=It?S.image[qt].image:S.image[qt],ne[qt]=yt(S,ne[qt]);let pe=ne[0],ye=r.convert(S.format,S.colorSpace),re=r.convert(S.type),Te=M(S.internalFormat,ye,re,S.colorSpace),Re=S.isVideoTexture!==!0,Ne=it.__version===void 0||J===!0,pt=gt.dataReady,le=U(S,pe);St(i.TEXTURE_CUBE_MAP,S);let Ot;if(ie){Re&&Ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Te,pe.width,pe.height);for(let qt=0;qt<6;qt++){Ot=ne[qt].mipmaps;for(let he=0;he<Ot.length;he++){let me=Ot[he];S.format!==Ri?ye!==null?Re?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,he,0,0,me.width,me.height,ye,me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,he,Te,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,he,0,0,me.width,me.height,ye,re,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,he,Te,me.width,me.height,0,ye,re,me.data)}}}else{if(Ot=S.mipmaps,Re&&Ne){Ot.length>0&&le++;let qt=zt(ne[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Te,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(It){Re?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,ne[qt].width,ne[qt].height,ye,re,ne[qt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Te,ne[qt].width,ne[qt].height,0,ye,re,ne[qt].data);for(let he=0;he<Ot.length;he++){let Le=Ot[he].image[qt].image;Re?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,he+1,0,0,Le.width,Le.height,ye,re,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,he+1,Te,Le.width,Le.height,0,ye,re,Le.data)}}else{Re?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,ye,re,ne[qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Te,ye,re,ne[qt]);for(let he=0;he<Ot.length;he++){let me=Ot[he];Re?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,he+1,0,0,ye,re,me.image[qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,he+1,Te,ye,re,me.image[qt])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),it.__version=gt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Rt(I,S,dt,J,gt,it){let Mt=r.convert(dt.format,dt.colorSpace),Ut=r.convert(dt.type),Yt=M(dt.internalFormat,Mt,Ut,dt.colorSpace),ie=n.get(S),It=n.get(dt);if(It.__renderTarget=S,!ie.__hasExternalTextures){let ne=Math.max(1,S.width>>it),pe=Math.max(1,S.height>>it);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,it,Yt,ne,pe,S.depth,0,Mt,Ut,null):e.texImage2D(gt,it,Yt,ne,pe,0,Mt,Ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,gt,It.__webglTexture,0,At(S)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,gt,It.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(I,S,dt){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let J=S.depthTexture,gt=J&&J.isDepthTexture?J.type:null,it=x(S.stencilBuffer,gt),Mt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=At(S);Wt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,it,S.width,S.height):dt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,it,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,it,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,I)}else{let J=S.textures;for(let gt=0;gt<J.length;gt++){let it=J[gt],Mt=r.convert(it.format,it.colorSpace),Ut=r.convert(it.type),Yt=M(it.internalFormat,Mt,Ut,it.colorSpace),ie=At(S);dt&&Wt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Yt,S.width,S.height):Wt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,Yt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Yt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function N(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);let gt=J.__webglTexture,it=At(S);if(S.depthTexture.format===Ar)Wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(S.depthTexture.format===Ur)Wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function st(I){let S=n.get(I),dt=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let gt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",gt)};J.addEventListener("dispose",gt),S.__depthDisposeCallback=gt}S.__boundDepthTexture=J}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(dt)throw new Error("target.depthTexture not supported in Cube render targets");N(S.__webglFramebuffer,I)}else if(dt){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),q(S.__webglDepthbuffer[J],I,!1);else{let gt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),q(S.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(I,S,dt){let J=n.get(I);S!==void 0&&Rt(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),dt!==void 0&&st(I)}function Lt(I){let S=I.texture,dt=n.get(I),J=n.get(S);I.addEventListener("dispose",T);let gt=I.textures,it=I.isWebGLCubeRenderTarget===!0,Mt=gt.length>1;if(Mt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,o.memory.textures++),it){dt.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(S.mipmaps&&S.mipmaps.length>0){dt.__webglFramebuffer[Ut]=[];for(let Yt=0;Yt<S.mipmaps.length;Yt++)dt.__webglFramebuffer[Ut][Yt]=i.createFramebuffer()}else dt.__webglFramebuffer[Ut]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){dt.__webglFramebuffer=[];for(let Ut=0;Ut<S.mipmaps.length;Ut++)dt.__webglFramebuffer[Ut]=i.createFramebuffer()}else dt.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let Ut=0,Yt=gt.length;Ut<Yt;Ut++){let ie=n.get(gt[Ut]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Wt(I)===!1){dt.__webglMultisampledFramebuffer=i.createFramebuffer(),dt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer);for(let Ut=0;Ut<gt.length;Ut++){let Yt=gt[Ut];dt.__webglColorRenderbuffer[Ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,dt.__webglColorRenderbuffer[Ut]);let ie=r.convert(Yt.format,Yt.colorSpace),It=r.convert(Yt.type),ne=M(Yt.internalFormat,ie,It,Yt.colorSpace,I.isXRRenderTarget===!0),pe=At(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ne,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(dt.__webglDepthRenderbuffer=i.createRenderbuffer(),q(dt.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),St(i.TEXTURE_CUBE_MAP,S);for(let Ut=0;Ut<6;Ut++)if(S.mipmaps&&S.mipmaps.length>0)for(let Yt=0;Yt<S.mipmaps.length;Yt++)Rt(dt.__webglFramebuffer[Ut][Yt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Yt);else Rt(dt.__webglFramebuffer[Ut],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let Ut=0,Yt=gt.length;Ut<Yt;Ut++){let ie=gt[Ut],It=n.get(ie);e.bindTexture(i.TEXTURE_2D,It.__webglTexture),St(i.TEXTURE_2D,ie),Rt(dt.__webglFramebuffer,I,ie,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,0),g(ie)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Ut=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ut=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,J.__webglTexture),St(Ut,S),S.mipmaps&&S.mipmaps.length>0)for(let Yt=0;Yt<S.mipmaps.length;Yt++)Rt(dt.__webglFramebuffer[Yt],I,S,i.COLOR_ATTACHMENT0,Ut,Yt);else Rt(dt.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,Ut,0);g(S)&&m(Ut),e.unbindTexture()}I.depthBuffer&&st(I)}function at(I){let S=I.textures;for(let dt=0,J=S.length;dt<J;dt++){let gt=S[dt];if(g(gt)){let it=b(I),Mt=n.get(gt).__webglTexture;e.bindTexture(it,Mt),m(it),e.unbindTexture()}}}let xt=[],L=[];function Ht(I){if(I.samples>0){if(Wt(I)===!1){let S=I.textures,dt=I.width,J=I.height,gt=i.COLOR_BUFFER_BIT,it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(I),Ut=S.length>1;if(Ut)for(let Yt=0;Yt<S.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Yt=0;Yt<S.length;Yt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),Ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Yt]);let ie=n.get(S[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,dt,J,0,0,dt,J,gt,i.NEAREST),l===!0&&(xt.length=0,L.length=0,xt.push(i.COLOR_ATTACHMENT0+Yt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(xt.push(it),L.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ut)for(let Yt=0;Yt<S.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Yt]);let ie=n.get(S[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function At(I){return Math.min(s.maxSamples,I.samples)}function Wt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Gt(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function yt(I,S){let dt=I.colorSpace,J=I.format,gt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||dt!==Gr&&dt!==gs&&(We.getTransfer(dt)===je?(J!==Ri||gt!==ns)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",dt)),S}function zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=X,this.setTexture2D=F,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=E,this.rebindTextures=wt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Wt}function Wv(i,t){function e(n,s=gs){let r,o=We.getTransfer(s);if(n===ns)return i.UNSIGNED_BYTE;if(n===zh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gf)return i.BYTE;if(n===Wf)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===kh)return i.INT;if(n===Xs)return i.UNSIGNED_INT;if(n===Oi)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===qf)return i.ALPHA;if(n===Yf)return i.RGB;if(n===Ri)return i.RGBA;if(n===$f)return i.LUMINANCE;if(n===Zf)return i.LUMINANCE_ALPHA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===Vh)return i.RED;if(n===Gh)return i.RED_INTEGER;if(n===Jf)return i.RG;if(n===Wh)return i.RG_INTEGER;if(n===Xh)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===Ia||n===Pa)if(o===je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===bc||n===wc||n===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Tc||n===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Tc)return o===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rc||n===Cc||n===Ic||n===Pc||n===Dc||n===Lc||n===Uc||n===Nc||n===Fc||n===Bc||n===Oc||n===kc||n===zc||n===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Da||n===Vc||n===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Da)return o===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kf||n===Wc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ah=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},an=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xv={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:qv,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends bs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=new lh,g=e.getContextAttributes(),m=null,b=null,M=[],x=[],U=new Xt,C=null,T=new Wn;T.viewport=new dn;let R=new Wn;R.viewport=new dn;let w=[T,R],y=new ah,A=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=M[z];return K===void 0&&(K=new bo,M[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=M[z];return K===void 0&&(K=new bo,M[z]=K),K.getGripSpace()},this.getHand=function(z){let K=M[z];return K===void 0&&(K=new bo,M[z]=K),K.getHandSpace()};function O(z){let K=x.indexOf(z.inputSource);if(K===-1)return;let Rt=M[K];Rt!==void 0&&(Rt.update(z.inputSource,z.frame,c||o),Rt.dispatchEvent({type:z.type,data:z.inputSource}))}function P(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",F);for(let z=0;z<M.length;z++){let K=x[z];K!==null&&(x[z]=null,M[z].disconnect(K))}A=null,X=null,v.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,b=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",P),s.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new gn(d.framebufferWidth,d.framebufferHeight,{format:Ri,type:ns,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,Rt=null,q=null;g.depth&&(q=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=g.stencil?Ur:Ar,Rt=g.stencil?Lr:Xs);let N={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(N),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new gn(u.textureWidth,u.textureHeight,{format:Ri,type:ns,depthTexture:new za(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(z){for(let K=0;K<z.removed.length;K++){let Rt=z.removed[K],q=x.indexOf(Rt);q>=0&&(x[q]=null,M[q].disconnect(Rt))}for(let K=0;K<z.added.length;K++){let Rt=z.added[K],q=x.indexOf(Rt);if(q===-1){for(let st=0;st<M.length;st++)if(st>=x.length){x.push(Rt),q=st;break}else if(x[st]===null){x[st]=Rt,q=st;break}if(q===-1)break}let N=M[q];N&&N.connect(Rt)}}let k=new ct,W=new ct;function E(z,K,Rt){k.setFromMatrixPosition(K.matrixWorld),W.setFromMatrixPosition(Rt.matrixWorld);let q=k.distanceTo(W),N=K.projectionMatrix.elements,st=Rt.projectionMatrix.elements,wt=N[14]/(N[10]-1),Lt=N[14]/(N[10]+1),at=(N[9]+1)/N[5],xt=(N[9]-1)/N[5],L=(N[8]-1)/N[0],Ht=(st[8]+1)/st[0],At=wt*L,Wt=wt*Ht,Gt=q/(-L+Ht),yt=Gt*-L;if(K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(yt),z.translateZ(Gt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),N[10]===-1)z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let zt=wt+Gt,I=Lt+Gt,S=At-yt,dt=Wt+(q-yt),J=at*Lt/I*zt,gt=xt*Lt/I*zt;z.projectionMatrix.makePerspective(S,dt,J,gt,zt,I),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function j(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let K=z.near,Rt=z.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(Rt=v.depthFar)),y.near=R.near=T.near=K,y.far=R.far=T.far=Rt,(A!==y.near||X!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,X=y.far),T.layers.mask=z.layers.mask|2,R.layers.mask=z.layers.mask|4,y.layers.mask=T.layers.mask|R.layers.mask;let q=z.parent,N=y.cameras;j(y,q);for(let st=0;st<N.length;st++)j(N[st],q);N.length===2?E(y,T,R):y.projectionMatrix.copy(T.projectionMatrix),ht(z,y,q)};function ht(z,K,Rt){Rt===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(Rt.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ao*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let lt=null;function St(z,K){if(h=K.getViewerPose(c||o),p=K,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let q=!1;Rt.length!==y.cameras.length&&(y.cameras.length=0,q=!0);for(let st=0;st<Rt.length;st++){let wt=Rt[st],Lt=null;if(d!==null)Lt=d.getViewport(wt);else{let xt=f.getViewSubImage(u,wt);Lt=xt.viewport,st===0&&(t.setRenderTargetTextures(b,xt.colorTexture,u.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(b))}let at=w[st];at===void 0&&(at=new Wn,at.layers.enable(st),at.viewport=new dn,w[st]=at),at.matrix.fromArray(wt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(wt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),st===0&&(y.matrix.copy(at.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),q===!0&&y.cameras.push(at)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")){let st=f.getDepthInformation(Rt[0]);st&&st.isValid&&st.texture&&v.init(t,st,s.renderState)}}for(let Rt=0;Rt<M.length;Rt++){let q=x[Rt],N=M[Rt];q!==null&&N!==void 0&&N.update(q,K,c||o)}lt&&lt(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}let Tt=new sd;Tt.setAnimationLoop(St),this.setAnimationLoop=function(z){lt=z},this.dispose=function(){}}},zs=new Vi,$v=new He;function Zv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,id(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,M,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Zn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Zn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),M=b.envMap,x=b.envMapRotation;M&&(g.envMap.value=M,zs.copy(x),zs.x*=-1,zs.y*=-1,zs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),g.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(zs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let x=M.program;n.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(p(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",g));let U=M.program;n.updateUBOMapping(b,U);let C=t.render.frame;r[b.id]!==C&&(u(b),r[b.id]=C)}function h(b){let M=f();b.__bindingPointIndex=M;let x=i.createBuffer(),U=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,U,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],x=b.uniforms,U=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,T=x.length;C<T;C++){let R=Array.isArray(x[C])?x[C]:[x[C]];for(let w=0,y=R.length;w<y;w++){let A=R[w];if(d(A,C,w,U)===!0){let X=A.__offset,O=Array.isArray(A.value)?A.value:[A.value],P=0;for(let F=0;F<O.length;F++){let k=O[F],W=v(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,X+P,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,P),P+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,x,U){let C=b.value,T=M+"_"+x;if(U[T]===void 0)return typeof C=="number"||typeof C=="boolean"?U[T]=C:U[T]=C.clone(),!0;{let R=U[T];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return U[T]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function p(b){let M=b.uniforms,x=0,U=16;for(let T=0,R=M.length;T<R;T++){let w=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,A=w.length;y<A;y++){let X=w[y],O=Array.isArray(X.value)?X.value:[X.value];for(let P=0,F=O.length;P<F;P++){let k=O[P],W=v(k),E=x%U,j=E%W.boundary,ht=E+j;x+=j,ht!==0&&U-ht<W.storage&&(x+=U-ht),X.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=x,x+=W.storage}}}let C=x%U;return C>0&&(x+=U-C),b.__size=x,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ha=class{constructor(t={}){let{canvas:e=e0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=pi,this.toneMappingExposure=1;let x=this,U=!1,C=0,T=0,R=null,w=-1,y=null,A=new dn,X=new dn,O=null,P=new _e(0),F=0,k=e.width,W=e.height,E=1,j=null,ht=null,lt=new dn(0,0,k,W),St=new dn(0,0,k,W),Tt=!1,z=new qs,K=!1,Rt=!1,q=new He,N=new He,st=new ct,wt=new dn,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function xt(){return R===null?E:1}let L=n;function Ht(D,mt){return e.getContext(D,mt)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",me,!1),L===null){let mt="webgl2";if(L=Ht(mt,D),L===null)throw Ht(mt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let At,Wt,Gt,yt,zt,I,S,dt,J,gt,it,Mt,Ut,Yt,ie,It,ne,pe,ye,re,Te,Re,Ne,pt;function le(){At=new fx(L),At.init(),Re=new Wv(L,At),Wt=new ox(L,At,t,Re),Gt=new Hv(L,At),Wt.reverseDepthBuffer&&u&&Gt.buffers.depth.setReversed(!0),yt=new mx(L),zt=new Rv,I=new Gv(L,At,Gt,zt,Wt,Re,yt),S=new lx(x),dt=new ux(x),J=new b0(L),Ne=new sx(L,J),gt=new dx(L,J,yt,Ne),it=new xx(L,gt,J,yt),ye=new gx(L,Wt,I),It=new ax(zt),Mt=new Av(x,S,dt,At,Wt,Ne,It),Ut=new Zv(x,zt),Yt=new Iv,ie=new Fv(At),pe=new ix(x,S,dt,Gt,it,d,l),ne=new kv(x,it,Wt),pt=new Jv(L,yt,Wt,Gt),re=new rx(L,At,yt),Te=new px(L,At,yt),yt.programs=Mt.programs,x.capabilities=Wt,x.extensions=At,x.properties=zt,x.renderLists=Yt,x.shadowMap=ne,x.state=Gt,x.info=yt}le();let Ot=new ch(x,L);this.xr=Ot,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let D=At.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=At.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(D){D!==void 0&&(E=D,this.setSize(k,W,!1))},this.getSize=function(D){return D.set(k,W)},this.setSize=function(D,mt,Bt=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=D,W=mt,e.width=Math.floor(D*E),e.height=Math.floor(mt*E),Bt===!0&&(e.style.width=D+"px",e.style.height=mt+"px"),this.setViewport(0,0,D,mt)},this.getDrawingBufferSize=function(D){return D.set(k*E,W*E).floor()},this.setDrawingBufferSize=function(D,mt,Bt){k=D,W=mt,E=Bt,e.width=Math.floor(D*Bt),e.height=Math.floor(mt*Bt),this.setViewport(0,0,D,mt)},this.getCurrentViewport=function(D){return D.copy(A)},this.getViewport=function(D){return D.copy(lt)},this.setViewport=function(D,mt,Bt,Nt){D.isVector4?lt.set(D.x,D.y,D.z,D.w):lt.set(D,mt,Bt,Nt),Gt.viewport(A.copy(lt).multiplyScalar(E).round())},this.getScissor=function(D){return D.copy(St)},this.setScissor=function(D,mt,Bt,Nt){D.isVector4?St.set(D.x,D.y,D.z,D.w):St.set(D,mt,Bt,Nt),Gt.scissor(X.copy(St).multiplyScalar(E).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(D){Gt.setScissorTest(Tt=D)},this.setOpaqueSort=function(D){j=D},this.setTransparentSort=function(D){ht=D},this.getClearColor=function(D){return D.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor.apply(pe,arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha.apply(pe,arguments)},this.clear=function(D=!0,mt=!0,Bt=!0){let Nt=0;if(D){let vt=!1;if(R!==null){let oe=R.texture.format;vt=oe===Xh||oe===Wh||oe===Gh}if(vt){let oe=R.texture.type,ge=oe===ns||oe===Xs||oe===To||oe===Lr||oe===zh||oe===Hh,be=pe.getClearColor(),Ae=pe.getClearAlpha(),De=be.r,Ue=be.g,Ce=be.b;ge?(p[0]=De,p[1]=Ue,p[2]=Ce,p[3]=Ae,L.clearBufferuiv(L.COLOR,0,p)):(v[0]=De,v[1]=Ue,v[2]=Ce,v[3]=Ae,L.clearBufferiv(L.COLOR,0,v))}else Nt|=L.COLOR_BUFFER_BIT}mt&&(Nt|=L.DEPTH_BUFFER_BIT),Bt&&(Nt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",me,!1),Yt.dispose(),ie.dispose(),zt.dispose(),S.dispose(),dt.dispose(),it.dispose(),Ne.dispose(),pt.dispose(),Mt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",so),Ot.removeEventListener("sessionend",Ps),qi.stop()};function qt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let D=yt.autoReset,mt=ne.enabled,Bt=ne.autoUpdate,Nt=ne.needsUpdate,vt=ne.type;le(),yt.autoReset=D,ne.enabled=mt,ne.autoUpdate=Bt,ne.needsUpdate=Nt,ne.type=vt}function me(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Le(D){let mt=D.target;mt.removeEventListener("dispose",Le),cn(mt)}function cn(D){bn(D),zt.remove(D)}function bn(D){let mt=zt.get(D).programs;mt!==void 0&&(mt.forEach(function(Bt){Mt.releaseProgram(Bt)}),D.isShaderMaterial&&Mt.releaseShaderCache(D))}this.renderBufferDirect=function(D,mt,Bt,Nt,vt,oe){mt===null&&(mt=Lt);let ge=vt.isMesh&&vt.matrixWorld.determinant()<0,be=Zo(D,mt,Bt,Nt,vt);Gt.setMaterial(Nt,ge);let Ae=Bt.index,De=1;if(Nt.wireframe===!0){if(Ae=gt.getWireframeAttribute(Bt),Ae===void 0)return;De=2}let Ue=Bt.drawRange,Ce=Bt.attributes.position,qe=Ue.start*De,ze=(Ue.start+Ue.count)*De;oe!==null&&(qe=Math.max(qe,oe.start*De),ze=Math.min(ze,(oe.start+oe.count)*De)),Ae!==null?(qe=Math.max(qe,0),ze=Math.min(ze,Ae.count)):Ce!=null&&(qe=Math.max(qe,0),ze=Math.min(ze,Ce.count));let Je=ze-qe;if(Je<0||Je===1/0)return;Ne.setup(vt,Nt,be,Bt,Ae);let Pn,ke=re;if(Ae!==null&&(Pn=J.get(Ae),ke=Te,ke.setIndex(Pn)),vt.isMesh)Nt.wireframe===!0?(Gt.setLineWidth(Nt.wireframeLinewidth*xt()),ke.setMode(L.LINES)):ke.setMode(L.TRIANGLES);else if(vt.isLine){let xe=Nt.linewidth;xe===void 0&&(xe=1),Gt.setLineWidth(xe*xt()),vt.isLineSegments?ke.setMode(L.LINES):vt.isLineLoop?ke.setMode(L.LINE_LOOP):ke.setMode(L.LINE_STRIP)}else vt.isPoints?ke.setMode(L.POINTS):vt.isSprite&&ke.setMode(L.TRIANGLES);if(vt.isBatchedMesh)if(vt._multiDrawInstances!==null)ke.renderMultiDrawInstances(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount,vt._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))ke.renderMultiDraw(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount);else{let xe=vt._multiDrawStarts,ni=vt._multiDrawCounts,$e=vt._multiDrawCount,hn=Ae?J.get(Ae).bytesPerElement:1,hi=zt.get(Nt).currentProgram.getUniforms();for(let zn=0;zn<$e;zn++)hi.setValue(L,"_gl_DrawID",zn),ke.render(xe[zn]/hn,ni[zn])}else if(vt.isInstancedMesh)ke.renderInstances(qe,Je,vt.count);else if(Bt.isInstancedBufferGeometry){let xe=Bt._maxInstanceCount!==void 0?Bt._maxInstanceCount:1/0,ni=Math.min(Bt.instanceCount,xe);ke.renderInstances(qe,Je,ni)}else ke.render(qe,Je)};function Xe(D,mt,Bt){D.transparent===!0&&D.side===en&&D.forceSinglePass===!1?(D.side=Zn,D.needsUpdate=!0,Ds(D,mt,Bt),D.side=ys,D.needsUpdate=!0,Ds(D,mt,Bt),D.side=en):Ds(D,mt,Bt)}this.compile=function(D,mt,Bt=null){Bt===null&&(Bt=D),m=ie.get(Bt),m.init(mt),M.push(m),Bt.traverseVisible(function(vt){vt.isLight&&vt.layers.test(mt.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),D!==Bt&&D.traverseVisible(function(vt){vt.isLight&&vt.layers.test(mt.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),m.setupLights();let Nt=new Set;return D.traverse(function(vt){if(!(vt.isMesh||vt.isPoints||vt.isLine||vt.isSprite))return;let oe=vt.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){let be=oe[ge];Xe(be,Bt,vt),Nt.add(be)}else Xe(oe,Bt,vt),Nt.add(oe)}),M.pop(),m=null,Nt},this.compileAsync=function(D,mt,Bt=null){let Nt=this.compile(D,mt,Bt);return new Promise(vt=>{function oe(){if(Nt.forEach(function(ge){zt.get(ge).currentProgram.isReady()&&Nt.delete(ge)}),Nt.size===0){vt(D);return}setTimeout(oe,10)}At.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let qn=null;function bi(D){qn&&qn(D)}function so(){qi.stop()}function Ps(){qi.start()}let qi=new sd;qi.setAnimationLoop(bi),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(D){qn=D,Ot.setAnimationLoop(D),D===null?qi.stop():qi.start()},Ot.addEventListener("sessionstart",so),Ot.addEventListener("sessionend",Ps),this.render=function(D,mt){if(mt!==void 0&&mt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),mt.parent===null&&mt.matrixWorldAutoUpdate===!0&&mt.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(mt),mt=Ot.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,mt,R),m=ie.get(D,M.length),m.init(mt),M.push(m),N.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),z.setFromProjectionMatrix(N),Rt=this.localClippingEnabled,K=It.init(this.clippingPlanes,Rt),g=Yt.get(D,b.length),g.init(),b.push(g),Ot.enabled===!0&&Ot.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();oe!==null&&ir(oe,mt,-1/0,x.sortObjects)}ir(D,mt,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(j,ht),at=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,at&&pe.addToRenderList(g,D),this.info.render.frame++,K===!0&&It.beginShadows();let Bt=m.state.shadowsArray;ne.render(Bt,D,mt),K===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();let Nt=g.opaque,vt=g.transmissive;if(m.setupLights(),mt.isArrayCamera){let oe=mt.cameras;if(vt.length>0)for(let ge=0,be=oe.length;ge<be;ge++){let Ae=oe[ge];ro(Nt,vt,D,Ae)}at&&pe.render(D);for(let ge=0,be=oe.length;ge<be;ge++){let Ae=oe[ge];Yn(g,D,Ae,Ae.viewport)}}else vt.length>0&&ro(Nt,vt,D,mt),at&&pe.render(D),Yn(g,D,mt);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),D.isScene===!0&&D.onAfterRender(x,D,mt),Ne.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(m=M[M.length-1],K===!0&&It.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function ir(D,mt,Bt,Nt){if(D.visible===!1)return;if(D.layers.test(mt.layers)){if(D.isGroup)Bt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(mt);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||z.intersectsSprite(D)){Nt&&wt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(N);let ge=it.update(D),be=D.material;be.visible&&g.push(D,ge,be,Bt,wt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||z.intersectsObject(D))){let ge=it.update(D),be=D.material;if(Nt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),wt.copy(D.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),wt.copy(ge.boundingSphere.center)),wt.applyMatrix4(D.matrixWorld).applyMatrix4(N)),Array.isArray(be)){let Ae=ge.groups;for(let De=0,Ue=Ae.length;De<Ue;De++){let Ce=Ae[De],qe=be[Ce.materialIndex];qe&&qe.visible&&g.push(D,ge,qe,Bt,wt.z,Ce)}}else be.visible&&g.push(D,ge,be,Bt,wt.z,null)}}let oe=D.children;for(let ge=0,be=oe.length;ge<be;ge++)ir(oe[ge],mt,Bt,Nt)}function Yn(D,mt,Bt,Nt){let vt=D.opaque,oe=D.transmissive,ge=D.transparent;m.setupLightsView(Bt),K===!0&&It.setGlobalState(x.clippingPlanes,Bt),Nt&&Gt.viewport(A.copy(Nt)),vt.length>0&&sr(vt,mt,Bt),oe.length>0&&sr(oe,mt,Bt),ge.length>0&&sr(ge,mt,Bt),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function ro(D,mt,Bt,Nt){if((Bt.isScene===!0?Bt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Nt.id]===void 0&&(m.state.transmissionRenderTarget[Nt.id]=new gn(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?Bn:ns,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let oe=m.state.transmissionRenderTarget[Nt.id],ge=Nt.viewport||A;oe.setSize(ge.z,ge.w);let be=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(P),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),at&&pe.render(Bt);let Ae=x.toneMapping;x.toneMapping=pi;let De=Nt.viewport;if(Nt.viewport!==void 0&&(Nt.viewport=void 0),m.setupLightsView(Nt),K===!0&&It.setGlobalState(x.clippingPlanes,Nt),sr(D,Bt,Nt),I.updateMultisampleRenderTarget(oe),I.updateRenderTargetMipmap(oe),At.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Ce=0,qe=mt.length;Ce<qe;Ce++){let ze=mt[Ce],Je=ze.object,Pn=ze.geometry,ke=ze.material,xe=ze.group;if(ke.side===en&&Je.layers.test(Nt.layers)){let ni=ke.side;ke.side=Zn,ke.needsUpdate=!0,$o(Je,Bt,Nt,Pn,ke,xe),ke.side=ni,ke.needsUpdate=!0,Ue=!0}}Ue===!0&&(I.updateMultisampleRenderTarget(oe),I.updateRenderTargetMipmap(oe))}x.setRenderTarget(be),x.setClearColor(P,F),De!==void 0&&(Nt.viewport=De),x.toneMapping=Ae}function sr(D,mt,Bt){let Nt=mt.isScene===!0?mt.overrideMaterial:null;for(let vt=0,oe=D.length;vt<oe;vt++){let ge=D[vt],be=ge.object,Ae=ge.geometry,De=Nt===null?ge.material:Nt,Ue=ge.group;be.layers.test(Bt.layers)&&$o(be,mt,Bt,Ae,De,Ue)}}function $o(D,mt,Bt,Nt,vt,oe){D.onBeforeRender(x,mt,Bt,Nt,vt,oe),D.modelViewMatrix.multiplyMatrices(Bt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),vt.onBeforeRender(x,mt,Bt,Nt,D,oe),vt.transparent===!0&&vt.side===en&&vt.forceSinglePass===!1?(vt.side=Zn,vt.needsUpdate=!0,x.renderBufferDirect(Bt,mt,Nt,vt,D,oe),vt.side=ys,vt.needsUpdate=!0,x.renderBufferDirect(Bt,mt,Nt,vt,D,oe),vt.side=en):x.renderBufferDirect(Bt,mt,Nt,vt,D,oe),D.onAfterRender(x,mt,Bt,Nt,vt,oe)}function Ds(D,mt,Bt){mt.isScene!==!0&&(mt=Lt);let Nt=zt.get(D),vt=m.state.lights,oe=m.state.shadowsArray,ge=vt.state.version,be=Mt.getParameters(D,vt.state,oe,mt,Bt),Ae=Mt.getProgramCacheKey(be),De=Nt.programs;Nt.environment=D.isMeshStandardMaterial?mt.environment:null,Nt.fog=mt.fog,Nt.envMap=(D.isMeshStandardMaterial?dt:S).get(D.envMap||Nt.environment),Nt.envMapRotation=Nt.environment!==null&&D.envMap===null?mt.environmentRotation:D.envMapRotation,De===void 0&&(D.addEventListener("dispose",Le),De=new Map,Nt.programs=De);let Ue=De.get(Ae);if(Ue!==void 0){if(Nt.currentProgram===Ue&&Nt.lightsStateVersion===ge)return ao(D,be),Ue}else be.uniforms=Mt.getUniforms(D),D.onBeforeCompile(be,x),Ue=Mt.acquireProgram(be,Ae),De.set(Ae,Ue),Nt.uniforms=be.uniforms;let Ce=Nt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ce.clippingPlanes=It.uniform),ao(D,be),Nt.needsLights=Cl(D),Nt.lightsStateVersion=ge,Nt.needsLights&&(Ce.ambientLightColor.value=vt.state.ambient,Ce.lightProbe.value=vt.state.probe,Ce.directionalLights.value=vt.state.directional,Ce.directionalLightShadows.value=vt.state.directionalShadow,Ce.spotLights.value=vt.state.spot,Ce.spotLightShadows.value=vt.state.spotShadow,Ce.rectAreaLights.value=vt.state.rectArea,Ce.ltc_1.value=vt.state.rectAreaLTC1,Ce.ltc_2.value=vt.state.rectAreaLTC2,Ce.pointLights.value=vt.state.point,Ce.pointLightShadows.value=vt.state.pointShadow,Ce.hemisphereLights.value=vt.state.hemi,Ce.directionalShadowMap.value=vt.state.directionalShadowMap,Ce.directionalShadowMatrix.value=vt.state.directionalShadowMatrix,Ce.spotShadowMap.value=vt.state.spotShadowMap,Ce.spotLightMatrix.value=vt.state.spotLightMatrix,Ce.spotLightMap.value=vt.state.spotLightMap,Ce.pointShadowMap.value=vt.state.pointShadowMap,Ce.pointShadowMatrix.value=vt.state.pointShadowMatrix),Nt.currentProgram=Ue,Nt.uniformsList=null,Ue}function oo(D){if(D.uniformsList===null){let mt=D.currentProgram.getUniforms();D.uniformsList=Cr.seqWithValue(mt.seq,D.uniforms)}return D.uniformsList}function ao(D,mt){let Bt=zt.get(D);Bt.outputColorSpace=mt.outputColorSpace,Bt.batching=mt.batching,Bt.batchingColor=mt.batchingColor,Bt.instancing=mt.instancing,Bt.instancingColor=mt.instancingColor,Bt.instancingMorph=mt.instancingMorph,Bt.skinning=mt.skinning,Bt.morphTargets=mt.morphTargets,Bt.morphNormals=mt.morphNormals,Bt.morphColors=mt.morphColors,Bt.morphTargetsCount=mt.morphTargetsCount,Bt.numClippingPlanes=mt.numClippingPlanes,Bt.numIntersection=mt.numClipIntersection,Bt.vertexAlphas=mt.vertexAlphas,Bt.vertexTangents=mt.vertexTangents,Bt.toneMapping=mt.toneMapping}function Zo(D,mt,Bt,Nt,vt){mt.isScene!==!0&&(mt=Lt),I.resetTextureUnits();let oe=mt.fog,ge=Nt.isMeshStandardMaterial?mt.environment:null,be=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gr,Ae=(Nt.isMeshStandardMaterial?dt:S).get(Nt.envMap||ge),De=Nt.vertexColors===!0&&!!Bt.attributes.color&&Bt.attributes.color.itemSize===4,Ue=!!Bt.attributes.tangent&&(!!Nt.normalMap||Nt.anisotropy>0),Ce=!!Bt.morphAttributes.position,qe=!!Bt.morphAttributes.normal,ze=!!Bt.morphAttributes.color,Je=pi;Nt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Je=x.toneMapping);let Pn=Bt.morphAttributes.position||Bt.morphAttributes.normal||Bt.morphAttributes.color,ke=Pn!==void 0?Pn.length:0,xe=zt.get(Nt),ni=m.state.lights;if(K===!0&&(Rt===!0||D!==y)){let $n=D===y&&Nt.id===w;It.setState(Nt,D,$n)}let $e=!1;Nt.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==ni.state.version||xe.outputColorSpace!==be||vt.isBatchedMesh&&xe.batching===!1||!vt.isBatchedMesh&&xe.batching===!0||vt.isBatchedMesh&&xe.batchingColor===!0&&vt.colorTexture===null||vt.isBatchedMesh&&xe.batchingColor===!1&&vt.colorTexture!==null||vt.isInstancedMesh&&xe.instancing===!1||!vt.isInstancedMesh&&xe.instancing===!0||vt.isSkinnedMesh&&xe.skinning===!1||!vt.isSkinnedMesh&&xe.skinning===!0||vt.isInstancedMesh&&xe.instancingColor===!0&&vt.instanceColor===null||vt.isInstancedMesh&&xe.instancingColor===!1&&vt.instanceColor!==null||vt.isInstancedMesh&&xe.instancingMorph===!0&&vt.morphTexture===null||vt.isInstancedMesh&&xe.instancingMorph===!1&&vt.morphTexture!==null||xe.envMap!==Ae||Nt.fog===!0&&xe.fog!==oe||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==It.numPlanes||xe.numIntersection!==It.numIntersection)||xe.vertexAlphas!==De||xe.vertexTangents!==Ue||xe.morphTargets!==Ce||xe.morphNormals!==qe||xe.morphColors!==ze||xe.toneMapping!==Je||xe.morphTargetsCount!==ke)&&($e=!0):($e=!0,xe.__version=Nt.version);let hn=xe.currentProgram;$e===!0&&(hn=Ds(Nt,mt,vt));let hi=!1,zn=!1,ls=!1,sn=hn.getUniforms(),ui=xe.uniforms;if(Gt.useProgram(hn.program)&&(hi=!0,zn=!0,ls=!0),Nt.id!==w&&(w=Nt.id,zn=!0),hi||y!==D){Gt.buffers.depth.getReversed()?(q.copy(D.projectionMatrix),i0(q),s0(q),sn.setValue(L,"projectionMatrix",q)):sn.setValue(L,"projectionMatrix",D.projectionMatrix),sn.setValue(L,"viewMatrix",D.matrixWorldInverse);let Ni=sn.map.cameraPosition;Ni!==void 0&&Ni.setValue(L,st.setFromMatrixPosition(D.matrixWorld)),Wt.logarithmicDepthBuffer&&sn.setValue(L,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Nt.isMeshPhongMaterial||Nt.isMeshToonMaterial||Nt.isMeshLambertMaterial||Nt.isMeshBasicMaterial||Nt.isMeshStandardMaterial||Nt.isShaderMaterial)&&sn.setValue(L,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,zn=!0,ls=!0)}if(vt.isSkinnedMesh){sn.setOptional(L,vt,"bindMatrix"),sn.setOptional(L,vt,"bindMatrixInverse");let $n=vt.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),sn.setValue(L,"boneTexture",$n.boneTexture,I))}vt.isBatchedMesh&&(sn.setOptional(L,vt,"batchingTexture"),sn.setValue(L,"batchingTexture",vt._matricesTexture,I),sn.setOptional(L,vt,"batchingIdTexture"),sn.setValue(L,"batchingIdTexture",vt._indirectTexture,I),sn.setOptional(L,vt,"batchingColorTexture"),vt._colorsTexture!==null&&sn.setValue(L,"batchingColorTexture",vt._colorsTexture,I));let Ls=Bt.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0)&&ye.update(vt,Bt,hn),(zn||xe.receiveShadow!==vt.receiveShadow)&&(xe.receiveShadow=vt.receiveShadow,sn.setValue(L,"receiveShadow",vt.receiveShadow)),Nt.isMeshGouraudMaterial&&Nt.envMap!==null&&(ui.envMap.value=Ae,ui.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Nt.isMeshStandardMaterial&&Nt.envMap===null&&mt.environment!==null&&(ui.envMapIntensity.value=mt.environmentIntensity),zn&&(sn.setValue(L,"toneMappingExposure",x.toneMappingExposure),xe.needsLights&&Jo(ui,ls),oe&&Nt.fog===!0&&Ut.refreshFogUniforms(ui,oe),Ut.refreshMaterialUniforms(ui,Nt,E,W,m.state.transmissionRenderTarget[D.id]),Cr.upload(L,oo(xe),ui,I)),Nt.isShaderMaterial&&Nt.uniformsNeedUpdate===!0&&(Cr.upload(L,oo(xe),ui,I),Nt.uniformsNeedUpdate=!1),Nt.isSpriteMaterial&&sn.setValue(L,"center",vt.center),sn.setValue(L,"modelViewMatrix",vt.modelViewMatrix),sn.setValue(L,"normalMatrix",vt.normalMatrix),sn.setValue(L,"modelMatrix",vt.matrixWorld),Nt.isShaderMaterial||Nt.isRawShaderMaterial){let $n=Nt.uniformsGroups;for(let Ni=0,Fi=$n.length;Ni<Fi;Ni++){let cs=$n[Ni];pt.update(cs,hn),pt.bind(cs,hn)}}return hn}function Jo(D,mt){D.ambientLightColor.needsUpdate=mt,D.lightProbe.needsUpdate=mt,D.directionalLights.needsUpdate=mt,D.directionalLightShadows.needsUpdate=mt,D.pointLights.needsUpdate=mt,D.pointLightShadows.needsUpdate=mt,D.spotLights.needsUpdate=mt,D.spotLightShadows.needsUpdate=mt,D.rectAreaLights.needsUpdate=mt,D.hemisphereLights.needsUpdate=mt}function Cl(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,mt,Bt){zt.get(D.texture).__webglTexture=mt,zt.get(D.depthTexture).__webglTexture=Bt;let Nt=zt.get(D);Nt.__hasExternalTextures=!0,Nt.__autoAllocateDepthBuffer=Bt===void 0,Nt.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,mt){let Bt=zt.get(D);Bt.__webglFramebuffer=mt,Bt.__useDefaultFramebuffer=mt===void 0},this.setRenderTarget=function(D,mt=0,Bt=0){R=D,C=mt,T=Bt;let Nt=!0,vt=null,oe=!1,ge=!1;if(D){let Ae=zt.get(D);if(Ae.__useDefaultFramebuffer!==void 0)Gt.bindFramebuffer(L.FRAMEBUFFER,null),Nt=!1;else if(Ae.__webglFramebuffer===void 0)I.setupRenderTarget(D);else if(Ae.__hasExternalTextures)I.rebindTextures(D,zt.get(D.texture).__webglTexture,zt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Ce=D.depthTexture;if(Ae.__boundDepthTexture!==Ce){if(Ce!==null&&zt.has(Ce)&&(D.width!==Ce.image.width||D.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(D)}}let De=D.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ge=!0);let Ue=zt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ue[mt])?vt=Ue[mt][Bt]:vt=Ue[mt],oe=!0):D.samples>0&&I.useMultisampledRTT(D)===!1?vt=zt.get(D).__webglMultisampledFramebuffer:Array.isArray(Ue)?vt=Ue[Bt]:vt=Ue,A.copy(D.viewport),X.copy(D.scissor),O=D.scissorTest}else A.copy(lt).multiplyScalar(E).floor(),X.copy(St).multiplyScalar(E).floor(),O=Tt;if(Gt.bindFramebuffer(L.FRAMEBUFFER,vt)&&Nt&&Gt.drawBuffers(D,vt),Gt.viewport(A),Gt.scissor(X),Gt.setScissorTest(O),oe){let Ae=zt.get(D.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ae.__webglTexture,Bt)}else if(ge){let Ae=zt.get(D.texture),De=mt||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.__webglTexture,Bt||0,De)}w=-1},this.readRenderTargetPixels=function(D,mt,Bt,Nt,vt,oe,ge){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=zt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),be){Gt.bindFramebuffer(L.FRAMEBUFFER,be);try{let Ae=D.texture,De=Ae.format,Ue=Ae.type;if(!Wt.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}mt>=0&&mt<=D.width-Nt&&Bt>=0&&Bt<=D.height-vt&&L.readPixels(mt,Bt,Nt,vt,Re.convert(De),Re.convert(Ue),oe)}finally{let Ae=R!==null?zt.get(R).__webglFramebuffer:null;Gt.bindFramebuffer(L.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(D,mt,Bt,Nt,vt,oe,ge){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=zt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),be){let Ae=D.texture,De=Ae.format,Ue=Ae.type;if(!Wt.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(mt>=0&&mt<=D.width-Nt&&Bt>=0&&Bt<=D.height-vt){Gt.bindFramebuffer(L.FRAMEBUFFER,be);let Ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ce),L.bufferData(L.PIXEL_PACK_BUFFER,oe.byteLength,L.STREAM_READ),L.readPixels(mt,Bt,Nt,vt,Re.convert(De),Re.convert(Ue),0);let qe=R!==null?zt.get(R).__webglFramebuffer:null;Gt.bindFramebuffer(L.FRAMEBUFFER,qe);let ze=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await n0(L,ze,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,oe),L.deleteBuffer(Ce),L.deleteSync(ze),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,mt=null,Bt=0){D.isTexture!==!0&&(vo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),mt=arguments[0]||null,D=arguments[1]);let Nt=Math.pow(2,-Bt),vt=Math.floor(D.image.width*Nt),oe=Math.floor(D.image.height*Nt),ge=mt!==null?mt.x:0,be=mt!==null?mt.y:0;I.setTexture2D(D,0),L.copyTexSubImage2D(L.TEXTURE_2D,Bt,0,0,ge,be,vt,oe),Gt.unbindTexture()},this.copyTextureToTexture=function(D,mt,Bt=null,Nt=null,vt=0){D.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture function signature has changed."),Nt=arguments[0]||null,D=arguments[1],mt=arguments[2],vt=arguments[3]||0,Bt=null);let oe,ge,be,Ae,De,Ue,Ce,qe,ze,Je=D.isCompressedTexture?D.mipmaps[vt]:D.image;Bt!==null?(oe=Bt.max.x-Bt.min.x,ge=Bt.max.y-Bt.min.y,be=Bt.isBox3?Bt.max.z-Bt.min.z:1,Ae=Bt.min.x,De=Bt.min.y,Ue=Bt.isBox3?Bt.min.z:0):(oe=Je.width,ge=Je.height,be=Je.depth||1,Ae=0,De=0,Ue=0),Nt!==null?(Ce=Nt.x,qe=Nt.y,ze=Nt.z):(Ce=0,qe=0,ze=0);let Pn=Re.convert(mt.format),ke=Re.convert(mt.type),xe;mt.isData3DTexture?(I.setTexture3D(mt,0),xe=L.TEXTURE_3D):mt.isDataArrayTexture||mt.isCompressedArrayTexture?(I.setTexture2DArray(mt,0),xe=L.TEXTURE_2D_ARRAY):(I.setTexture2D(mt,0),xe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,mt.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mt.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,mt.unpackAlignment);let ni=L.getParameter(L.UNPACK_ROW_LENGTH),$e=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hn=L.getParameter(L.UNPACK_SKIP_PIXELS),hi=L.getParameter(L.UNPACK_SKIP_ROWS),zn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Je.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Je.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ae),L.pixelStorei(L.UNPACK_SKIP_ROWS,De),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ue);let ls=D.isDataArrayTexture||D.isData3DTexture,sn=mt.isDataArrayTexture||mt.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let ui=zt.get(D),Ls=zt.get(mt),$n=zt.get(ui.__renderTarget),Ni=zt.get(Ls.__renderTarget);Gt.bindFramebuffer(L.READ_FRAMEBUFFER,$n.__webglFramebuffer),Gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Fi=0;Fi<be;Fi++)ls&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.get(D).__webglTexture,vt,Ue+Fi),D.isDepthTexture?(sn&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.get(mt).__webglTexture,vt,ze+Fi),L.blitFramebuffer(Ae,De,oe,ge,Ce,qe,oe,ge,L.DEPTH_BUFFER_BIT,L.NEAREST)):sn?L.copyTexSubImage3D(xe,vt,Ce,qe,ze+Fi,Ae,De,oe,ge):L.copyTexSubImage2D(xe,vt,Ce,qe,ze+Fi,Ae,De,oe,ge);Gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else sn?D.isDataTexture||D.isData3DTexture?L.texSubImage3D(xe,vt,Ce,qe,ze,oe,ge,be,Pn,ke,Je.data):mt.isCompressedArrayTexture?L.compressedTexSubImage3D(xe,vt,Ce,qe,ze,oe,ge,be,Pn,Je.data):L.texSubImage3D(xe,vt,Ce,qe,ze,oe,ge,be,Pn,ke,Je):D.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,vt,Ce,qe,oe,ge,Pn,ke,Je.data):D.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,vt,Ce,qe,Je.width,Je.height,Pn,Je.data):L.texSubImage2D(L.TEXTURE_2D,vt,Ce,qe,oe,ge,Pn,ke,Je);L.pixelStorei(L.UNPACK_ROW_LENGTH,ni),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$e),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hn),L.pixelStorei(L.UNPACK_SKIP_ROWS,hi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zn),vt===0&&mt.generateMipmaps&&L.generateMipmap(xe),Gt.unbindTexture()},this.copyTextureToTexture3D=function(D,mt,Bt=null,Nt=null,vt=0){return D.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Bt=arguments[0]||null,Nt=arguments[1]||null,D=arguments[2],mt=arguments[3],vt=arguments[4]||0),vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,mt,Bt,Nt,vt)},this.initRenderTarget=function(D){zt.get(D).__webglFramebuffer===void 0&&I.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?I.setTextureCube(D,0):D.isData3DTexture?I.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?I.setTexture2DArray(D,0):I.setTexture2D(D,0),Gt.unbindTexture()},this.resetState=function(){C=0,T=0,R=null,Gt.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=We._getDrawingBufferColorSpace(t),e.unpackColorSpace=We._getUnpackColorSpace()}},kr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ss=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new ct,Po=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ai(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Do=class extends ws{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yr,fo=new ct,_r=new ct,Mr=new ct,br=new Xt,po=new Xt,cd=new He,ya=new ct,mo=new ct,_a=new ct,Ef=new Xt,rc=new Xt,Tf=new Xt,Ga=class extends xn{constructor(t=new Do){if(super(),this.isSprite=!0,this.type="Sprite",yr===void 0){yr=new Ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Va(e,5);yr.setIndex([0,1,2,0,2,3]),yr.setAttribute("position",new Po(n,3,0,!1)),yr.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=yr,this.material=t,this.center=new Xt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_r.setFromMatrixScale(this.matrixWorld),cd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_r.multiplyScalar(-Mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ma(ya.set(-.5,-.5,0),Mr,o,_r,s,r),Ma(mo.set(.5,-.5,0),Mr,o,_r,s,r),Ma(_a.set(.5,.5,0),Mr,o,_r,s,r),Ef.set(0,0),rc.set(1,0),Tf.set(1,1);let a=t.ray.intersectTriangle(ya,mo,_a,!1,fo);if(a===null&&(Ma(mo.set(-.5,.5,0),Mr,o,_r,s,r),rc.set(0,1),a=t.ray.intersectTriangle(ya,_a,mo,!1,fo),a===null))return;let l=t.ray.origin.distanceTo(fo);l<t.near||l>t.far||e.push({distance:l,point:fo.clone(),uv:xs.getInterpolation(fo,ya,mo,_a,Ef,rc,Tf,new Xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ma(i,t,e,n,s,r){br.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(po.x=r*br.x-s*br.y,po.y=s*br.x+r*br.y):po.copy(br),i.copy(t),i.x+=po.x,i.y+=po.y,i.applyMatrix4(cd)}var ba=new ct,Af=new ct,Wa=class extends xn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){ba.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(ba);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){ba.setFromMatrixPosition(t.matrixWorld),Af.setFromMatrixPosition(this.matrixWorld);let n=ba.distanceTo(Af)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var hh=class extends An{constructor(t=null,e=1,n=1,s,r,o,a,l,c=oi,h=oi,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new He,Rf=new He,wa=[],Cf=new is,Kv=new He,go=new Fe,xo=new ss,Jn=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),Cf.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(Cf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),xo.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),t.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),Rf.multiplyMatrices(n,wr),go.matrixWorld=Rf,go.raycast(t,wa);for(let o=0,a=wa.length;o<a;o++){let l=wa[o];l.instanceId=r,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(s*this.count),s,this.count,Vh,Oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Kn=class extends An{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Xt:new ct);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new ct,s=[],r=[],o=[],a=new ct,l=new He;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new ct)}r[0]=new ct,o[0]=new ct;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ln(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ln(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lo=class extends mi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uh=class extends Lo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Sa=new ct,oc=new Zh,ac=new Zh,lc=new Zh,fh=class extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ct){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),c=Sa);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),oc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),ac.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),lc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ac.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),lc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(oc.calc(l),ac.calc(l),lc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function If(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function jv(i,t){let e=1-i;return e*e*t}function Qv(i,t){return 2*(1-i)*i*t}function t1(i,t){return i*i*t}function wo(i,t,e,n){return jv(i,t)+Qv(i,e)+t1(i,n)}function e1(i,t){let e=1-i;return e*e*e*t}function n1(i,t){let e=1-i;return 3*e*e*i*t}function i1(i,t){return 3*(1-i)*i*i*t}function s1(i,t){return i*i*i*t}function So(i,t,e,n,s){return e1(i,t)+n1(i,e)+i1(i,n)+s1(i,s)}var Xa=class extends mi{constructor(t=new Xt,e=new Xt,n=new Xt,s=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(So(t,s.x,r.x,o.x,a.x),So(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dh=class extends mi{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(So(t,s.x,r.x,o.x,a.x),So(t,s.y,r.y,o.y,a.y),So(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends mi{constructor(t=new Xt,e=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ph=class extends mi{constructor(t=new ct,e=new ct){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends mi{constructor(t=new Xt,e=new Xt,n=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mh=class extends mi{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y),wo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(If(a,l.x,c.x,h.x,f.x),If(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Xt().fromArray(s))}return this}},gh=Object.freeze({__proto__:null,ArcCurve:uh,CatmullRomCurve3:fh,CubicBezierCurve:Xa,CubicBezierCurve3:dh,EllipseCurve:Lo,LineCurve:qa,LineCurve3:ph,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:mh,SplineCurve:$a}),xh=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gh[s.type]().fromJSON(s))}return this}},Za=class extends xh{constructor(t){super(),this.type="Path",this.currentPoint=new Xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qa(this.currentPoint.clone(),new Xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ya(this.currentPoint.clone(),new Xt(t,e),new Xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Xa(this.currentPoint.clone(),new Xt(t,e),new Xt(n,s),new Xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $a(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Lo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Es=class i extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ct,h=new Xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],g=n/2,m=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(d,2));function b(){let x=new ct,U=new ct,C=0,T=(e-t)/n;for(let R=0;R<=r;R++){let w=[],y=R/r,A=y*(e-t)+t;for(let X=0;X<=s;X++){let O=X/s,P=O*l+a,F=Math.sin(P),k=Math.cos(P);U.x=A*F,U.y=-y*n+g,U.z=A*k,f.push(U.x,U.y,U.z),x.set(F,T,k).normalize(),u.push(x.x,x.y,x.z),d.push(O,1-y),w.push(p++)}v.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let y=v[w][R],A=v[w+1][R],X=v[w+1][R+1],O=v[w][R+1];(t>0||w!==0)&&(h.push(y,A,O),C+=3),(e>0||w!==r-1)&&(h.push(A,X,O),C+=3)}c.addGroup(m,C,0),m+=C}function M(x){let U=p,C=new Xt,T=new ct,R=0,w=x===!0?t:e,y=x===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,g*y,0),u.push(0,y,0),d.push(.5,.5),p++;let A=p;for(let X=0;X<=s;X++){let P=X/s*l+a,F=Math.cos(P),k=Math.sin(P);T.x=w*k,T.y=g*y,T.z=w*F,f.push(T.x,T.y,T.z),u.push(0,y,0),C.x=F*.5+.5,C.y=k*.5*y+.5,d.push(C.x,C.y),p++}for(let X=0;X<s;X++){let O=U+X,P=A+X;x===!0?h.push(P,P+1,O):h.push(P+1,P,O),R+=3}c.addGroup(m,R,x===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ja=class i extends Ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new ct,x=new ct,U=new ct;for(let C=0;C<e.length;C+=3)d(e[C+0],M),d(e[C+1],x),d(e[C+2],U),l(M,x,U,b)}function l(b,M,x,U){let C=U+1,T=[];for(let R=0;R<=C;R++){T[R]=[];let w=b.clone().lerp(x,R/C),y=M.clone().lerp(x,R/C),A=C-R;for(let X=0;X<=A;X++)X===0&&R===C?T[R][X]=w:T[R][X]=w.clone().lerp(y,X/A)}for(let R=0;R<C;R++)for(let w=0;w<2*(C-R)-1;w++){let y=Math.floor(w/2);w%2===0?(u(T[R][y+1]),u(T[R+1][y]),u(T[R][y])):(u(T[R][y+1]),u(T[R+1][y+1]),u(T[R+1][y]))}}function c(b){let M=new ct;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(b),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let b=new ct;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let x=g(b)/2/Math.PI+.5,U=m(b)/Math.PI+.5;o.push(x,1-U)}p(),f()}function f(){for(let b=0;b<o.length;b+=6){let M=o[b+0],x=o[b+2],U=o[b+4],C=Math.max(M,x,U),T=Math.min(M,x,U);C>.9&&T<.1&&(M<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),U<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,M){let x=b*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function p(){let b=new ct,M=new ct,x=new ct,U=new ct,C=new Xt,T=new Xt,R=new Xt;for(let w=0,y=0;w<r.length;w+=9,y+=6){b.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),C.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),U.copy(b).add(M).add(x).divideScalar(3);let A=g(U);v(C,y+0,b,A),v(T,y+2,M,A),v(R,y+4,x,A)}}function v(b,M,x,U){U<0&&b.x===1&&(o[M]=b.x-1),x.x===0&&x.z===0&&(o[M]=U/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Ka=class i extends Ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gi=class extends Za{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Za().fromJSON(s))}return this}},r1={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=h1(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)f=i[p],u=i[p+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Uo(r,o,e,a,l,d,0),o}};function hd(i,t,e,n,s){let r,o;if(s===M1(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Pf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Pf(r,i[r],i[r+1],o);return o&&cl(o,o.next)&&(Fo(o),o=o.next),o}function Ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cl(e,e.next)||mn(e.prev,e,e.next)===0)){if(Fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Uo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&m1(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?a1(i,n,s,r):o1(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Fo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=l1(Ys(i),t,e),Uo(i,t,e,n,s,r,2)):o===2&&c1(i,t,e,n,s,r):Uo(Ys(i),t,e,n,s,r,1);break}}}function o1(i){let t=i.prev,e=i,n=i.next;if(mn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Er(s,a,r,l,o,c,p.x,p.y)&&mn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function a1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(mn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<f?h<u?h:u:f<u?f:u,v=a>l?a>c?a:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,m=vh(d,p,t,e,n),b=vh(v,g,t,e,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=m&&x&&x.z<=b;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Er(a,h,l,f,c,u,M.x,M.y)&&mn(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Er(a,h,l,f,c,u,x.x,x.y)&&mn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Er(a,h,l,f,c,u,M.x,M.y)&&mn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Er(a,h,l,f,c,u,x.x,x.y)&&mn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function l1(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!cl(s,r)&&ud(s,n,n.next,r)&&No(s,r)&&No(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Fo(n),Fo(n.next),n=i=r),n=n.next}while(n!==i);return Ys(n)}function c1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&v1(o,a)){let l=fd(o,a);o=Ys(o,o.next),l=Ys(l,l.next),Uo(o,t,e,n,s,r,0),Uo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function h1(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=hd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(x1(c));for(s.sort(u1),r=0;r<s.length;r++)e=f1(s[r],e);return e}function u1(i,t){return i.x-t.x}function f1(i,t){let e=d1(i,t);if(!e)return t;let n=fd(e,i);return Ys(n,n.next),Ys(e,e.next)}function d1(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Er(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),No(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&p1(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function p1(i,t){return mn(i.prev,i,t.prev)<0&&mn(t.next,i,i.next)<0}function m1(i,t,e,n){let s=i;do s.z===0&&(s.z=vh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,g1(s)}function g1(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function vh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function x1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Er(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function v1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!y1(i,t)&&(No(i,t)&&No(t,i)&&_1(i,t)&&(mn(i.prev,i,t.prev)||mn(i,t.prev,t))||cl(i,t)&&mn(i.prev,i,i.next)>0&&mn(t.prev,t,t.next)>0)}function mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cl(i,t){return i.x===t.x&&i.y===t.y}function ud(i,t,e,n){let s=Ta(mn(i,t,e)),r=Ta(mn(i,t,n)),o=Ta(mn(e,n,i)),a=Ta(mn(e,n,t));return!!(s!==r&&o!==a||s===0&&Ea(i,e,t)||r===0&&Ea(i,n,t)||o===0&&Ea(e,i,n)||a===0&&Ea(e,t,n))}function Ea(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ta(i){return i>0?1:i<0?-1:0}function y1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ud(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function No(i,t){return mn(i.prev,i,i.next)<0?mn(i,t,i.next)>=0&&mn(i,i.prev,t)>=0:mn(i,t,i.prev)<0||mn(i,i.next,t)<0}function _1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fd(i,t){let e=new yh(i.i,i.x,i.y),n=new yh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pf(i,t,e,n){let s=new yh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function M1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var vs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Df(t),Lf(n,t);let o=t.length;e.forEach(Df);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Lf(n,e[l]);let a=r1.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Df(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ja=class i extends Ve{constructor(t=new gi([new Xt(.5,.5),new Xt(-.5,.5),new Xt(-.5,-.5),new Xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:b1,M,x=!1,U,C,T,R;m&&(M=m.getSpacedPoints(h),x=!0,u=!1,U=m.computeFrenetFrames(h,!1),C=new ct,T=new ct,R=new ct),u||(g=0,d=0,p=0,v=0);let w=a.extractPoints(c),y=w.shape,A=w.holes;if(!vs.isClockWise(y)){y=y.reverse();for(let at=0,xt=A.length;at<xt;at++){let L=A[at];vs.isClockWise(L)&&(A[at]=L.reverse())}}let O=vs.triangulateShape(y,A),P=y;for(let at=0,xt=A.length;at<xt;at++){let L=A[at];y=y.concat(L)}function F(at,xt,L){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(xt,L)}let k=y.length,W=O.length;function E(at,xt,L){let Ht,At,Wt,Gt=at.x-xt.x,yt=at.y-xt.y,zt=L.x-at.x,I=L.y-at.y,S=Gt*Gt+yt*yt,dt=Gt*I-yt*zt;if(Math.abs(dt)>Number.EPSILON){let J=Math.sqrt(S),gt=Math.sqrt(zt*zt+I*I),it=xt.x-yt/J,Mt=xt.y+Gt/J,Ut=L.x-I/gt,Yt=L.y+zt/gt,ie=((Ut-it)*I-(Yt-Mt)*zt)/(Gt*I-yt*zt);Ht=it+Gt*ie-at.x,At=Mt+yt*ie-at.y;let It=Ht*Ht+At*At;if(It<=2)return new Xt(Ht,At);Wt=Math.sqrt(It/2)}else{let J=!1;Gt>Number.EPSILON?zt>Number.EPSILON&&(J=!0):Gt<-Number.EPSILON?zt<-Number.EPSILON&&(J=!0):Math.sign(yt)===Math.sign(I)&&(J=!0),J?(Ht=-yt,At=Gt,Wt=Math.sqrt(S)):(Ht=Gt,At=yt,Wt=Math.sqrt(S/2))}return new Xt(Ht/Wt,At/Wt)}let j=[];for(let at=0,xt=P.length,L=xt-1,Ht=at+1;at<xt;at++,L++,Ht++)L===xt&&(L=0),Ht===xt&&(Ht=0),j[at]=E(P[at],P[L],P[Ht]);let ht=[],lt,St=j.concat();for(let at=0,xt=A.length;at<xt;at++){let L=A[at];lt=[];for(let Ht=0,At=L.length,Wt=At-1,Gt=Ht+1;Ht<At;Ht++,Wt++,Gt++)Wt===At&&(Wt=0),Gt===At&&(Gt=0),lt[Ht]=E(L[Ht],L[Wt],L[Gt]);ht.push(lt),St=St.concat(lt)}for(let at=0;at<g;at++){let xt=at/g,L=d*Math.cos(xt*Math.PI/2),Ht=p*Math.sin(xt*Math.PI/2)+v;for(let At=0,Wt=P.length;At<Wt;At++){let Gt=F(P[At],j[At],Ht);q(Gt.x,Gt.y,-L)}for(let At=0,Wt=A.length;At<Wt;At++){let Gt=A[At];lt=ht[At];for(let yt=0,zt=Gt.length;yt<zt;yt++){let I=F(Gt[yt],lt[yt],Ht);q(I.x,I.y,-L)}}}let Tt=p+v;for(let at=0;at<k;at++){let xt=u?F(y[at],St[at],Tt):y[at];x?(T.copy(U.normals[0]).multiplyScalar(xt.x),C.copy(U.binormals[0]).multiplyScalar(xt.y),R.copy(M[0]).add(T).add(C),q(R.x,R.y,R.z)):q(xt.x,xt.y,0)}for(let at=1;at<=h;at++)for(let xt=0;xt<k;xt++){let L=u?F(y[xt],St[xt],Tt):y[xt];x?(T.copy(U.normals[at]).multiplyScalar(L.x),C.copy(U.binormals[at]).multiplyScalar(L.y),R.copy(M[at]).add(T).add(C),q(R.x,R.y,R.z)):q(L.x,L.y,f/h*at)}for(let at=g-1;at>=0;at--){let xt=at/g,L=d*Math.cos(xt*Math.PI/2),Ht=p*Math.sin(xt*Math.PI/2)+v;for(let At=0,Wt=P.length;At<Wt;At++){let Gt=F(P[At],j[At],Ht);q(Gt.x,Gt.y,f+L)}for(let At=0,Wt=A.length;At<Wt;At++){let Gt=A[At];lt=ht[At];for(let yt=0,zt=Gt.length;yt<zt;yt++){let I=F(Gt[yt],lt[yt],Ht);x?q(I.x,I.y+M[h-1].y,M[h-1].x+L):q(I.x,I.y,f+L)}}}z(),K();function z(){let at=s.length/3;if(u){let xt=0,L=k*xt;for(let Ht=0;Ht<W;Ht++){let At=O[Ht];N(At[2]+L,At[1]+L,At[0]+L)}xt=h+g*2,L=k*xt;for(let Ht=0;Ht<W;Ht++){let At=O[Ht];N(At[0]+L,At[1]+L,At[2]+L)}}else{for(let xt=0;xt<W;xt++){let L=O[xt];N(L[2],L[1],L[0])}for(let xt=0;xt<W;xt++){let L=O[xt];N(L[0]+k*h,L[1]+k*h,L[2]+k*h)}}n.addGroup(at,s.length/3-at,0)}function K(){let at=s.length/3,xt=0;Rt(P,xt),xt+=P.length;for(let L=0,Ht=A.length;L<Ht;L++){let At=A[L];Rt(At,xt),xt+=At.length}n.addGroup(at,s.length/3-at,1)}function Rt(at,xt){let L=at.length;for(;--L>=0;){let Ht=L,At=L-1;At<0&&(At=at.length-1);for(let Wt=0,Gt=h+g*2;Wt<Gt;Wt++){let yt=k*Wt,zt=k*(Wt+1),I=xt+Ht+yt,S=xt+At+yt,dt=xt+At+zt,J=xt+Ht+zt;st(I,S,dt,J)}}}function q(at,xt,L){l.push(at),l.push(xt),l.push(L)}function N(at,xt,L){wt(at),wt(xt),wt(L);let Ht=s.length/3,At=b.generateTopUV(n,s,Ht-3,Ht-2,Ht-1);Lt(At[0]),Lt(At[1]),Lt(At[2])}function st(at,xt,L,Ht){wt(at),wt(xt),wt(Ht),wt(xt),wt(L),wt(Ht);let At=s.length/3,Wt=b.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);Lt(Wt[0]),Lt(Wt[1]),Lt(Wt[3]),Lt(Wt[1]),Lt(Wt[2]),Lt(Wt[3])}function wt(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function Lt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return w1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gh[s.type]().fromJSON(s)),new i(n,t.options)}},b1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Xt(r,o),new Xt(a,l),new Xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Xt(o,1-l),new Xt(c,1-f),new Xt(u,1-p),new Xt(v,1-m)]:[new Xt(a,1-l),new Xt(h,1-f),new Xt(d,1-p),new Xt(g,1-m)]}};function w1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var $s=class i extends Ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Zs=class i extends Ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new ct,p=new Xt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let b=m+g,M=b,x=b+n+1,U=b+n+2,C=b+1;a.push(M,x,C),a.push(x,U,C)}}this.setIndex(a),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},os=class i extends Ve{constructor(t=new gi([new Xt(0,.5),new Xt(-.5,-.5),new Xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;vs.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];vs.isClockWise(b)===!0&&(p[g]=b.reverse())}let v=vs.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];d=d.concat(b)}for(let g=0,m=d.length;g<m;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,m=v.length;g<m;g++){let b=v[g],M=b[0]+f,x=b[1]+f,U=b[2]+f;n.push(M,x,U),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return S1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function S1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ts=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new ct,u=new ct,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let U=0;U<=e;U++){let C=U/e;f.x=-t*Math.cos(s+C*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+C*r)*Math.sin(o+M*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(C+x,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let M=h[m][b+1],x=h[m][b],U=h[m+1][b],C=h[m+1][b+1];(m!==0||o>0)&&d.push(M,x,C),(m!==n-1||l<Math.PI)&&d.push(x,U,C)}this.setIndex(d),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qa=class extends rn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Qe=class extends ws{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jf,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Aa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function E1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_h=class extends zr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=t,a=2*e-n;break;case Iu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:o=t,l=2*n-e;break;case Iu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let U=0;U!==a;++U)r[U]=m*o[h+U]+b*o[c+U]+M*o[l+U]+x*o[f+U];return r}},Mh=class extends zr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},bh=class extends zr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _h(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case La:e=this.InterpolantFactoryMethodDiscrete;break;case Yc:e=this.InterpolantFactoryMethodLinear;break;case Dl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&E1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=Yc;var Js=class extends Ci{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=La;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends Ci{};wh.prototype.ValueTypeName="color";var Sh=class extends Ci{};Sh.prototype.ValueTypeName="number";var Eh=class extends zr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Hi.slerpFlat(r,0,o,c-a,o,c,l);return r}},tl=class extends Ci{InterpolantFactoryMethodLinear(t){return new Eh(this.times,this.values,this.getValueSize(),t)}};tl.prototype.ValueTypeName="quaternion";tl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends Ci{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=La;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends Ci{};Th.prototype.ValueTypeName="vector";var Uf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ah=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},T1=new Ah,Bo=class{constructor(t){this.manager=t!==void 0?t:T1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rh=class extends Bo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Uf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Ro("img");function l(){h(),Uf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var el=class extends Bo{constructor(t){super(t)}load(t,e,n,s){let r=new An,o=new Rh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},nl=class extends xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},il=class extends nl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cc=new He,Nf=new ct,Ff=new ct,Ch=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nf),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ih=class extends Ch{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var sl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Bf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Bf(){return performance.now()}var Jh="\\[\\]\\.:\\/",A1=new RegExp("["+Jh+"]","g"),Kh="[^"+Jh+"]",R1="[^"+Jh.replace("\\.","")+"]",C1=/((?:WC+[\/:])*)/.source.replace("WC",Kh),I1=/(WCOD+)?/.source.replace("WCOD",R1),P1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),D1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),L1=new RegExp("^"+C1+I1+P1+D1+"$"),U1=["material","materials","bones","map"],Ph=class{constructor(t,e,n){let s=n||un.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},un=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A1,"")}static parseTrackName(t){let e=L1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);U1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=Ph;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d_=new Float32Array(1);var Of=new He,rl=class{constructor(t,e,n=0,s=1/0){this.ray=new Ba(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Of.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Of),this}intersectObject(t,e=!0,n=[]){return Dh(t,this,n,e),n.sort(kf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Dh(t[s],this,n,e);return n.sort(kf),n}};function kf(i,t){return i.distance-t.distance}function Dh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Dh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var hl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},N1=new Gi(-1,1,1,-1,0,1),jh=class extends Ve{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}},F1=new jh,Rs=class{constructor(t){this._mesh=new Fe(F1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,N1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var qr=class extends ai{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof rn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=As.clone(t.uniforms),this.material=new rn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Rs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Oo=class extends ai{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ul=class extends ai{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var fl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Xt);this._width=n.width,this._height=n.height,e=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qr(hl),this.copyPass.material.blending=ki,this.clock=new sl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Oo!==void 0&&(o instanceof Oo?n=!0:o instanceof ul&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var dl=class extends ai{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _e}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var dd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Yr=class i extends ai{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Xt(t.x,t.y):new Xt(256,256),this.clearColor=new _e(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,o,{type:Bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new gn(r,o,{type:Bn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new gn(r,o,{type:Bn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=dd;this.highPassUniforms=As.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ct(1,1,1),new ct(1,1,1),new ct(1,1,1),new ct(1,1,1),new ct(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=hl;this.copyUniforms=As.clone(h.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:_s,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new _e,this.oldClearAlpha=1,this.basic=new En,this.fsQuad=new Rs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new rn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Xt(.5,.5)},direction:{value:new Xt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new rn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Yr.BlurDirectionX=new Xt(1,0);Yr.BlurDirectionY=new Xt(0,1);var pd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var pl=class extends ai{constructor(){super();let t=pd;this.uniforms=As.clone(t.uniforms),this.material=new Qa({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Rs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},We.getTransfer(this._outputColorSpace)===je&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function On(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ve,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=md(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let p=md(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function md(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new nn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);a.setComponent(u+f,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ko(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,M=a.length;b<M;b++){let x=a[b],U=i.attributes[x];l[x]=new U.constructor(new U.array.constructor(U.count*U.itemSize),U.itemSize,U.normalized);let C=i.morphAttributes[x];C&&(c[x]||(c[x]=[]),C.forEach((T,R)=>{let w=new T.array.constructor(T.count*T.itemSize);c[x][R]=new T.constructor(w,T.itemSize,T.normalized)}))}let d=t*.5,p=Math.log10(1/t),v=Math.pow(10,p),g=d*v;for(let b=0;b<r;b++){let M=n?n.getX(b):b,x="";for(let U=0,C=a.length;U<C;U++){let T=a[U],R=i.getAttribute(T),w=R.itemSize;for(let y=0;y<w;y++)x+=`${~~(R[f[y]](M)*v+g)},`}if(x in e)h.push(e[x]);else{for(let U=0,C=a.length;U<C;U++){let T=a[U],R=i.getAttribute(T),w=i.morphAttributes[T],y=R.itemSize,A=l[T],X=c[T];for(let O=0;O<y;O++){let P=f[O],F=u[O];if(A[F](o,R[P](M)),w)for(let k=0,W=w.length;k<W;k++)X[k][F](o,w[k][P](M))}}e[x]=o,h.push(o),o++}}let m=i.clone();for(let b in i.attributes){let M=l[b];if(m.setAttribute(b,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),b in c)for(let x=0;x<c[b].length;x++){let U=c[b][x];m.morphAttributes[b][x]=new U.constructor(U.array.slice(0,o*U.itemSize),U.itemSize,U.normalized)}}return m.setIndex(h),m}function Ye(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var $r=(i,t=2)=>Math.round(i*10**t)/10**t;function In(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l?Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)):0;return Math.hypot(i-e-o*c,t-n-a*c)}function Wi(i,t){let e=[...i].sort((x,U)=>x[0]-U[0]||x[1]-U[1]),n=(x,U,C)=>(U[0]-x[0])*(C[1]-x[1])-(U[1]-x[1])*(C[0]-x[0]),s=[],r=[];for(let x of e){for(;s.length>=2&&n(s[s.length-2],s[s.length-1],x)<=0;)s.pop();s.push(x)}for(let x of e.reverse()){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],x)<=0;)r.pop();r.push(x)}let o=s.slice(0,-1).concat(r.slice(0,-1)),a=null;for(let x=0;x<o.length;x++){let U=o[x],C=o[(x+1)%o.length],T=Math.hypot(C[0]-U[0],C[1]-U[1]);if(T<1e-6)continue;let R=(C[0]-U[0])/T,w=(C[1]-U[1])/T,y=1e9,A=-1e9,X=1e9,O=-1e9;for(let[F,k]of o){let W=F*R+k*w,E=-F*w+k*R;W<y&&(y=W),W>A&&(A=W),E<X&&(X=E),E>O&&(O=E)}let P=(A-y)*(O-X);(!a||P<a.A)&&(a={A:P,ux:R,uy:w,s0:y,s1:A,t0:X,t1:O})}if(!a)return null;let{ux:l,uy:c,s0:h,s1:f,t0:u,t1:d}=a,p=f-h,v=d-u,g=(h+f)/2,m=(u+d)/2,b=g*l-m*c,M=g*c+m*l;return p<v&&([l,c]=[-c,l],[p,v]=[v,p]),p<.5||v<.5?null:{c:[$r(b),$r(M)],u:[$r(l,4),$r(c,4)],a:$r(p/2),b:$r(v/2),fill:t/Math.max(1,p*v)}}var kn=class{constructor(t){this.half=t,this.n=Math.ceil(2*t),this.d=new Uint8Array(this.n*this.n)}at(t,e){let n=Math.floor(t+this.half),s=Math.floor(e+this.half);return n>=0&&s>=0&&n<this.n&&s<this.n?this.d[s*this.n+n]:0}fill(t){let{n:e,half:n,d:s}=this,r=1e9,o=-1e9;for(let a of t)for(let l of a)l[1]<r&&(r=l[1]),l[1]>o&&(o=l[1]);for(let a=Math.max(0,Math.floor(r+n));a<=Math.min(e-1,Math.floor(o+n));a++){let l=a-n+.5,c=[];for(let h of t)for(let f=0;f<h.length;f++){let u=h[f],d=h[(f+1)%h.length];u[1]>l!=d[1]>l&&c.push(u[0]+(l-u[1])/(d[1]-u[1])*(d[0]-u[0]))}c.sort((h,f)=>h-f);for(let h=0;h+1<c.length;h+=2)for(let f=Math.max(0,Math.round(c[h]+n));f<Math.min(e,Math.round(c[h+1]+n));f++)s[a*e+f]=1}}stroke(t,e,n=!1){let{n:s,half:r,d:o}=this,a=n?t.length:t.length-1;for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%t.length],f=Math.max(1,Math.ceil(Math.hypot(h[0]-c[0],h[1]-c[1])/8));for(let u=0;u<f;u++){let d=c[0]+(h[0]-c[0])*u/f,p=c[1]+(h[1]-c[1])*u/f,v=c[0]+(h[0]-c[0])*(u+1)/f,g=c[1]+(h[1]-c[1])*(u+1)/f,m=Math.max(0,Math.floor(Math.min(d,v)-e+r)),b=Math.min(s-1,Math.floor(Math.max(d,v)+e+r)),M=Math.max(0,Math.floor(Math.min(p,g)-e+r)),x=Math.min(s-1,Math.floor(Math.max(p,g)+e+r));for(let U=M;U<=x;U++)for(let C=m;C<=b;C++)!o[U*s+C]&&In(C-r+.5,U-r+.5,d,p,v,g)<=e&&(o[U*s+C]=1)}}}};var Zr=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Ii=(i,t,e)=>i+(t-i)*e,xd=i=>[i>>16&255,i>>8&255,i&255],Tn=(i,t=1)=>`rgba(${xd(i).join(",")},${t})`;function gd(i){let t=Ye(i),e=256,n=new Float32Array(e*e);for(let o=0;o<n.length;o++)n[o]=t();let s=(o,a)=>n[(a&255)<<8|o&255],r=(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,f=a-c,u=h*h*(3-2*h),d=f*f*(3-2*f);return Ii(Ii(s(l,c),s(l+1,c),u),Ii(s(l,c+1),s(l+1,c+1),u),d)};return(o,a,l=4)=>{let c=0,h=.5,f=0;for(let u=0;u<l;u++)c+=r(o,a)*h,f+=h,o*=2.03,a*=2.03,h*=.5;return c/f}}var B1={apocalypse:{sun:15786672,sunPower:3.6,sunDir:[-.45,.66,.42],skyLight:11186320,groundLight:3814698,ambient:2.1,fog:9277807,fogDensity:.0012,exposure:1.25,ground:[6051655,8024665,9537636,2762274],woodFloor:3815215,pitch:6772794,play:6112822,trail:5524797,trailEdge:2499357,road:3355442,roadEdge:1776152,main:3815992,mainEdge:1907738,water:4155938,waterRim:10935356,waterGlow:5213978,wall:[9407616,8025964,10130564,7104348,8747626],roof:[3815734,5913900,4473404,3026219,5064248],trunk:2827810,leaf:[5065260,5919282,4144424],accent:[6965802],accentShare:.1,glow:16742954,bloom:.45,detail:{grass:["ash",11],wood:["mud",10],trail:["cracked",7],road:["asphalt",13]}}};function O1(i,t,e,n,s={}){let r=n,o=i.half,a=r/(2*o),l=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=E=>(E+o)*a,f=E=>(o-E)*a,u=gd(11),d=gd(29),p=Ye(5),v=e==="apocalypse";{let j=c.createImageData(1024,1024),ht=t.ground.map(xd);for(let St=0;St<1024;St++)for(let Tt=0;Tt<1024;Tt++){let z=u(Tt/90,St/90,5),K=d(Tt/28,St/28,4),Rt=d(Tt/260+9,St/260+3,3),q=Math.min(1,Math.max(0,(z-.3)*2.2)),N=q<.5?ht[0].map((at,xt)=>Ii(at,ht[1][xt],q*2)):ht[1].map((at,xt)=>Ii(at,ht[2][xt],(q-.5)*2)),st=Math.min(1,Math.max(0,(Rt-(v?.5:.58))*6));N=N.map((at,xt)=>Ii(at,ht[3][xt],st*(v?.85:.55)));let wt=.86+K*.28,Lt=(St*1024+Tt)*4;j.data[Lt]=N[0]*wt,j.data[Lt+1]=N[1]*wt,j.data[Lt+2]=N[2]*wt,j.data[Lt+3]=255}let lt=document.createElement("canvas");lt.width=lt.height=1024,lt.getContext("2d").putImageData(j,0,0),c.imageSmoothingQuality="high",c.drawImage(lt,0,0,r,r)}let g=E=>{c.beginPath();for(let j of E)for(let ht of j)ht.forEach(([lt,St],Tt)=>Tt?c.lineTo(h(lt),f(St)):c.moveTo(h(lt),f(St))),c.closePath()},m=(E,j)=>{let ht=Math.max(2,E),lt=Math.ceil(r/ht),St=document.createElement("canvas");St.width=St.height=lt;let Tt=St.getContext("2d");Tt.scale(1/ht,1/ht);let z=[c.beginPath,c.moveTo,c.lineTo,c.closePath];j(Tt),c.imageSmoothingEnabled=!0,c.drawImage(St,0,0,r,r)},b=(E,j)=>{E.beginPath();for(let ht of j)for(let lt of ht)lt.forEach(([St,Tt],z)=>z?E.lineTo(h(St),f(Tt)):E.moveTo(h(St),f(Tt))),E.closePath()};{let E=v?[1841686,8024400,2762272,9077864]:[8824906,3103274,11124060,4091440];for(let ht=0;ht<9e4;ht++){let lt=p()*r,St=p()*r,Tt=(.25+p()*.5)*a;c.strokeStyle=Tn(E[Math.floor(p()*E.length)],.28+p()*.3),c.lineWidth=.09*a,c.beginPath(),c.moveTo(lt,St),c.lineTo(lt+(p()-.5)*Tt,St-Tt),c.stroke()}let j=v?[]:[15919824,15254090,11832024,14711402];for(let ht=0;ht<(v?0:420);ht++){let lt=p()*r,St=p()*r,Tt=j[Math.floor(p()*j.length)];if(!(u(lt/300,St/300,2)<.5))for(let z=0;z<26;z++)c.fillStyle=Tn(Tt,.5+p()*.4),c.beginPath(),c.arc(lt+(p()-.5)*7*a,St+(p()-.5)*7*a,(.09+p()*.1)*a,0,7),c.fill()}}m(10,E=>{b(E,i.wood),E.fillStyle=Tn(t.woodFloor,.78),E.fill("evenodd")});for(let E of i.lawns){let j=E.k==="pitch"?t.pitch:E.k==="play"?t.play:t.ground[2];if(m(4,ht=>{b(ht,[E.p]),ht.fillStyle=Tn(j,E.k==="lawn"?.45:.95),ht.fill("evenodd")}),E.k==="pitch"){c.save(),g([E.p]),c.clip("evenodd"),c.fillStyle=Tn(v?0:16777215,.05);for(let ht=-r;ht<r*2;ht+=14*a)c.save(),c.translate(ht,0),c.rotate(.5),c.fillRect(0,-r,7*a,r*3),c.restore();c.restore(),c.strokeStyle=Tn(v?9077350:15787720,v?.35:.6),c.lineWidth=.5*a,g([E.p]),c.stroke()}}m(8,E=>{E.fillStyle="rgba(0,0,0,0.55)",E.strokeStyle="rgba(0,0,0,0.5)",E.lineWidth=5*a,b(E,i.walls.map(j=>[j.p])),E.fill(),E.stroke()});let M=document.createElement("canvas");M.width=M.height=r;let x=M.getContext("2d");x.lineCap=x.lineJoin=c.lineCap=c.lineJoin="round";let U=(E,j)=>{E.beginPath(),j.p.forEach(([ht,lt],St)=>St?E.lineTo(h(ht),f(lt)):E.moveTo(h(ht),f(lt)))},C=(E,j,ht=0)=>{for(let lt of j)E.lineWidth=Math.max(.2,lt.w+ht)*a,U(E,lt),E.stroke()},T=(E,j)=>{x.globalCompositeOperation="source-over",x.clearRect(0,0,r,r),x.fillStyle=x.strokeStyle="#fff",E(x),x.globalCompositeOperation="source-atop",j(x),x.globalCompositeOperation="source-over",c.drawImage(M,0,0)},R=(E,j,ht,lt,St,Tt)=>{for(let z=0;z<j;z++)E.fillStyle=Tn(ht[Math.floor(p()*ht.length)],Tt*(.4+p()*.6)),E.beginPath(),E.ellipse(p()*r,p()*r,lt+p()*(St-lt),lt+p()*(St-lt),p()*3,0,7),E.fill()},w=E=>i.lines.filter(j=>j.k===E),y=w("trail");m(3,E=>{E.lineCap=E.lineJoin="round",E.strokeStyle=Tn(t.trailEdge,.6),C(E,y,1.6)}),T(E=>C(E,y),E=>{E.fillStyle=Tn(t.trail,.95),E.fillRect(0,0,r,r),R(E,9e3,[t.trailEdge,t.ground[2]],.15*a,.5*a,.5)});let A=()=>{let E=.85*a,j=Math.max(8,Math.round(60/.85)),ht=Math.round(j*E),lt=document.createElement("canvas");lt.width=lt.height=ht;let St=lt.getContext("2d"),Tt=Ye(17);for(let z=0;z<j;z++)for(let K=0;K<j;K++){let Rt=Tt(),q=(K+z%2*.5)*(ht/j),N=(z+.5)*(ht/j);St.fillStyle=Rt<.5?`rgba(255,244,220,${.05+Rt*.16})`:`rgba(30,22,12,${(Rt-.5)*.3})`;for(let st of[0,-ht])St.beginPath(),St.ellipse(q+st+(Tt()-.5)*2,N+(Tt()-.5)*2,E*.36,E*.3,0,0,7),St.fill()}return c.createPattern(lt,"repeat")},X=w("main"),O=[];for(let[E,j,ht]of[[w("road"),t.road,t.roadEdge],[X,t.main,t.mainEdge]])E.length&&(m(6,lt=>{lt.lineCap=lt.lineJoin="round",lt.strokeStyle=Tn(ht,.75),C(lt,E,4.5)}),c.strokeStyle=Tn(ht,.9),C(c,E,.45),T(lt=>C(lt,E),lt=>{if(lt.fillStyle=Tn(j),lt.fillRect(0,0,r,r),v){R(lt,26e3,[1710617,4473664,3814699],.2*a,1.6*a,.55),lt.strokeStyle="rgba(8,8,8,0.75)",lt.lineWidth=.16*a;for(let St=0;St<5200;St++){let Tt=p()*r,z=p()*r,K=p()*7;lt.beginPath(),lt.moveTo(Tt,z);for(let Rt=0;Rt<6;Rt++)K+=(p()-.5)*1.6,Tt+=Math.cos(K)*a*1.6,z+=Math.sin(K)*a*1.6,lt.lineTo(Tt,z);lt.stroke()}R(lt,5e3,[4868650,5920306],.3*a,1.1*a,.5)}else s.cobbles||(lt.fillStyle=A(),lt.fillRect(0,0,r,r))}));if(v){c.strokeStyle=Tn(10130034,.42),c.lineWidth=.18*a,c.lineCap="butt";for(let E of i.lines)E.k==="trail"||E.w<6||(c.setLineDash([3*a,4.5*a+p()*8*a]),c.lineDashOffset=p()*40,U(c,E),c.stroke());c.setLineDash([]),c.lineCap="round"}let P=[...i.waterLines||[],...O],F=(E,j=0)=>{i.water.length&&(b(E,i.water),E.fill("evenodd"),j&&(E.globalCompositeOperation="destination-out",E.lineWidth=2*j*a,E.stroke(),E.globalCompositeOperation="source-over")),C(E,P,-2*j)};m(5,E=>{E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle=Tn(v?1842962:2306076,.8),b(E,i.water),E.lineWidth=4*a,E.stroke(),C(E,P,4)}),T(E=>F(E),E=>{E.fillStyle=Tn(t.waterRim),E.fillRect(0,0,r,r)}),T(E=>F(E,.55),E=>{E.fillStyle=Tn(t.water),E.fillRect(0,0,r,r)}),g(i.pools),c.fillStyle=Tn(v?2832924:4165530),c.fill("evenodd");let k=document.createElement("canvas");k.width=k.height=Math.min(r,2048);{let E=k.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,k.width,k.height),E.scale(k.width/r,k.width/r),E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle="#fff",F(E,.2)}let W=document.createElement("canvas");W.width=W.height=1024;{let E=W.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,1024,1024),E.scale(1024/r,1024/r),E.lineCap=E.lineJoin="round",E.fillStyle="#00f",b(E,i.wood),E.fill("evenodd"),E.strokeStyle="#0f0",C(E,y),E.strokeStyle="#f00",C(E,w("road")),C(E,X),E.fillStyle=E.strokeStyle="#fff",F(E)}M.width=M.height=1;for(let[E,j,ht,lt]of i.trees){let St=ht*(v?.22:.42)*a,Tt=c.createRadialGradient(h(E),f(j),0,h(E),f(j),St);Tt.addColorStop(0,`rgba(0,0,0,${lt?.42:.3})`),Tt.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=Tt,c.fillRect(h(E)-St,f(j)-St,St*2,St*2)}return{canvas:l,X:h,Y:f,k:a,ctx:c,wetMask:k,kinds:W,wet:i.water.length+P.length>0}}function k1(i,t={}){let s=document.createElement("canvas"),r=document.createElement("canvas");s.width=r.width=512,s.height=r.height=256;let o=s.getContext("2d"),a=r.getContext("2d"),l=Ye(3);a.fillStyle="#000",a.fillRect(0,0,512,256);{o.fillStyle="#e8e6de",o.fillRect(0,0,512,256),t.stained&&(o.drawImage(t.stained,0,0,256,256),o.drawImage(t.stained,256,0,256,256),o.fillStyle="rgba(232,230,222,0.3)",o.fillRect(0,0,512,256));for(let h=0;h<256;h+=16)o.fillStyle=`rgba(0,0,0,${.06+l()*.08})`,o.fillRect(0,h,512,2);for(let h=0;h<90;h++){let f=l()*512,u=3+l()*22,d=o.createLinearGradient(0,0,0,120+l()*136);d.addColorStop(0,`rgba(${30+l()*50},${22+l()*25},10,${.25+l()*.3})`),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(f,0,u,256)}for(let h=0;h<1800;h++)o.fillStyle=`rgba(0,0,0,${l()*.16})`,o.fillRect(l()*512,l()*256,1+l()*9,1+l()*9);let c=o.createLinearGradient(0,166,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(18,16,12,0.75)"),o.fillStyle=c,o.fillRect(0,166,512,90);for(let[h,f]of[[90,!1],[346,!0]]){if(o.fillStyle="#1b1a18",o.fillRect(h-5,96,86,96),o.fillStyle="#050505",o.fillRect(h,101,76,86),f){o.fillStyle="#5a4a36";for(let d=0;d<4;d++)o.save(),o.translate(h+38,112+d*22),o.rotate((l()-.5)*.25),o.fillRect(-46,-7,92,13),o.restore()}else o.strokeStyle="rgba(190,200,200,0.35)",o.lineWidth=2,o.beginPath(),o.moveTo(h,187),o.lineTo(h+22,150),o.lineTo(h+40,176),o.lineTo(h+60,140),o.lineTo(h+76,187),o.stroke();let u=o.createLinearGradient(0,30,0,100);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=u,o.fillRect(h-12,30,100,70)}}return[s,r]}function z1(i,t={}){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=Ye(8);{s.fillStyle="#b8b4aa",s.fillRect(0,0,256,256),t.rust&&(s.drawImage(t.rust,0,0,256,256),s.fillStyle="rgba(210,200,185,0.45)",s.fillRect(0,0,256,256));for(let o=0;o<256;o+=32)s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(o,0,3,256),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+3,0,3,256);for(let o=0;o<500;o++)s.fillStyle=`rgba(${90+r()*70},${40+r()*30},${15+r()*15},${r()*.4})`,s.beginPath(),s.ellipse(r()*256,r()*256,2+r()*22,2+r()*12,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";for(let o=0;o<7;o++){let a=r()*256,l=r()*256;s.beginPath();for(let c=0;c<7;c+=.5){let h=10+r()*26;s.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h*.8)}s.closePath(),s.fill()}s.globalCompositeOperation="source-over"}return n}function ml(i,t=!0){let e=new Kn(i);return e.colorSpace=fn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Ms),e}var zo=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2];(u*g-d*v)*s[0]+(d*p-f*g)*s[1]+(f*v-u*p)*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}mesh(t){let e=new Ve;e.setAttribute("position",new Ee(this.pos,3)),e.setAttribute("normal",new Ee(this.nor,3)),e.setAttribute("uv",new Ee(this.uv,2)),e.setAttribute("color",new Ee(this.col,3));let n=new Fe(e,t);return n.castShadow=n.receiveShadow=!0,n}},Jr=(i,t=1)=>{let e=new _e(i);return[e.r*t,e.g*t,e.b*t]},Kr=(i,t,e)=>[i,e,-t];function vd(i,t,e={}){let n=B1.apocalypse,s=!0,r=new an,o=Ye(21),a=i.half,l=e.art||{},c=O1(i,n,t,e.groundSize||4096,l),h=[],f=3.2,u=3,[d,p]=k1(t,l),v=new Qe({map:ml(d),vertexColors:!0,roughness:.92,side:en});s||(v.emissiveMap=ml(p),v.emissive=new _e(16757338),v.emissiveIntensity=2.6);let g=new Qe({map:ml(z1(t,l)),vertexColors:!0,roughness:s?.8:.72,metalness:s?.25:0,side:en,alphaTest:s?.5:0}),m=new zo,b=new zo,M=new zo,x=[],U=q=>s&&Zr(q*3.7+1)<.32;for(let q of i.walls){let N=q.p,st=N.length-1,wt=0;for(let At=0;At<st;At++)wt+=N[At][0]*N[At+1][1]-N[At+1][0]*N[At][1];let Lt=wt>0?1:-1,at=Jr(n.wall[Math.floor(q.t*n.wall.length)%n.wall.length],q.s?.75:1),xt=at.map(At=>At*(s?.5:.62)),L=U(q.g),Ht=Math.floor(Zr(q.g+.5)*2)*f;for(let At=0;At<st;At++){let[Wt,Gt]=N[At],[yt,zt]=N[At+1],I=Math.hypot(yt-Wt,zt-Gt);if(I<.15)continue;let S=(zt-Gt)/I*Lt,dt=-(yt-Wt)/I*Lt,J=[S,0,-dt];for(let Mt=1+o()*3;Mt<I-.5;Mt+=2.2+o()*5)o()<(L?.9:.42)&&x.push([Wt+(yt-Wt)*Mt/I+S*(.9+o()*1.4),Gt+(zt-Gt)*Mt/I+dt*(.9+o()*1.4),L]);let gt=L?Math.max(1,Math.round(I/1.3)):1,it=L?q.h*(.3+.7*Zr(Wt*13.1+Gt*7.3)):q.h;for(let Mt=0;Mt<gt;Mt++){let Ut=Mt/gt,Yt=(Mt+1)/gt,ie=Ii(Wt,yt,Ut),It=Ii(Gt,zt,Ut),ne=Ii(Wt,yt,Yt),pe=Ii(Gt,zt,Yt),ye=L?Mt===gt-1?q.h*(.3+.7*Zr(yt*13.1+zt*7.3)):q.h*(.25+.75*o()):q.h,re=(Ht+I*Ut)/f,Te=(Ht+I*Yt)/f,Re=Ne=>at.map((pt,le)=>Ii(xt[le],pt,Math.min(1,Ne/2.2)));m.quad(Kr(ie,It,0),Kr(ne,pe,0),Kr(ne,pe,ye),Kr(ie,It,it),J,[re,0],[Te,0],[Te,ye/u],[re,it/u],xt,xt,Re(ye),Re(it)),it=ye}Ht+=I}}for(let q of i.roofs){if(U(q.g))continue;let[N,st]=q.c,[wt,Lt]=q.u,at=-Lt,xt=wt,L=.45,Ht=(it,Mt,Ut)=>Kr(N+wt*it+at*Mt,st+Lt*it+xt*Mt,Ut),At=s?.82:1,Wt=q.h+q.r*At,Gt=q.a+(q.row?.1:L),yt=q.b+L,zt=q.h-.22,I=Jr(n.roof[Math.floor(q.t*n.roof.length)%n.roof.length]),S=I.map(it=>it*.8),dt=Math.hypot(yt,Wt-zt),J=!s&&l.tiles?4.6:2.4;for(let it of[1,-1]){let Mt=Math.hypot(Wt-zt,yt),Ut=[at*it*(Wt-zt)/Mt,yt/Mt,-xt*it*(Wt-zt)/Mt];b.quad(Ht(-Gt,it*yt,zt),Ht(Gt,it*yt,zt),Ht(Gt,0,Wt),Ht(-Gt,0,Wt),Ut,[0,0],[2*Gt/J,0],[2*Gt/J,dt/J],[0,dt/J],S,S,I,I)}let gt=Jr(n.wall[Math.floor(q.t*7.3*n.wall.length)%n.wall.length],.9);for(let it of[1,-1]){let Mt=[wt*it,0,-Lt*it];m.tri(Ht(it*q.a,-q.b,q.h),Ht(it*q.a,q.b,q.h),Ht(it*q.a,0,q.h+q.r*At),Mt,[.5-q.b/f+.5,.02],[.5+q.b/f+.5,.02],[1,.02+q.r*At/u],gt)}if(!s&&q.a>3&&Zr(q.g*9.1)<.7){let it=(Zr(q.g*2.3)-.5)*q.a*1.2,Mt=q.b*.35,Ut=q.h+q.r*.4,Yt=Wt+.9,ie=.42,It=Jr(8222316),ne=Jr(5920078),pe=[[-ie,-ie],[ie,-ie],[ie,ie],[-ie,ie]];for(let ye=0;ye<4;ye++){let[re,Te]=pe[ye],[Re,Ne]=pe[(ye+1)%4],pt=(re+Re)/2,le=(Te+Ne)/2,Ot=Math.hypot(pt,le),qt=[(wt*pt+at*le)/Ot,0,-(Lt*pt+xt*le)/Ot];b.quad(Ht(it+re,Mt+Te,Ut),Ht(it+Re,Mt+Ne,Ut),Ht(it+Re,Mt+Ne,Yt),Ht(it+re,Mt+Te,Yt),qt,[.5,.5],[.5,.5],[.5,.5],[.5,.5],It,It,ne,ne)}}}for(let q of i.flats){let N=new gi(q.p.map(([xt,L])=>new Xt(xt,L))),st=new os(N),wt=st.getAttribute("position"),Lt=st.getIndex(),at=Jr(s?3486510:7038556);for(let xt=0;xt<Lt.count;xt+=3){let L=[0,1,2].map(Ht=>{let At=Lt.getX(xt+Ht);return Kr(wt.getX(At),wt.getY(At),q.h-(s?.4:.15))});M.tri(L[0],L[1],L[2],[0,1,0],[.5,.5],[.5,.5],[.5,.5],at)}}r.add(m.mesh(v),b.mesh(g)),r.add(M.mesh(new Qe({vertexColors:!0,roughness:1,side:en})));let C=(q,N,st=e.treeDetail===1?1:2)=>{let wt=Ye(q),Lt=[];for(let Ht=0;Ht<N;Ht++){let At=new $s(1,st),Wt=At.getAttribute("position");for(let I=0;I<Wt.count;I++){let S=Wt.getX(I),dt=Wt.getY(I),J=Wt.getZ(I),gt=1+.16*Math.sin(S*5.1+q+Ht)*Math.sin(dt*4.3+Ht*2)+.1*Math.sin(J*7.3+q*3);Wt.setXYZ(I,S*gt,dt*gt*.85,J*gt)}let Gt=Ht===0?.5:.28+wt()*.16,yt=wt()*6.3,zt=Ht===0?0:.2+wt()*.22;At.scale(Gt,Gt,Gt),At.translate(Math.cos(yt)*zt,.62+(Ht===0?0:(wt()-.35)*.3),Math.sin(yt)*zt),Lt.push(At)}let at=ko(Qh(Lt),.001);at.computeVertexNormals();let xt=at.getAttribute("position"),L=new Float32Array(xt.count*3);for(let Ht=0;Ht<xt.count;Ht++){let At=.5+Math.min(1,Math.max(0,(xt.getY(Ht)-.25)/.7))*.62;L[Ht*3]=L[Ht*3+1]=L[Ht*3+2]=At}return at.setAttribute("color",new nn(L,3)),at},T=new jn(.035,.06,.5,6);T.translate(0,.25,0);let R=q=>{let N=Ye(q),st=[],wt=new jn(.018,.06,.8,5);wt.translate(0,.4,0),st.push(wt);for(let at=0;at<6;at++){let xt=.2+N()*.26,L=new jn(.006,.02,xt,4);L.translate(0,xt/2,0),L.rotateZ(.5+N()*.7),L.rotateY(N()*6.3),L.translate(0,.32+N()*.4,0),st.push(L)}let Lt=Qh(st);return Lt.computeVertexNormals(),Lt},w=new Qe({vertexColors:!0,roughness:.95,flatShading:!1}),y=new Qe({color:n.trunk,roughness:1}),A=(q,N,st,wt={})=>({geo:C(q,N),far:e.treeDetail==="near"?C(q,N,1):null,mat:w,share:st,leafy:!0,...wt}),X=s?[{geo:R(1),mat:y,share:.4},{geo:R(2),mat:y,share:.35},A(4,2,.25,{thin:!0})]:[A(1,4,.4),A(2,5,.35),A(3,3,.25)],O=e.chunk||1e6,P=new Map;for(let q of i.trees){if(s&&o()<.42)continue;let N=o(),st=0;for(;st<X.length-1&&N>X[st].share;)N-=X[st].share,st++;let wt=`${st}:${Math.floor(q[0]/O)}:${Math.floor(q[1]/O)}`;P.has(wt)||P.set(wt,{kind:X[st],list:[],mid:e.chunk?[(Math.floor(q[0]/O)+.5)*O,(Math.floor(q[1]/O)+.5)*O]:[0,0]}),P.get(wt).list.push(q)}let F=new xn,k=new _e;for(let{kind:q,list:N,mid:st}of P.values()){let wt=new Jn(q.geo,q.mat,N.length),Lt=q.leafy?new Jn(T,y,N.length):null;N.forEach(([xt,L,Ht],At)=>{let Wt=s&&!q.leafy?(o()-.5)*.5:(o()-.5)*.08;F.position.set(xt-st[0],0,-(L-st[1])),F.rotation.set(Wt,o()*6.3,Wt*.6);let Gt=Ht*(q.thin?.6:1);if(F.scale.set(Gt*(.85+o()*.3),Gt,Gt*(.85+o()*.3)),F.updateMatrix(),wt.setMatrixAt(At,F.matrix),q.leafy){let yt=o()<n.accentShare,zt=yt?n.accent:n.leaf;k.setHex(zt[Math.floor(o()*zt.length)]).multiplyScalar(.8+o()*.4),wt.setColorAt(At,k),Lt.setMatrixAt(At,F.matrix)}}),wt.castShadow=wt.receiveShadow=!0;let at=new an;if(at.position.set(st[0],0,-st[1]),q.far){let xt=new Jn(q.far,q.mat,N.length);xt.instanceMatrix=wt.instanceMatrix,xt.instanceColor=wt.instanceColor,xt.castShadow=xt.receiveShadow=!0;let L=new Wa;L.addLevel(wt,0),L.addLevel(xt,e.nearTrees||300),at.add(L)}else at.add(wt);Lt&&(Lt.castShadow=!0,at.add(Lt)),r.add(at)}{let q=s?new Ka(.5,0):ko(new $s(.5,1),.001);q.computeVertexNormals();let N=new Jn(q,new Qe({roughness:1,flatShading:s}),x.length),st=s?[4867904,6051660,3749167,6971474]:[2906666,4027444,2377770,5933628,8014442];x.forEach(([wt,Lt,at],xt)=>{let L=s?at?.8+o()*1.8:.4+o()*.7:1.1+o()*1.5;F.position.set(wt,s?L*.12:L*.3,-Lt),F.rotation.set(o()*6,o()*6,o()*6),F.scale.set(L*(.8+o()*.6),L*(s?.5+o()*.5:.75),L*(.8+o()*.6)),F.updateMatrix(),N.setMatrixAt(xt,F.matrix),N.setColorAt(xt,k.setHex(st[Math.floor(o()*st.length)]).multiplyScalar(.8+o()*.4))}),N.castShadow=N.receiveShadow=!0,r.add(N)}let W=[];for(let q of i.lines){if(q.k==="trail")continue;let N=o()*20;for(let st=0;st<q.p.length-1;st++){let[wt,Lt]=q.p[st],[at,xt]=q.p[st+1],L=Math.hypot(at-wt,xt-Lt),Ht=(at-wt)/L,At=(xt-Lt)/L,Wt=30;for(let Gt=N;Gt<L;Gt+=Wt){let yt=o()<.5?1:-1;o()<.55&&W.push([wt+Ht*Gt-At*yt*q.w*.22,Lt+At*Gt+Ht*yt*q.w*.22,Math.atan2(At,Ht)+(o()-.5)*.9])}N=(N-L)%Wt,N<0&&(N+=Wt)}}let E=([q,N])=>Math.abs(q)<a-4&&Math.abs(N)<a-4;{let q=W.filter(E),N=new vn(4.6,.85,1.95);N.translate(0,.68,0);let st=new vn(2.4,.7,1.75);st.translate(-.25,1.42,0);let wt=Qh([N,st]);wt.computeVertexNormals();let Lt=new Jn(wt,new Qe({roughness:.75,metalness:.35}),q.length),at=[9062956,5591628,10117688,3815477,6715500,10239786,11569738];q.forEach(([Ht,At,Wt],Gt)=>{F.position.set(Ht,-.12,-At),F.rotation.set((o()-.5)*.12,Wt,(o()-.5)*.16),F.scale.set(1,1,1),F.updateMatrix(),Lt.setMatrixAt(Gt,F.matrix),Lt.setColorAt(Gt,k.setHex(at[Math.floor(o()*at.length)])),o()<.1&&h.push([Ht,At,7,.75,!0])}),Lt.castShadow=Lt.receiveShadow=!0,r.add(Lt);let xt=h.filter(Ht=>Ht[4]),L=new Jn(new Ts(.55,8,6),new En({color:new _e(n.glow).multiplyScalar(5),toneMapped:!1}),xt.length);xt.forEach(([Ht,At],Wt)=>{F.rotation.set(0,0,0),F.scale.set(1,1.5,1),F.position.set(Ht,1.5,-At),F.updateMatrix(),L.setMatrixAt(Wt,F.matrix)}),r.add(L)}{let q=c.ctx,{X:N,Y:st,k:wt}=c;for(let[Lt,at,xt,L,Ht]of h){if(Ht){let Wt=q.createRadialGradient(N(Lt),st(at),0,N(Lt),st(at),6*wt);Wt.addColorStop(0,"rgba(0,0,0,0.8)"),Wt.addColorStop(1,"rgba(0,0,0,0)"),q.fillStyle=Wt,q.fillRect(N(Lt)-6*wt,st(at)-6*wt,12*wt,12*wt)}q.globalCompositeOperation="lighter";let At=q.createRadialGradient(N(Lt),st(at),0,N(Lt),st(at),xt*wt);At.addColorStop(0,Tn(n.glow,L)),At.addColorStop(.4,Tn(n.glow,L*.3)),At.addColorStop(1,Tn(n.glow,0)),q.fillStyle=At,q.fillRect(N(Lt)-xt*wt,st(at)-xt*wt,2*xt*wt,2*xt*wt),q.globalCompositeOperation="source-over"}}let j=ml(c.canvas,!1),ht=new Qe({map:j,roughness:1});H1(ht,n,l,c.kinds,2*a);let lt=new Fe(new Xn(2*a,2*a),ht);lt.rotation.x=-Math.PI/2,lt.receiveShadow=!0,r.add(lt);let St=new Fe(new Xn(9e3,9e3),new Qe({color:n.ground[1],roughness:1}));if(St.rotation.x=-Math.PI/2,St.position.y=-.05,St.receiveShadow=!0,r.add(St),c.wet){let q=new Kn(c.wetMask),N=new Fe(new Xn(2*a,2*a),new Qe({color:n.water,roughness:.12,metalness:.1,transparent:!0,opacity:.7,alphaMap:q,depthWrite:!1,emissive:n.waterGlow,emissiveIntensity:s?1.6:0}));N.rotation.x=-Math.PI/2,N.position.y=.06,N.receiveShadow=!0,r.add(N)}let Tt=new Hr(n.sun,n.sunPower),z=new ct(...n.sunDir).normalize();Tt.position.copy(z.multiplyScalar(900)),Tt.castShadow=!0,Tt.shadow.mapSize.set(e.shadowSize||4096,e.shadowSize||4096);let K=Tt.shadow.camera,Rt=e.shadowReach||a*1.05;return K.left=-Rt,K.right=Rt,K.top=Rt,K.bottom=-Rt,K.near=100,K.far=2e3,Tt.shadow.bias=-4e-4,Tt.shadow.normalBias=.35,Tt.shadow.radius=s?6:2.5,r.add(Tt,Tt.target,new il(n.skyLight,n.groundLight,n.ambient)),{root:r,theme:n,fog:new kr(n.fog,n.fogDensity)}}function H1(i,t,e,n,s){let r=Object.entries(t.detail||{}).map(([a,[l,c]])=>[a,e[l],c]);if(r.some(([,a])=>!a))return;let o={dKinds:{value:new Kn(n)},dSize:{value:s}};for(let[a,l,c]of r){let h=new An(l);h.colorSpace=fn,h.wrapS=h.wrapT=Ms,h.anisotropy=4,h.needsUpdate=!0;let f=document.createElement("canvas");f.width=f.height=16;let u=f.getContext("2d");u.drawImage(l,0,0,16,16);let d=u.getImageData(0,0,16,16).data,p=g=>Math.pow(g/255,2.2),v=[0,0,0];for(let g=0;g<d.length;g+=4)for(let m=0;m<3;m++)v[m]+=p(d[g+m])/256;o[`d_${a}`]={value:h},o[`m_${a}`]={value:new ct(...v)},o[`s_${a}`]={value:c}}i.userData.detail=o,i.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)}}function Ho(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n of Object.values(e))n&&n.isTexture&&n.dispose();e.dispose()}t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}function Qh(i){let t=[],e=[],n=0;for(let r of i){let o=r.getAttribute("position"),a=r.getIndex();for(let l=0;l<o.count;l++)t.push(o.getX(l),o.getY(l),o.getZ(l));if(a)for(let l=0;l<a.count;l++)e.push(n+a.getX(l));else for(let l=0;l<o.count;l++)e.push(n+l);n+=o.count}let s=new Ve;return s.setAttribute("position",new Ee(t,3)),s.setIndex(e),s}var jr=(i,t,e)=>Math.max(t,Math.min(e,i)),yd=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function V1(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=Ye(17),r=(a,l,c,h,f,u)=>{e.save(),e.translate(a,l),e.rotate(f),e.fillStyle=`hsl(${86+s()*30}, ${22+s()*18}%, ${u*.82}%)`,e.beginPath(),e.moveTo(-c/2,0),e.quadraticCurveTo(0,-h,c/2,0),e.quadraticCurveTo(0,h,-c/2,0),e.fill(),e.strokeStyle="rgba(30,40,10,0.35)",e.lineWidth=Math.max(1,h*.12),e.beginPath(),e.moveTo(-c/2,0),e.lineTo(c/2,0),e.stroke(),e.restore()},o=(a,l,c,h,f)=>{let u=a+n/2,d=l+n/2;e.save(),e.beginPath(),e.rect(a+2,l+2,n-4,n-4),e.clip(),e.strokeStyle="#3a2a1c",e.lineWidth=i/300;for(let p=0;p<7;p++){let v=s()*6.28;e.beginPath(),e.moveTo(u,d+n*.25),e.lineTo(u+Math.cos(v)*n*.38,d+Math.sin(v)*n*.38),e.stroke()}for(let p=0;p<c;p++){let v=s()*6.28,g=Math.sqrt(s())*n*.43,m=u+Math.cos(v)*g,b=d+Math.sin(v)*g*.9,M=30+g/(n*.43)*26-(b-d)/n*22+s()*12;r(m,b,h*(.7+s()*.6),f*(.7+s()*.5),v+(s()-.5)*1.4,jr(M,18,64))}e.restore()};e.clearRect(0,0,i,i),o(0,0,650,i*.034,i*.015),o(n,0,1e3,i*.021,i*.01);{let l=n,c=0+n/2,h=l+n/2;e.save(),e.beginPath(),e.rect(2,l+2,n-4,n-4),e.clip();for(let f=0;f<40;f++){let u=s()*6.28,d=n*(.2+s()*.22),p=c+Math.cos(u)*d,v=h+Math.sin(u)*d*.7;e.strokeStyle="#2a2016",e.lineWidth=i/400,e.beginPath(),e.moveTo(c,h),e.lineTo(p,v),e.stroke();for(let g=0;g<40;g++){let m=s(),b=c+(p-c)*m,M=h+(v-h)*m,x=u+(s()<.5?1:-1)*(.5+s()*.6),U=n*.05*(1-m*.5);e.strokeStyle=`hsl(${120+s()*30}, ${22+s()*15}%, ${16+s()*22}%)`,e.lineWidth=i/500,e.beginPath(),e.moveTo(b,M),e.lineTo(b+Math.cos(x)*U,M+Math.sin(x)*U),e.stroke()}}e.restore()}{let a=n,l=n;e.fillStyle="#6e6458",e.fillRect(a,l,n,n);for(let c=0;c<900;c++){let h=a+s()*n,f=l+s()*n,u=8+s()*60,d=50+s()*80;e.fillStyle=`rgba(${d},${d*.9},${d*.78},${.25+s()*.4})`,e.fillRect(h,f,1+s()*4,u)}for(let c=0;c<160;c++)e.fillStyle=`rgba(20,16,12,${.3+s()*.4})`,e.fillRect(a+s()*n,l+s()*n,1+s()*2,20+s()*90)}return t}var _d={broad:[0,.5],small:[.5,.5],needle:[0,0],bark:[.5,0]},tu={oak:{cell:"broad",cards:120,far:16,bark:[.24,.2,.17],tint:[.29,.33,.14],spread:.62,base:.34,top:.98,lumps:6},beech:{cell:"broad",cards:100,far:14,bark:[.4,.39,.37],tint:[.34,.37,.14],spread:.42,base:.3,top:1,lumps:5},birch:{cell:"small",cards:44,far:10,bark:[.85,.83,.78],tint:[.42,.45,.2],spread:.3,base:.42,top:1,lumps:4},pine:{cell:"needle",cards:54,far:12,bark:[.3,.21,.16],tint:[.15,.2,.14],spread:.3,base:.22,top:1,lumps:0},willow:{cell:"small",cards:100,far:14,bark:[.26,.23,.19],tint:[.37,.41,.21],spread:.6,base:.3,top:.85,lumps:6},dead:{cell:"broad",cards:8,far:4,bark:[.36,.33,.29],tint:[.42,.4,.22],spread:.55,base:.3,top:.95,lumps:5},bush:{cell:"broad",cards:26,far:8,bark:[.3,.26,.22],tint:[.25,.29,.12],spread:1,base:0,top:1,lumps:3}},Q_=Object.keys(tu);function Md(i,t,e,n){let s=tu[i],r=Ye(t*7+(e?1:0)*0+3),o=[],a=[],l=[],c=[],h=[],f=[],u=(w,y,A,X,O,P)=>{o.push(...w),a.push(...y),l.push(...A),c.push(...X),h.push(O),f.push(P)},d=(w,y,A,X,O,P,F,k,W,E,j,ht,lt,St,Tt,z)=>{u(w,X,F,E,lt,z),u(y,O,k,j,St,z),u(A,P,W,ht,Tt,z)},[p,v]=_d.bark,g=(w,y,A,X,O,P,F)=>{let k=[y[0]-w[0],y[1]-w[1],y[2]-w[2]],W=Math.hypot(...k)||1,E=k.map(K=>K/W),j=Math.abs(E[1])<.9?[0,1,0]:[1,0,0],ht=[E[1]*j[2]-E[2]*j[1],E[2]*j[0]-E[0]*j[2],E[0]*j[1]-E[1]*j[0]],lt=Math.hypot(...ht);for(let K=0;K<3;K++)ht[K]/=lt;let St=[E[1]*ht[2]-E[2]*ht[1],E[2]*ht[0]-E[0]*ht[2],E[0]*ht[1]-E[1]*ht[0]],Tt=(K,Rt,q)=>{let N=q/O*Math.PI*2,st=Math.cos(N),wt=Math.sin(N),Lt=[ht[0]*st+St[0]*wt,ht[1]*st+St[1]*wt,ht[2]*st+St[2]*wt];return[[K[0]+Lt[0]*Rt,K[1]+Lt[1]*Rt,K[2]+Lt[2]*Rt],Lt]},z=s.bark;for(let K=0;K<O;K++){let[Rt,q]=Tt(w,A,K),[N,st]=Tt(w,A,K+1),[wt,Lt]=Tt(y,X,K+1),[at,xt]=Tt(y,X,K),L=p+.02+K/O*.46,Ht=p+.02+(K+1)/O*.46,At=z.map(Gt=>Gt*.55),Wt=z;d(Rt,N,wt,q,st,Lt,[L,v+.02],[Ht,v+.02],[Ht,v+.48],At,At,Wt,P,P,F,0),d(Rt,wt,at,q,Lt,xt,[L,v+.02],[Ht,v+.48],[L,v+.48],At,Wt,Wt,P,F,F,0)}},[m,b]=_d[s.cell],M=[0,(s.base+s.top)/2+.02,0],x=(w,y,A,X=1,O=0)=>{let P=Math.abs(y[1])<.85?[0,1,0]:[1,0,0],F=[y[1]*P[2]-y[2]*P[1],y[2]*P[0]-y[0]*P[2],y[0]*P[1]-y[1]*P[0]],k=Math.hypot(...F);F=F.map(Lt=>Lt/k);let W=[y[1]*F[2]-y[2]*F[1],y[2]*F[0]-y[0]*F[2],y[0]*F[1]-y[1]*F[0]],E=r()*6.28,j=Math.cos(E),ht=Math.sin(E),lt=[F[0]*j+W[0]*ht,F[1]*j+W[1]*ht,F[2]*j+W[2]*ht],St=[W[0]*j-F[0]*ht,W[1]*j-F[1]*ht,W[2]*j-F[2]*ht];if(O){W=[0,-1,0],F=[y[2],0,-y[0]];let Lt=Math.hypot(...F)||1;F=F.map(at=>at/Lt),lt.splice(0,3,...F),St.splice(0,3,...W)}let Tt=A/2,z=A*X/2,K=(Lt,at)=>[w[0]+lt[0]*Tt*Lt+St[0]*z*at,w[1]+lt[1]*Tt*Lt+St[1]*z*at,w[2]+lt[2]*Tt*Lt+St[2]*z*at],Rt=[K(-1,-1),K(1,-1),K(1,1),K(-1,1)],q=Rt.map(Lt=>{let at=[Lt[0]-M[0],(Lt[1]-M[1])*1.3,Lt[2]-M[2]],xt=Math.hypot(...at)||1,L=[at[0]/xt*.75+y[0]*.25,at[1]/xt*.75+y[1]*.25,at[2]/xt*.75+y[2]*.25],Ht=Math.hypot(...L);return L.map(At=>At/Ht)}),N=Rt.map(Lt=>{let at=Math.hypot(Lt[0]-M[0],(Lt[1]-M[1])*1.2,Lt[2]-M[2])/(s.spread+.05),xt=jr((Lt[1]-s.base)/(s.top-s.base),0,1),L=jr(.14+.86*Math.pow(.55*jr(at,0,1)+.45*xt,1.35),.12,1)*(.62+.38*(y[1]*.5+.5));return[L,L*.98,L*.94]}),st=[[m+.01,b+.01],[m+.49,b+.01],[m+.49,b+.49],[m+.01,b+.49]],wt=Rt.map(Lt=>jr(Lt[1],.2,1));d(Rt[0],Rt[1],Rt[2],q[0],q[1],q[2],st[0],st[1],st[2],N[0],N[1],N[2],wt[0],wt[1],wt[2],1),d(Rt[0],Rt[2],Rt[3],q[0],q[2],q[3],st[0],st[2],st[3],N[0],N[2],N[3],wt[0],wt[2],wt[3],1)},U=Math.max(4,Math.round((e?s.far:s.cards)*(n&&!e?.62:1))),C=e?4:6,T=[(r()-.5)*.06,0,(r()-.5)*.06];if(i==="pine"){g([0,0,0],[T[0],1,T[2]],.016,.003,C,0,.6);for(let w=0;w<U;w++){let y=w/U,A=s.base+(s.top-s.base)*(1-Math.pow(1-y,1.2))*.95,X=(1-(A-s.base)/(s.top-s.base))*.27+.03,O=w*2.4+r()*.6,P=X*(.5+r()*.5),F=[Math.cos(O)*P+T[0]*A,A,Math.sin(O)*P+T[2]*A];x(F,[Math.cos(O)*.5,.85,Math.sin(O)*.5],(e?.3:.17)*(.8+X*2),1)}}else if(i==="bush")for(let w=0;w<U;w++){let y=r()*6.28,A=r()*1.3,X=.35+r()*.2,O=[Math.cos(y)*Math.cos(A),Math.sin(A),Math.sin(y)*Math.cos(A)];x([O[0]*X,.35+O[1]*X*.7,O[2]*X],O,e?.75:.5,1)}else{let w=s.base+.04+r()*.06,y=[T[0],w,T[2]],A=i==="birch"?.011:i==="dead"?.026:.02;g([0,-.05,0],y,A*1.35,A,C,0,.15);let X=[],O=s.lumps+Math.floor(r()*2);for(let P=0;P<O;P++){let F=P/O*6.28+r()*.8,k=r(),W=s.spread*(.45+r()*.4)*(i==="beech"||i==="birch"?.75:1),E=s.base+.12+(s.top-s.base-.2)*(i==="beech"?k:.25+k*.6);X.push([Math.cos(F)*W*.7+T[0],E,Math.sin(F)*W*.7+T[2],s.spread*(.3+r()*.16)])}X.push([T[0],s.top-s.spread*.3,T[2],s.spread*.38]);for(let[P,F,k]of X){let W=[y[0]+(P-y[0])*.5+(r()-.5)*.05,y[1]+(F-y[1])*.55,y[2]+(k-y[2])*.5+(r()-.5)*.05];g(y,W,A*.75,A*.5,Math.max(4,C-2),.15,.4),e||g(W,[P*.92,F-.02,k*.92],A*.5,A*.22,4,.4,.7),i==="dead"&&g([P*.92,F-.02,k*.92],[P*1.25+(r()-.5)*.1,F+.1,k*1.25],A*.22,.003,4,.7,.9)}for(let P=0;P<U;P++){let F=X[P%X.length],k=r()*6.28,W=(r()-.3)*1.6,E=F[3]*(.45+.55*Math.sqrt(r())),j=[Math.cos(k)*Math.cos(W),Math.sin(W),Math.sin(k)*Math.cos(W)],ht=[F[0]+j[0]*E,F[1]+j[1]*E*.8,F[2]+j[2]*E],lt=(e?.42:.19)*(i==="birch"?.8:1)*(.85+r()*.3);i==="willow"?x([ht[0]*1.08,ht[1]-.06,ht[2]*1.08],j,lt*.7,2.4,1):x(ht,j,lt,1)}}let R=new Ve;return R.setAttribute("position",new Ee(o,3)),R.setAttribute("normal",new Ee(a,3)),R.setAttribute("uv",new Ee(l,2)),R.setAttribute("color",new Ee(c,3)),R.setAttribute("wind",new Ee(h,1)),R.setAttribute("leaf",new Ee(f,1)),R.computeBoundingSphere(),R}function G1(i,t,e){let n=new Qe({map:i,vertexColors:!0,roughness:.62,side:en,alphaTest:.42,envMapIntensity:.5});return n.alphaToCoverage=!0,n.customProgramCacheKey=()=>"forest",n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{uSunView:e,uSun:{value:new _e(16767144)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}var eu=["oak","beech","birch","pine","willow","dead","bush"],Qr=4,wd=2,W1=(i,t)=>{let e=i*2-1,n=t*2-1,s=(e+n)/2,r=(e-n)/2;return new ct(s,Math.max(0,1-Math.abs(s)-Math.abs(r)),r).normalize()},X1=`
  vec2 hemiEnc(vec3 d) {
    d.y = max(d.y, 0.0);
    d /= abs(d.x) + abs(d.y) + abs(d.z);
    return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
  }
  vec3 impRight(vec3 v) { vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;function bd(i,t,e,n,s,r){let o={tImpA:{value:i},tImpN:{value:t},uBox:{value:n},uN:{value:e},uTime:s.uTime,uWind:s.uWind},a=r?new Io({depthPacking:qh}):new Qe({roughness:.8,envMapIntensity:.45,alphaTest:.5,side:en});return r||(a.alphaToCoverage=!0),a.customProgramCacheKey=()=>r?"imp-depth":"imp",a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 tint; attribute float fam; attribute float fade;
      uniform vec4 uBox[${eu.length}]; uniform float uN, uTime, uWind;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      ${X1}`).replace("#include <begin_vertex>",`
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
      vCell = vec2(mod(float(fi), ${Qr}.0), floor(float(fi) / ${Qr}.0));
      vTint = tint; vFade = fade;
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uN;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      vec2 impUV(vec2 f) { return (vCell * uN + f + clamp(vQ, 0.01, 0.99)) / vec2(${Qr}.0 * uN, ${wd}.0 * uN); }
      vec4 impA, impN;`);let c=`
      impA = texture2D(tImpA, impUV(vF01.xy)) * vWt.x + texture2D(tImpA, impUV(vF01.zw)) * vWt.y + texture2D(tImpA, impUV(vF2)) * vWt.z;
      if (fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) > vFade) discard;`;r?l.fragmentShader=l.fragmentShader.replace("#include <alphatest_fragment>",`${c}
        if (impA.a < 0.5) discard;`):l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`${c}
          impN = texture2D(tImpN, impUV(vF01.xy)) * vWt.x + texture2D(tImpN, impUV(vF01.zw)) * vWt.y + texture2D(tImpN, impUV(vF2)) * vWt.z;
          diffuseColor.rgb = impA.rgb / max(impA.a, 1e-3) * mix(vec3(1.0), vTint * 1.4, impN.a);
          diffuseColor.a = impA.a;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
          { vec3 nl = normalize(impN.xyz * 2.0 - 1.0);
            normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>")},a}function q1(i,t,{N:e,F:n}){let s=Qr*e*n,r=wd*e*n,o={generateMipmaps:!0,minFilter:Qi,magFilter:di,depthBuffer:!0},a=new gn(s,r,{...o,colorSpace:fn}),l=new gn(s,r,o),c=`attribute float leaf; varying vec2 vUv; varying vec3 vCol; varying vec3 vN; varying float vLeaf;
    void main() { vUv = uv; vCol = color; vN = normal; vLeaf = leaf; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,h=(M,x)=>new rn({uniforms:{map:{value:x}},vertexColors:!0,side:en,vertexShader:c,fragmentShader:M}),f=t[0].map,u=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vCol; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(t.rgb * vCol * mix(1.0, 0.85, vLeaf), 1.0); }`,f),d=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vLeaf); }`,f),p=new Ss,v=new Gi(-1,1,1,-1,.01,10),g=[],m={rt:i.getRenderTarget(),color:i.getClearColor(new _e),alpha:i.getClearAlpha(),auto:i.autoClear,tone:i.toneMapping};i.autoClear=!1,i.toneMapping=pi;let b=performance.now();for(let[M,x,U]of[[a,u,[0,0,0]],[l,d,[.5,1,.5]]])i.setRenderTarget(M),i.setClearColor(new _e(...U),0),i.clear(),eu.forEach((C,T)=>{let w=t.find(k=>k.fam===C).hi;w.computeBoundingSphere();let y=w.boundingSphere,A=y.radius*1.02,X=y.center;g[T]=new dn(X.x,X.y,X.z,A);let O=new Fe(w,x);p.add(O),v.left=-A,v.right=A,v.top=A,v.bottom=-A,v.near=.01,v.far=A*6,v.updateProjectionMatrix();let P=T%Qr,F=Math.floor(T/Qr);for(let k=0;k<e;k++)for(let W=0;W<e;W++){let E=W1(W/(e-1),k/(e-1)),j=new ct(E.z,0,-E.x);j.length()<1e-4&&j.set(1,0,0),j.normalize(),v.up.copy(new ct().crossVectors(E,j)),v.position.copy(X).addScaledVector(E,A*3),v.lookAt(X),M.viewport.set((P*e+W)*n,(F*e+k)*n,n,n),M.scissor.copy(M.viewport),M.scissorTest=!0,i.setRenderTarget(M),i.render(p,v)}p.remove(O)}),M.scissorTest=!1,M.viewport.set(0,0,s,r),M.scissor.set(0,0,s,r);return i.setRenderTarget(m.rt),i.setClearColor(m.color,m.alpha),i.autoClear=m.auto,i.toneMapping=m.tone,u.dispose(),d.dispose(),{atlasA:a.texture,atlasN:l.texture,boxes:g,ms:performance.now()-b,bytes:s*r*4*2*4/3,size:[s,r]}}function Sd(i,{phone:t,sunDir:e,bushes:n=[],hAt:s,U:r,nearWater:o,wild:a=null,impostors:l=!0}){let c=new Kn(V1(t?512:1024));c.colorSpace=fn,c.anisotropy=4;let h={value:new ct},f=G1(c,r,h),u=new an,d=[],p=["oak","beech","birch","pine","willow","dead","bush"];for(let z of p)for(let K=0;K<(z==="dead"||z==="bush"?2:3);K++){let Rt=p.indexOf(z)*10+K;d.push({fam:z,map:c,hi:Md(z,Rt,!1,t),lo:Md(z,Rt,!0,t)})}let v=z=>d.map((K,Rt)=>K.fam===z?Rt:-1).filter(K=>K>=0),g=[],m=new xn,b=Ye(29),M=z=>{let K=tu[z].tint,Rt=.78+b()*.42,q=(b()-.5)*.18,N=b()<.06?1:0;return[K[0]*Rt*(1+q+N*.6),K[1]*Rt*(1-N*.15),K[2]*Rt*(1-q)]};function x(z,K,Rt,q,N,st=s){let wt=v(z),Lt=wt[Math.floor(b()*wt.length)],at=z==="bush"?q:jr(q*1.55+2.5,5,19)*(z==="pine"?1.25:z==="birch"?1.1:1)*(.85+b()*.3),xt=st(K,Rt);m.position.set(K,xt-.05,-Rt),m.rotation.set((b()-.5)*.08,b()*6.3,(b()-.5)*.08);let L=z==="bush"?1.6+b()*.8:.9+b()*.3;return m.scale.set(at*L,at*(z==="bush"?.8:1),at*L*(.9+b()*.2)),m.updateMatrix(),{id:N,type:"tree",fam:z,kind:Lt,x:K,y:Rt,size:q,H:at,z:xt,matrix:m.matrix.clone(),tint:M(z),r:at*.35,blot:0}}i.forEach(([z,K,Rt,q],N)=>{let st=yd(z*.37+K*1.13),wt;o(z,K)&&st<.55?wt="willow":st<.03?wt="dead":q?wt=st<.42?"oak":st<.64?"beech":st<.84?"birch":"pine":wt=st<.45?"oak":st<.75?"beech":st<.9?"pine":"birch",g.push(x(wt,z,K,Rt,`t${N}`))}),n.forEach(([z,K,Rt],q)=>g.push(x("bush",z,K,Rt*1.6,`b${q}`)));let U=[];a&&a.list.forEach(([z,K,Rt],q)=>{let N=yd(z*.11+K*.7);U.push(x(N<.4?"pine":N<.75?"oak":"beech",z,K,Rt,`w${q}`,a.at))});let C=(z,K)=>(z.geometry.setAttribute("tint",new rs(new Float32Array(K*3),3)),z.geometry.setAttribute("fade",new rs(new Float32Array(K).fill(1),1)),z.count=0,z.frustumCulled=!1,z.userData.items=[],u.add(z),z),T=z=>g.filter(K=>K.kind===z).length+64,R=d.map((z,K)=>{let Rt=q=>{let N=T(K),st=C(new Jn(q,f,N),N);return st.castShadow=!0,st.receiveShadow=!0,st};return{hi:Rt(z.hi.clone()),lo:Rt(z.lo.clone())}}),w=null,y=null,A=t?150:230,X=t?260:420,O=30,P=new qs,F=new He,k=new ss,W={p:new ct(1e9,0,0),q:new Hi},E=!0,j=l,ht=(z,K,Rt)=>{let q=z.count++;z.instanceMatrix.array.set(K.matrix.elements,q*16),z.geometry.attributes.tint.array.set(K.tint,q*3),z.geometry.attributes.fade.array[q]=Rt,z.geometry.attributes.fam&&(z.geometry.attributes.fam.array[q]=eu.indexOf(K.fam)),z.userData.items.push(K)};function lt(z){F.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),P.setFromProjectionMatrix(F);let K=[...R.flatMap(st=>[st.hi,st.lo]),...w?[w]:[]];for(let st of K)st.count=0,st.userData.items.length=0;let Rt=z.position,q=w&&j,N=(st,wt)=>{if(st.edit?.del)return;let Lt=st.matrix.elements;if(k.center.set(Lt[12],Lt[13]+st.H*.5,Lt[14]),k.radius=st.H*.7+10,!P.intersectsSphere(k))return;let at=Rt.distanceTo(k.center);if(wt){q&&ht(w,st,1);return}at<A?ht(R[st.kind].hi,st,1):(!q||at<X)&&ht(R[st.kind].lo,st,q&&at>X-O?(X-at)/O:1),q&&at>X-O&&ht(w,st,at<X?1-(X-at)/O:1)};for(let st of g)N(st,!1);for(let st of U)N(st,!0);for(let st of K){st.instanceMatrix.needsUpdate=!0;for(let wt of["tint","fade","fam"])st.geometry.attributes[wt]&&(st.geometry.attributes[wt].needsUpdate=!0);st.visible=st.count>0}W.p.copy(Rt),W.q.copy(z.quaternion),E=!1}let St=0,Tt={impostorMs:0,impostorBytes:0,atlas:null};return{group:u,count:g.length,items:g,material:f,stats:Tt,lod(z){h.value.copy(e).transformDirection(z.matrixWorldInverse);let K=z.position.distanceTo(W.p)>Math.max(4,z.position.y*.04)||1-Math.abs(z.quaternion.dot(W.q))>4e-4;(E||K)&&lt(z)},bake(z){if(y||!l)return;y=q1(z,d,t?{N:8,F:64}:{N:8,F:96});let K=g.length+U.length+64;w=C(new Jn(new Xn(1,1),bd(y.atlasA,y.atlasN,8,y.boxes,r,!1),K),K),w.geometry.setAttribute("fam",new rs(new Float32Array(K),1)),w.customDepthMaterial=bd(y.atlasA,y.atlasN,8,y.boxes,r,!0),w.castShadow=!0,w.receiveShadow=!0,Tt.impostorMs=Math.round(y.ms),Tt.impostorBytes=Math.round(y.bytes),Tt.atlas=y.size,E=!0},setImpostors(z){j=z,E=!0},get baked(){return!!y},dirty(){E=!0},pickables(){return R.flatMap(z=>[z.hi,z.lo]).filter(z=>z.count>0)},add(z,K,Rt,q){let N=q?q.fam:z.startsWith("tree:")?z.slice(5):z==="bush"?"bush":["oak","beech","birch","pine"][Math.floor(b()*4)],st=x(N,K,Rt,q?q.size:N==="bush"?2:6,`ta${St++}`);return q&&(st.kind=q.kind,st.tint=q.tint.slice()),g.filter(wt=>wt.kind===st.kind).length+1>=R[st.kind].hi.instanceMatrix.count?null:(g.push(st),E=!0,st)}}}var nu=i=>i*i*(3-2*i),Y1=(i,t,e)=>nu(Math.min(1,Math.max(0,(e-i)/(t-i))));function $1(i,t,e=0){let n=(l,c)=>{let h=Math.sin(l*127.1+c*311.7+e*74.7)*43758.5453;return h-Math.floor(h)},s=Math.floor(i),r=Math.floor(t),o=nu(i-s),a=nu(t-r);return(n(s,r)*(1-o)+n(s+1,r)*o)*(1-a)+(n(s,r+1)*(1-o)+n(s+1,r+1)*o)*a}var gl=(i,t,e=5)=>{let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*$1(i*r,t*r,o),r*=2.03,s*=.5;return n};function Ed({half:i,phone:t,noiseTex:e,U:n,floor:s=-150}){let r=new an,o=i*.92,a=9e3,l=t?56:96,c=t?112:192,h=T=>o*2.1+Math.sin(T*3)*160+Math.sin(T*7+1.3)*70,f=(T,R)=>{let w=Math.hypot(T,R),y=gl(T/900,R/900)*150+gl(T/230+7,R/230)*40,A=Math.max(0,(w-1500)/6e3)*380,X=Math.abs(w-h(Math.atan2(R,T))),O=Math.exp(-((X/260)**2))*70,P=Math.min(1,Math.max(0,(w-o)/300));return s-30+(y-60-O)*(.35+.65*P)+A},u=(T,R)=>{let w=Math.hypot(T,R),y=Math.abs(w-h(Math.atan2(R,T))),A=6,X=Math.hypot(f(T+A,R)-f(T-A,R),f(T,R+A)-f(T,R-A))/(2*A),O=gl(T/1300+3.1,R/1300-1.7,4)*.9+gl(T/330,R/330,3)*.35+X*1.6;return O+=(f(T,R)-s)/900,O-=Math.exp(-((y/650)**2))*.32,O+=Math.exp(-(((w-o)/220)**2))*.5,Y1(.55,.63,O)},d=[],p=[],v=[];for(let T=0;T<=l;T++){let R=T/l,w=o*.35,y=w*Math.pow(a/w,R*R*.4+R*.6);for(let A=0;A<=c;A++){let X=A/c*Math.PI*2,O=Math.cos(X)*y,P=Math.sin(X)*y;d.push(O,f(O,P),-P),v.push(y<o?1:u(O,P))}}for(let T=0;T<l;T++)for(let R=0;R<c;R++){let w=T*(c+1)+R,y=w+c+1;p.push(w,y,w+1,w+1,y,y+1)}let g=new Ve;g.setAttribute("position",new Ee(d,3)),g.setAttribute("wood",new Ee(v,1)),g.setIndex(p),g.computeVertexNormals();let m={tNoise:{value:e},uR0:{value:o},...n},b=new Qe({roughness:1,color:16777215});b.customProgramCacheKey=()=>"wild2",b.onBeforeCompile=T=>{Object.assign(T.uniforms,m),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
attribute float wood; varying vec3 vW; varying vec3 vN; varying float vWood;`).replace("#include <project_vertex>",`#include <project_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = normal; vWood = wood;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vW; varying vec3 vN; varying float vWood; uniform sampler2D tNoise; uniform float uR0;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float gWk = 0.0;`).replace("#include <map_fragment>",`#include <map_fragment>
      {
        vec2 w = vW.xz;
        float px = length(fwidth(w));                         // metres a pixel covers here
        float a = texture2D(tNoise, w / 61.0).r, b = texture2D(tNoise, w / 17.0 + 0.3).g, c = texture2D(tNoise, w / 420.0).b;
        float big = texture2D(tNoise, w / 2900.0 + 0.41).r;
        // Wood: dark olive masses, crowns catching the light, darker hollows.
        float bF = mix(texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w / 53.0).r, b, 1.0 - smoothstep(1.2, 5.0, px));
        float crowns = smoothstep(0.35, 0.7, bF * 0.75 + texture2D(tNoise, w / 6.3).r * 0.45 * (1.0 - smoothstep(0.6, 3.0, px)));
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
        float wk = smoothstep(0.35, 0.65, vWood + (b - 0.5) * 0.5 + (a - 0.5) * 0.3);
        vec3 col = mix(crop, forest, wk); gWk = wk;
        // Bare earth and scree where the ground is steep.
        col = mix(col, vec3(0.24, 0.22, 0.19) * (0.8 + 0.4 * a), smoothstep(0.78, 0.6, normalize(vN).y) * 0.7);
        diffuseColor.rgb = col;
      }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {
        float pxw = length(fwidth(vW.xz)), fine = 1.0 - smoothstep(1.2, 5.0, pxw);
        float hb = (texture2D(tNoise, vW.xz / 17.0 + 0.3).g * 0.7 * fine + texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * vW.xz / 53.0).r * 0.6) * 9.0 * gWk;
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx);
        float det = dot(sx, R1);
        vec3 grad = sign(det) * (dFdx(hb) * R1 + dFdy(hb) * R2);
        normal = normalize(abs(det) * normal - grad);
      }`)};let M=new Fe(g,b);M.receiveShadow=!1,r.add(M);let x=[];{let T=Ye(55),R=t?3e3:9e3;for(let w=0;w<R*4&&x.length<R;w++){let y=T()*Math.PI*2,A=o+20+Math.pow(T(),1.8)*1400,X=Math.cos(y)*A,O=Math.sin(y)*A;u(X,O)<.55+T()*.3||x.push([X,O,7+T()*7])}for(let w=0;w<(t?120:360);w++){let y=T()*Math.PI*2,A=o+200+T()*1200,X=Math.cos(y)*A,O=Math.sin(y)*A;u(X,O)>.3||x.push([X,O,8+T()*6])}}{let T=[];for(let O=0;O<=360;O++){let P=O/360*Math.PI*2,F=h(P);T.push([Math.cos(P)*F,Math.sin(P)*F])}let w=[];for(let O=0;O<T.length-1;O++){let[P,F]=T[O],[k,W]=T[O+1],E=Math.hypot(k-P,W-F),j=-(W-F)/E,ht=(k-P)/E,lt=14*(.8+.4*Math.sin(O*.37)),St=14*(.8+.4*Math.sin((O+1)*.37)),Tt=f(P,F)+3,z=f(k,W)+3,K=[[P-j*lt,F-ht*lt,Tt],[P+j*lt,F+ht*lt,Tt],[k+j*St,W+ht*St,z],[k-j*St,W-ht*St,z]];for(let Rt of[0,2,1,0,3,2])w.push(K[Rt][0],K[Rt][2],-K[Rt][1])}let y=new Ve;y.setAttribute("position",new Ee(w,3));let A=new Float32Array(w.length);for(let O=1;O<A.length;O+=3)A[O]=1;y.setAttribute("normal",new nn(A,3));let X=new Qe({color:1713190,roughness:.06,metalness:0,envMapIntensity:2.2,side:en});r.add(new Fe(y,X))}let U={tNoise:{value:e},uTime:n.uTime,uColor:{value:new _e(14208962)},uFog:{value:1},uR0:{value:o}},C=new rn({uniforms:U,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1900.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 700.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w), ang = atan(-w.y, w.x);
        float riv = uR0 * 2.1 + sin(ang * 3.0) * 160.0 + sin(ang * 7.0 + 1.3) * 70.0;
        float valley = exp(-pow((r - riv) / 520.0, 2.0));
        float a = smoothstep(0.32, 0.8, n) * (0.25 + 0.75 * valley) * smoothstep(uR0 * 1.02, uR0 * 1.4, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.18 * uFog);
      }`});for(let T of[s-55,s-25]){let R=new Fe(new Zs(o,a*.95,96,1),C);R.rotation.x=-Math.PI/2,R.position.y=T,R.renderOrder=2,r.add(R)}return{group:r,height:f,trees:x,mist:U}}var jt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},ci=(i,t,e)=>Math.max(t,Math.min(e,i)),Qs=(i,t,e)=>i+(t-i)*e,Pi=i=>i*Math.PI/180,li=0,Kt=(i,t,e)=>[i,e+li,-t],$t=(i,t=1)=>{let e=new _e(i);return[e.r*t,e.g*t,e.b*t]},Z1=(i,t,e)=>[Qs(i[0],t[0],e),Qs(i[1],t[1],e),Qs(i[2],t[2],e)],Se=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Qn=i=>{let t=0;for(let e=0;e<i.length-1;e++)t+=i[e][0]*i[e+1][1]-i[e+1][0]*i[e][1];return t/2},to=i=>{let t=0,e=0,n=i.length-1;for(let s=0;s<n;s++)t+=i[s][0],e+=i[s][1];return[t/n,e/n]},J1={clay:"town-clay.jpg",clayN:"town-clay-n.jpg",slate:"town-slate.jpg",slateN:"town-slate-n.jpg",road:"town-road.jpg",yard:"town-yard.jpg",grass:"town-grass.jpg",meadow:"town-meadow.jpg",stone:"town-stone.jpg",wood:"town-wood.jpg",plaster:"plaster.jpg"};function Id(i=""){let t={};return Promise.all(Object.entries(J1).map(([e,n])=>new Promise(s=>{let r=new Image;r.onload=()=>{t[e]=r,s()},r.onerror=()=>s(),r.src=i+n}))).then(()=>t)}var xi={sun:16765858,sunPower:3.6,elevation:22,sky:11056320,horizon:15912856,below:6114102,envPower:.62,fog:13217416,fogDensity:.0011};function K1(i,t=[0,0]){if(Number.isInteger(i.landmark)&&i.walls[i.landmark])return Math.floor(i.walls[i.landmark].g/64);let e=new Map,n=new Set;for(let o of i.walls){let a=Math.floor(o.g/64);e.has(a)||e.set(a,{pts:[],A:0});let l=e.get(a);l.pts.push(...o.p.slice(0,-1)),l.A+=Math.abs(Qn(o.p));for(let c=0;c<o.p.length-1;c++)In(t[0],t[1],...o.p[c],...o.p[c+1])<10&&n.add(a)}let s=-1,r=-1;for(let[o,a]of e){if(a.A<180||n.has(o))continue;let l=Wi(a.pts,a.A);if(!l||l.fill<.6||l.a>32||l.b<4)continue;let c=Math.hypot(l.c[0]-t[0],l.c[1]-t[1]),h=Math.min(a.A,600)*Math.exp(-c/70)*(.8+.4*jt(o*1.37+.2));h>r&&(r=h,s=o)}return s}function Td(i,t){let e=[],n=0;for(let s of i.walls)Math.floor(s.g/64)===t&&(e.push(...s.p.slice(0,-1)),n+=Math.abs(Qn(s.p)));return e.length?Wi(e,n):null}function j1(i,{exaggerate:t=1,area:e=null}={}){let n=i.height,s=i.half,r=2,o=Math.ceil(2*s/r)+1,a=new Float32Array(o*o),l=(p,v,g,m)=>{g=ci(g,0,v-1.001),m=ci(m,0,v-1.001);let b=Math.floor(g),M=Math.floor(m),x=g-b,U=m-M,C=M*v+b;return(p[C]*(1-x)+p[C+1]*x)*(1-U)+(p[C+v]*(1-x)+p[C+v+1]*x)*U},c=()=>0;if(n){let p=n.n,v=n.step,g=new Float32Array(p*p),m=new Float32Array(p*p);for(let M=0;M<p*p;M++)g[M]=n.min+n.d[M]*n.q;for(let M=0;M<2;M++){for(let x=0;x<p;x++)for(let U=0;U<p;U++){let C=0,T=0;for(let R=-1;R<=1;R++)for(let w=-1;w<=1;w++){let y=U+w,A=x+R;y>=0&&A>=0&&y<p&&A<p&&(C+=g[A*p+y],T++)}m[x*p+U]=C/T}[g,m]=[m,g]}let b=l(g,p,(p-1)/2,(p-1)/2);c=(M,x)=>(l(g,p,(M+s)/v,(x+s)/v)-b)*t}let h=(p,v,g,m)=>{for(let b=0;b<p.length-1;b++){let[M,x]=p[b],[U,C]=p[b+1],T=v/2+m,R=Math.max(0,Math.floor((Math.min(M,U)-T+s)/r)),w=Math.min(o-1,Math.ceil((Math.max(M,U)+T+s)/r)),y=Math.max(0,Math.floor((Math.min(x,C)-T+s)/r)),A=Math.min(o-1,Math.ceil((Math.max(x,C)+T+s)/r));for(let X=y;X<=A;X++)for(let O=R;O<=w;O++){let P=In(-s+O*r,-s+X*r,M,x,U,C);if(P>=T)continue;let F=P<v/2?1:1-(P-v/2)/m,k=F*F*(3-2*F),W=X*o+O;g*k>a[W]&&(a[W]=g*k)}}};for(let p of i.waterLines||[])h(p.p,p.w+1,1.5,6);for(let p of[...i.water||[],...i.pools||[]])for(let v of p){h(v,1,.9,3);let g=1e9,m=1e9,b=-1e9,M=-1e9;for(let[x,U]of v)g=Math.min(g,x),b=Math.max(b,x),m=Math.min(m,U),M=Math.max(M,U);for(let x=m;x<=M;x+=r)for(let U=g;U<=b;U+=r)if(Vo(v,U,x)){let C=Math.round((x+s)/r)*o+Math.round((U+s)/r);C>=0&&C<a.length&&(a[C]=Math.max(a[C],1.2))}}for(let p of i.lines)p.k!=="trail"&&h(p.p,p.w,.12,1.5);let f=(p,v)=>c(p,v)-l(a,o,(p+s)/r,(v+s)/r);if(!e)return{at:f,flat:!n};let u=1e9;for(let p=0;p<e.length;p++)u=Math.min(u,In(0,0,...e[p],...e[(p+1)%e.length]));return{at:(p,v)=>{let g=f(p,v);if(Math.hypot(p,v)<u-8)return g;let m=su(e,p,v);if(m>-5)return g;let b=Math.sin(p*.031+v*.017)*Math.sin(v*.027-p*.013),M=Math.sin(p*.09+1)*Math.sin(v*.083+2),x=Math.max(0,-m-5+b*10+M*4),U=Math.min(1,x/60),C=Math.sin(p*.0041+v*.0027)*.9+Math.sin(v*.011-p*.007)*.35,T=xl(.55,.85,Math.sin(p*.057+v*.021+b*2)*Math.sin(v*.049-p*.033)*.5+.5),R=U*5+C+M*.3,w=R-Math.floor(R),y=(Math.floor(R)-C+Qs(xl(.5,1,w),w,T))/5,A=ci(y*.7+U*.3,0,1),X=xl(0,.08,U)*A,O=(Math.sin(p*.13+v*.05)*Math.sin(v*.11-p*.04)+.5*Math.sin(p*.41)*Math.sin(v*.37))*5;return g-X*(150+O*2)-Math.min(x,4)*.6+O*X-Math.min(140,Math.max(0,x-58)*1.5)},flat:!n,floor:-150}}var xl=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function as(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Xi(i,{repeat:t=!0,srgb:e=!0,aniso:n=8}={}){let s=i instanceof HTMLCanvasElement?new Kn(i):new An(i);return e&&(s.colorSpace=fn),t&&(s.wrapS=s.wrapT=Ms),s.anisotropy=n,s.needsUpdate=!0,s}function Q1(i=256,t=9){let e=as(i),n=e.getContext("2d"),s=n.createImageData(i,i),r=Ye(t),o=l=>{let c=new Float32Array(l*l);for(let h=0;h<c.length;h++)c[h]=r();return(h,f)=>{let u=h/i*l,d=f/i*l,p=Math.floor(u),v=Math.floor(d),g=u-p,m=d-v,b=(U,C)=>c[(C%l+l)%l*l+(U%l+l)%l],M=g*g*(3-2*g),x=m*m*(3-2*m);return Qs(Qs(b(p,v),b(p+1,v),M),Qs(b(p,v+1),b(p+1,v+1),M),x)}},a=[[o(4),o(8),o(16)],[o(8),o(16),o(32)],[o(16),o(32),o(64)]];for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(l*i+c)*4;for(let f=0;f<3;f++){let[u,d,p]=a[f];s.data[h+f]=ci((u(c,l)*.55+d(c,l)*.3+p(c,l)*.15)*255,0,255)}s.data[h+3]=255}return n.putImageData(s,0,0),e}var ty=(()=>{let t=(n,s,r,o,a={})=>({x:n/512,y:1-s/512,w:r/512,h:o/512,...a}),e=(n,s,r)=>({x:n/512,y:r/2/512,w:s/512,h:r/512,door:!0});return{timber:[t(66,88,48,56),t(320,88,48,56),t(192,214,44,46),t(448,214,44,46),t(66,344,48,56),t(448,344,48,56),e(260,46,150)],stone:[t(128,110,34,64,{arch:!0}),t(384,110,34,64,{arch:!0}),t(100,370,34,64,{arch:!0}),e(330,52,150)],plank:[t(150,100,40,40),t(400,110,40,40),t(120,360,40,40),e(330,60,160)]}})();function ey(i,t){let s=as(512,512),r=s.getContext("2d"),o=Ye(i.length*7+3),a=(u,d,p,v=1)=>{if(u){r.globalAlpha=v;for(let g=0;g<512;g+=p)for(let m=0;m<512;m+=d)r.drawImage(u,m,g,d,p);r.globalAlpha=1}},l=[],c=(u,d,p,v,g=!1)=>{if(r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-p/2-4,d-v/2-4,p+8,v+8),r.fillStyle="#0e0c0b",r.beginPath(),g?(r.moveTo(u-p/2,d+v/2),r.lineTo(u-p/2,d-v/2+p/2),r.arc(u,d-v/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+v/2)):r.rect(u-p/2,d-v/2,p,v),r.fill(),r.fillStyle="rgba(70,52,36,0.9)",r.fillRect(u-1.5,d-v/2,3,v),r.fillRect(u-p/2,d-1.5,p,3),r.fillStyle="rgba(150,140,120,0.55)",r.fillRect(u-p/2-6,d+v/2+2,p+12,5),!g&&o()<.7){let m=["#3f5a4a","#5a3f30","#44505e","#6a5a3a","#4a3a2a"][Math.floor(o()*5)];r.fillStyle=m,r.fillRect(u-p/2-4-p*.48,d-v/2-2,p*.46,v+4),r.fillRect(u+p/2+4,d-v/2-2,p*.46,v+4),r.fillStyle="rgba(0,0,0,0.25)";for(let b of[u-p/2-4-p*.48,u+p/2+4])for(let M=1;M<4;M++)r.fillRect(b,d-v/2+M*v/4,p*.46,2)}l.push([u,d,p,v,g])},h=(u,d,p)=>{r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-d/2-4,512-p-4,d+8,p+4),r.fillStyle="#4a3424",r.fillRect(u-d/2,512-p,d,p),r.fillStyle="rgba(0,0,0,0.3)";for(let v=1;v<4;v++)r.fillRect(u-d/2+v*d/4,512-p,2,p);r.fillStyle="#1c1814",r.fillRect(u+d/4,512-p/2,4,4)};if(i==="timber"){r.fillStyle="#e9e2d2",r.fillRect(0,0,512,512),a(t.plaster,256,256,.75);for(let d=0;d<1800;d++)r.fillStyle=`rgba(${80+o()*50},${62+o()*40},${40+o()*30},${o()*.08})`,r.fillRect(o()*512,o()*512,3+o()*30,2+o()*12);let u=(d,p,v,g,m)=>{r.strokeStyle="#2e2219",r.lineWidth=m,r.beginPath(),r.moveTo(d,p),r.lineTo(v,g),r.stroke()};for(let d of[0,256]){for(let v of[5,128,256,384,507])u(v,d,v,d+256,10);u(0,d+5,512,d+5,11),u(0,d+168,512,d+168,9),u(0,d+251,512,d+251,11);let p=d?1:-1;for(let[v,g]of[[5,128],[256,384]])u(p>0?v:g,d+168,p>0?g:v,d+8,7);for(let[v,g]of[[128,256],[507,384]])u(v,d+168,g,d+8,7)}t.wood&&(r.save(),r.globalCompositeOperation="multiply",r.globalAlpha=.35,a(t.wood,128,128),r.restore()),c(66,88,48,56),c(320,88,48,56),c(192,214,44,46),c(448,214,44,46),c(66,344,48,56),c(448,344,48,56),h(260,46,150)}else if(i==="stone")r.fillStyle="#b8ab98",r.fillRect(0,0,512,512),a(t.stone,256,256),c(128,110,34,64,!0),c(384,110,34,64,!0),c(100,370,34,64,!0),h(330,52,150);else{if(r.fillStyle="#7a6650",r.fillRect(0,0,512,512),t.wood){r.save(),r.translate(512,0),r.rotate(Math.PI/2);for(let u=0;u<512;u+=256)for(let d=0;d<768;d+=256)r.drawImage(t.wood,d-128,u,256,256);r.restore()}r.fillStyle="rgba(255,235,200,0.16)",r.fillRect(0,0,512,512),c(150,100,40,40),c(400,110,40,40),c(120,360,40,40),h(330,60,160)}for(let u=0;u<120;u++){let d=o()*512,p=4+o()*26,v=o()<.5?0:256,g=r.createLinearGradient(0,v,0,v+60+o()*120);g.addColorStop(0,`rgba(40,30,20,${.08+o()*.15})`),g.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=g,r.fillRect(d,v,p,200)}let f=r.createLinearGradient(0,422,0,512);f.addColorStop(0,"rgba(40,32,22,0)"),f.addColorStop(1,"rgba(40,32,22,0.35)"),r.fillStyle=f,r.fillRect(0,422,512,90),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="rgba(0,0,0,0.55)";for(let[u,d,p,v,g]of l)r.beginPath(),g?(r.moveTo(u-p/2,d+v/2),r.lineTo(u-p/2,d-v/2+p/2),r.arc(u,d-v/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+v/2)):r.rect(u-p/2+2,d-v/2+2,p-4,v-4),r.fill();return r.restore(),s}function ny(i){let t=as(256),e=t.getContext("2d");return e.fillStyle="#6a5440",e.fillRect(0,0,256,256),i.wood&&e.drawImage(i.wood,0,0,256,256),t}function iy(i,t){let s=as(256,128),r=s.getContext("2d"),o=h=>`#${new _e(h).getHexString()}`,a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,o(xi.sky)),a.addColorStop(.42,o(14206632)),a.addColorStop(.5,o(xi.horizon)),a.addColorStop(.52,o(9074008)),a.addColorStop(1,o(xi.below)),r.fillStyle=a,r.fillRect(0,0,256,128);let l=((-i+90)/360%1+1)%1,c=.5-t/180;for(let h of[-256,0,256]){let f=r.createRadialGradient(l*256+h,c*128,0,l*256+h,c*128,56.32);f.addColorStop(0,"rgba(255,236,190,1)"),f.addColorStop(.08,"rgba(255,214,150,0.85)"),f.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=f,r.fillRect(0,0,256,128)}return s}var vl=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}get count(){return this.pos.length/9}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2],m=u*g-d*v,b=d*p-f*g,M=f*v-u*p;if(!s){let x=Math.hypot(m,b,M)||1;s=[m/x,b/x,M/x],s[1]<-.01&&(s=s.map(U=>-U))}m*s[0]+b*s[1]+M*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}box(t,e,n,s,r,o,a,l,c=l,h=1){let f=Math.cos(a),u=Math.sin(a),d=-u,p=f,v=(m,b,M)=>Kt(t+f*m+d*b,e+u*m+p*b,M),g=[[-r,-o],[r,-o],[r,o],[-r,o]];for(let m=0;m<4;m++){let[b,M]=g[m],[x,U]=g[(m+1)%4],C=(b+x)/2,T=(M+U)/2,R=Math.hypot(C,T),w=[(f*C+d*T)/R,0,-(u*C+p*T)/R],y=Math.hypot(x-b,U-M)/h,A=(s-n)/h;this.quad(v(b,M,n),v(x,U,n),v(x,U,s),v(b,M,s),w,[0,0],[y,0],[y,A],[0,A],Se(l,.8),Se(l,.8),l,l)}this.quad(v(-r,-o,s),v(r,-o,s),v(r,o,s),v(-r,o,s),[0,1,0],[0,0],[2*r/h,0],[2*r/h,2*o/h],[0,2*o/h],c)}geometry(){let t=new Ve;return t.setAttribute("position",new Ee(this.pos,3)),t.setAttribute("normal",new Ee(this.nor,3)),t.setAttribute("uv",new Ee(this.uv,2)),t.setAttribute("color",new Ee(this.col,3)),t}mesh(t){let e=new Fe(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},sy=["#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;`],iu=["#include <project_vertex>",`#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
    vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
    vWorld = (modelMatrix * wp).xyz; vWorldN = normalize(mat3(modelMatrix) * wn); }`];function Go(i,t,e,n){return i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace(...sy).replace(iu[0],i.isMeshBasicMaterial?iu[1].replace("objectNormal","vec3(0.0, 1.0, 0.0)"):iu[1]),e.vhead&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+e.vhead)),e.vertex&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.vertex)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;
`+(e.head||""));for(let[r,o]of Object.entries(e))r==="head"||r==="vhead"||r==="vertex"||(r[0]==="="?s.fragmentShader=s.fragmentShader.replace(`#include <${r.slice(1)}>`,o):s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,`#include <${r}>
${o}`))},i}var Pd=`
  vec4 noTile(sampler2D t, vec2 uv, vec2 w, float scale) {
    float k = texture2D(tNoise, w / scale).r * 8.0;
    float i = floor(k), f = fract(k);
    vec2 oa = sin(vec2(3.0, 7.0) * i), ob = sin(vec2(3.0, 7.0) * (i + 1.0));
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec4 a = textureGrad(t, uv + oa, dx, dy), b = textureGrad(t, uv + ob, dx, dy);
    return mix(a, b, smoothstep(0.2, 0.8, f - 0.1 * dot(a.rgb - b.rgb, vec3(1.0))));
  }`;function js(i,t,{roof:e=!1,tiles:n=8,key:s,windows:r=!1,U:o={},noTile:a=!1}){return Go(i,{tNoise:{value:t},...o},{head:"uniform sampler2D tNoise; uniform float uNight, uWet; float gWin; float gThatch = 0.0;"+Pd,[a?"=map_fragment":"map_fragment"]:(a?`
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
      float runR = texture2D(tNoise, vec2(vMapUv.x * 0.9, vMapUv.y * 0.04) + vWorld.y * 0.01).r;
      diffuseColor.rgb *= mix(1.08, 0.7, smoothstep(0.45, 0.7, runR));
      #endif
      float soot = smoothstep(0.7, 0.95, n1 * 0.6 + n2 * 0.5);
      diffuseColor.rgb *= 1.0 - soot * 0.35;`:`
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
    }`:""},s+(a?"-nt":"")+(r?"-w":""))}function ry(i,t){let e=t||i.boundary;if(e&&e.length>2)return Qn([...e,e[0]])<0?[...e].reverse():e.slice();let n=i.half-58,s=4.2,r=[];for(let o=0;o<112;o++){let a=o/112*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=n/Math.pow(Math.abs(l)**s+Math.abs(c)**s,1/s);r.push([Math.round(l*h*10)/10,Math.round(c*h*10)/10])}return r}function su(i,t,e){let n=1e9,s=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[r],[c,h]=i[o];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s),n=Math.min(n,In(t,e,a,l,c,h))}return s?n:-n}function oy(i,t={},e=[]){let n=[],s=(i.waterLines||[]).map(u=>({...u})),r=[...i.water||[]],o=(u,d)=>{let p=t[d];if(!p?.del){if(p?.k==="water"){s.push({p:u.p,w:Math.max(2.5,(p.w??u.w)*.7),i:d});return}n.push({...u,w:p?.w??u.w,i:d})}};i.lines.forEach(o),e.forEach((u,d)=>{!u?.p||u.p.length<2||(u.k==="road"?o({k:"road",w:u.w||5,p:u.p,drawn:d},`d${d}`):u.k==="river"?s.push({p:u.p,w:u.w||6,i:`d${d}`,drawn:d}):u.k==="lake"&&u.p.length>2&&r.push([[...u.p,u.p[0]]]))});let a=n.filter(u=>u.k!=="trail").map(u=>{let d=1e9,p=1e9,v=-1e9,g=-1e9;for(let[m,b]of u.p)d=Math.min(d,m),v=Math.max(v,m),p=Math.min(p,b),g=Math.max(g,b);return{l:u,x0:d,y0:p,x1:v,y1:g,m:u.w/2+8}}),l=u=>{let d=0,p=0;for(let v=1;v<u.p.length;v++){let[g,m]=u.p[v-1],[b,M]=u.p[v],x=Math.max(1,Math.ceil(Math.hypot(b-g,M-m)/3));for(let U=0;U<x;U++){let C=g+(b-g)*U/x,T=m+(M-m)*U/x;d++,a.some(R=>C>R.x0-R.m&&C<R.x1+R.m&&T>R.y0-R.m&&T<R.y1+R.m&&R.l.p.some((w,y)=>y>0&&In(C,T,...R.l.p[y-1],...w)<R.m))&&p++}}return d>0&&p/d>.7},c=n.filter(u=>u.k!=="trail"||u.drawn!==void 0||!l(u)),h=u=>{let d=u.slice(0,-1);for(let p=0;p<2;p++){let v=[];for(let g=0;g<d.length;g++){let m=d[g],b=d[(g+1)%d.length];v.push([m[0]*.75+b[0]*.25,m[1]*.75+b[1]*.25],[m[0]*.25+b[0]*.75,m[1]*.25+b[1]*.75])}d=v}return[...d,d[0]]},f=(i.pools||[]).map(u=>[h(u[0]),...u.slice(1)]);return{...i,lines:c,waterLines:s,water:r,pools:f}}function Dd(i,t={}){let e=t.art||{},n=t.tier==="phone",s=!n,r=t.edits||{},o=oy(i,r.roads,r.drawn),a=o.half,l=new an,c=Ye(21),h=ry(o,t.boundary),f=j1(o,{exaggerate:t.exaggerate??1,area:h}),u=f.at,d=(_,B,V=0)=>su(h,_,B)>V,p=t.landmark??K1(o,t.centre||[0,0]),v=t.sunAzimuth??235,g=t.sunElevation??xi.elevation,m=new ct(Math.sin(Pi(v))*Math.cos(Pi(g)),Math.sin(Pi(g)),-Math.cos(Pi(v))*Math.cos(Pi(g))).normalize(),b={buildings:0,trees:0,clutter:0,infill:0,types:{}},M=Xi(Q1(),{srgb:!1,aniso:1}),x=new kn(a),U=new kn(a),C=[],T=[],R=[],w=[],y=[],A=new kn(a);for(let _ of o.wood)A.fill(_);{let _=new kn(a);_.fill([h]);for(let B=0;B<x.d.length;B++)_.d[B]||(x.d[B]=1);x.stroke(h,11,!0)}let X=(_,B=!0)=>e[_]?Xi(e[_],{repeat:B}):null,O=_=>e[_]?Xi(e[_],{srgb:!1}):null,P={uNight:{value:0},uWet:{value:0},uRain:{value:0},uTime:{value:0},uWind:{value:1}},F={};for(let _ of["timber","stone","plank"])F[_]=js(new Qe({map:Xi(ey(_,e)),vertexColors:!0,roughness:.93}),M,{key:"wall",windows:!0,U:P});let k={clay:js(new Qe({map:X("clay"),normalMap:O("clayN"),normalScale:new Xt(2.4,2.4),vertexColors:!0,roughness:.78}),M,{roof:!0,tiles:8,key:"clay",U:P,noTile:!0}),slate:js(new Qe({map:X("slate"),normalMap:O("slateN"),normalScale:new Xt(1.3,1.3),vertexColors:!0,roughness:.7}),M,{roof:!0,tiles:24,key:"slate",U:P,noTile:!0})},W=js(new Qe({map:Xi(ny(e)),vertexColors:!0,roughness:.9}),M,{key:"trim",U:P}),E=js(new Qe({map:X("stone"),vertexColors:!0,roughness:.95}),M,{key:"stone",U:P,noTile:!0}),j=Go(new En({vertexColors:!0,toneMapped:!1}),P,{head:"uniform float uNight;",color_fragment:"diffuseColor.rgb = mix(vec3(0.03, 0.026, 0.022), diffuseColor.rgb * 2.2, uNight) + diffuseColor.rgb * 0.06;"},"glow"),ht=["timber","stone","plank","clay","slate","trim","masonry","glow","detail"],lt=_=>_ in F?F[_]:_ in k?k[_]:_==="trim"||_==="detail"?W:_==="glow"?j:E,St=128,Tt=new Map,z=[],K=new Map,Rt=()=>Object.fromEntries(ht.map(_=>[_,new vl])),q=(_,B)=>{let V=`${Math.floor(_/St)}:${Math.floor(B/St)}`;return Tt.has(V)||Tt.set(V,Rt()),Tt.get(V)},N=null,st=null;function wt(_,B,V,H,ut,nt,rt){N=rt||q(V,H);let Z=u(V,H),Et=Z;for(let[G,tt]of nt||[]){let Q=u(G,tt);Z=Math.max(Z,Q),Et=Math.min(Et,Q)}return li=Z,st={id:_,type:B,x:V,y:H,r:ut,z:Z,drop:Et-Z,T:N,start:ht.map(G=>N[G].pos.length/3)},b.types[B]=(b.types[B]||0)+1,st}function Lt(_={}){let B=Object.assign(st,_);return B.end=ht.map(V=>B.T[V].pos.length/3),z.push(B),K.set(B.id,B),st=null,li=0,B}let at=6.4,xt=6.4,L=[15853263,15259316,15722972,14468768,15127232,14077368,13615784].map(_=>$t(_,1)),Ht=[16777215,15260875,13682876,15786184,13156532].map(_=>$t(_)),At=[16777215,14206124,12101780,10128508].map(_=>$t(_)),Wt=[[1.35,1,.82],[1.2,1.02,.9],[1.05,.86,.74],[1.4,1,.74],[.9,.8,.7],[1.25,.92,.78],[.8,.72,.64],[1.15,.78,.6]],Gt=[[.56,.6,.68],[.46,.5,.57],[.52,.52,.55],[.62,.58,.56],[.4,.44,.5]],yt=(_,B)=>_[Math.floor(B*_.length)%_.length],zt=$t(13486271),I=$t(1183500),S=$t(13616046);function dt(_,B,V,H,ut=0,nt={}){let rt=_.length-1,Z=Qn(_)>0?1:-1,Et=N[V],G=nt.jetty?Math.min(3,B-1.4):0,tt=G?Ad(_,.42):_,Q=_t=>_t/Math.max(xt,B+.1),Y=Math.min(0,nt.drop??st?.drop??0)-.25,ot=(_t,Pt,Vt,Ft,Ct,bt)=>{let Dt=ut;for(let Qt=0;Qt<rt;Qt++){let[de,Zt]=_t[Qt],[kt,ve]=_t[Qt+1],ue=Math.hypot(kt-de,ve-Zt);if(ue<.1)continue;let ce=(ve-Zt)/ue*Z,Jt=-(kt-de)/ue*Z,ae=Dt/at,we=(Dt+ue)/at;if(Et.quad(Kt(de,Zt,Pt),Kt(kt,ve,Pt),Kt(kt,ve,Vt),Kt(de,Zt,Vt),[ce,0,-Jt],[ae,Q(Pt)],[we,Q(Pt)],[we,Q(Vt)],[ae,Q(Vt)],Ft,Ft,Ct,Ct),bt){let Me=V==="stone"?.02:.07,te=V==="stone"?.25:.6;N.masonry.quad(Kt(de+ce*Me,Zt+Jt*Me,Y),Kt(kt+ce*Me,ve+Jt*Me,Y),Kt(kt+ce*Me,ve+Jt*Me,te),Kt(de+ce*Me,Zt+Jt*Me,te),[ce,0,-Jt],[Dt/2,Y/2],[(Dt+ue)/2,Y/2],[(Dt+ue)/2,te/2],[Dt/2,te/2],$t(6971476),$t(6971476),$t(10523780),$t(10523780))}Dt+=ue}},et=Se(H,.5),$=Se(H,.97),ft=Se(H,.78);if(G){ot(_,0,1,et,$,!0),ot(_,1,G,$,Se(H,.8)),ot(tt,G,B,Se(H,.95),ft);for(let _t=0;_t<rt;_t++){let Pt=_[_t],Vt=_[_t+1],Ft=tt[_t],Ct=tt[_t+1],bt=Math.hypot(Vt[0]-Pt[0],Vt[1]-Pt[1]);if(bt<.1)continue;let Dt=(Vt[1]-Pt[1])/bt*Z,Qt=-(Vt[0]-Pt[0])/bt*Z;N.trim.quad(Kt(Pt[0],Pt[1],G),Kt(Vt[0],Vt[1],G),Kt(Ct[0],Ct[1],G),Kt(Ft[0],Ft[1],G),[0,-1,0],[0,0],[bt/1.5,0],[bt/1.5,.2],[0,.2],$t(2760728)),N.trim.quad(Kt(Ft[0]+Dt*.03,Ft[1]+Qt*.03,G-.02),Kt(Ct[0]+Dt*.03,Ct[1]+Qt*.03,G-.02),Kt(Ct[0]+Dt*.03,Ct[1]+Qt*.03,G+.3),Kt(Ft[0]+Dt*.03,Ft[1]+Qt*.03,G+.3),[Dt,0,-Qt],[0,0],[bt/1.5,0],[bt/1.5,.15],[0,.15],$t(4864040))}}else ot(_,0,1,et,$,!0),ot(_,1,B,$,ft);nt.quoins&&gt(_,B,Z),(s||nt.detail)&&J(G?[[_,0,G],[tt,G,B]]:[[_,0,B]],V,ut,Z,B)}function J(_,B,V,H,ut){let nt=ty[B];if(!nt)return;let rt=Math.max(xt,ut+.1),Z=N.detail,Et=Math.abs(V*13.7+ut*3.1),G=[$t(11024938),$t(14200896),$t(9067168),$t(15261904),$t(12081770)],tt=[$t(4151882),$t(5914416),$t(4477022),$t(6969914),$t(4864554)];for(let[Q,Y,ot]of _){let et=V;for(let $=0;$<Q.length-1;$++){let[ft,_t]=Q[$],[Pt,Vt]=Q[$+1],Ft=Math.hypot(Pt-ft,Vt-_t);if(Ft<.1)continue;let Ct=(Pt-ft)/Ft,bt=(Vt-_t)/Ft,Dt=bt*H,Qt=-Ct*H;for(let de of nt){let Zt=de.y*rt,kt=Zt+de.h*rt/2,ve=Zt-de.h*rt/2;if(!(ve<Y+.2||kt>ot-.15))for(let ue=Math.floor((et-V)/at)-1;ue*at+V<et+Ft+at;ue++){let ce=(ue+de.x)*at+V-et,Jt=de.w*at/2;if(ce-Jt<.45||ce+Jt>Ft-.45)continue;let ae=jt(Et+ue*7.1+de.x*31+$*3.3),we=ft+Ct*ce,Me=_t+bt*ce,te=(Ie,ee,Pe)=>Kt(we+Ct*Ie+Dt*ee,Me+bt*Ie+Qt*ee,Pe),se=[Dt,0,-Qt];if(de.door){let Ie=Jt+.25,ee=kt+.12,Pe=.65;Z.quad(te(-Ie,.02,ee+.35),te(Ie,.02,ee+.35),te(Ie,Pe,ee),te(-Ie,Pe,ee),[Dt*.5,.86,-Qt*.5],[0,0],[1,0],[1,.3],[0,.3],$t(6961704));for(let Ze of[-1,1])Z.tri(te(Ze*Ie,.02,ee+.35),te(Ze*Ie,Pe,ee),te(Ze*Ie,.02,ee-.3),[Ct*Ze,0,-bt*Ze],[0,0],[.2,0],[0,.2],$t(3811870));continue}if(!de.arch){if(ae<.8){let Ie=Jt*.95,ee=1.2+jt(ae*9.1)*.9,Pe=tt[Math.floor(jt(ae*3.7)*5)];for(let Ze of[-1,1]){let Ke=Ze*(Jt+.04),wn=Math.cos(ee),on=Math.sin(ee),Hn=Ke+Ze*Ie*wn,ii=.04+Ie*on;Z.quad(te(Ke,.04,ve-.02),te(Hn,ii,ve-.02),te(Hn,ii,kt+.02),te(Ke,.04,kt+.02),[Ct*Ze*on-Dt*wn*0,0,-(bt*Ze*on)],[0,0],[.25,0],[.25,.5],[0,.5],Pe),Z.quad(te(Hn,ii,ve-.02),te(Ke,.04,ve-.02),te(Ke,.04,kt+.02),te(Hn,ii,kt+.02),[-Ct*Ze*on,0,bt*Ze*on],[0,0],[.25,0],[.25,.5],[0,.5],Se(Pe,.7))}}if(ae>.45&&ve>1.6){let Ie=Jt+.05,ee=ve-.05;Z.box(we+Dt*.14,Me+Qt*.14,ee-.2,ee,Ie,.12,Math.atan2(bt,Ct),$t(4863012),$t(3811868),.5);let Pe=G[Math.floor(jt(ae*5.3)*5)];Z.box(we+Dt*.16,Me+Qt*.16,ee,ee+.16,Ie*.92,.13,Math.atan2(bt,Ct),Se($t(3824170),.9),Pe,.5)}}}}et+=Ft}}}function gt(_,B,V){let H=_.length-1;for(let ut=0;ut<H;ut++){let nt=_[ut],rt=_[(ut-1+H)%H],Z=_[ut+1],Et=[rt[0]-nt[0],rt[1]-nt[1]],G=[Z[0]-nt[0],Z[1]-nt[1]],tt=Math.hypot(...Et),Q=Math.hypot(...G);if(!(tt<1.5||Q<1.5||Math.abs((Et[0]*G[0]+Et[1]*G[1])/(tt*Q))>.5))for(let[Y,ot,et,$]of[[Et,tt,rt,nt],[G,Q,nt,Z]]){let ft=($[1]-et[1])/ot*V,_t=-($[0]-et[0])/ot*V,Pt=Y[0]/ot,Vt=Y[1]/ot,Ft=0;for(let Ct=.6;Ct<B-.3;Ct+=.34,Ft++){let bt=(Ft%2?.32:.6)*(.9+jt(ut+Ct)*.2),Dt=nt[0]+ft*.035,Qt=nt[1]+_t*.035,de=Se($t(14866112),.85+jt(Ct*7+ut)*.25);N.masonry.quad(Kt(Dt,Qt,Ct),Kt(Dt+Pt*bt,Qt+Vt*bt,Ct),Kt(Dt+Pt*bt,Qt+Vt*bt,Ct+.3),Kt(Dt,Qt,Ct+.3),[ft,0,-_t],[0,Ct/2],[bt/2,Ct/2],[bt/2,(Ct+.3)/2],[0,(Ct+.3)/2],de)}}}}function it(_){let[B,V]=_.c,[H,ut]=_.u,nt=-ut,rt=H,Z=(Zt,kt,ve)=>Kt(B+H*Zt+nt*kt,V+ut*Zt+rt*kt,ve),Et=N[_.mat],G=_.mat==="clay"?2.6:2.2,tt=_.seed??0,Q=_.eave+_.rise,Y=_.oe??.5,ot=_.og??.3,et=_.eave-_.rise*Y/_.b,$=_.b+Y,ft=_.a+ot,_t=Math.hypot($,Q-et),Pt=Se(_.tint,.8),Vt=_.tint,Ft=_.hip?Math.max(0,ft-$):ft,Ct=Math.max(1,Math.min(6,Math.round(ft/2.2))),bt=_.sag??0,Dt=Zt=>Q-bt*Math.sin(Math.PI*Zt),Qt=Zt=>et-bt*.35*Math.sin(Math.PI*Zt);for(let Zt of[1,-1]){for(let kt=0;kt<Ct;kt++){let ve=kt/Ct,ue=(kt+1)/Ct,ce=-ft+2*ft*ve,Jt=-ft+2*ft*ue,ae=ce*Ft/ft,we=Jt*Ft/ft,Me=.86+.28*jt(tt*3.7+kt*5.1+Zt),te=.94+.12*jt(tt+kt*1.9-Zt),se=[Pt[0]*Me*te,Pt[1]*Me,Pt[2]*Me/te],Ie=[Vt[0]*Me*te,Vt[1]*Me,Vt[2]*Me/te];Et.quad(Z(ce,Zt*$,Qt(ve)),Z(Jt,Zt*$,Qt(ue)),Z(we,0,Dt(ue)),Z(ae,0,Dt(ve)),null,[ce/G,0],[Jt/G,0],[we/G,_t/G],[ae/G,_t/G],se,se,Ie,Ie)}N.trim.quad(Z(-ft,Zt*$,et),Z(ft,Zt*$,et),Z(ft,Zt*$,et-.22),Z(-ft,Zt*$,et-.22),[nt*Zt,0,-rt*Zt],[0,0],[2*ft/1.5,0],[2*ft/1.5,.15],[0,.15],$t(4864556))}if(_.hip){let Zt=Math.hypot(ft-Ft,Q-et);for(let ve of[1,-1])Et.tri(Z(ve*ft,-$,et),Z(ve*ft,$,et),Z(ve*Ft,0,Q),null,[-$/G,0],[$/G,0],[0,Zt/G],Pt,Pt,Vt);let kt=Se(_.tint,.62);for(let ve of[1,-1])for(let ue of[1,-1]){let ce=Z(ve*Ft,0,Q+.08),Jt=Z(ve*ft,ue*$,et+.06),ae=[nt*.12,0,-rt*.12];Et.quad([ce[0]-ae[0],ce[1],ce[2]-ae[2]],[ce[0]+ae[0],ce[1],ce[2]+ae[2]],[Jt[0]+ae[0],Jt[1],Jt[2]+ae[2]],[Jt[0]-ae[0],Jt[1],Jt[2]-ae[2]],null,[0,.1],[.1,.1],[.1,.2],[0,.2],kt)}}else for(let Zt of[1,-1]){let kt=N[_.wall],ve=Zt*_.a,ue=.56;kt.tri(Z(ve,-_.b,_.eave),Z(ve,_.b,_.eave),Z(ve,0,Q-.05),[H*Zt,0,-ut*Zt],[0,ue],[2*_.b/at,ue],[_.b/at,Math.min(.98,ue+(Q-_.eave)/xt)],_.gable,_.gable,Se(_.gable,1.05));for(let ce of[1,-1])N.trim.quad(Z(Zt*ft,ce*$,et),Z(Zt*ft,0,Q),Z(Zt*ft,0,Q-.25),Z(Zt*ft,ce*$,et-.25),[H*Zt,0,-ut*Zt],[0,0],[1,0],[1,.1],[0,.1],$t(4075556))}if(Ft>.3){let Zt=Se(_.tint,.62);for(let kt=0;kt<Ct;kt++){let ve=kt/Ct,ue=(kt+1)/Ct,ce=(-ft+2*ft*ve)*Ft/ft,Jt=(-ft+2*ft*ue)*Ft/ft;for(let ae of[1,-1])Et.quad(Z(ce,0,Dt(ve)+.12),Z(Jt,0,Dt(ue)+.12),Z(Jt,ae*.22,Dt(ue)-.06),Z(ce,ae*.22,Dt(ve)-.06),null,[0,.1],[(Jt-ce)/G,.1],[(Jt-ce)/G,.18],[0,.18],Zt)}}let de=Zt=>Q-(Q-_.eave)*Zt/_.b;for(let Zt of _.dormers||[]){let{s:kt,side:ve}=Zt,ue=.75,ce=_.b*.72,Jt=de(ce)-.1,ae=Jt+1.15,we=ae+.62;if(we>Q-.3)continue;let Me=(Q-we)*_.b/(Q-_.eave),te=(Q-ae)*_.b/(Q-_.eave),se=(ee,Pe,Ze)=>Z(kt+ee,ve*Pe,Ze),Ie=Z1(_.gable,[.3,.25,.2],.25);N.trim.quad(se(-ue,ce,Jt),se(ue,ce,Jt),se(ue,ce,ae),se(-ue,ce,ae),[nt*ve,0,-rt*ve],[0,0],[1,0],[1,.7],[0,.7],Ie),N.trim.tri(se(-ue,ce,ae),se(ue,ce,ae),se(0,ce,we),[nt*ve,0,-rt*ve],[0,0],[1,0],[.5,.4],Ie),N.glow.quad(se(-ue*.55,ce+.02,Jt+.2),se(ue*.55,ce+.02,Jt+.2),se(ue*.55,ce+.02,ae-.15),se(-ue*.55,ce+.02,ae-.15),[nt*ve,0,-rt*ve],[0,0],[.1,0],[.1,.1],[0,.1],[.9,.55,.22]);for(let ee of[1,-1])N.trim.tri(se(ee*ue,ce,Jt),se(ee*ue,ce,ae),se(ee*ue,te,ae),[H*ee,0,-ut*ee],[0,0],[0,.5],[.8,.5],Se(Ie,.8));for(let ee of[1,-1])Et.quad(se(ee*(ue+.18),ce+.18,ae-.1),se(0,ce+.18,we+.04),se(0,Me,we+.04),se(ee*(ue+.18),Me,ae-.1),null,[0,0],[.4,0],[.4,.6],[0,.6],Se(_.tint,.92))}for(let Zt of _.chimneys||[]){let kt=Zt.t,ve=de(Math.abs(kt))-.6,ue=Q+.9+Zt.up,ce=Zt.big?.7:.42,Jt=B+H*Zt.s+nt*kt,ae=V+ut*Zt.s+rt*kt;N.masonry.box(Jt,ae,ve,ue,ce,ce*.8,Math.atan2(ut,H),$t(11839638),$t(3814448),1.6),N.masonry.box(Jt,ae,ue,ue+.14,ce+.08,ce*.8+.08,Math.atan2(ut,H),$t(9076848),$t(2499102),1.6),w.push({x:Jt,y:ae,z:ue+.2+li,owner:st?.id,dark:!!Zt.big})}}function Mt(_,B,V,H,ut={}){let nt=ut.sides||14,rt=N.masonry,Z=Math.min(0,st?.drop??0)-.5,Et=ut.tint||zt;for(let G=0;G<nt;G++){let tt=G/nt*Math.PI*2,Q=(G+1)/nt*Math.PI*2,Y=(tt+Q)/2,ot=($,ft,_t=1)=>Kt(_+Math.cos($)*V*_t,B+Math.sin($)*V*_t,ft),et=V*2*Math.PI/nt/3;if(rt.quad(ot(tt,Z),ot(Q,Z),ot(Q,H),ot(tt,H),[Math.cos(Y),0,-Math.sin(Y)],[G*et,Z/3],[(G+1)*et,Z/3],[(G+1)*et,H/3],[G*et,H/3],Se(Et,.55),Se(Et,.55),Et,Et),ut.slits&&G%3===0)for(let $ of ut.slits)N.glow.quad(ot(Y-.04,$,1.01),ot(Y+.04,$,1.01),ot(Y+.04,$+1.1,1.01),ot(Y-.04,$+1.1,1.01),[Math.cos(Y),0,-Math.sin(Y)],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}if(ut.cone){let G=ut.cone,tt=1.18,Q=ut.coneMat||"slate",Y=ut.coneTint||[.6,.6,.66];for(let ot=0;ot<nt;ot++){let et=ot/nt*Math.PI*2,$=(ot+1)/nt*Math.PI*2;N[Q].tri(Kt(_+Math.cos(et)*V*tt,B+Math.sin(et)*V*tt,H-.3),Kt(_+Math.cos($)*V*tt,B+Math.sin($)*V*tt,H-.3),Kt(_,B,H+G),null,[ot*.6,0],[(ot+1)*.6,0],[(ot+.5)*.6,G/2],Se(Y,.8),Se(Y,.8),Y)}N.trim.box(_,B,H+G,H+G+1.2,.05,.05,0,$t(2762274))}else{rt.box(_,B,H,H+.3,V+.35,V+.35,0,$t(11576464),$t(9076848),1.6);let G=Math.max(8,Math.round(V*2*Math.PI/1.9));for(let tt=0;tt<G;tt+=2){let Q=tt/G*Math.PI*2;rt.box(_+Math.cos(Q)*(V+.05),B+Math.sin(Q)*(V+.05),H+.3,H+1.5,.45,.35,Q+Math.PI/2,Se(Et,.95),Se(Et,.8),1.6)}}}let Ut=(_,B,V,H,ut,nt="lamp")=>y.push({x:_,y:B,z:V+li,c:H,s:ut,kind:nt,owner:st?.id});function Yt(_,B,V,H){let[ut,nt]=B.u,rt=-nt,Z=ut,Et=(tt,Q)=>[B.c[0]+ut*tt+rt*Q,B.c[1]+nt*tt+Z*Q],G=jt(H*2.2)<.5?1:-1;if(_==="tavern"){let[tt,Q]=Et(B.a*.6,G*(B.b+.1)),[Y,ot]=Et(B.a*.6,G*(B.b+1.4));N.trim.quad(Kt(tt,Q,3.25),Kt(Y,ot,3.25),Kt(Y,ot,3.33),Kt(tt,Q,3.33),[ut,0,-nt],[0,0],[.5,0],[.5,.05],[0,.05],$t(1709844));let[et,$]=Et(B.a*.6,G*(B.b+1));N.trim.box(et,$,2.25,3.2,.04,.45,Math.atan2(nt,ut),$t(6965802),$t(6965802),.5),N.glow.box(et,$,2.4,2.75,.06,.2,Math.atan2(nt,ut),[.8,.6,.15]);let[ft,_t]=Et(-B.a*.3,G*(B.b+.35));N.glow.box(ft,_t,2.4,2.75,.13,.13,0,[1.4,.9,.4]),Ut(ft,_t,2.6,[1,.62,.3],4.5);let[Pt,Vt]=Et(-B.a*.1,G*(B.b+.8));N.trim.box(Pt,Vt,0,.45,1.2,.2,Math.atan2(nt,ut),$t(5914672),$t(8018496),.6)}else if(_==="smithy"){let[tt,Q]=Et(B.a*.2,G*(B.b+.05)),Y=($,ft,_t)=>{let[Pt,Vt]=Et(B.a*.2+$,G*(B.b+ft));return Kt(Pt,Vt,_t)};N.glow.quad(Y(-1.1,.06,.2),Y(1.1,.06,.2),Y(1.1,.06,1.9),Y(-1.1,.06,1.9),[rt*G,0,-Z*G],[0,0],[0,0],[0,0],[0,0],[1.6,.55,.12],[1.6,.55,.12],[.5,.15,.03],[.5,.15,.03]),N.clay.quad(Y(-2,-.1,2.9),Y(2,-.1,2.9),Y(2,2.2,2.2),Y(-2,2.2,2.2),null,[0,1],[1.5,1],[1.5,0],[0,0],[.9,.75,.62]);for(let $ of[-1.9,1.9]){let[ft,_t]=Et(B.a*.2+$,G*(B.b+2.1));N.trim.box(ft,_t,0,2.25,.09,.09,0,$t(4864040))}let[ot,et]=Et(B.a*.2+1.2,G*(B.b+1.4));N.masonry.box(ot,et,0,.55,.3,.2,.3,$t(3814964)),Ut(tt,Q,1,[1,.45,.12],6,"forge")}else if(_==="mill"){let tt=null,Q=1e9;for(let Pt of o.waterLines||[])for(let Vt=0;Vt<Pt.p.length-1;Vt++){let Ft=In(B.c[0],B.c[1],...Pt.p[Vt],...Pt.p[Vt+1]);Ft<Q&&(Q=Ft,tt=[...Pt.p[Vt],...Pt.p[Vt+1]])}let Y=tt&&Math.sign(((tt[0]+tt[2])/2-B.c[0])*rt+((tt[1]+tt[3])/2-B.c[1])*Z)||1,[ot,et]=Et(0,Y*(B.b+.7)),$=2.6,ft=Math.atan2(nt,ut),_t=Math.max(1.2,$-.6+Math.min(0,st.drop));for(let Pt=0;Pt<12;Pt++){let Vt=Pt/12*Math.PI*2,Ft=Math.cos(Vt),Ct=Math.sin(Vt);N.trim.box(ot+ut*Ft*$,et+nt*Ft*$,_t+Ct*$-.08,_t+Ct*$+.5,.55,.06,ft+Math.PI/2,$t(5915696)),N.trim.box(ot+ut*Ft*$*.5,et+nt*Ft*$*.5,_t+Ct*$*.5-.05,_t+Ct*$*.5+.05,$*.5,.05,ft,$t(4864040))}N.trim.box(ot,et,_t-.3,_t+.3,.3,.6,ft,$t(3812384))}else if(_==="manor"){let[tt,Q]=Et(B.a,G*B.b);Mt(tt,Q,2.2,V+3.5,{cone:5.5,sides:12,coneTint:[.55,.56,.62],slits:[3,6]})}else if(_==="hall"||_==="barn"){let tt=(Q,Y,ot)=>{let[et,$]=Et(Q,G*(B.b+Y));return Kt(et,$,ot)};N.trim.quad(tt(-1.4,.05,0),tt(1.4,.05,0),tt(1.4,.05,Math.min(3.2,V-.4)),tt(-1.4,.05,Math.min(3.2,V-.4)),[rt*G,0,-Z*G],[0,0],[1.5,0],[1.5,1.5],[0,1.5],$t(3812384))}}let ie=(_,B)=>_==="timber"?yt(L,jt(B*2.2)):_==="stone"?yt(Ht,jt(B)):yt(At,jt(B*3.1)),It=_=>B=>jt(B*_),ne={cottage:{kind:_=>It(1)(_)<.62?"timber":It(1.9)(_)<.6?"stone":"plank",mat:_=>It(4.4)(_)<.3?"slate":"clay",eave:_=>3.4+It(5.1)(_)*1.6,pitch:50,hip:_=>It(7.3)(_)<.2,dormers:!0,chimney:!0},townhouse:{kind:_=>It(1)(_)<.8?"timber":"stone",mat:_=>It(4.4)(_)<.35?"slate":"clay",eave:_=>6.2+It(5.1)(_)*1.2,pitch:56,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},hall:{kind:_=>It(1)(_)<.5?"plank":"stone",mat:_=>It(4.4)(_)<.4?"slate":"clay",eave:_=>3.8+It(5.1)(_)*.8,pitch:54,hip:_=>It(7.3)(_)<.5},barn:{kind:()=>"plank",mat:_=>It(4.4)(_)<.3?"slate":"clay",eave:_=>3.2+It(5.1)(_)*.8,pitch:52,hip:_=>It(7.3)(_)<.6},manor:{kind:()=>"stone",mat:_=>It(4.4)(_)<.6?"slate":"clay",eave:_=>6.4+It(5.1)(_),pitch:52,hip:_=>It(7.3)(_)<.6,dormers:!0,chimney:!0},tavern:{kind:()=>"timber",mat:()=>"clay",eave:_=>5.8+It(5.1)(_)*.8,pitch:54,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},smithy:{kind:()=>"stone",mat:_=>It(4.4)(_)<.5?"slate":"clay",eave:()=>3,pitch:44,hip:()=>!1},mill:{kind:_=>It(1)(_)<.6?"stone":"timber",mat:()=>"clay",eave:_=>5+It(5.1)(_),pitch:52,hip:()=>!1},shed:{kind:_=>It(1)(_)<.6?"plank":It(1.9)(_)<.6?"timber":"stone",mat:_=>It(4.4)(_)<.25?"slate":"clay",eave:_=>2.3+It(5.1)(_),pitch:42,hip:()=>!1}},pe={market(_,B){let[V,H]=_.u,ut=-H,nt=V,rt=(G,tt)=>[_.c[0]+V*G+ut*tt,_.c[1]+H*G+nt*tt];N.masonry.box(_.c[0],_.c[1],-.3,.35,_.a+.4,_.b+.4,Math.atan2(H,V),$t(11576464),$t(12629152),2);let Z=2*_.a/Math.max(2,Math.round(_.a/2));for(let G=-_.a;G<=_.a+.01;G+=Z)for(let tt of[-_.b,_.b]){let[Q,Y]=rt(G,tt);N.trim.box(Q,Y,.35,3.6,.17,.17,Math.atan2(H,V),$t(4864040))}it({c:_.c,u:_.u,a:_.a,b:_.b,eave:3.6,rise:Math.min(_.b*1.3,6),hip:!0,mat:"clay",tint:yt(Wt,jt(B)),wall:"timber",gable:zt,oe:.7,og:.6,seed:B,sag:.1});let Et=[[1.2,.5,.35],[.4,.5,.75],[.9,.8,.45],[.4,.6,.4]];for(let G=0;G<4;G++){let[tt,Q]=rt((G-1.5)*_.a*.45,(jt(B+G)-.5)*_.b);N.trim.box(tt,Q,.35,1.2,.8,.45,Math.atan2(H,V),$t(6966324),Se(Et[G],.6))}},windmill(_,B){let[V,H]=_.c,ut=3.2,nt=11;Mt(V,H,ut,nt,{cone:3.2,sides:10,coneTint:[.62,.5,.42],coneMat:"clay",slits:[3,7]});let rt=jt(B)*6.28,Z=Math.cos(rt),Et=Math.sin(rt),G=V+Z*(ut+.6),tt=H+Et*(ut+.6),Q=nt+.9;N.trim.box(G,tt,Q-.35,Q+.35,.4,.35,rt,$t(3812384));for(let Y=0;Y<4;Y++){let ot=Y*Math.PI/2+.4,et=Math.cos(ot),$=Math.sin(ot);for(let ft=.6;ft<8.5;ft+=.5)N.trim.box(G-Et*et*ft,tt+Z*et*ft,Q+$*ft-.06,Q+$*ft+.06,.06,ft>2?.8:.08,rt,$t(5916726))}},watchtower(_){let[B,V]=_.c,H=Math.atan2(_.u[1],_.u[0]),ut=15;N.masonry.box(B,V,Math.min(0,st.drop)-.5,ut,2.4,2.4,H,zt,$t(9076848),3),N.masonry.box(B,V,ut,ut+.4,2.8,2.8,H,$t(11576464),$t(9076848),3);for(let[nt,rt]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]])N.masonry.box(B+Math.cos(H)*nt*2.5-Math.sin(H)*rt*2.5,V+Math.sin(H)*nt*2.5+Math.cos(H)*rt*2.5,ut+.4,ut+1.6,.4,.4,H,Se(zt,.95),Se(zt,.8),3);Ut(B,V,ut+1,[1,.6,.3],5)},wizard(_){let[B,V]=_.c;Mt(B,V,3.4,20,{cone:11,sides:16,coneTint:[.42,.42,.55],slits:[4,9,14,18],tint:$t(13616824)}),Mt(B+3.2,V+1.2,1.4,14,{cone:5,sides:10,coneTint:[.42,.42,.55]}),Ut(B,V,18.5,[.55,.7,1.4],6,"magic")},well(_){let[B,V]=_.c;for(let H=0;H<10;H++){let ut=H/10*Math.PI*2;N.masonry.box(B+Math.cos(ut)*.95,V+Math.sin(ut)*.95,-.2,.85,.32,.2,ut+Math.PI/2,Se(zt,.8+jt(H)*.3),$t(10129020),1)}for(let H of[-1,1])N.trim.box(B+H*1,V,0,2.3,.08,.08,0,$t(4864040));N.trim.box(B,V,2,2.1,1.1,.05,0,$t(3812384));for(let H of[-1,1])N.clay.quad(Kt(B-1.3,V+H*.9,2.1),Kt(B+1.3,V+H*.9,2.1),Kt(B+1.3,V,2.7),Kt(B-1.3,V,2.7),null,[0,0],[1,0],[1,.5],[0,.5],[1.1,.85,.7]);N.trim.quad(Kt(B-.75,V-.75,.6),Kt(B+.75,V-.75,.6),Kt(B+.75,V+.75,.6),Kt(B-.75,V+.75,.6),[0,1,0],[0,0],[0,0],[0,0],[0,0],$t(658444))},stones(_,B){let[V,H]=_.c,ut=9,nt=6.5;for(let rt=0;rt<ut;rt++){let Z=rt/ut*Math.PI*2+jt(B+rt)*.2,Et=2.2+jt(B*3+rt)*1.6,G=V+Math.cos(Z)*nt,tt=H+Math.sin(Z)*nt;N.masonry.box(G,tt,-.4,Et,.55,.32,Z+Math.PI/2+(jt(rt)-.5)*.3,Se($t(10131084),.8+jt(rt*7)*.3),$t(6973022),1.5),N.glow.box(G-Math.cos(Z)*.34,tt-Math.sin(Z)*.34,Et*.4,Et*.7,.12,.02,Z+Math.PI/2,[.15,.3,.6])}N.masonry.box(V,H,-.3,.9,1.4,.7,jt(B)*3,$t(9078396),$t(6973022),1.5),Ut(V,H,1.2,[.45,.65,1.3],7,"magic")},lantern(_){let[B,V]=_.c;N.trim.box(B,V,0,3.1,.07,.07,0,$t(1973274)),N.trim.box(B+.35,V,3,3.06,.38,.03,0,$t(1973274)),N.glow.box(B+.62,V,2.55,2.9,.11,.11,0,[1.5,1,.45]),Ut(B+.62,V,2.7,[1,.66,.32],5)}},ye={shed:[1.6,2.6,1.4,1.3],cottage:[2.8,2.4,2.4,1.2],townhouse:[3.2,1.4,3,1],barn:[5.5,3,4,1.5],hall:[7,4,3.6,1],manor:[7,3,5,1.5],tavern:[5,2,3.4,.8],smithy:[3,1,2.6,.6],mill:[4,1.5,3.2,.8],market:[6,2,3.5,1],windmill:[3.4,0,3.4,0],watchtower:[2.8,0,2.8,0],wizard:[4.5,0,4.5,0],well:[1.3,0,1.3,0],stones:[7.5,0,7.5,0],lantern:[.8,0,.8,0]},re=(_,B,V)=>{let[H,ut,nt,rt]=ye[_];return[H+B*ut,nt+V*rt]};function Te(_,B,V,H,ut,nt,rt,Z){let Et=Math.cos(ut),G=Math.sin(ut),tt=Math.abs(V*3.7+H*1.3)+1,Q=[[-nt,-rt],[nt,-rt],[nt,rt],[-nt,rt],[-nt,-rt]].map(([de,Zt])=>[V+Et*de-G*Zt,H+G*de+Et*Zt]),Y={c:[V,H],u:[Et,G],a:nt,b:rt};if(wt(_,B,V,H,Math.hypot(nt,rt)+(B==="windmill"?7:0),Q,Z),pe[B])return pe[B](Y,tt),Lt({rings:[Q]});let ot=ne[B]||ne.cottage,et=ot.kind(tt),$=ie(et,tt),ft=ot.mat(tt),_t=ot.eave(tt),Pt=so(B,V,H,tt,ft,yt(ft==="clay"?Wt:Gt,jt(tt*6.6))),Vt=Pt.mat,Ft=Pt.rtint;dt(Q,_t,et,$,jt(tt)*at,{jetty:ot.jetty&&et==="timber"&&_t>5,quoins:s&&et==="stone"&&B!=="shed"});let Ct=Pi(ot.pitch+jt(tt*6.2)*8+(Pt.thatch?6:0)),bt=Math.min(rt*Math.tan(Ct),7.5),Dt=ot.dormers&&nt>3&&jt(tt*2.1)<.5?[{s:(jt(tt*4.4)-.5)*nt*.6,side:jt(tt*3.3)<.5?1:-1}]:[],Qt=B==="smithy"?[{s:-nt+.8,t:0,up:1.2,big:!0}]:ot.chimney&&jt(tt*8.1)<.8?[{s:(jt(tt*9.1)<.5?1:-1)*(nt-.4),t:0,up:jt(tt)*.5}]:[];return it({c:[V,H],u:[Et,G],a:nt,b:rt,eave:_t,rise:bt,hip:ot.hip(tt)||Pt.thatch&&jt(tt*4.1)<.4,mat:Vt,tint:Ft,wall:et,gable:$,oe:Pt.thatch?.7:B==="shed"?.3:.45,og:.28,seed:tt,sag:s?.05+jt(tt*8.8)*.15:.05,dormers:Dt,chimneys:Qt}),Yt(B,Y,_t,tt),Lt({rings:[Q]})}function Re(_,B,V,H,ut,nt,rt,Z,Et){let G=jt(Et*6.3)<.5?1:-1,tt=ci(_.a*.3,1.5,2.6),Q=ci((jt(Et*7.9)-.5)*2*(_.a-tt),-(_.a-tt-.3),_.a-tt-.3),[Y,ot]=_.u,et=-ot,$=Y,ft=(Ct,bt)=>[_.c[0]+Y*Ct+et*bt,_.c[1]+ot*Ct+$*bt],_t=1.3+jt(Et*8.3)*1.9;for(let Ct=Q-tt-.5;Ct<=Q+tt+.5&&_t;Ct+=1)for(let bt=_.b+.6;bt<=_.b+_t+.8;bt+=1){let[Dt,Qt]=ft(Ct,G*bt);if(x.at(Dt,Qt)){_t=0;break}}let Pt=null;_t&&(Pt=[ft(Q-tt,G*(_.b-.3)),ft(Q+tt,G*(_.b-.3)),ft(Q+tt,G*(_.b+_t)),ft(Q-tt,G*(_.b+_t)),ft(Q-tt,G*(_.b-.3))],dt(Pt,B,ut,nt,0,{quoins:s&&ut==="stone"}),x.fill([Pt.slice(0,-1)]),U.fill([Pt.slice(0,-1)]));let Vt=Math.min(tt*Math.tan(H),V*.82),Ft=(_.b+_t)/2;return it({c:ft(Q,G*Ft),u:[et*G,$*G],a:Ft,b:tt,eave:B,rise:Vt,hip:!1,mat:rt,tint:Se(Z,.96),wall:ut,gable:Se(nt,.95),oe:.35,og:_t?.3:.12,seed:Et+5,sag:0}),Pt}function Ne(_,B,V,H,ut,nt,rt){let Z=jt(rt*2.7)<.5?1:-1,Et=1.9+jt(rt*3.9)*.9,G=_.a*(.4+jt(rt*4.7)*.4),[tt,Q]=_.u,Y=-Q,ot=tt,et=(jt(rt*5.3)-.5)*(_.a-G),$=(bt,Dt)=>[_.c[0]+tt*bt+Y*Dt,_.c[1]+Q*bt+ot*Dt];for(let bt=et-G;bt<=et+G;bt+=1)for(let Dt=_.b+.6;Dt<=_.b+Et+.6;Dt+=1){let[Qt,de]=$(bt,Z*Dt);if(x.at(Qt,de))return null}let ft=Math.min(B-.35,3.3),_t=Math.max(1.9,ft-Et*.6),Pt=[$(et-G,Z*_.b),$(et+G,Z*_.b),$(et+G,Z*(_.b+Et)),$(et-G,Z*(_.b+Et)),$(et-G,Z*_.b)];dt(Pt,_t,V,H,0);for(let bt of[-1,1]){let[Dt,Qt]=$(et+bt*G,Z*_.b),[de,Zt]=$(et+bt*G,Z*(_.b+Et));N[V].tri(Kt(Dt,Qt,_t),Kt(de,Zt,_t),Kt(Dt,Qt,ft),[tt*bt,0,-Q*bt],[0,.3],[Et/at,.3],[0,.3+(ft-_t)/xt],Se(H,.8))}let Vt=ut==="clay"?2.6:2.2,Ft=Math.hypot(Et+.4,ft-_t),Ct=(bt,Dt,Qt)=>{let[de,Zt]=$(bt,Z*Dt);return Kt(de,Zt,Qt)};return N[ut].quad(Ct(et-G-.2,_.b-.05,ft+.12),Ct(et+G+.2,_.b-.05,ft+.12),Ct(et+G+.2,_.b+Et+.35,_t-.12),Ct(et-G-.2,_.b+Et+.35,_t-.12),null,[0,Ft/Vt],[2*G/Vt,Ft/Vt],[2*G/Vt,0],[0,0],Se(nt,.95),Se(nt,.95),Se(nt,.78),Se(nt,.78)),x.fill([Pt.slice(0,-1)]),U.fill([Pt.slice(0,-1)]),Pt}function pt(_,B,V){let H=new gi(_.slice(0,-1).map(([Z,Et])=>new Xt(Z,Et))),ut=new os(H),nt=ut.getAttribute("position"),rt=ut.getIndex();for(let Z=0;Z<rt.count;Z+=3){let Et=[0,1,2].map(G=>{let tt=rt.getX(Z+G);return Kt(nt.getX(tt),nt.getY(tt),B)});N.trim.tri(Et[0],Et[1],Et[2],[0,1,0],[0,0],[.3,0],[0,.3],V)}ut.dispose()}for(let _ of o.lines)x.stroke(_.p,_.k==="trail"?_.w/2+.3:_.w/2+.8);for(let _ of o.waterLines||[])x.stroke(_.p,_.w/2+1.2);let le=(r.drawn||[]).filter(_=>_?.k==="wall"&&_.p?.length>1);for(let _ of le)x.stroke(_.p,2.6);let Ot=(r.drawn||[]).filter(_=>_?.p?.length>1),qt=_=>Ot.some(B=>{let V=B.k==="wall"?2.2:B.k==="lake"?0:(B.w||5)/2+.6;return B.k==="lake"?_.some(([H,ut])=>Vo([...B.p,B.p[0]],H,ut)):_.some(([H,ut])=>B.p.some((nt,rt)=>rt&&In(H,ut,...B.p[rt-1],...nt)<V))||B.p.some(([H,ut])=>Vo(_,H,ut))});for(let _ of[...o.water,...o.pools])x.fill(_);let he=null;{let _=p>=0?Td(o,p):null;if(_&&d(_.c[0],_.c[1],25)){let B=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([V,H])=>[_.c[0]+_.u[0]*V*_.a-_.u[1]*H*_.b,_.c[1]+_.u[1]*V*_.a+_.u[0]*H*_.b]);wt("church","church",_.c[0],_.c[1],Math.hypot(_.a,_.b)+4,B),he=oe(_),Lt({rings:[he.yard.concat([he.yard[0]])]}),x.fill([he.yard])}}let me=_=>_.s?2.7:ci(.5+(_.h>=9?2.4:_.h>=6.4?1.9:1.5)*2.75+(jt(_.g*3.1)-.5)*.7+_.h%1*.3,3.4,7.6),Le=new Map;for(let _ of o.roofs)Le.has(_.g)||Le.set(_.g,[]),Le.get(_.g).push(_);let cn=(_,B)=>Pi((B==="slate"?54:50)+jt(_*5.3)*8),bn=(()=>{let _=p>=0?Td(o,p):null;return _?_.c:[0,0]})(),Xe=0;for(let[_,B]of h)Xe=Math.max(Xe,Math.hypot(_-bn[0],B-bn[1]));let qn=(_,B)=>1-xl(Xe*.12,Xe*.8,Math.hypot(_-bn[0],B-bn[1])),bi={cottage:1,shed:1,barn:1,smithy:.8,mill:.7,hall:.4,townhouse:.3};function so(_,B,V,H,ut,nt){let rt=bi[_]||0,Z=rt*Math.pow(1-qn(B,V),1.6)*.6;if(jt(H*13.7+.21)<Z){b.thatch=(b.thatch||0)+1;let Et=.8+jt(H*3.1)*.35;return{mat:"slate",rtint:[10,Et,Et],thatch:!0}}return ut==="clay"&&jt(H*5.9)<qn(B,V)*.2?{mat:"slate",rtint:yt(Gt,jt(H*2.2))}:{mat:ut,rtint:nt}}let Ps=o.walls.map(_=>{let[B,V]=to(_.p);return d(B,V,14)});o.walls.forEach((_,B)=>{Ps[B]&&(x.fill([_.p.slice(0,-1)]),U.fill([_.p.slice(0,-1)]))});let qi=(_,B,V,H)=>o.lines.some(ut=>V(ut)&&ut.p.some((nt,rt)=>rt&&In(_,B,...ut.p[rt-1],...nt)<H+ut.w/2)),ir=(_,B,V)=>(o.waterLines||[]).some(H=>H.p.some((ut,nt)=>nt&&In(_,B,...H.p[nt-1],...ut)<V)),Yn=0,ro=-1,sr=["timber","stone","plank"],$o=420,Ds=1700,oo=new Set;{let _=o.walls.map((H,ut)=>[ut,Math.abs(Qn(H.p)),to(H.p)]).filter(([,H])=>H>=Ds).sort((H,ut)=>ut[1]-H[1]),B=[],V=Math.max(1,Math.round(a*a/8e4));for(let[H,,ut]of _)B.length<V&&B.every(nt=>Math.hypot(nt[0]-ut[0],nt[1]-ut[1])>320)&&(B.push(ut),oo.add(H))}let ao=[$t(10103328),$t(2768778),$t(11569712),$t(2779706)];function Zo(_,B,V,H,ut=!0){let nt=_.length,rt=zt;for(let Z=0;Z<(ut?nt:nt-1);Z++){let[Et,G]=_[Z],[tt,Q]=_[(Z+1)%nt],Y=Math.hypot(tt-Et,Q-G);if(Y<.5)continue;let ot=(Et+tt)/2,et=(G+Q)/2,$=Math.atan2(Q-G,tt-Et),ft=(Q-G)/Y*H,_t=-(tt-Et)/Y*H;N.masonry.box(ot,et,Math.min(0,st.drop)-.5,B,Y/2+.05,V/2,$,rt,$t(10129020),3);for(let Pt=-Y/2+.6;Pt<Y/2-.3;Pt+=1.9)N.masonry.box(ot+Math.cos($)*Pt+ft*(V/2-.3),et+Math.sin($)*Pt+_t*(V/2-.3),B,B+1.1,.5,.3,$,Se(rt,.92+jt(Pt+ot)*.12),Se(rt,.75),1.6)}}function Jo(_,B){let V=[];for(let H=0;H<_.length-1;H++){let ut=_[H];(!V.length||Math.hypot(ut[0]-V[V.length-1][0],ut[1]-V[V.length-1][1])>B)&&V.push(ut)}return V}function Cl(_,B,V,H,ut,nt,rt){wt(_,"castle",V,H,ut,B);let Z=Qn(B)>0?1:-1,Et=Ad(B,-1.6),G=Jo(Et,2.5),tt=9+jt(rt)*3;Zo(G,tt,2.6,Z);let Q=[];for(let Ft=0;Ft<G.length;Ft++){let Ct=G[(Ft-1+G.length)%G.length],bt=G[Ft],Dt=G[(Ft+1)%G.length],Qt=Math.atan2(bt[1]-Ct[1],bt[0]-Ct[0]),de=Math.atan2(Dt[1]-bt[1],Dt[0]-bt[0]),Zt=Math.abs(de-Qt);Zt>Math.PI&&(Zt=2*Math.PI-Zt),Zt>.5&&Q.every(kt=>Math.hypot(kt[0]-bt[0],kt[1]-bt[1])>14)&&Q.push(bt)}for(let Ft=0;Ft<G.length&&Q.length<16;Ft++){let Ct=G[Ft];Q.every(bt=>Math.hypot(bt[0]-Ct[0],bt[1]-Ct[1])>34)&&Q.push(Ct)}Q.slice(0,16).forEach(([Ft,Ct],bt)=>{let Dt=jt(rt+bt*1.7)<.5;if(Mt(Ft,Ct,3.4,tt+4.5,Dt?{cone:6,coneTint:[.5,.52,.58],slits:[4,8,11]}:{slits:[4,8,11]}),bt%2===0){let Qt=ao[Math.floor(jt(rt)*4)];N.trim.box(Ft,Ct,tt+5.5,tt+(Dt?12.5:9),.04,.04,0,$t(2762274)),N.trim.quad(Kt(Ft,Ct,tt+(Dt?12:8.5)),Kt(Ft+1.6,Ct,tt+(Dt?12:8.5)),Kt(Ft+1.6,Ct,tt+(Dt?11:7.5)),Kt(Ft,Ct,tt+(Dt?11:7.5)),[0,0,1],[0,0],[0,0],[0,0],[0,0],Qt)}});let Y=0,ot=1e9;for(let Ft=0;Ft<G.length;Ft++){let Ct=G[Ft],bt=G[(Ft+1)%G.length],Dt=(Ct[0]+bt[0])/2,Qt=(Ct[1]+bt[1])/2;for(let de of o.lines)for(let Zt=1;Zt<de.p.length;Zt++){let kt=In(Dt,Qt,...de.p[Zt-1],...de.p[Zt]);kt<ot&&(ot=kt,Y=Ft)}}{let Ft=G[Y],Ct=G[(Y+1)%G.length],bt=(Ft[0]+Ct[0])/2,Dt=(Ft[1]+Ct[1])/2,Qt=Math.hypot(Ct[0]-Ft[0],Ct[1]-Ft[1])||1,de=(Ct[0]-Ft[0])/Qt,Zt=(Ct[1]-Ft[1])/Qt,kt=Math.atan2(Zt,de);for(let ce of[-1,1])Mt(bt+de*ce*4.6,Dt+Zt*ce*4.6,2.9,tt+6,{slits:[5,9,12],sides:12});N.masonry.box(bt,Dt,tt-3,tt+3,4.2,2.2,kt,zt,$t(10129020),3);let ve=Zt*Z,ue=-de*Z;N.trim.quad(Kt(bt-de*1.9+ve*2.25,Dt-Zt*1.9+ue*2.25,0),Kt(bt+de*1.9+ve*2.25,Dt+Zt*1.9+ue*2.25,0),Kt(bt+de*1.9+ve*2.25,Dt+Zt*1.9+ue*2.25,5),Kt(bt-de*1.9+ve*2.25,Dt-Zt*1.9+ue*2.25,5),[ve,0,-ue],[0,0],[0,0],[0,0],[0,0],$t(920586));for(let ce of[-1,1])Ut(bt+de*ce*2.4+ve*2.6,Dt+Zt*ce*2.4+ue*2.6,4.5,[1,.6,.28],5,"torch")}let et=V,$=H;Vo(B,et,$)||(et=(B[0][0]+B[Math.floor(B.length/2)][0])/2,$=(B[0][1]+B[Math.floor(B.length/2)][1])/2);let ft=1e9;for(let Ft=0;Ft<G.length;Ft++)ft=Math.min(ft,In(et,$,...G[Ft],...G[(Ft+1)%G.length]));let _t=ci(Math.min(ft-6,Math.sqrt(nt)*.18),5,11),Pt=tt+12+jt(rt*3)*6,Vt=Math.atan2(G[1][1]-G[0][1],G[1][0]-G[0][0]);if(ft>9){N.masonry.box(et,$,Math.min(0,st.drop)-.5,Pt,_t,_t,Vt,zt,$t(10129020),3);for(let Ct=0;Ct<4;Ct++){let bt=Vt+Ct*Math.PI/2;for(let Dt=-_t+.6;Dt<_t-.3;Dt+=1.9)N.masonry.box(et+Math.cos(bt)*Dt-Math.sin(bt)*(_t-.3),$+Math.sin(bt)*Dt+Math.cos(bt)*(_t-.3),Pt,Pt+1.2,.5,.3,bt,zt,Se(zt,.8),1.6)}for(let[Ct,bt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Dt=et+Math.cos(Vt)*Ct*_t-Math.sin(Vt)*bt*_t,Qt=$+Math.sin(Vt)*Ct*_t+Math.cos(Vt)*bt*_t;li+=Pt-3,Mt(Dt,Qt,1.8,6,{cone:4,coneTint:[.5,.52,.58],sides:10}),li-=Pt-3}for(let Ct=0;Ct<4;Ct++){let bt=Vt+Ct*Math.PI/2,Dt=Math.cos(bt),Qt=Math.sin(bt);for(let de of[Pt*.45,Pt*.7]){let Zt=et+Dt*(_t+.02),kt=$+Qt*(_t+.02);N.glow.quad(Kt(Zt-Qt*.35,kt+Dt*.35,de),Kt(Zt+Qt*.35,kt-Dt*.35,de),Kt(Zt+Qt*.35,kt-Dt*.35,de+1.6),Kt(Zt-Qt*.35,kt+Dt*.35,de+1.6),[Dt,0,-Qt],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}}let Ft=ao[Math.floor(jt(rt*7)*4)];N.trim.box(et,$,Pt,Pt+7,.06,.06,0,$t(2762274)),N.trim.quad(Kt(et,$,Pt+6.8),Kt(et+2.6,$,Pt+6.5),Kt(et+2.6,$,Pt+5),Kt(et,$,Pt+5.2),[0,0,1],[0,0],[0,0],[0,0],[0,0],Ft),w.push({x:et+_t*.5,y:$,z:Pt+1+li,owner:_})}return b.castles=(b.castles||0)+1,Lt({rings:[B]})}function D(_,B,V,H,ut,nt,rt,Z){let Et=rt.a/Math.max(rt.b,.5),G=jt(Z*1.91),Q=Et>1.7?G<.4?"chapel":G<.7?"greathall":"tithebarn":G<.45?"courtyard":G<.72?"covered":"guildhall";if(wt(_,Q,V,H,ut,B),Q==="chapel"){let ft=oe({...rt,a:Math.min(rt.a,17),b:ci(rt.b,5.5,7)},!0);return b.big=(b.big||0)+1,Lt({rings:[B,ft.yard.concat([ft.yard[0]])]})}if(Q==="covered")return pe.market({c:rt.c,u:rt.u,a:rt.a*.92,b:rt.b*.92},Z),b.big=(b.big||0)+1,Lt({rings:[B]});let Y=Q==="guildhall"||Q==="courtyard"?"stone":"timber",ot=ie(Y,Z),et=Q==="tithebarn"?"clay":jt(Z*2.2)<.5?"slate":"clay",$=yt(et==="clay"?Wt:Gt,jt(Z*3.3));if(Q==="courtyard"){let ft=Jo(B,4),_t=Qn(B)>0?1:-1,Pt=3.6,Vt=6+jt(Z)*1.5;for(let Ft=0;Ft<ft.length;Ft++){let[Ct,bt]=ft[Ft],[Dt,Qt]=ft[(Ft+1)%ft.length],de=Math.hypot(Dt-Ct,Qt-bt);if(de<6)continue;let Zt=(Dt-Ct)/de,kt=(Qt-bt)/de,ve=-kt*_t,ue=Zt*_t,ce=[(Ct+Dt)/2+ve*Pt,(bt+Qt)/2+ue*Pt],Jt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([ae,we])=>[ce[0]+Zt*ae*de/2-kt*we*Pt,ce[1]+kt*ae*de/2+Zt*we*Pt]);dt(Jt,Vt,Ft%3?Y:"timber",ot,Ft*2.1,{quoins:s}),it({c:ce,u:[Zt,kt],a:de/2+.3,b:Pt,eave:Vt,rise:Pt*1.1,hip:!1,mat:et,tint:$,wall:Y,gable:ot,oe:.4,og:.25,seed:Z+Ft,sag:.08,dormers:de>14?[{s:0,side:1}]:[],chimneys:jt(Z+Ft)<.5?[{s:de/2-1,t:0,up:.6}]:[]})}pe.well({c:rt.c,u:rt.u,a:1.3,b:1.3},Z)}else{let ft=Q==="guildhall"?8.5:Q==="greathall"?7.5:5.5;dt(B,ft,Y,ot,jt(Z)*at,{quoins:s&&Y==="stone"});for(let _t of Rd(B))it({c:_t.c,u:_t.u,a:_t.a,b:_t.b,eave:ft,rise:Math.min(_t.b*1.25,11),hip:Q!=="tithebarn"&&jt(Z+_t.a)<.5,mat:et,tint:$,wall:Y,gable:ot,oe:.5,og:.3,seed:Z+_t.a,sag:Q==="tithebarn"?.25:.1,dormers:[],chimneys:Q==="tithebarn"?[]:[{s:_t.a*.6,t:0,up:1}]});if(Q==="guildhall"){let[_t,Pt]=rt.u,Vt=rt.c[0]+_t*(rt.a+.5)-Pt*(rt.b*.5),Ft=rt.c[1]+Pt*(rt.a+.5)+_t*(rt.b*.5);Mt(Vt,Ft,2.6,ft+9,{cone:6,coneTint:[.5,.52,.58],slits:[4,8,12]})}if(Q==="tithebarn"){let[_t,Pt]=rt.u;for(let Vt of[-1,1]){let Ft=rt.c[0]-Pt*Vt*(rt.b+.05),Ct=rt.c[1]+_t*Vt*(rt.b+.05);N.trim.quad(Kt(Ft-_t*2,Ct-Pt*2,0),Kt(Ft+_t*2,Ct+Pt*2,0),Kt(Ft+_t*2,Ct+Pt*2,4.5),Kt(Ft-_t*2,Ct-Pt*2,4.5),[-Pt*Vt,0,-_t*Vt],[0,0],[0,0],[0,0],[0,0],$t(2760728))}}}return b.big=(b.big||0)+1,Lt({rings:[B]})}o.walls.forEach((_,B)=>{let V=_.p,H=Math.floor(_.g/64);if(H===p||!Ps[B]||Ot.length&&qt(V))return;{let kt=Math.abs(Qn(V)),ve=t.home&&Math.hypot(V[0][0]-t.home[0],V[0][1]-t.home[1])<70;if(kt>=$o&&!_.s&&!ve){let[ue,ce]=to(V),Jt=0;for(let[we,Me]of V)Jt=Math.max(Jt,Math.hypot(we-ue,Me-ce));let ae=Wi(V.slice(0,-1),kt);if(kt>=Ds&&oo.has(B)){Cl(`w${B}`,V,ue,ce,Jt,kt,_.g*1.37+3);return}if(ae){D(`w${B}`,V,ue,ce,Jt,kt,ae,_.g*1.37+3);return}}}H!==ro?(Yn=0,ro=H):Yn++,b.buildings++;let[ut,nt]=to(V),rt=Math.abs(Qn(V)),Z=Wi(V.slice(0,-1),rt),Et=0;for(let[kt,ve]of V)Et=Math.max(Et,Math.hypot(kt-ut,ve-nt));let G=Le.get(_.g),tt=!!(G&&G.some(kt=>kt.row)),Q=Z?Z.a/Math.max(Z.b,.5):1,Y=jt(_.g*2.71+.13),ot="house";_.s||rt<32?ot="shed":!tt&&rt<320&&ir(ut,nt,18)?ot="mill":!tt&&rt>230&&Q<2.2&&Y<.55?ot="manor":!tt&&Q>2.5&&rt>100?ot=Y<.5?"hall":"barn":rt>60&&rt<260&&Y<.14&&qi(ut,nt,kt=>kt.k!=="trail"&&kt.w>=5,9)?ot="tavern":!tt&&rt<110&&Y>.93&&(ot="smithy"),wt(`w${B}`,ot==="house"?tt?"townhouse":"cottage":ot,ut,nt,Et,V);let et=ot==="house"?null:ne[ot],$=ot==="shed"?2.7:et?Math.min(et.eave(_.g),me(_)+1.5):me(_),ft=et&&ot!=="shed"?et.kind(_.g):_.s?"plank":tt?sr[(Math.floor(jt(H*1.7)*3)+Yn)%3]:jt(H*1.7+.3)<.62?"timber":jt(H*2.9)<.6?"stone":"plank",_t=ie(ft,_.g*.37+H+Yn),Pt=et?et.mat(_.g):jt(H*4.1+.7)<.3!=(Yn%3===2)?"slate":"clay",Vt=so(ot==="house"?tt?"townhouse":"cottage":ot,ut,nt,_.g*1.7+Yn,Pt,Pt==="clay"?yt(Wt,jt(_.g*2.3+.1)+Yn*.37):yt(Gt,jt(_.g*2.3+.1)+Yn*.41)),Ft=Vt.mat,Ct=Vt.rtint,bt=[],Dt=[],Qt=0;if(G&&G.length)for(let kt of G)kt.row&&kt.a>1.8&&kt.a<4.6&&jt(_.g*6.1+.4)<.38?(bt.push({c:kt.c,u:[-kt.u[1],kt.u[0]],a:kt.b,b:kt.a,row:!0,front:!0}),Qt=.9):bt.push({c:kt.c,u:kt.u,a:kt.a,b:kt.b,row:!!kt.row});else for(let kt of Rd(V))bt.push(kt);$+=Qt+(tt?(jt(_.g*1.3+Yn)-.5)*1.2:0);let de=(ot==="house"||ot==="tavern")&&ft==="timber"&&$>5&&jt(H*3.3+Yn*.7)<.75;dt(V,$,ft,_t,jt(_.g)*at,{jetty:de,quoins:s&&ft==="stone"});let Zt=0;for(let kt of bt){Zt+=4*kt.a*kt.b;let ve=kt.b>10?Math.min(3,Math.ceil(kt.b/7)):1;for(let ue=0;ue<ve;ue++){let ce=kt.b/ve,Jt=-kt.b+ce*(2*ue+1),ae=[kt.c[0]-kt.u[1]*Jt,kt.c[1]+kt.u[0]*Jt],we=(et?Pi(et.pitch+jt(_.g+ue)*6):cn(_.g+ue+Yn,Ft))+(Vt.thatch?Pi(5):0),Me=Math.min(ce*Math.tan(we),7.5),te=_.g*7.7+ue,se=kt.a*ce>120,Ie=et?et.hip(te):!kt.row&&ve===1&&(se||jt(te*1.3)<.32&&kt.a<ce*2.4),ee=[];if((!et||et.dormers||kt.a>12)&&kt.a>3.2&&ce>2.6&&(kt.a>12||jt(te*2.1)<(kt.row?.42:.55))){let Ke=kt.a>12?Math.min(6,Math.floor(kt.a/4.5)):kt.a>7?2:1,wn=jt(te*3.3)<.5?1:-1;for(let on=0;on<Ke;on++)ee.push({s:Ke===1?(jt(te*4.4)-.5)*kt.a*.6:Ke===2?(on?1:-1)*kt.a*.45:-kt.a*.75+1.5*kt.a*on/(Ke-1)+(jt(te+on)-.5)*1.2,side:Ke>2&&jt(te*7.7+on)<.35?-wn:wn});jt(te*5.5)<.3&&ee.push({s:(jt(te*6.6)-.5)*kt.a*.5,side:-wn})}let Pe=[];ot==="smithy"?Pe.push({s:-kt.a+.8,t:0,up:1.2,big:!0}):et&&!et.chimney||(kt.row?jt(te*8.8)<.65&&Pe.push({s:(jt(te*9.1)<.5?1:-1)*(kt.a-.35),t:0,up:jt(te)*.6}):jt(te*8.8)<.7&&kt.a>2.5&&Pe.push({s:(jt(te*9.1)-.5)*kt.a*1.2,t:(jt(te*9.9)-.5)*ce*.7,up:jt(te)*.8}));let Ze=s?(.04+jt(te*7.1)*.2)*Math.min(2.2,kt.a/6):.06;if(it({c:ae,u:kt.u,a:kt.a,b:ce,eave:$,rise:Me,hip:Ie,mat:Ft,tint:Ct,wall:ft,gable:Se(_t,.95),oe:kt.front?.05:de?.8:Vt.thatch?.7:.5,og:kt.front?.45:kt.row?.04:.32,dormers:kt.front?[]:ee,chimneys:Pe,seed:te,sag:Ze}),ot==="house"&&!kt.row&&ve===1&&!se&&bt.length===1){if(kt.a>3.8&&ce>2.4&&jt(te*4.9)<.5){let Ke=Re({...kt,b:ce},$,Me,we,ft,_t,Ft,Ct,te);Ke&&Dt.push(Ke)}else if(kt.a>2.8&&jt(te*5.9)<.45){let Ke=Ne({...kt,b:ce},$,ft,_t,Ft,Ct,te);Ke&&Dt.push(Ke)}}}}ot!=="house"&&ot!=="shed"&&bt[0]&&Yt(ot,bt[0],$,_.g),(!G||Zt<rt*.98)&&pt(V,$+.05,$t(Ft==="clay"?6964784:4868684)),Lt({rings:[V,...Dt]})});let mt=(_,B,V,H,ut,nt,rt)=>{for(let Z=-ut-rt;Z<=ut+rt;Z+=1)for(let Et=-nt-rt;Et<=nt+rt;Et+=1){let G=_+V*Z-H*Et,tt=B+H*Z+V*Et;if(x.at(G,tt)||A.at(G,tt))return!1}return!0},Bt=_=>{for(let B of _.rings)x.fill([B.slice(0,-1)]),U.fill([B.slice(0,-1)])},Nt=new kn(a);o.walls.forEach((_,B)=>{Ps[B]&&Nt.stroke(_.p,40,!0)});{let _=Ye(303),B=(Q,Y)=>{for(let ot=0;ot<Q;ot++){let et=(_()-.5)*2*a,$=(_()-.5)*2*a;if(Y(et,$))return[et,$]}return null},V=(Q,Y,ot=_()*Math.PI)=>{if(!Y)return;let[et,$]=re(Q,.5,.5),ft=Math.cos(ot),_t=Math.sin(ot);mt(Y[0],Y[1],ft,_t,et,$,1)&&Bt(Te(`k${Q}${z.length}`,Q,Y[0],Y[1],ot,et,$))},H=null,ut=-1e9;for(let Q=0;Q<1500;Q++){let Y=(_()-.5)*2*a,ot=(_()-.5)*2*a;if(!d(Y,ot,30)||x.at(Y,ot)||A.at(Y,ot))continue;let et=u(Y,ot);et>ut&&mt(Y,ot,1,0,4,4,2)&&(ut=et,H=[Y,ot])}V("windmill",H);let nt=new kn(a);for(let Q of o.wood)nt.stroke(Q[0],12,!0);V("wizard",B(4e3,(Q,Y)=>d(Q,Y,40)&&nt.at(Q,Y)&&!A.at(Q,Y)&&mt(Q,Y,1,0,5,5,2))),V("stones",B(4e3,(Q,Y)=>d(Q,Y,40)&&!Nt.at(Q,Y)&&mt(Q,Y,1,0,8,8,1))||B(4e3,(Q,Y)=>d(Q,Y,40)&&mt(Q,Y,1,0,8,8,1)));let rt=null,Z=0;for(let Q of o.lawns){if(Q.k==="play")continue;let[Y,ot]=to(Q.p[0]),et=Math.abs(Qn(Q.p[0])),$=et*Math.exp(-Math.hypot(Y,ot)/250);et>150&&$>Z&&d(Y,ot,30)&&(Z=$,rt=[Y,ot])}V("market",rt||B(4e3,(Q,Y)=>d(Q,Y,30)&&Nt.at(Q,Y)&&mt(Q,Y,1,0,7,4.5,1.5)),.3);for(let Q=0;Q<2;Q++)V("watchtower",B(4e3,(Y,ot)=>d(Y,ot,20)&&su(h,Y,ot)<90&&Nt.at(Y,ot)&&mt(Y,ot,1,0,3,3,1)));let Et=new Map;for(let Q of o.lines)for(let Y of[Q.p[0],Q.p[Q.p.length-1]]){let ot=`${Math.round(Y[0]/4)}:${Math.round(Y[1]/4)}`;Et.set(ot,(Et.get(ot)||[]).concat([Y]))}let G=0;for(let Q of Et.values()){if(Q.length<3||G>=(n?5:9))continue;let[Y,ot]=Q[0];for(let et of[.8,2.4,4,5.5]){let $=Y+Math.cos(et)*7,ft=ot+Math.sin(et)*7;if(Nt.at($,ft)&&mt($,ft,1,0,1.4,1.4,.5)){Bt(Te(`well${G++}`,"well",$,ft,0,1.3,1.3));break}}}let tt=0;for(let Q of o.lines){if(Q.k==="trail"||Q.w<5)continue;let Y=_()*20;for(let ot=0;ot<Q.p.length-1;ot++){let[et,$]=Q.p[ot],[ft,_t]=Q.p[ot+1],Pt=Math.hypot(ft-et,_t-$),Vt=(ft-et)/Pt,Ft=(_t-$)/Pt;for(let Ct=Y;Ct<Pt&&tt<(n?50:120);Ct+=32){let bt=tt%2*2-1,Dt=et+Vt*Ct-Ft*bt*(Q.w/2+1.2),Qt=$+Ft*Ct+Vt*bt*(Q.w/2+1.2);Nt.at(Dt,Qt)&&!x.at(Dt,Qt)&&(Te(`lamp${tt++}`,"lantern",Dt,Qt,Math.atan2(Ft,Vt)+(bt>0?Math.PI/2:-Math.PI/2),.4,.4),x.stroke([[Dt,Qt],[Dt,Qt]],1))}Y=0}}}{let _=Ye(77),B=n?420:900,V=0,H=["cottage","cottage","townhouse","cottage","smithy","cottage","townhouse","tavern","cottage","hall"];for(let ut of o.lines)if(!(ut.k==="trail"||V>=B))for(let nt of[1,-1]){let rt=_()*6;for(let Z=0;Z<ut.p.length-1&&V<B;Z++){let[Et,G]=ut.p[Z],[tt,Q]=ut.p[Z+1],Y=Math.hypot(tt-Et,Q-G);if(Y<4)continue;let ot=(tt-Et)/Y,et=(Q-G)/Y,$=Math.atan2(et,ot),ft=rt;for(;ft<Y-2;){let _t=_()<.9?H[Math.floor(_()*7)]:H[7+Math.floor(_()*3)],[Pt,Vt]=re(_t,_(),_()),Ft=ut.w/2+1.8+Vt+_()*1.2,Ct=Et+ot*(ft+Pt)-et*nt*Ft,bt=G+et*(ft+Pt)+ot*nt*Ft;Nt.at(Ct,bt)&&mt(Ct,bt,ot,et,Pt,Vt,.6)?(Bt(Te(`f${V}`,_t,Ct,bt,$+(nt<0?Math.PI:0),Pt,Vt)),V++,ft+=2*Pt+.15+(_()<.25?2+_()*7:0)):ft+=2.5}rt=Math.max(0,ft-Y)}}b.infill=V}{let _=new Map,B=12;for(let G of o.roofs)_.set(`${Math.floor(G.c[0]/B)}:${Math.floor(G.c[1]/B)}`,Math.atan2(G.u[1],G.u[0]));let V=(G,tt)=>{let Q=Math.floor(G/B),Y=Math.floor(tt/B);for(let ot=0;ot<3;ot++)for(let et=-ot;et<=ot;et++)for(let $=-ot;$<=ot;$++){let ft=_.get(`${Q+et}:${Y+$}`);if(ft!==void 0)return ft}return null},H=new kn(a);o.walls.forEach((G,tt)=>{Ps[tt]&&H.stroke(G.p,20,!0)});let ut=n?420:1e3,nt=5,rt=Ye(55),Z=[];for(let G=-a+8;G<a-8;G+=nt)for(let tt=-a+8;tt<a-8;tt+=nt)Z.push([G+(rt()-.5)*3,tt+(rt()-.5)*3,rt()]);Z.sort((G,tt)=>G[2]-tt[2]);let Et=0;for(let[G,tt]of Z){if(Et>=ut)break;let Q=rt();if(!H.at(G,tt)||A.at(G,tt)||x.at(G,tt))continue;let Y=V(G,tt)??rt()*Math.PI,ot=Math.cos(Y),et=Math.sin(Y);if(Q>.55){Q>.86&&!x.at(G+2,tt)&&!x.at(G-2,tt)?C.push([G,tt,4.5+rt()*3.5,1]):Q>.7&&T.push([G,tt,.9+rt()*1.4]);continue}if(Q<.08){let Pt=3+rt()*3,Vt=2.4+rt()*1.8;if(mt(G,tt,ot,et,Pt,Vt,.8)){R.push({c:[G,tt],u:[ot,et],a:Pt,b:Vt});let Ft=[[-Pt,-Vt],[Pt,-Vt],[Pt,Vt],[-Pt,Vt]].map(([Ct,bt])=>[G+ot*Ct-et*bt,tt+et*Ct+ot*bt]);x.fill([Ft])}continue}let $=Q<.11?"barn":Q<.14?"hall":Q<.2?"cottage":"shed",[ft,_t]=re($,rt(),rt());mt(G,tt,ot,et,ft,_t,$==="shed"?.7:1)&&(Bt(Te(`s${Et}`,$,G,tt,Y,ft,_t)),Et++)}b.sheds=Et}{let _=(H,ut,nt,rt)=>{let Z=[ut[0]-H[0],ut[1]-H[1]],Et=[rt[0]-nt[0],rt[1]-nt[1]],G=Z[0]*Et[1]-Z[1]*Et[0];if(Math.abs(G)<1e-9)return null;let tt=((nt[0]-H[0])*Et[1]-(nt[1]-H[1])*Et[0])/G,Q=((nt[0]-H[0])*Z[1]-(nt[1]-H[1])*Z[0])/G;return tt>=0&&tt<=1&&Q>=0&&Q<=1?[H[0]+Z[0]*tt,H[1]+Z[1]*tt]:null},B=0,V=[];for(let H of o.lines)for(let ut=1;ut<H.p.length;ut++)for(let nt of o.waterLines||[])for(let rt=1;rt<nt.p.length;rt++){let Z=_(H.p[ut-1],H.p[ut],nt.p[rt-1],nt.p[rt]);if(!Z||!d(Z[0],Z[1],4)||V.some(Dt=>Math.hypot(Dt[0]-Z[0],Dt[1]-Z[1])<8))continue;V.push(Z);let Et=H.p[ut][0]-H.p[ut-1][0],G=H.p[ut][1]-H.p[ut-1][1],tt=Math.hypot(Et,G)||1,Q=Et/tt,Y=G/tt,ot=nt.w+5,et=H.w/2+.4,$=Math.atan2(Y,Q),ft=H.k==="main",_t=u(Z[0]-Q*ot/2,Z[1]-Y*ot/2),Pt=u(Z[0]+Q*ot/2,Z[1]+Y*ot/2),Vt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([Dt,Qt])=>[Z[0]+Q*Dt*ot/2-Y*Qt*et,Z[1]+Y*Dt*ot/2+Q*Qt*et]);wt(`br${B++}`,"bridge",Z[0],Z[1],ot/2+2,Vt);let Ft=Math.max(_t,Pt)-st.z+.45,Ct=ft?N.masonry:N.trim,bt=ft?zt:$t(9071178);Ct.box(Z[0],Z[1],Ft-(ft?1.4:.35),Ft,ot/2,et,$,bt,Se(bt,.9),ft?3:1.2);for(let Dt of[-1,1]){let Qt=Z[0]-Y*Dt*(et-.15),de=Z[1]+Q*Dt*(et-.15);if(ft)Ct.box(Qt,de,Ft,Ft+.9,ot/2,.22,$,bt,Se(bt,.85),3);else{N.trim.box(Qt,de,Ft+.85,Ft+.95,ot/2,.06,$,$t(5915696));for(let Zt=-ot/2;Zt<=ot/2+.01;Zt+=1.6)N.trim.box(Qt+Q*Zt,de+Y*Zt,Ft-.3,Ft+.95,.07,.07,$,$t(4864040))}}if(ft)for(let Dt of[-ot/4,ot/4])N.masonry.box(Z[0]+Q*Dt,Z[1]+Y*Dt,Math.min(0,st.drop)-1.5,Ft-1.4,.7,et-.2,$,Se(zt,.8),zt,3);else for(let Dt of[-ot/3,0,ot/3])for(let Qt of[-1,1])N.trim.box(Z[0]+Q*Dt-Y*Qt*(et-.5),Z[1]+Y*Dt+Q*Qt*(et-.5),Math.min(0,st.drop)-1.5,Ft-.3,.12,.12,$,$t(3812384));Lt({rings:[Vt]})}b.bridges=B}(r.drawn||[]).forEach((_,B)=>{if(_?.k!=="wall"||!_.p||_.p.length<2)return;let V=[],H=[];for(let $=1;$<_.p.length;$++){let[ft,_t]=_.p[$-1],[Pt,Vt]=_.p[$],Ft=Math.hypot(Pt-ft,Vt-_t),Ct=Math.max(1,Math.ceil(Ft/2));for(let bt=$===1?0:1;bt<=Ct;bt++)V.push([ft+(Pt-ft)*bt/Ct,_t+(Vt-_t)*bt/Ct])}let ut=($,ft)=>o.lines.some(_t=>_t.p.some((Pt,Vt)=>Vt&&In($,ft,..._t.p[Vt-1],...Pt)<_t.w/2+1.2)),nt=0,rt=0;for(let[$,ft]of V)nt+=$,rt+=ft;nt/=V.length,rt/=V.length;let Z=0;for(let[$,ft]of V)Z=Math.max(Z,Math.hypot($-nt,ft-rt));wt(`dw${B}`,"wall",nt,rt,Z+4,V);let Et=_.h||8,G=2.2,tt=[],Q=()=>{tt.length>1&&Zo(tt,Et,G,1,!1),tt=[]},Y=!1;for(let $ of V){let ft=ut(...$);ft&&!Y&&(tt.length&&H.push(tt[tt.length-1]),Q(),Y=!0),!ft&&Y&&(H.push($),Y=!1),ft||tt.push($)}Q();let ot=[V[0],V[V.length-1],...H],et=0;for(let $=1;$<V.length-1;$++){et+=Math.hypot(V[$][0]-V[$-1][0],V[$][1]-V[$-1][1]);let ft=Math.atan2(V[$][1]-V[$-1][1],V[$][0]-V[$-1][0]),_t=Math.atan2(V[$+1][1]-V[$][1],V[$+1][0]-V[$][0]),Pt=Math.abs(_t-ft);Pt>Math.PI&&(Pt=2*Math.PI-Pt),(Pt>.6||et>34)&&ot.every(Vt=>Math.hypot(Vt[0]-V[$][0],Vt[1]-V[$][1])>10)&&(ot.push(V[$]),et=0)}ot.forEach(([$,ft],_t)=>Mt($,ft,2.8,Et+4,jt($+ft+_t)<.4?{cone:5,coneTint:[.5,.52,.58],slits:[3,7]}:{slits:[3,7]}));for(let $ of H)Ut($[0],$[1],4.5,[1,.6,.28],5,"torch");Lt({rings:[]})});let vt=(()=>{let _=Rt();N=_,li=0;let B=h.length,V=12,H=4.4,ut=N.masonry,nt=zt,rt=[];for(let Y of o.lines)if(Y.k!=="trail")for(let ot=0;ot<Y.p.length-1;ot++){let[et,$]=Y.p[ot],[ft,_t]=Y.p[ot+1];if(d(et,$)===d(ft,_t))continue;let Pt=0,Vt=1;for(let bt=0;bt<20;bt++){let Dt=(Pt+Vt)/2;d(et+(ft-et)*Dt,$+(_t-$)*Dt)===d(et,$)?Pt=Dt:Vt=Dt}let Ft=et+(ft-et)*Pt,Ct=$+(_t-$)*Pt;rt.every(bt=>Math.hypot(bt.x-Ft,bt.y-Ct)>140)&&rt.push({x:Ft,y:Ct,w:Y.w,score:Y.w+(Y.k==="main"?10:0)})}rt.sort((Y,ot)=>ot.score-Y.score),rt.length=Math.min(rt.length,4);let Z=[];for(let Y=0;Y<B;Y++){let ot=h[Y],et=h[(Y+1)%B],$=Math.hypot(et[0]-ot[0],et[1]-ot[1]),ft=Math.max(1,Math.round($/6));for(let _t=0;_t<ft;_t++)Z.push([ot[0]+(et[0]-ot[0])*_t/ft,ot[1]+(et[1]-ot[1])*_t/ft])}let Et=(Y,ot)=>rt.find(et=>Math.hypot(et.x-Y,et.y-ot)<et.w/2+4.5),G=0,tt=30,Q=[];for(let Y=0;Y<Z.length;Y++){let[ot,et]=Z[Y],[$,ft]=Z[(Y+1)%Z.length],_t=Math.hypot($-ot,ft-et),Pt=(ft-et)/_t,Vt=-($-ot)/_t,Ft=(ot+$)/2,Ct=(et+ft)/2;if(G+=_t,tt+=_t,Et(Ft,Ct))continue;let bt=Math.min(u(ot,et),u($,ft)),Dt=Math.max(u(ot,et),u($,ft))+V,Qt=(se,Ie,ee)=>[se+Pt*ee,Ie+Vt*ee],[de,Zt]=Qt(ot,et,H/2),[kt,ve]=Qt($,ft,H/2),[ue,ce]=Qt(ot,et,-H/2),[Jt,ae]=Qt($,ft,-H/2),we=G/4.5,Me=(G+_t)/4.5,te=bt-7;ut.quad(Kt(de,Zt,te),Kt(kt,ve,te),Kt(kt,ve,Dt+1.5),Kt(de,Zt,Dt+1.5),[Pt,0,-Vt],[we,te/4.5],[Me,te/4.5],[Me,(Dt+1.5)/4.5],[we,(Dt+1.5)/4.5],Se(nt,.4),Se(nt,.4),nt,nt),ut.quad(Kt(Jt,ae,bt-1),Kt(ue,ce,bt-1),Kt(ue,ce,Dt),Kt(Jt,ae,Dt),[-Pt,0,Vt],[Me,0],[we,0],[we,V/3.1],[Me,V/3.1],Se(nt,.5),Se(nt,.5),Se(nt,.92),Se(nt,.92)),ut.quad(Kt(ue,ce,Dt),Kt(de,Zt,Dt),Kt(kt,ve,Dt),Kt(Jt,ae,Dt),[0,1,0],[we,0],[we,1.4],[Me,1.4],[Me,0],$t(10129020)),ut.box(...Qt(Ft,Ct,-H/2+.2),Dt,Dt+.7,_t/2,.2,Math.atan2(ft-et,$-ot),Se(nt,.85),Se(nt,.7),1.6);for(let se=-_t/2+.7;se<_t/2-.4;se+=2.2){let Ie=Ft+($-ot)/_t*se,ee=Ct+(ft-et)/_t*se,[Pe,Ze]=Qt(Ie,ee,H/2-.35);ut.box(Pe,Ze,Dt+1.5,Dt+2.7,.6,.35,Math.atan2(ft-et,$-ot),Se(nt,.9+jt(Ie)*.15),Se(nt,.75),1.6)}tt>72&&(Q.push([Ft,Ct,Pt,Vt]),tt=0)}for(let[Y,ot,et,$]of Q)li=u(Y,ot),st={drop:-8},Mt(Y+et*2,ot+$*2,5.4,18+jt(Y)*4,jt(ot)<.35?{cone:9,coneTint:[.5,.52,.58],slits:[5,10,15]}:{slits:[5,10,15]}),st=null;for(let Y of rt){li=u(Y.x,Y.y);let ot=1e9,et=[1,0];for(let _t=0;_t<B;_t++){let Pt=h[_t],Vt=h[(_t+1)%B],Ft=In(Y.x,Y.y,...Pt,...Vt);if(Ft<ot){ot=Ft;let Ct=Math.hypot(Vt[0]-Pt[0],Vt[1]-Pt[1]);et=[(Vt[0]-Pt[0])/Ct,(Vt[1]-Pt[1])/Ct]}}let $=Y.w/2+4.5,ft=Math.atan2(et[1],et[0]);st={drop:-8};for(let _t of[-1,1])Mt(Y.x+et[0]*_t*($+2),Y.y+et[1]*_t*($+2),4.6,20,{sides:12,slits:[6,12,16]});N.masonry.box(Y.x,Y.y,6.5,17,$+1,H/2+1,ft,nt,$t(10129020),3);for(let _t=-$;_t<=$;_t+=2.2)N.masonry.box(Y.x+et[0]*_t-et[1]*(H/2+.7),Y.y+et[1]*_t+et[0]*(H/2+.7),17,18.2,.6,.35,ft,Se(nt,.9),Se(nt,.75),1.6);for(let _t of[-1,1]){let Pt=-et[1]*_t,Vt=et[0]*_t,Ft=(Ct,bt)=>Kt(Y.x+et[0]*Ct+Pt*(H/2+1.02),Y.y+et[1]*Ct+Vt*(H/2+1.02),bt);N.trim.quad(Ft(-Y.w/2-.6,0),Ft(Y.w/2+.6,0),Ft(Y.w/2+.6,6.5),Ft(-Y.w/2-.6,6.5),[Pt,0,-Vt],[0,0],[0,0],[0,0],[0,0],$t(920586));for(let Ct=-Y.w/2;Ct<=Y.w/2;Ct+=.5)N.trim.box(Y.x+et[0]*Ct+Pt*(H/2+1.1),Y.y+et[1]*Ct+Vt*(H/2+1.1),5,6.4,.04,.04,ft,$t(1841688))}for(let _t of[-1,1])Ut(Y.x-et[1]*_t*(H/2+2),Y.y+et[0]*_t*(H/2+2),5.5,[1,.6,.28],6,"torch");st=null}li=0;for(let Y of ht)if(_[Y].count){let ot=_[Y].mesh(lt(Y));Y==="glow"&&(ot.castShadow=!1),l.add(ot)}return{gates:rt,towers:Q}})();function oe(_,B=!1){let[V,H]=_.u,ut=-H,nt=V,rt=Math.min(_.a,B?17:24),Z=ci(_.b,5.5,8),Et=ci(Z*1.45,7.5,10.5),G=rt-Et/2,tt=(2*rt-Et)/2-.5,Q=-rt+tt,Y=(Jt,ae)=>[_.c[0]+V*Jt+ut*ae,_.c[1]+H*Jt+nt*ae],ot=Math.min(0,st?.drop??0)-.3,et=(Jt,ae,we,Me,te,se,Ie=N.masonry,ee=$t(14208960))=>{let Pe=[Y(Jt,we),Y(ae,we),Y(ae,Me),Y(Jt,Me),Y(Jt,we)],Ze=Qn(Pe)>0?1:-1,Ke=te===0?ot:te;for(let wn=0;wn<4;wn++){let[on,Hn]=Pe[wn],[ii,Us]=Pe[wn+1],Ko=Math.hypot(ii-on,Us-Hn),sp=(Us-Hn)/Ko*Ze,rp=-(ii-on)/Ko*Ze;Ie.quad(Kt(on,Hn,Ke),Kt(ii,Us,Ke),Kt(ii,Us,se),Kt(on,Hn,se),[sp,0,-rp],[0,Ke/4.5],[Ko/4.5,Ke/4.5],[Ko/4.5,se/4.5],[0,se/4.5],Se(ee,.55),Se(ee,.55),ee,ee)}Ie.quad(Kt(...Pe[0],se),Kt(...Pe[1],se),Kt(...Pe[2],se),Kt(...Pe[3],se),[0,1,0],[0,0],[1,0],[1,1],[0,1],Se(ee,.7))},$=$t(15789284),ft=(Jt,ae,we,Me,te,se,Ie=!0)=>{let ee=(Ze,Ke,wn)=>{let[on,Hn]=Ie?Y(Jt+Ze,ae+we*wn):Y(Jt+we*wn,ae+Ze);return Kt(on,Hn,Ke)},Pe=Ie?[ut*we,0,-nt*we]:[V*we,0,-H*we];N.masonry.quad(ee(-se-.22,Me-.25,.06),ee(se+.22,Me-.25,.06),ee(se+.22,te,.06),ee(-se-.22,te,.06),Pe,[0,0],[.3,0],[.3,1],[0,1],S),N.masonry.tri(ee(-se-.22,te,.06),ee(se+.22,te,.06),ee(0,te+se*1.6+.3,.06),Pe,[0,0],[.3,0],[.15,.4],S),N.masonry.quad(ee(-se-.3,Me-.3,.2),ee(se+.3,Me-.3,.2),ee(se+.3,Me-.15,.2),ee(-se-.3,Me-.15,.2),Pe,[0,0],[.3,0],[.3,.05],[0,.05],Se(S,1.1)),N.glow.quad(ee(-se,Me,.1),ee(se,Me,.1),ee(se,te,.1),ee(-se,te,.1),Pe,[0,0],[0,0],[0,0],[0,0],[.8,.5,.25]),N.glow.tri(ee(-se,te,.1),ee(se,te,.1),ee(0,te+se*1.5,.1),Pe,[0,0],[0,0],[0,0],[.8,.5,.25])},_t=10.5;et(Q-tt,Q+tt,-Z,Z,0,_t,N.masonry,$),et(Q-tt-.12,Q+tt+.12,-Z-.12,Z+.12,_t-.7,_t-.4,N.masonry,$t(12102808));for(let Jt=Q-tt+4.8;Jt<Q+tt-2;Jt+=4.6)for(let ae of[-1,1])ft(Jt,ae*Z,ae,3,7.6,.62);it({c:Y(Q,0),u:_.u,a:tt,b:Z,eave:_t,rise:Math.min(Z*Math.tan(Pi(56)),11),hip:!1,mat:"slate",tint:[.5,.52,.56],wall:"stone",gable:$,oe:.4,og:.3,seed:3,sag:.08,dormers:[{s:-tt*.45,side:1},{s:tt*.3,side:1},{s:-tt*.1,side:-1}]});for(let Jt=Q-tt+2.5;Jt<Q+tt-1.5;Jt+=4.6)for(let ae of[-Z-.45,Z+.45]){let we=Math.sign(ae);et(Jt-.42,Jt+.42,ae-.45,ae+.45,0,4.2,N.masonry,Se($,.92)),et(Jt-.36,Jt+.36,ae-.3*we-.3,ae-.3*we+.3,4.2,7.8+jt(Jt)*.6,N.masonry,Se($,.9))}let Pt=3.2,Vt=Z*.72,Ft=Q-tt-Pt+.2;et(Ft-Pt,Ft+Pt,-Vt,Vt,0,7.5,N.masonry,$),ft(Ft-Pt,0,-1,2.6,5.6,.75,!1),it({c:Y(Ft,0),u:_.u,a:Pt,b:Vt,eave:7.5,rise:Vt*Math.tan(Pi(54)),hip:!0,mat:"slate",tint:[.48,.5,.53],wall:"stone",gable:$,oe:.35,og:.2,seed:4});let Ct=Q+tt*.2;et(Ct-1.8,Ct+1.8,Z,Z+3.6,0,3.6,N.masonry,$),it({c:Y(Ct,Z+1.9),u:[ut,nt],a:1.9,b:1.8,eave:3.6,rise:2.4,hip:!1,mat:"slate",tint:[.52,.54,.58],wall:"stone",gable:$,oe:.3,og:.3,seed:5});{let Jt=(we,Me,te)=>{let[se,Ie]=Y(Ct+we,Me);return Kt(se,Ie,te)},ae=[ut,0,-nt];N.trim.quad(Jt(-.7,Z+3.62,0),Jt(.7,Z+3.62,0),Jt(.7,Z+3.62,2.6),Jt(-.7,Z+3.62,2.6),ae,[0,0],[.1,0],[.1,.1],[0,.1],I),et(Ct-1.4,Ct+1.4,Z+3.6,Z+4.4,0,.18,N.masonry,$t(11576464)),et(Ct-1.2,Ct+1.2,Z+3.6,Z+4,.18,.36,N.masonry,$t(12102808))}let bt=Et/2,Dt=B?12:21,Qt=B?17:31;et(G-bt,G+bt,-bt,bt,0,Dt,N.masonry,$),et(G-bt*.92,G+bt*.92,-bt*.92,bt*.92,Dt,Qt,N.masonry,Se($,.95));for(let Jt of[7,14])et(G-bt-.12,G+bt+.12,-bt-.12,bt+.12,Jt,Jt+.3,N.masonry,$t(12102808));et(G-bt-.25,G+bt+.25,-bt-.25,bt+.25,Dt-.6,Dt,N.masonry,$t(11576464)),et(G-bt*.92-.3,G+bt*.92+.3,-bt*.92-.3,bt*.92+.3,Qt,Qt+.7,N.masonry,$t(11576464));for(let Jt of[-1,1])for(let ae of[-1,1])et(G+Jt*bt-.65,G+Jt*bt+.65,ae*bt-.65,ae*bt+.65,0,9,N.masonry,Se($,.9)),et(G+Jt*bt-.5,G+Jt*bt+.5,ae*bt-.5,ae*bt+.5,9,Dt-2,N.masonry,Se($,.88));let de=bt*.92;for(let Jt=0;Jt<4;Jt++){let ae=Jt*Math.PI/2,we=Math.cos(ae),Me=Math.sin(ae),te=[V*we-ut*Me,0,-(H*we-nt*Me)];for(let Ie of[-.42,.42]){let ee=(Pe,Ze,Ke)=>{let wn=G+we*(de+Ke)-Me*(Ie*de+Pe),on=Me*(de+Ke)+we*(Ie*de+Pe),[Hn,ii]=Y(wn,on);return Kt(Hn,ii,Ze)};N.masonry.quad(ee(-.8,Dt+2.7,.04),ee(.8,Dt+2.7,.04),ee(.8,Dt+7.6,.04),ee(-.8,Dt+7.6,.04),te,[0,0],[.4,0],[.4,1],[0,1],S),N.masonry.tri(ee(-.8,Dt+7.6,.04),ee(.8,Dt+7.6,.04),ee(0,Dt+8.6,.04),te,[0,0],[.4,0],[.2,.3],S),N.trim.quad(ee(-.55,Dt+3,.08),ee(.55,Dt+3,.08),ee(.55,Dt+7.4,.08),ee(-.55,Dt+7.4,.08),te,[0,0],[.1,0],[.1,.1],[0,.1],I),N.trim.tri(ee(-.55,Dt+7.4,.08),ee(.55,Dt+7.4,.08),ee(0,Dt+8.1,.08),te,[0,0],[.1,0],[0,.1],I);for(let Pe=Dt+3.4;Pe<Dt+7.2;Pe+=.55)N.trim.quad(ee(-.5,Pe,.14),ee(.5,Pe,.14),ee(.5,Pe+.12,.1),ee(-.5,Pe+.12,.1),[te[0],.5,te[2]],[0,0],[.2,0],[.2,.05],[0,.05],$t(3812900))}let se=(Ie,ee,Pe)=>{let Ze=G+we*(bt+Pe)-Me*Ie,Ke=Me*(bt+Pe)+we*Ie,[wn,on]=Y(Ze,Ke);return Kt(wn,on,ee)};N.masonry.quad(se(-.7,8.7,.04),se(.7,8.7,.04),se(.7,13.2,.04),se(-.7,13.2,.04),te,[0,0],[.3,0],[.3,1],[0,1],S),N.trim.quad(se(-.45,9,.08),se(.45,9,.08),se(.45,13,.08),se(-.45,13,.08),te,[0,0],[.1,0],[.1,.1],[0,.1],I);for(let Ie=0;Ie<12;Ie++){let ee=Ie/12*Math.PI*2,Pe=(Ie+1)/12*Math.PI*2;N.masonry.tri(se(0,17,.05),se(Math.cos(ee),17+Math.sin(ee),.05),se(Math.cos(Pe),17+Math.sin(Pe),.05),te,[0,0],[.1,0],[0,.1],$t(15722192))}}let Zt=(Jt,ae,we,Me,te,se,Ie,ee)=>{for(let Pe=0;Pe<se;Pe++){let Ze=Pe/se*Math.PI*2+Math.PI/se,Ke=(Pe+1)/se*Math.PI*2+Math.PI/se,wn=Kt(Jt+Math.cos(Ze)*te,ae+Math.sin(Ze)*te,we),on=Kt(Jt+Math.cos(Ke)*te,ae+Math.sin(Ke)*te,we),Hn=Kt(Jt,ae,Me),ii=Math.hypot(te,Me-we),Us=2*te*Math.sin(Math.PI/se);N[Ie].tri(wn,on,Hn,null,[0,0],[Us/2.4,0],[Us/4.8,ii/2.4],Se(ee,.85),Se(ee,.85),ee)}};for(let Jt of[-1,1])for(let ae of[-1,1]){let[we,Me]=Y(G+Jt*(bt*.92+.05),ae*(bt*.92+.05));N.masonry.box(we,Me,Qt,Qt+1.6,.45,.45,Math.atan2(H,V),$t(13155238),$t(13155238),1.6),Zt(we,Me,Qt+1.6,Qt+5.2,.5,4,"masonry",$t(12628636))}let[kt,ve]=Y(G,0),ue=Et*(B?1:2.35);Zt(kt,ve,Qt+.6,Qt+.6+ue,bt,8,"slate",[.5,.52,.56]);for(let Jt=0;Jt<4;Jt++){let ae=Jt*Math.PI/2+Math.atan2(H,V),we=Math.cos(ae),Me=Math.sin(ae),te=bt*.62,se=Qt+.6+ue*.28,Ie=(ee,Pe,Ze)=>Kt(kt+we*ee-Me*Pe,ve+Me*ee+we*Pe,Ze);N.trim.quad(Ie(te,-.5,se),Ie(te,.5,se),Ie(te,.5,se+1.3),Ie(te,-.5,se+1.3),[we,0,-Me],[0,0],[.1,0],[.1,.1],[0,.1],$t(1380622));for(let ee of[1,-1])N.slate.quad(Ie(te+.3,ee*.7,se+1.2),Ie(te+.3,0,se+1.9),Ie(te-.9,0,se+1.9),Ie(te-.9,ee*.7,se+1.2),null,[0,0],[.3,0],[.3,.4],[0,.4],[.55,.56,.6])}N.trim.box(kt,ve,Qt+.6+ue,Qt+2.4+ue,.06,.06,0,$t(2762274)),N.trim.box(kt,ve,Qt+1.6+ue,Qt+1.75+ue,.5,.05,Math.atan2(H,V),$t(2762274));let ce=[Y(-rt-6,-Z-6),Y(rt+4,-Z-6),Y(rt+4,Z+6),Y(-rt-6,Z+6)];return{centre:Y(G,0),top:Qt+.6+ue+li,yard:ce,ring:[Y(-rt-7,-Z-2),Y(rt,-Z-2),Y(rt,Z+4),Y(-rt-7,Z+4)]}}let ge=new an,be=[];l.add(ge);function Ae(_,B){let V={};for(let H of ht){let ut=_[H];if(!ut.count)continue;let nt=ut.mesh(lt(H));if(H==="glow"&&(nt.castShadow=!1),nt.userData.ranges=[],B.add(nt),be.push(nt),V[H]=nt,H==="detail"){nt.castShadow=!0,nt.geometry.computeBoundingSphere();let rt=nt.geometry.boundingSphere.center;nt.userData.centre=[rt.x,rt.y,rt.z],De.push(nt)}}for(let H of z)H.T===_&&(H.ranges=[],ht.forEach((ut,nt)=>{let rt=H.end[nt]-H.start[nt];if(rt>0){let Z={mesh:V[ut],start:H.start[nt],count:rt};H.ranges.push(Z),V[ut].userData.ranges.push([Z.start,Z.start+rt,H])}}),delete H.T,delete H.start,delete H.end);for(let H of ht)_[H]=null;return V}let De=[];for(let _ of Tt.values())Ae(_,ge);b.buildings+=b.infill+(b.sheds||0);let Ue=Ed({half:a,phone:n,noiseTex:M,U:P,floor:f.floor??-150});l.add(Ue.group);let Ce=z.filter(_=>_.rings).flatMap(_=>_.rings),qe=o.trees.filter(([_,B])=>!U.at(_,B)&&d(_,B,8)).concat(C),ze=Sd(qe,{phone:n,sunDir:m,bushes:T.filter(([_,B])=>d(_,B,8)),hAt:u,U:P,nearWater:(_,B)=>ir(_,B,14),wild:{list:Ue.trees,at:Ue.height},impostors:t.impostors!==!1});l.add(ze.group),b.trees=ze.count;let Je=Ry(o,{occ:x,houses:U,r:c,art:e,noiseTex:M,church:he,phone:n,plots:R,hAt:u,U:P,inside:d,rings:Ce});l.add(Je.group),b.clutter=Je.count;for(let _ of[...ze.items,...Je.items])z.push(_),K.set(_.id,_);be.push(...Je.pickables);let Pn=()=>({rings:z.filter(_=>_.rings&&!_.edit?.del).flatMap(_=>_.edit?_.rings.map(B=>B.map(V=>cs(_,V))):_.rings),trees:z.filter(_=>_.type==="tree"&&!_.edit?.del).map(_=>{let[B,V]=_.edit?cs(_,[_.x,_.y]):[_.x,_.y];return[B,V,_.H*.6*(_.edit?.s??1)]}),blots:z.filter(_=>_.blot&&!_.edit?.del).map(_=>{let[B,V]=_.edit?cs(_,[_.x,_.y]):[_.x,_.y];return[B,V,_.blot*(_.edit?.s??1)]})}),ke=Cy(o,{art:e,size:t.groundSize||(n?2048:4096),noiseTex:M,church:he,half:a,plots:R,hAt:u,phone:n,U:P,...Pn()});l.add(ke.mesh),ke.water&&l.add(ke.water);let xe=new Hr(xi.sun,xi.sunPower);xe.castShadow=!0;let ni=t.shadowSize||(n?2048:4096);xe.shadow.mapSize.set(ni,ni),xe.shadow.bias=-3e-4,xe.shadow.normalBias=.25,xe.shadow.camera.near=1,xe.shadow.camera.far=1800,l.add(xe,xe.target);let $e=Xi(iy(v,g),{repeat:!1,aniso:1});$e.mapping=Eo;let hn=null,hi=new rl,zn=new Ti(new ct(0,1,0),0),ls=new ct;function sn(_,B){_.updateMatrixWorld();let V=1e9,H=1e9,ut=-1e9,nt=-1e9;for(let[Y,ot]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){hi.setFromCamera(new Xt(Y,ot),_);let et=hi.ray.direction,$;et.y<-.05&&hi.ray.intersectPlane(zn,ls)?$=ls.clone():$=hi.ray.origin.clone().addScaledVector(new ct(et.x,0,et.z).normalize(),900);let ft=hi.ray.origin;$.distanceTo(ft)>1100&&($=ft.clone().add($.sub(ft).setLength(1100))),V=Math.min(V,$.x),ut=Math.max(ut,$.x),H=Math.min(H,$.z),nt=Math.max(nt,$.z)}let rt=(V+ut)/2,Z=(H+nt)/2,Et=Math.max(40,Math.hypot(ut-V,nt-H)/2)*1.1+30;if(Et=Math.min(Et,n?380:520),!B&&hn&&Math.hypot(hn.x-rt,hn.z-Z)<hn.R*.22&&Et<hn.R*1&&Et>hn.R*.6)return!1;Et=Math.ceil(Et/20)*20;let G=2*Et/ni,tt=Y=>Math.round(Y/G)*G;hn={x:tt(rt),z:tt(Z),R:Et};let Q=xe.shadow.camera;return Q.left=-Et,Q.right=Et,Q.top=Et,Q.bottom=-Et,Q.updateProjectionMatrix(),xe.target.position.set(hn.x,u(hn.x,-hn.z),hn.z),xe.position.copy(xe.target.position).addScaledVector(m,800),xe.target.updateMatrixWorld(),xe.updateMatrixWorld(),!0}let ui=new He,Ls=new He,$n=new He,Ni=new He,Fi=new He;function cs(_,[B,V]){let H=_.edit||{},ut=Math.cos(H.rot||0),nt=Math.sin(H.rot||0),rt=H.s??1,Z=B-_.x,Et=V-_.y;return[_.x+(H.dx||0)+rt*(ut*Z-nt*Et),_.y+(H.dy||0)+rt*(nt*Z+ut*Et)]}function np(_,B,V){let H=B.del?1e-4:B.s??1,ut=_.x+(B.dx||0),nt=_.y+(B.dy||0),rt=u(ut,nt)-u(_.x,_.y)+(B.lift||0);return V.makeTranslation(ut,_.z0+rt,-nt),V.multiply(Ls.makeRotationY(B.rot||0)).multiply($n.makeScale(H,H,H)).multiply(Ni.makeTranslation(-_.x,-_.z0,_.y)),V}function bu(_){_.z0===void 0&&(_.z0=_.z??u(_.x,_.y));let B=_.edit||{},V=np(_,B,ui),H=V.elements,ut=Math.cos(B.rot||0),nt=Math.sin(B.rot||0);for(let rt of _.ranges||[]){let Z=rt.mesh.geometry,Et=Z.attributes.position,G=Z.attributes.normal,tt=rt.start*3,Q=(rt.start+rt.count)*3;rt.base||(rt.base={p:Et.array.slice(tt,Q),n:G.array.slice(tt,Q)});let Y=rt.base.p,ot=rt.base.n,et=Et.array,$=G.array;for(let ft=0;ft<Y.length;ft+=3){let _t=Y[ft],Pt=Y[ft+1],Vt=Y[ft+2];et[tt+ft]=H[0]*_t+H[4]*Pt+H[8]*Vt+H[12],et[tt+ft+1]=H[1]*_t+H[5]*Pt+H[9]*Vt+H[13],et[tt+ft+2]=H[2]*_t+H[6]*Pt+H[10]*Vt+H[14];let Ft=ot[ft],Ct=ot[ft+2];$[tt+ft]=ut*Ft+nt*Ct,$[tt+ft+1]=ot[ft+1],$[tt+ft+2]=-nt*Ft+ut*Ct}Et.addUpdateRange(tt,Q-tt),Et.needsUpdate=!0,G.addUpdateRange(tt,Q-tt),G.needsUpdate=!0,rt.mesh.userData.dirty=!0}if(_.inst){let[rt,Z]=_.inst;_.baseM||(_.baseM=new He,rt.getMatrixAt(Z,_.baseM)),rt.setMatrixAt(Z,Fi.multiplyMatrices(V,_.baseM)),rt.instanceMatrix.needsUpdate=!0,rt.userData.dirty=!0}_.matrix&&(_.baseM||(_.baseM=_.matrix.clone()),_.matrix.multiplyMatrices(V,_.baseM),ze.dirty())}let Il=new an;l.add(Il);function wu(_){let{id:B,x:V,y:H}=_;if(K.has(B))return K.get(B);let ut=null;if(_.from){let nt=K.get(_.from);if(!nt)return null;if(nt.ranges){ut={id:B,type:nt.type,x:V,y:H,r:nt.r,z:u(V,H),ranges:[],rings:nt.rings&&nt.rings.map(G=>G.map(([tt,Q])=>[tt+V-nt.x,Q+H-nt.y]))};let rt=ut.z-(nt.z0??nt.z),Z=V-nt.x,Et=H-nt.y;for(let G of nt.ranges){let tt=G.mesh.geometry,Q=G.start*3,Y=(G.start+G.count)*3,ot=new Ve,et=(G.base?G.base.p:tt.attributes.position.array.slice(Q,Y)).slice();for(let ft=0;ft<et.length;ft+=3)et[ft]+=Z,et[ft+1]+=rt,et[ft+2]-=Et;ot.setAttribute("position",new nn(et,3)),ot.setAttribute("normal",new nn((G.base?G.base.n:tt.attributes.normal.array.slice(Q,Y)).slice(),3)),ot.setAttribute("uv",new nn(tt.attributes.uv.array.slice(G.start*2,(G.start+G.count)*2),2)),ot.setAttribute("color",new nn(tt.attributes.color.array.slice(Q,Y),3));let $=new Fe(ot,G.mesh.material);$.castShadow=G.mesh.castShadow,$.receiveShadow=!0,$.userData.ranges=[[0,G.count,ut]],Il.add($),be.push($),ut.ranges.push({mesh:$,start:0,count:G.count})}}else nt.type==="tree"?ut=ze.add(nt.kind,V,H,nt):nt.inst&&(ut=Je.add(nt.kind,V,H,nt))}else if(ye[_.type]||_.type==="church"){let nt=Rt(),rt=_.rot0??0;if(_.type==="church"){let Et={c:[V,H],u:[Math.cos(rt),Math.sin(rt)],a:17,b:6.5,fill:1},G=[[-17,-6.5],[17,-6.5],[17,6.5],[-17,6.5]].map(([Q,Y])=>[V+Et.u[0]*Q-Et.u[1]*Y,H+Et.u[1]*Q+Et.u[0]*Y]);wt(B,"church",V,H,22,G,nt);let tt=oe(Et);ut=Lt({rings:[tt.yard.concat([tt.yard[0]])]})}else{let[Et,G]=re(_.type,.5,.5);ut=Te(B,_.type,V,H,rt,Et,G,nt)}z.pop(),K.delete(B),ut.T=nt;let Z=z.length;z.push(ut),Ae(nt,Il),z.length=Z}else _.type==="tree"||_.type==="bush"||_.type.startsWith("tree:")?ut=ze.add(_.type,V,H,null):ut=Je.add(_.type,V,H,null);return ut?(ut.id=B,ut.added=!0,z.push(ut),K.set(B,ut),ut):null}for(let _ of r.added||[])wu(_);for(let[_,B]of Object.entries(r.objects||{})){let V=K.get(_);V&&(V.edit=B,bu(V))}let Su=()=>{for(let _ of be)_.userData.dirty&&(_.geometry.computeBoundingSphere(),_.isInstancedMesh&&_.computeBoundingSphere(),_.userData.dirty=!1)};(Object.keys(r.objects||{}).length||(r.added||[]).length)&&(Su(),ke.repaint(Pn()));let ip=(_,B)=>{let V=_.userData.ranges,H=0,ut=V.length-1;for(;H<=ut;){let nt=H+ut>>1;if(B<V[nt][0])ut=nt-1;else if(B>=V[nt][1])H=nt+1;else return V[nt][2]}return null};return{root:l,sun:xe,sunDir:m,sky:$e,stats:b,church:he,scene:o,objects:z,byId:K,hAt:u,ground:ke,U:P,smoke:w,glows:y,area:h,wall:vt,inside:d,trees:ze,wild:Ue,land:f,fog:new kr(xi.fog,xi.fogDensity),background:new _e(xi.fog),update(_,B=!1){ze.lod(_);let V=n?90:120;for(let H of De){let ut=H.userData.centre;H.visible=Math.hypot(_.position.x-ut[0],_.position.y-ut[1],_.position.z-ut[2])<V+St*.71}return sn(_,B)},setSun(_){m.copy(_),hn=null},materials:[ze.material],pick(_){let B=_.intersectObjects([...be,...ze.pickables()],!1);for(let Z of B){let Et=Z.object.userData.ranges?ip(Z.object,Z.faceIndex*3):Z.object.userData.items?.[Z.instanceId];if(Et&&!Et.edit?.del)return{object:Et,point:Z.point}}let V=_.intersectObject(ke.mesh,!1)[0];if(!V)return null;let H=V.point.x,ut=-V.point.z,nt=null,rt=1e9;for(let Z of[...o.lines,...o.waterLines||[]])if(Z.i!==void 0)for(let Et=0;Et<Z.p.length-1;Et++){let G=In(H,ut,...Z.p[Et],...Z.p[Et+1])-Z.w/2;G<rt&&(rt=G,nt=Z)}return{point:V.point,line:rt<1.5?nt:null}},groundAt(_){let B=_.intersectObject(ke.mesh,!1)[0];return B?B.point:null},onBuilding(_,B){return U.at(_,B)===1},edit(_,B){_.edit=B,bu(_)},add:wu,commit({ground:_=!0}={}){Su(),_&&ke.repaint(Pn())},smokeNow(){return w.map(_=>{let B=_.owner&&K.get(_.owner);if(!B||!B.edit)return _;if(B.edit.del)return null;let[V,H]=cs(B,[_.x,_.y]);return{..._,x:V,y:H,z:_.z+u(V,H)-u(_.x,_.y)}}).filter(Boolean)},glowsNow(){return y.map(_=>{let B=_.owner&&K.get(_.owner);if(!B||!B.edit)return _;if(B.edit.del)return null;let[V,H]=cs(B,[_.x,_.y]);return{..._,x:V,y:H,z:_.z+u(V,H)-u(_.x,_.y)}}).filter(Boolean)}}}function Ad(i,t){let e=i.length-1,n=Qn(i)>0?1:-1,s=[],r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[1]-o[1])/l*n,-(a[0]-o[0])/l*n]};for(let o=0;o<e;o++){let a=i[(o-1+e)%e],l=i[o],c=i[o+1],h=r(a,l),f=r(l,c),u=1+h[0]*f[0]+h[1]*f[1],d=t/Math.max(u,.3);s.push([l[0]+(h[0]+f[0])*d,l[1]+(h[1]+f[1])*d])}return s.push(s[0]),s}function Vo(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function Rd(i){let t=i.slice(0,-1),e=Math.abs(Qn(i)),n=Wi(t,e);if(!n)return[];if(n.fill>.9||e<40)return[{c:n.c,u:n.u,a:n.a,b:n.b}];let[s,r]=n.u,o=-r,a=s,l=.5,c=Math.ceil(2*n.a/l),h=Math.ceil(2*n.b/l),f=t.map(([v,g])=>[(v-n.c[0])*s+(g-n.c[1])*r,(v-n.c[0])*o+(g-n.c[1])*a]),u=new Uint8Array(c*h);for(let v=0;v<h;v++){let g=-n.b+(v+.5)*l,m=[];for(let b=0;b<f.length;b++){let M=f[b],x=f[(b+1)%f.length];M[1]>g!=x[1]>g&&m.push(M[0]+(g-M[1])/(x[1]-M[1])*(x[0]-M[0]))}m.sort((b,M)=>b-M);for(let b=0;b+1<m.length;b+=2)for(let M=Math.max(0,Math.ceil((m[b]+n.a)/l-.5));M<Math.min(c,Math.floor((m[b+1]+n.a)/l+.5));M++)u[v*c+M]=1}let d=[],p=new Int32Array(c);for(let v=0;v<5;v++){let g=null;p.fill(0);for(let C=0;C<h;C++){for(let R=0;R<c;R++)p[R]=u[C*c+R]?p[R]+1:0;let T=[];for(let R=0;R<=c;R++){let w=R<c?p[R]:0,y=R;for(;T.length&&T[T.length-1][1]>=w;){let[A,X]=T.pop(),O=X*(R-A);X>0&&(!g||O>g.area)&&(g={area:O,i0:A,i1:R,j0:C-X+1,j1:C+1}),y=A}T.push([y,w])}}if(!g)break;let m=(g.i1-g.i0)*l,b=(g.j1-g.j0)*l;if(Math.min(m,b)<2.6||m*b<14)break;for(let C=g.j0;C<g.j1;C++)for(let T=g.i0;T<g.i1;T++)u[C*c+T]=0;let M=-n.a+(g.i0+g.i1)/2*l,x=-n.b+(g.j0+g.j1)/2*l,U=[n.c[0]+s*M+o*x,n.c[1]+r*M+a*x];d.push(m>=b?{c:U,u:[s,r],a:m/2,b:b/2}:{c:U,u:[o,a],a:b/2,b:m/2})}return d}function ln(i,t){let e=i.getAttribute("position").count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t[0],n[s*3+1]=t[1],n[s*3+2]=t[2];return i.setAttribute("color",new nn(n,3)),i.index?i.toNonIndexed():i}function ay(){let i=new jn(.32,.32,.92,12,4),t=i.getAttribute("position"),e=t.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){let r=t.getY(s),o=1+.12*Math.cos(r/.46*Math.PI*.5);t.setX(s,t.getX(s)*o),t.setZ(s,t.getZ(s)*o);let a=Math.abs(Math.abs(r)-.3)<.05||Math.abs(r)>.44?.45:1;n[s*3]=n[s*3+1]=n[s*3+2]=a}return i.translate(0,.46,0),i.computeVertexNormals(),i.setAttribute("color",new nn(n,3)),i.toNonIndexed()}function ly(){let i=[],t=new vn(2.3,.18,1.25);t.translate(0,.72,0),i.push(ln(t,[1,1,1]));for(let s of[-.6,.6]){let r=new vn(2.3,.4,.07);r.translate(0,.98,s),i.push(ln(r,[.9,.9,.9]))}for(let s of[-1.12,1.12]){let r=new vn(.07,.4,1.25);r.translate(s,.98,0),i.push(ln(r,[.9,.9,.9]))}for(let s of[-.72,.72]){let r=new jn(.55,.55,.09,14);r.rotateX(Math.PI/2),r.translate(.15,.55,s),i.push(ln(r,[.5,.45,.4]))}for(let s of[-.35,.35]){let r=new vn(1.9,.08,.08);r.rotateZ(.28),r.translate(2,.42,s),i.push(ln(r,[.8,.8,.8]))}let e=new vn(1.4,.4,.9);e.translate(-.2,1,0),i.push(ln(e,[1.3,1.15,.8]));let n=On(i);return n.computeVertexNormals(),n}function cy(){let i=[],t=[[4,0],[3,1],[2,2]];for(let[e,n]of t)for(let s=0;s<e;s++){let r=new jn(.13,.13,1.6,7);r.rotateX(Math.PI/2),r.translate((s-(e-1)/2)*.27,.13+n*.23,0),i.push(ln(r,[.85+s%2*.15,.8,.72]))}return On(i)}function Cd(i){let t=new $s(.5,0),e=t.getAttribute("position"),n=Ye(i);for(let r=0;r<e.count;r++){let o=.75+n()*.4;e.setXYZ(r,e.getX(r)*o,e.getY(r)*o*.6,e.getZ(r)*o)}let s=ko(t,.001);return s.computeVertexNormals(),ln(s.toNonIndexed(),[1,1,1])}function hy(){return ln(new vn(.8,.7,.8).translate(0,.35,0),[1,1,1])}function uy(){let i=new Ts(.32,8,6);return i.scale(1,.75,.8),i.translate(0,.22,0),ln(i,[1.5,1.35,1.05])}function fy(i){let t=Ye(i),e=[],n=[];for(let o=0;o<9;o++){let a=t()*6.28,l=t()*.12,c=Math.cos(a)*l,h=Math.sin(a)*l,f=.25+t()*.35,u=.025+t()*.02,d=.1+t()*.18,p=a+(t()-.5),v=c+Math.cos(p)*d,g=h+Math.sin(p)*d,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,v,f,g);let M=.75+t()*.5;n.push(.35,.35,.3,.35,.35,.3,M,M,M*.9)}let s=new Ve;s.setAttribute("position",new Ee(e,3)),s.setAttribute("color",new Ee(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function dy(){let i=[],t=new vn(.11,1.05,.11);t.translate(-1.25,.52,0),i.push(ln(t,[.8,.8,.8]));for(let[e,n]of[[.42,.02],[.82,-.03]]){let s=new vn(2.55,.07,.05);s.rotateZ(n),s.translate(0,e,0),i.push(ln(s,[1,1,1]))}return On(i)}function py(){let i=[];for(let t=0;t<5;t++){let e=new jn(.03,.035,.9,4);e.translate(-1+t*.5,.45,0),i.push(ln(e.toNonIndexed(),[.7,.7,.7]))}for(let t=0;t<6;t++){let e=new vn(2,.09,.07);e.translate(0,.12+t*.13,t%2?.02:-.02),i.push(ln(e,[.95-t%2*.12,.92,.85]))}return On(i)}function my(){let i=new Ts(1.3,10,7,0,Math.PI*2,0,Math.PI*.62);i.scale(1,1.25,1);let t=i.attributes.position;for(let e=0;e<t.count;e++){let n=1+Math.sin(t.getX(e)*7+t.getY(e)*5)*.04;t.setXYZ(e,t.getX(e)*n,t.getY(e),t.getZ(e)*n)}return i.translate(0,-.35,0),i.computeVertexNormals(),ln(i,[1.6,1.35,.8])}function gy(){let i=[],t=new vn(2,.5,.7);t.translate(0,.35,0),i.push(ln(t,[.9,.9,.9]));let e=new vn(1.85,.05,.55);return e.translate(0,.58,0),i.push(ln(e,[.18,.2,.2])),On(i)}function yn(i,t,e,n,s,r,o,a=0,l=0){let c=new vn(i,t,e);return a&&c.rotateX(a),l&&c.rotateZ(l),c.translate(n,s,r),ln(c,o)}function xy(){let i=[],t=Math.atan2(.9,3.8);for(let e of[-.22,.22])i.push(yn(.06,3.9,.06,e,1.95,.5,[.9,.85,.75],t));for(let e=0;e<11;e++){let n=.3+e*.33;i.push(yn(.5,.04,.04,0,n,.95-n/3.9*.9,[.8,.75,.66]))}return On(i)}function vy(){return On([yn(1.6,.07,.34,0,.45,.35,[1,.95,.85]),yn(.08,.45,.3,-.65,.22,.35,[.8,.75,.68]),yn(.08,.45,.3,.65,.22,.35,[.8,.75,.68])])}function yy(i){let t=Ye(i),e=[];for(let n=0;n<28;n++){let s=Math.pow(t(),1.3)*4.4,r=(t()-.5)*(2.4-s*.35),o=.16+t()*.2,a=new Xn(o*1.6,o*1.6);a.rotateZ(t()*3),a.translate(r,s+.15,.05+t()*.1);let l=.55+t()*.6;e.push(ln(a,[.075*l,.11*l,.04*l]))}return On(e)}function _y(i){let t=Ye(i),e=[],n=[];for(let o=0;o<16;o++){let a=t()*6.28,l=t()*.35,c=Math.cos(a)*l,h=Math.sin(a)*l,f=.9+t()*.9,u=.02+t()*.015,d=a+(t()-.5),p=.08+t()*.25,v=c+Math.cos(d)*p,g=h+Math.sin(d)*p,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,v,f,g);let M=.7+t()*.4,x=t()<.3;if(n.push(.3,.32,.22,.3,.32,.22,x?.9*M:.55*M,x?.75*M:.62*M,x?.45*M:.32*M),o%5===0){let U=f*.82,C=f*.97,T=.035;for(let[R,w]of[[T,0],[0,T]])e.push(v*.85-R,U,g*.85-w,v*.85+R,U,g*.85+w,v*.9,C,g*.9),n.push(.22,.14,.08,.22,.14,.08,.26,.17,.1)}}let s=new Ve;s.setAttribute("position",new Ee(e,3)),s.setAttribute("color",new Ee(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function My(){let i=new vn(2.4,1.6,1.2);i.translate(0,.8,0);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.getY(r)>1&&s.getZ(r)>0&&s.setZ(r,s.getZ(r)-.7)}i.computeVertexNormals();let t=new jn(.55,.55,.3,12);t.rotateX(Math.PI/2-.35),t.translate(0,.95,.42);let e=new Es(.2,10);e.rotateX(-.35),e.translate(0,.98,.6);let n=new Es(.07,8);return n.rotateX(-.35),n.translate(0,.98,.61),On([ln(i.toNonIndexed(),[.32,.36,.18]),ln(t.toNonIndexed(),[.9,.75,.45]),ln(e.toNonIndexed(),[1.3,1.3,1.25]),ln(n.toNonIndexed(),[.08,.06,.05])])}function by(){let i=[yn(1.3,.8,1,0,.75,0,[1,.92,.8]),yn(1.5,.06,1.25,0,1.25,0,[.7,.6,.5],.25),yn(.3,.04,1,.55,.2,.75,[.85,.8,.7],-.45)];for(let[t,e]of[[-.55,-.4],[.55,-.4],[-.55,.4],[.55,.4]])i.push(yn(.07,.4,.07,t,.18,e,[.7,.65,.58]));return On(i)}function wy(){let i=[];for(let t=0;t<5;t++){i.push(yn(3.4,.12,.42,0,.06,-1.1+t*.55,[.42,.3,.2]));for(let e=0;e<8;e++){let n=new Ts(.17,5,3);n.scale(1,.7,1),n.translate(-1.5+e*.43,.2,-1.1+t*.55),i.push(ln(n,t%2?[.38,.55,.2]:[.3,.46,.22]))}}return On(i)}function Sy(){let i=[yn(.08,2.2,.08,-2.4,1.1,0,[.7,.62,.52]),yn(.08,2.2,.08,2.4,1.1,0,[.7,.62,.52]),yn(4.8,.015,.015,0,2.05,0,[.5,.48,.45])],t=[[1.6,1.55,1.45],[1.5,1.4,1.2],[1.2,.5,.4],[1.45,1.45,1.5],[.6,.7,1.1]];for(let e=0;e<5;e++){let n=.5+e%3*.2,s=.6+e%2*.35,r=new Xn(n,s);r.translate(-1.8+e*.9,2.04-s/2,0),i.push(ln(r,t[e]))}return On(i)}function Ey(){return On([yn(.06,.06,1,0,3.3,.5,[.35,.3,.26]),yn(.04,.5,.04,0,3.05,.95,[.35,.3,.26]),yn(.05,.55,.75,0,2.6,.75,[1.1,.9,.6])])}function Ty(){return On([yn(.12,1.1,.12,-.9,.55,0,[.8,.72,.62]),yn(.12,1.1,.12,.9,.55,0,[.8,.72,.62]),yn(2,.09,.09,0,1,0,[.9,.82,.7])])}function Ay(){let i=[];for(let t=0;t<3;t++)i.push(yn(3.2,.06,.28,(t-1)*.05,.05,(t-1)*.31,[.95-t*.07,.85,.72]));return i.push(yn(.2,.08,1,-1.3,.02,0,[.6,.55,.48]),yn(.2,.08,1,1.3,.02,0,[.6,.55,.48])),On(i)}function Ry(i,{occ:t,houses:e,r:n,art:s,noiseTex:r,church:o,phone:a,plots:l=[],hAt:c,U:h,inside:f,rings:u}){let d=s.wood?Xi(s.wood):null,p=js(new Qe({map:d,vertexColors:!0,roughness:.9}),r,{key:"prop",U:h}),v=js(new Qe({vertexColors:!0,roughness:.95}),r,{key:"rock",U:h}),g=Go(new Qe({vertexColors:!0,roughness:1,side:en,color:9083472}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); transformed.xz += vec2(sin(uTime * 1.7 + ip.x * 0.3), cos(uTime * 1.3 + ip.z * 0.3)) * 0.05 * uWind * position.y; }"},"tuft"),m={barrel:{geo:ay(),mat:p,list:[],pal:[10516560,9071176,11569760],blot:.7},crate:{geo:hy(),mat:p,list:[],pal:[13149304,11045476,14203018],blot:.7},cart:{geo:ly(),mat:p,list:[],pal:[10123864,8808522],blot:1.8},woodpile:{geo:cy(),mat:p,list:[],pal:[12095592,10517076],blot:1.1},fence:{geo:dy(),mat:p,list:[],pal:[9075300,10126440,8022614],blot:.8},wattle:{geo:py(),mat:p,list:[],pal:[10126432,9074262],blot:.6},sack:{geo:uy(),mat:v,list:[],pal:[12101768,11049080,13154456],blot:.5},rock:{geo:Cd(3),mat:v,list:[],pal:[9077880,10261640,7104094,11577496],blot:.6},haystack:{geo:my(),mat:v,list:[],pal:[13150312,12097624,11045456],blot:1.6},trough:{geo:gy(),mat:p,list:[],pal:[9075300,8022614],blot:1},pebble:{geo:Cd(7),mat:v,list:[],pal:[9077364,8024678,10130050,6972506],small:!0},ladder:{geo:xy(),mat:p,list:[],pal:[10123864,9071176],blot:.5},bench:{geo:vy(),mat:p,list:[],pal:[10123864,9071176,10518624],blot:.6},coop:{geo:by(),mat:p,list:[],pal:[10520680,9073752],blot:.9},veg:{geo:wy(),mat:v,list:[],pal:[16777215,15790304],blot:0},washing:{geo:Sy(),mat:v,list:[],pal:[16777215,16052198],blot:.3},hitch:{geo:Ty(),mat:p,list:[],pal:[9075300,8022614],blot:.5},walkway:{geo:Ay(),mat:p,list:[],pal:[10126440,9073752,10521712],blot:0},ivy:{geo:yy(3),mat:v,list:[],pal:[16777215,15266016,14213320],small:!0,noShadow:!0},sign:{geo:Ey(),mat:p,list:[],pal:[11567168,9067066,6978186,10107434],small:!0},tuft:{geo:fy(5),mat:g,list:[],pal:[8029256,6978112,9079376,5925432,8419912],small:!0,noShadow:!0},reed:{geo:_y(9),mat:g,list:[],pal:[10132080,9079392,11051128],small:!0,noShadow:!0},butts:{geo:My(),mat:v,list:[],pal:[16777215,15789280],blot:1.4}},b=(P,F,k=.6)=>f(P,F,6)&&!t.at(P,F)&&!t.at(P+k,F)&&!t.at(P-k,F)&&!t.at(P,F+k)&&!t.at(P,F-k),M=new kn(i.half);for(let P of u)M.stroke(P,9,!0);let x=(P,F,k,W,E=1,j=0)=>{m[P].list.push([F,k,W,E,j])},U=a?.65:1;for(let P of i.lines){if(P.k==="trail"&&n()<.5)continue;let F=n()*8;for(let k=0;k<P.p.length-1;k++){let[W,E]=P.p[k],[j,ht]=P.p[k+1],lt=Math.hypot(j-W,ht-E),St=(j-W)/lt,Tt=(ht-E)/lt,z=Math.atan2(Tt,St);for(let K=F;K<lt;K+=5+n()*9){if(n()>U)continue;let Rt=n()<.5?1:-1,q=P.w/2+1.2+n()*2.2,N=W+St*K-Tt*Rt*q,st=E+Tt*K+St*Rt*q;if(!b(N,st,.9))continue;let wt=M.at(N,st),Lt=n();if(!wt){Lt<.25?x("rock",N,st,n()*6.3,.5+n()*.7):Lt<.36?x("fence",N,st,z+(n()-.5)*.2):Lt<.42&&x("haystack",N,st,n()*6.3,.8+n()*.4);continue}if(Lt<.06&&P.k!=="trail")x("cart",N,st,z+(n()<.5?0:Math.PI)+(n()-.5)*.4);else if(Lt<.3){let at=1+Math.floor(n()*4);for(let xt=0;xt<at;xt++)x("barrel",N+(n()-.5)*1.6,st+(n()-.5)*1.6,n()*6.3,.9+n()*.25)}else if(Lt<.5){let at=1+Math.floor(n()*3);for(let xt=0;xt<at;xt++){let L=N+(n()-.5)*1.8,Ht=st+(n()-.5)*1.8,At=z+(n()-.5)*.6;x("crate",L,Ht,At,.85+n()*.35),n()<.35&&x("crate",L,Ht,At+(n()-.5)*.5,.75,.7)}}else if(Lt<.62)x("woodpile",N,st,z+(n()-.5)*.3,.9+n()*.3);else if(Lt<.72){let at=2+Math.floor(n()*4);for(let xt=0;xt<at;xt++)x("sack",N+(n()-.5)*1.4,st+(n()-.5)*1.4,n()*6.3,.9+n()*.3)}else Lt<.78?x("trough",N,st,z+(n()-.5)*.2):Lt<.92?x("fence",N,st,z+(n()-.5)*.15):x("rock",N,st,n()*6.3,.6+n()*.6)}F=0}}for(let{c:[P,F],u:[k,W],a:E,b:j}of l){let ht=Math.atan2(W,k),lt=Math.floor(n()*4);[[E,j,0],[j,E,Math.PI/2],[E,j,Math.PI],[j,E,-Math.PI/2]].forEach(([St,Tt,z],K)=>{let Rt=Math.cos(ht+z),q=Math.sin(ht+z),N=-q,st=Rt;for(let wt=-St+1;wt<=St-1+.001;wt+=2)K===lt&&Math.abs(wt)<1.1||x("wattle",P+Rt*wt-N*Tt,F+q*wt-st*Tt,ht+z+(n()-.5)*.05)})}{let P=Ye(91);for(let F of[...i.pools||[],...i.water||[]]){let k=F[0];for(let W=0;W<k.length-1;W++){let[E,j]=k[W],[ht,lt]=k[W+1],St=Math.hypot(ht-E,lt-j);for(let Tt=P()*1.5;Tt<St;Tt+=.9+P()*1.6){if(P()<.25)continue;let z=Tt/St,K=(P()-.3)*1.2,Rt=-(lt-j)/St,q=(ht-E)/St,N=E+(ht-E)*z+Rt*K,st=j+(lt-j)*z+q*K;f(N,st,6)&&!e.at(N,st)&&x("reed",N,st,P()*6.3,.8+P()*.6)}}}for(let F of i.lawns){if(F.k!=="pitch")continue;let k=F.p[0].slice(0,-1),W=Math.abs(Qn(F.p[0])),E=W>300?Wi(k,W):null;if(!E||!f(E.c[0],E.c[1],10))continue;let[j,ht]=E.u,lt=ci(Math.floor(E.b/6),1,4);for(let St=0;St<lt;St++){let Tt=(St-(lt-1)/2)*6,z=E.c[0]+j*(E.a-3)-ht*Tt,K=E.c[1]+ht*(E.a-3)+j*Tt;e.at(z,K)||x("butts",z,K,Math.atan2(-ht,-j)+Math.PI/2,1)}}}{let P=Ye(77),F=new kn(i.half);for(let k of i.lines)(k.k==="main"||k.k==="road")&&F.stroke(k.p,k.w/2+6);for(let k of u){let W=k.length-1;if(W<3)continue;let E=0;for(let lt=0;lt<W;lt++)E+=k[lt][0]*k[lt+1][1]-k[lt+1][0]*k[lt][1];if(Math.abs(E/2)>700||Math.abs(E/2)<25)continue;let j=E>0?1:-1,ht=P()<.3;for(let lt=0;lt<W;lt++){let[St,Tt]=k[lt],[z,K]=k[lt+1],Rt=Math.hypot(z-St,K-Tt);if(Rt<3)continue;let q=(z-St)/Rt,N=(K-Tt)/Rt,st=N*j,wt=-q*j,Lt=Math.atan2(wt,st)+Math.PI/2;for(let at=.9+P()*1.5;at<Rt-.8;at+=2.2+P()*2.5){let xt=St+q*at+st*.05,L=Tt+N*at+wt*.05,Ht=xt+st*.8,At=L+wt*.8;if(e.at(Ht,At)||!f(Ht,At,4))continue;let Wt=P();ht&&Wt<.4?x("ivy",xt,L,Lt,.8+P()*.6):Wt<.07?x("ladder",xt,L,Lt,1):Wt<.17?x("bench",xt,L,Lt,1):Wt<.27?x("barrel",xt+st*.4,L+wt*.4,P()*6.3,.95):Wt<.36&&F.at(Ht,At)&&x("sign",xt,L,Lt,1)}}}for(let k=0;k<(a?900:2200);k++){let W=(P()-.5)*2*i.half,E=(P()-.5)*2*i.half;if(!M.at(W,E)||!b(W,E,2.2))continue;let j=P(),ht=P()*6.3;j<.25?x("coop",W,E,ht,.9+P()*.2):j<.6?x("veg",W,E,ht,.8+P()*.4):j<.85?x("washing",W,E,ht,.9+P()*.2):x("hitch",W,E,ht,1)}for(let k of i.lines)if(k.k!=="trail")for(let W=1;W<k.p.length;W++){let[E,j]=k.p[W-1],[ht,lt]=k.p[W],St=Math.hypot(ht-E,lt-j),Tt=(ht-E)/St,z=(lt-j)/St;for(let K=P()*20;K<St;K+=18+P()*30){let Rt=P()<.5?1:-1,q=k.w/2-.6,N=E+Tt*K-z*Rt*q,st=j+z*K+Tt*Rt*q;M.at(N,st)&&!e.at(N,st)&&x("walkway",N,st,Math.atan2(z,Tt)+(P()-.5)*.15,1)}}}for(let P of i.lines)for(let F=0;F<P.p.length-1;F++){let[k,W]=P.p[F],[E,j]=P.p[F+1],ht=Math.hypot(E-k,j-W),lt=(E-k)/ht,St=(j-W)/ht;for(let Tt=n()*2;Tt<ht;Tt+=(a?2.6:1.5)+n()*2){let z=(n()-.5)*(P.w+4),K=k+lt*Tt-St*z,Rt=W+St*Tt+lt*z;e.at(K,Rt)||!f(K,Rt,6)||o&&Vo(o.yard,K,Rt)||x("pebble",K,Rt,n()*6.3,.22+n()*.4)}for(let Tt=n()*3;Tt<ht;Tt+=(a?2.2:1.1)+n()*1.5){let z=n()<.5?1:-1,K=P.w/2+.2+n()*1.8,Rt=k+lt*Tt-St*z*K,q=W+St*Tt+lt*z*K;if(t.at(Rt,q)||!f(Rt,q,6))continue;let N=1+Math.floor(n()*3);for(let st=0;st<N;st++)x("tuft",Rt+(n()-.5)*.8,q+(n()-.5)*.8,n()*6.3,.7+n()*.8)}}{let P=Ye(91),F=a?3500:9e3;for(let k=0;k<F;k++){let W=(P()-.5)*2*i.half,E=(P()-.5)*2*i.half;if(!M.at(W,E)||t.at(W,E)||!f(W,E,6))continue;let j=P();j<.4?x("pebble",W,E,P()*6.3,.25+P()*.45):j<.75?x("tuft",W,E,P()*6.3,.7+P()*.9):j<.84?x("rock",W,E,P()*6.3,.4+P()*.5):j<.9?x("barrel",W,E,P()*6.3,.9+P()*.2):j<.95?x("crate",W,E,P()*6.3,.8+P()*.3):j<.98?x("sack",W,E,P()*6.3,1):x("haystack",W,E,P()*6.3,.7+P()*.3)}}let C=new an,T=new xn,R=new _e,w=[],y=[],A=0,X={};for(let[P,F]of Object.entries(m)){let k=F.small?0:48;if(!F.list.length&&!k)continue;let W=new Jn(F.geo,F.mat,F.list.length+k);W.userData.items=[],F.list.forEach(([E,j,ht,lt,St],Tt)=>{let z=c(E,j);if(T.position.set(E,z+St-.03,-j),T.rotation.set(P==="rock"||P==="pebble"?n()*.5:0,ht,0),T.scale.setScalar(lt),T.updateMatrix(),W.setMatrixAt(Tt,T.matrix),W.setColorAt(Tt,R.setHex(F.pal[Math.floor(n()*F.pal.length)]).multiplyScalar(.85+n()*.3)),!F.small){let K={id:`p${P}${Tt}`,type:"prop",kind:P,x:E,y:j,z,r:(F.blot||.6)*lt*1.3,blot:St?0:F.blot*lt,inst:[W,Tt]};w.push(K),W.userData.items[Tt]=K}}),W.count=F.list.length,W.instanceColor||W.setColorAt(0,R.set(1,1,1)),W.castShadow=!F.noShadow&&P!=="pebble",W.receiveShadow=!0,W.computeBoundingSphere(),C.add(W),X[P]=W,F.small||y.push(W),A+=F.list.length}let O=0;return{group:C,count:A,items:w,pickables:y,add(P,F,k,W){let E=W?W.kind:P,j=X[E];if(!j||j.count>=j.instanceMatrix.count)return null;let ht=j.count++,lt=c(F,k);if(W){let Tt=new He;W.inst[0].getMatrixAt(W.inst[1],Tt),Tt.elements[12]=F,Tt.elements[13]=lt-.03,Tt.elements[14]=-k,j.setMatrixAt(ht,Tt),W.inst[0].getColorAt(W.inst[1],R)}else T.position.set(F,lt-.03,-k),T.rotation.set(0,n()*6.3,0),T.scale.setScalar(1),T.updateMatrix(),j.setMatrixAt(ht,T.matrix),R.setHex(m[E].pal[0]);j.setColorAt(ht,R),j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0,j.userData.dirty=!0;let St={id:`pa${O++}`,type:"prop",kind:E,x:F,y:k,z:lt,r:m[E].blot*1.3,blot:m[E].blot,inst:[j,ht]};return j.userData.items[ht]=St,w.push(St),St}}}function Cy(i,{art:t,size:e,noiseTex:n,church:s,half:r,plots:o=[],hAt:a,phone:l,U:c,rings:h,trees:f,blots:u}){let d=e,p=d/(2*r),v=yt=>(yt+r)*p,g=yt=>(r-yt)*p,m=as(d),b=m.getContext("2d"),M=as(d),x=M.getContext("2d"),U=Math.min(d,2048),C=U/(2*r),T=as(U),R=T.getContext("2d"),w=yt=>(yt+r)*C,y=yt=>(r-yt)*C,A=(yt,zt,I=v,S=g)=>{yt.beginPath();for(let dt of zt)for(let J of dt)J.forEach(([gt,it],Mt)=>Mt?yt.lineTo(I(gt),S(it)):yt.moveTo(I(gt),S(it))),yt.closePath()},X=(yt,zt)=>{yt.beginPath(),zt.forEach(([I,S],dt)=>dt?yt.lineTo(v(I),g(S)):yt.moveTo(v(I),g(S)))},O=(yt,zt)=>{let I=Math.ceil(d/yt),S=as(I),dt=S.getContext("2d");dt.lineCap=dt.lineJoin="round",dt.scale(1/yt,1/yt),zt(dt),x.imageSmoothingEnabled=!0,x.drawImage(S,0,0,d,d)},P=yt=>{x.globalCompositeOperation="multiply",x.fillStyle=yt,x.fillRect(0,0,d,d),x.globalCompositeOperation="source-over",b.globalCompositeOperation="lighter",b.drawImage(M,0,0),b.globalCompositeOperation="source-over",x.fillStyle="#000",x.fillRect(0,0,d,d)},F=i.lines.filter(yt=>yt.k!=="trail"),k=i.lines.filter(yt=>yt.k==="trail"),W=i.waterLines||[],E=(yt,zt,I,S)=>{let dt=Ye(S),J=[],gt=0;for(let it=0;it<yt.length;it++){let Mt=yt[Math.max(0,it-1)],Ut=yt[Math.min(yt.length-1,it+1)],Yt=Math.hypot(Ut[0]-Mt[0],Ut[1]-Mt[1])||1,ie=-(Ut[1]-Mt[1])/Yt,It=(Ut[0]-Mt[0])/Yt;it&&(gt+=Math.hypot(yt[it][0]-yt[it-1][0],yt[it][1]-yt[it-1][1]));let ne=zt+Math.sin(gt/9+S)*I+(dt()-.5)*I*.5;J.push([yt[it][0]+ie*ne,yt[it][1]+It*ne])}return J},j=(yt,zt=2.5)=>{let I=[yt[0]];for(let S=1;S<yt.length;S++){let[dt,J]=yt[S-1],[gt,it]=yt[S],Mt=Math.max(1,Math.ceil(Math.hypot(gt-dt,it-J)/zt));for(let Ut=1;Ut<=Mt;Ut++)I.push([dt+(gt-dt)*Ut/Mt,J+(it-J)*Ut/Mt])}return I},ht=(yt,zt,I,S,dt)=>{let J=j(zt.p,3),gt=Ye(S);yt.strokeStyle=`rgba(255,255,255,${dt})`;for(let it=0;it<J.length-1;it++){let Mt=(zt.w+I)*(.8+.5*gt())*(1+.3*Math.sin(it*.7+S));yt.lineWidth=Math.max(1,Mt*p),yt.beginPath(),yt.moveTo(v(J[it][0]),g(J[it][1])),yt.lineTo(v(J[it+1][0]),g(J[it+1][1])),yt.stroke()}},lt=(yt,zt=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([I,S])=>[yt.c[0]+yt.u[0]*I*(yt.a-zt)-yt.u[1]*S*(yt.b-zt),yt.c[1]+yt.u[1]*I*(yt.a-zt)+yt.u[0]*S*(yt.b-zt)]),St=null,Tt=null;function z({rings:yt,trees:zt,blots:I}){let S=Ye(77);b.globalCompositeOperation="source-over",b.fillStyle="#000",b.fillRect(0,0,d,d),x.lineCap=x.lineJoin="round",x.fillStyle="rgb(165,165,165)",x.fillRect(0,0,d,d),x.fillStyle="#fff",A(x,i.wood),x.fill("evenodd");for(let J of i.lawns)x.fillStyle=J.k==="play"?"rgb(120,120,120)":J.k==="pitch"?"rgb(200,200,200)":"rgb(175,175,175)",A(x,[J.p]),x.fill("evenodd");O(6,J=>{J.strokeStyle="rgba(0,0,0,0.9)";for(let gt of F)J.lineWidth=(gt.w+4)*p,X(J,gt.p),J.stroke();for(let gt of k)J.lineWidth=(gt.w+1.5)*p,X(J,gt.p),J.stroke();J.lineWidth=3*p,J.fillStyle="rgba(0,0,0,0.85)",A(J,yt.map(gt=>[gt])),J.stroke(),J.fill();for(let gt of o)A(J,[[lt(gt)]]),J.fill();s&&(J.fillStyle="#000",A(J,[[s.yard]]),J.fill())}),P("#00ff00"),O(4,J=>{J.strokeStyle="rgba(255,255,255,0.35)";for(let gt of F)J.lineWidth=(gt.w+6)*p,X(J,gt.p),J.stroke();J.strokeStyle="rgba(255,255,255,0.4)",J.lineWidth=5*p,A(J,yt.map(gt=>[gt])),J.stroke(),s&&(J.fillStyle="rgba(255,255,255,0.55)",A(J,[[s.yard]]),J.fill());for(let gt of F)for(let it of[gt.p[0],gt.p[gt.p.length-1]]){let Mt=(gt.w+4)*p,Ut=J.createRadialGradient(v(it[0]),g(it[1]),0,v(it[0]),g(it[1]),Mt);Ut.addColorStop(0,"rgba(255,255,255,0.7)"),Ut.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=Ut,J.fillRect(v(it[0])-Mt,g(it[1])-Mt,2*Mt,2*Mt)}}),F.forEach((J,gt)=>ht(x,J,.8,gt*13+1,1)),O(2,J=>{J.strokeStyle="rgba(255,255,255,0.55)",J.lineWidth=1.5*p;for(let gt of yt){let[it,Mt]=to(gt),Ut=null;for(let It of F)for(let ne=1;ne<It.p.length;ne++){let[pe,ye]=It.p[ne-1],[re,Te]=It.p[ne],Re=re-pe,Ne=Te-ye,pt=Re*Re+Ne*Ne||1,le=ci(((it-pe)*Re+(Mt-ye)*Ne)/pt,0,1),Ot=pe+Re*le,qt=ye+Ne*le,he=Math.hypot(Ot-it,qt-Mt);he<30&&(!Ut||he<Ut.d)&&(Ut={d:he,px:Ot,py:qt})}if(!Ut)continue;let Yt=(it+Ut.px)/2+(jt(it)-.5)*2,ie=(Mt+Ut.py)/2+(jt(Mt)-.5)*2;J.beginPath(),J.moveTo(v(it),g(Mt)),J.quadraticCurveTo(v(Yt),g(ie),v(Ut.px),g(Ut.py)),J.stroke()}}),k.forEach((J,gt)=>ht(x,J,.2,gt*7+3,.75)),x.fillStyle="rgba(255,255,255,0.9)";for(let J of o)A(x,[[lt(J,.3)]]),x.fill();P("#ff0000");let dt=[];i.lines.forEach((J,gt)=>{let it=j(J.p),Mt=J.k==="trail"?.45:Math.min(J.w/2-.3,.9);if((J.k==="trail"?[-Mt,Mt]:[-Mt,Mt,(S()-.5)*2.4,(S()-.5)*1.6]).forEach((Yt,ie)=>{x.strokeStyle=`rgba(255,255,255,${(J.k==="trail"?.3:.5)*(ie<2?1:.6)})`,x.lineWidth=(ie<2?.45:.32)*p,ie>=2&&(x.setLineDash([(6+S()*14)*p,(1+S()*6)*p]),x.lineDashOffset=S()*50*p),X(x,E(it,Yt,ie<2?.22:.8,gt*7+ie)),x.stroke(),x.setLineDash([])}),J.k!=="trail")for(let Yt=0;Yt<it.length;Yt++){if(S()>.14)continue;let ie=it[Math.max(0,Yt-1)],It=it[Math.min(it.length-1,Yt+1)],ne=Math.hypot(It[0]-ie[0],It[1]-ie[1])||1;if(a(it[Yt][0],it[Yt][1])-(a(ie[0],ie[1])+a(It[0],It[1]))/2>.05&&S()<.6)continue;let ye=Math.atan2(It[1]-ie[1],It[0]-ie[0]),re=-(It[1]-ie[1])/ne,Te=(It[0]-ie[0])/ne,Re=S()<.6?S()<.5?-Mt:Mt:(S()-.5)*J.w*.8;dt.push([it[Yt][0]+re*Re,it[Yt][1]+Te*Re,.8+S()*2.8,.4+S()*.8,ye])}});for(let[J,gt,it,Mt,Ut]of dt){x.save(),x.translate(v(J),g(gt)),x.rotate(-Ut);let Yt=2+Math.floor(S()*4);for(let ie=0;ie<Yt;ie++){let It=(S()-.5)*it*1.6*p,ne=(S()-.5)*Mt*.9*p,pe=it*(.35+S()*.5)*p,ye=Mt*(.6+S()*.6)*p,re=x.createRadialGradient(It,ne,0,It,ne,pe);re.addColorStop(0,"rgba(255,255,255,1)"),re.addColorStop(.7,"rgba(255,255,255,0.9)"),re.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=re,x.save(),x.translate(It,ne),x.scale(1,ye/pe),x.translate(-It,-ne),x.beginPath(),x.arc(It,ne,pe,0,7),x.fill(),x.restore()}x.restore()}x.strokeStyle="rgba(255,255,255,0.35)",x.lineWidth=.25*p;for(let J of o)for(let gt=-J.b+.6;gt<J.b-.4;gt+=.7){let it=J.a-.5;X(x,[[J.c[0]-J.u[0]*it-J.u[1]*gt,J.c[1]-J.u[1]*it+J.u[0]*gt],[J.c[0]+J.u[0]*it-J.u[1]*gt,J.c[1]+J.u[1]*it+J.u[0]*gt]]),x.stroke()}O(4,J=>{J.strokeStyle="rgba(255,255,255,0.5)";for(let gt of W)J.lineWidth=(gt.w+6)*p,X(J,gt.p),J.stroke()}),x.strokeStyle="#fff";for(let J of W)x.lineWidth=(J.w+.6)*p,X(x,J.p),x.stroke();x.fillStyle="#fff",A(x,i.water),x.fill("evenodd"),A(x,i.pools),x.fill("evenodd"),P("#0000ff"),R.fillStyle="#fff",R.fillRect(0,0,U,U);{let gt=Math.ceil(U/3),it=as(gt),Mt=it.getContext("2d");Mt.fillStyle="#fff",Mt.fillRect(0,0,gt,gt),Mt.scale(1/3,1/3),Mt.strokeStyle="rgba(40,30,20,0.6)",Mt.fillStyle="rgba(40,30,20,0.85)",Mt.lineWidth=2.4*C,Mt.lineJoin="round",A(Mt,yt.map(Ut=>[Ut]),w,y),Mt.stroke(),Mt.fill(),R.drawImage(it,0,0,U,U)}for(let[J,gt,it]of zt){let Mt=Math.max(2,it*.55*C),Ut=R.createRadialGradient(w(J),y(gt),0,w(J),y(gt),Mt);Ut.addColorStop(0,"rgba(30,26,16,0.5)"),Ut.addColorStop(1,"rgba(30,26,16,0)"),R.fillStyle=Ut,R.fillRect(w(J)-Mt,y(gt)-Mt,2*Mt,2*Mt)}for(let[J,gt,it]of I){let Mt=Math.max(1.2,it*1.7*C),Ut=R.createRadialGradient(w(J),y(gt),0,w(J),y(gt),Mt);Ut.addColorStop(0,"rgba(30,22,14,0.6)"),Ut.addColorStop(1,"rgba(30,22,14,0)"),R.fillStyle=Ut,R.fillRect(w(J)-Mt,y(gt)-Mt,2*Mt,2*Mt)}St&&(St.needsUpdate=!0,Tt.needsUpdate=!0)}z({rings:h,trees:f,blots:u}),St=Xi(m,{repeat:!1,srgb:!1,aniso:4}),Tt=Xi(T,{repeat:!1,srgb:!1,aniso:4});let K=yt=>t[yt]?Xi(t[yt]):null,Rt={tMask:{value:St},tAO:{value:Tt},tNoise:{value:n},uHalf:{value:r},tRoad:{value:K("road")},tYard:{value:K("yard")},tGrass:{value:K("grass")},tMeadow:{value:K("meadow")},tRock:{value:K("stone")},uRoad:{value:new _e(11573888)},uYard:{value:new _e(8745056)},uSky:{value:new _e(13157564)},...c},q=Go(new Qe({roughness:.95,color:16777215}),Rt,{head:"uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow, tRock; uniform float uHalf, uWet, uRain, uTime; uniform vec3 uRoad, uYard, uSky; float gWet, gPud;"+Pd,map_fragment:`{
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
      float wet = m.b + (nS - 0.5) * 0.18 + uWet * 0.15;
      float rut = smoothstep(0.12, 0.42, wet) * (0.55 + 0.45 * smoothstep(0.3, 0.6, nM));
      col = mix(col, col * vec3(0.42, 0.34, 0.27), rut * 0.9);
      col *= 1.0 - uWet * rd * 0.35 - uWet * 0.12;
      gPud = smoothstep(mix(0.74, 0.5, uWet), mix(0.86, 0.66, uWet), m.b + (nM - 0.5) * 0.2 + uWet * rd * (nS - 0.4) * 0.5);
      col = mix(col, col * 0.18 + uSky * 0.07, gPud);
      gWet = max(rut * (0.5 + uWet * 0.4), max(gPud, uWet * 0.45));
      // Stone where the ground is steep: the cliffs. Bedded rock in uneven courses with dark
      // breaks under each bed, vertical clefts and rain streaks, scrub and scree on the ledges.
      float steep = smoothstep(0.75, 0.55, vWorldN.y);
      vec3 an = abs(vWorldN);
      float along = an.x > an.z ? w.y : w.x;
      vec2 rp = vec2(along, vWorld.y);
      float r1 = texture2D(tNoise, rp / vec2(23.0, 15.0)).r, r2 = texture2D(tNoise, rp / vec2(90.0, 50.0) + 0.3).g, r3 = texture2D(tNoise, rp / vec2(380.0, 210.0) + 0.6).b;
      vec3 rock = vec3(0.55 + 0.6 * (r1 * 0.35 + r2 * 0.4 + r3 * 0.25)) * mix(vec3(0.95, 0.97, 1.02), vec3(1.05, 0.98, 0.9), r3);
      rock *= mix(1.0, 0.6, smoothstep(0.55, 0.75, r1 * 0.6 + r2 * 0.5) * 0.7);
      float bedN = texture2D(tNoise, vec2(along / 900.0, 0.37)).r;
      float bed = vWorld.y / 9.0 + bedN * 4.0 + texture2D(tNoise, vec2(along / 210.0, 0.71)).g * 1.2;
      float bf = fract(bed), bid = floor(bed);
      float bh = fract(sin(bid * 91.7) * 4375.5);
      vec3 stoneC = mix(vec3(0.5, 0.47, 0.42), vec3(0.6, 0.52, 0.4), bh) * mix(0.8, 1.1, fract(bh * 7.3));
      rock *= stoneC * 0.85;
      rock *= mix(mix(0.62, 0.95, step(0.45, fract(bh * 13.1))), 1.0, smoothstep(0.0, 0.22, bf));                         // the dark break under each bed
      float cleft = texture2D(tNoise, vec2(along / 70.0, vWorld.y / 1100.0)).b;
      rock *= mix(1.0, 0.35, smoothstep(0.58, 0.72, cleft));                    // clefts
      float streak = texture2D(tNoise, vec2(along / 24.0, vWorld.y / 500.0 + 0.3)).r;
      rock *= mix(1.0, 0.7, smoothstep(0.5, 0.7, streak) * 0.8);                 // rain streaks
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
    }`},"ground"),N=l?4:2.5,st=Math.round(2*r/N),wt=140,Lt=10,at=[];for(let yt=0;yt<Lt;yt++)at.push(-r-wt+wt*yt/Lt);for(let yt=0;yt<=st;yt++)at.push(-r+2*r*yt/st);for(let yt=1;yt<=Lt;yt++)at.push(r+wt*yt/Lt);let xt=at.length,L=new Float32Array(xt*xt*3),Ht=[];for(let yt=0;yt<xt;yt++)for(let zt=0;zt<xt;zt++){let I=(yt*xt+zt)*3,S=at[zt],dt=-at[yt];L[I]=S,L[I+1]=a(S,dt),L[I+2]=-dt}for(let yt=0;yt<xt-1;yt++)for(let zt=0;zt<xt-1;zt++){let I=yt*xt+zt,S=I+xt;Ht.push(I,S,I+1,I+1,S,S+1)}let At=new Ve;At.setAttribute("position",new nn(L,3)),At.setIndex(xt*xt>65535?new Fr(Ht,1):new Nr(Ht,1)),At.computeVertexNormals(),At.computeBoundingSphere(),At.computeBoundingBox();let Wt=new Fe(At,q);Wt.receiveShadow=!0;let Gt=null;if(W.length||i.water.length||i.pools.length){let yt=new vl,zt=[1,1,1];for(let S of W){let dt=j(S.p,3),J=S.w*.45,gt=dt.map(([Mt,Ut])=>a(Mt,Ut)),it=gt.map((Mt,Ut)=>{let Yt=1e9;for(let ie=Math.max(0,Ut-4);ie<=Math.min(gt.length-1,Ut+4);ie++)Yt=Math.min(Yt,gt[ie]);return Yt+.35});for(let Mt=0;Mt<dt.length-1;Mt++){let[Ut,Yt]=dt[Mt],[ie,It]=dt[Mt+1],ne=Math.hypot(ie-Ut,It-Yt)||1,pe=-(It-Yt)/ne,ye=(ie-Ut)/ne;if(gt[Mt]<-40||gt[Mt+1]<-40)continue;let re=J*(.85+.3*jt(Mt+Ut)),Te=J*(.85+.3*jt(Mt+1+ie)),Re=it[Mt],Ne=it[Mt+1];yt.quad(Kt(Ut-pe*re,Yt-ye*re,Re),Kt(Ut+pe*re,Yt+ye*re,Re),Kt(ie+pe*Te,It+ye*Te,Ne),Kt(ie-pe*Te,It-ye*Te,Ne),[0,1,0],[0,0],[1,0],[1,1],[0,1],zt);for(let pt=0;pt<6;pt++){let le=pt/6*Math.PI*2,Ot=(pt+1)/6*Math.PI*2;yt.tri(Kt(ie,It,Ne),Kt(ie+Math.cos(le)*Te,It+Math.sin(le)*Te,Ne),Kt(ie+Math.cos(Ot)*Te,It+Math.sin(Ot)*Te,Ne),[0,1,0],[0,0],[0,0],[0,0],zt)}}}for(let S of[...i.water,...i.pools]){let dt=1e9;for(let[Ut,Yt]of S[0]){let ie=a(Ut,Yt);ie>-40&&(dt=Math.min(dt,ie))}if(dt>1e8)continue;let J=new gi(S[0].map(([Ut,Yt])=>new Xt(Ut,Yt))),gt=new os(J),it=gt.getAttribute("position"),Mt=gt.getIndex();for(let Ut=0;Ut<Mt.count;Ut+=3){let Yt=[0,1,2].map(ie=>{let It=Mt.getX(Ut+ie);return Kt(it.getX(It),it.getY(It),dt-.15)});yt.tri(Yt[0],Yt[1],Yt[2],[0,1,0],[0,0],[0,0],[0,0],zt)}}let I=Go(new Qe({color:1844768,roughness:.04,metalness:0,envMapIntensity:1.7}),c,{head:"uniform float uTime, uRain;",normal_fragment_maps:"{ vec2 w = vWorld.xz; vec2 rip = vec2(sin(w.x * 1.7 + w.y * 0.6 + uTime * 1.9) + sin(w.x * 4.1 - uTime * 2.7), cos(w.y * 1.9 - w.x * 0.4 + uTime * 1.6) + cos(w.y * 4.7 + uTime * 3.1)) * (0.03 + uRain * 0.06); normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz); }"},"water");Gt=new Fe(yt.geometry(),I),Gt.receiveShadow=!0}return{mesh:Wt,water:Gt,repaint:z,material:q}}var ru="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",yl=class{constructor(t,{samples:e=4,rays:n=!0}={}){this.renderer=t,this.rays=n,this.target=new gn(4,4,{type:Bn,samples:e,depthBuffer:!0}),this.small=[0,1].map(()=>new gn(4,4,{type:Bn,depthBuffer:!1})),this.quad=new Fe(new Xn(2,2)),this.quad.frustumCulled=!1,this.flat=new Ss,this.flat.add(this.quad),this.cam=new Gi(-1,1,1,-1,0,1),this.sunUV=new Xt(.2,1.4),this.bright=new rn({uniforms:{tScene:{value:null}},vertexShader:ru,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.3, 1.2, l) * (0.35 + 0.65 * vUv.y) + c * smoothstep(1.6, 4.0, l), 1.0); }`}),this.smear=new rn({uniforms:{tSrc:{value:null},uSun:{value:this.sunUV},uAspect:{value:1}},vertexShader:ru,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = (uSun - vUv); float L = length(d * vec2(uAspect, 1.0)); d *= min(1.0, 0.55 / max(L, 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 24; i++) { s += texture2D(tSrc, p).rgb * w; tot += w; w *= 0.93; p += d / 24.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`}),this.final=new rn({uniforms:{tScene:{value:null},tRays:{value:null},uRays:{value:n?1:0},uSun:{value:this.sunUV},uAspect:{value:1},uExposure:{value:1.45},uTop:{value:1},uGrain:{value:.012},uHaze:{value:new _e(1,.78,.5)},uRaysK:{value:1},uRain:{value:0},uTime:{value:0},uNight:{value:0},uDim:{value:0},tBright:{value:null},uPx:{value:new Xt(1,1)}},vertexShader:ru,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene, tRays, tBright; uniform float uRays, uAspect, uExposure, uTop, uGrain, uRaysK, uRain, uTime, uNight, uDim; uniform vec2 uSun, uPx; uniform vec3 uHaze; varying vec2 vUv;
        vec3 aces(vec3 v){ v *= 0.6; return clamp((v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14), 0.0, 1.0); }
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
        void main(){
          vec3 c = texture2D(tScene, vUv).rgb * uExposure;
          vec2 d = (vUv - uSun) * vec2(uAspect, 1.0);
          float toward = exp(-length(d) * 1.1);
          // Warm air between us and the far ground, thickest toward the sun.
          vec3 haze = uHaze;
          c += haze * (0.01 + 0.07 * toward) * smoothstep(0.3, 1.0, vUv.y) * uTop;
          // The side of the frame toward the sun glows, as a lens does looking into low light.
          vec2 sd = normalize((uSun - 0.5) * vec2(uAspect, 1.0) + 1e-4);
          float side = clamp(dot((vUv - 0.5) * vec2(uAspect, 1.0), sd) * 1.4 + 0.15, 0.0, 1.0);
          // Shafts: the glow broken into rays fanning from the sun, through the haze.
          float ang = atan(d.y, d.x);
          float streak = 0.55 + 0.45 * sin(ang * 61.0 + sin(ang * 17.0) * 2.3) * sin(ang * 23.0 + 1.7);
          c += haze * side * side * 0.11 * uTop * uRaysK * mix(1.0, streak * 1.5, 0.7);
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
          c = pow(c, vec3(1.04)) * mix(vec3(0.84, 0.92, 1.12), warm, smoothstep(0.1, 0.5, l)) + vec3(0.012, 0.013, 0.018) * (1.0 - l);
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.45);
          // Lens: corners fall away, fine grain.
          vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0) / max(uAspect, 1.0);
          c *= mix(0.62, 1.0, smoothstep(0.9, 0.25, length(q)));
          c += (h(vUv * 911.7) - 0.5) * uGrain;
          c = mix(c, c * 0.55, uDim);
          gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
        }`})}setSize(t,e){this.target.setSize(t,e);for(let n of this.small)n.setSize(Math.max(4,Math.round(t/4)),Math.max(4,Math.round(e/4)));this.final.uniforms.uAspect.value=this.smear.uniforms.uAspect.value=t/e,this.final.uniforms.uPx.value.set(4/t,4/e)}aim(t,e){let n=t.position.clone().addScaledVector(e,5e3).project(t),s=t.getWorldDirection(new ct).dot(e)<-.2;this.sunUV.set(n.x*.5+.5,n.y*.5+.5),(s||!isFinite(n.x))&&this.sunUV.set(.5,3),this.final.uniforms.uTop.value=td.clamp((t.getWorldDirection(new ct).y+.98)*6,0,1)}mood({exposure:t,haze:e,rays:n,rain:s,night:r}){let o=this.final.uniforms;o.uExposure.value=t,o.uHaze.value.copy(e),o.uRaysK.value=n,o.uRain.value=s,o.uNight.value=r}render(t,e,n=0){let s=this.renderer;this.final.uniforms.uTime.value=n,s.setRenderTarget(this.target),s.render(t,e),this.quad.material=this.bright,this.bright.uniforms.tScene.value=this.target.texture,s.setRenderTarget(this.small[0]),s.render(this.flat,this.cam),this.rays&&(this.quad.material=this.smear,this.smear.uniforms.tSrc.value=this.small[0].texture,s.setRenderTarget(this.small[1]),s.render(this.flat,this.cam)),this.quad.material=this.final,this.final.uniforms.tScene.value=this.target.texture,this.final.uniforms.tRays.value=this.small[1].texture,this.final.uniforms.tBright.value=this.small[0].texture,s.setRenderTarget(null),s.render(this.flat,this.cam)}dispose(){this.target.dispose();for(let t of this.small)t.dispose();this.quad.geometry.dispose();for(let t of[this.bright,this.smear,this.final])t.dispose()}};var Iy=12,Py=32,Ud=new TextDecoder,Dy=0,Ly=1,Ld=2,Uy=5,_l=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,Ny(s,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?Iy:Py)?Ud.decode(this.buf.subarray(e,t)):Fy(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd(),s=this.buf,r=this.pos;for(;r<n;){let o=s[r];if(o<128){t.push(o),r++;continue}let a=s[r+1];if(a<128){t.push(o&127|a<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Ld?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===Dy)for(;this.buf[this.pos++]>127;);else if(e===Ld)this.pos=this.readVarint()+this.pos;else if(e===Uy)this.pos+=4;else if(e===Ly)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function Ny(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return eo(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function eo(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function Fy(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){let o=i[s+1]^128,a=i[s+2]^128;if(r>=194&&r<224&&o<64&&s+1<e)r=(r&31)<<6|o,s++;else if((r&240)===224&&o<64&&a<64&&s+2<e&&(r=(r&15)<<12|o<<6|a)>=2048&&(r<55296||r>57343))s+=2;else return Ud.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}function Di(i,t){this.x=i,this.y=t}Di.prototype={clone(){return new Di(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Di};Di.convert=function(i){if(i instanceof Di)return i;if(Array.isArray(i))return new Di(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Di(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var Ml=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Di(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Di(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let f=t.readVarint();if(n=f&7,s=f>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(u){return[(u.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(u.y+o)*2/s)*Math.PI))-90]}function c(u){return u.map(l)}let h;if(this.type===1){let u=[];for(let p of a)u.push(p[0]);let d=c(u);h=u.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let u=a.map(c);h=u.length===1?{type:"LineString",coordinates:u[0]}:{type:"MultiLineString",coordinates:u}}else if(this.type===3){let u=By(a),d=[];for(let p of u)d.push(p.map(c));h=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let f={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(f.id=this.id),f}};Ml.types=["Unknown","Point","LineString","Polygon"];function By(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=Oy(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function Oy(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var ou=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(ky(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new Ml(this._pbf,e,this.extent,this._keys,this._values)}};function ky(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var bl=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new ou(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var zy="https://tiles.openfreemap.org/planet",Bd="\xA9 OpenStreetMap contributors \xB7 OpenMapTiles \xB7 OpenFreeMap",wl=14,no=6371e3,vi=Math.PI/180,au=["building","transportation","water","waterway","landcover","landuse","park"],Nd=i=>(i+180)/360*2**wl,Fd=i=>(1-Math.log(Math.tan(i*vi)+1/Math.cos(i*vi))/Math.PI)/2*2**wl;function Hy(i,t,e){let n=e/no/vi,s=e/(no*Math.cos(t*vi))/vi,r=Math.floor(Nd(i-s)),o=Math.floor(Nd(i+s)),a=Math.floor(Fd(t+n)),l=Math.floor(Fd(t-n)),c=[];for(let h=r;h<=o;h++)for(let f=a;f<=l;f++)c.push({z:wl,x:h,y:f});return c}function Vy(i,t,e){let n=i;for(let[s,r,o]of[[0,t,!1],[0,e,!0],[1,t,!1],[1,e,!0]]){let a=[],l=c=>o?c[s]<=r:c[s]>=r;for(let c=0;c<n.length;c++){let h=n[c],f=n[(c+1)%n.length],u=l(h),d=l(f);if(u&&a.push(h),u!==d){let p=(r-h[s])/(f[s]-h[s]);a.push([h[0]+(f[0]-h[0])*p,h[1]+(f[1]-h[1])*p])}}if(n=a,n.length<3)return[]}return n}function Sl(i,t,e,n,s){let r=[],o=null;for(let a=0;a<i.length-1;a++){let l=i[a],c=i[a+1],h=c[0]-l[0],f=c[1]-l[1],u=0,d=1,p=!0;for(let[m,b]of[[-h,l[0]-t],[h,n-l[0]],[-f,l[1]-e],[f,s-l[1]]])if(m===0)b<0&&(p=!1);else{let M=b/m;m<0?M>d?p=!1:M>u&&(u=M):M<u?p=!1:M<d&&(d=M)}if(!p||u>=d){o=null;continue}let v=[l[0]+h*u,l[1]+f*u],g=[l[0]+h*d,l[1]+f*d];o&&u===0?o.push(g):(o=[v,g],r.push(o)),d<1&&(o=null)}return r}var Gy=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2};function Wy(i,{x:t,y:e},n,s=[0,0]){let r=new bl(new _l(new Uint8Array(i))),o=no*vi*Math.cos(n.lat*vi),a=no*vi,l=2**wl,c={};for(let h of au){let f=r.layers[h],u=c[h]=[];if(!f)continue;let d=f.extent,p=([v,g])=>{let m=(t+v/d)/l*360-180,b=Math.atan(Math.sinh(Math.PI*(1-2*(e+g/d)/l)))/vi;return[(m-n.lng)*o-s[0],(b-n.lat)*a-s[1]]};for(let v=0;v<f.length;v++){let g=f.feature(v),m=g.loadGeometry().map(b=>b.map(M=>[M.x,M.y]));if(g.type===2)for(let b of m)for(let M of Sl(b,0,0,d,d))u.push({line:M.map(p),props:g.properties});else if(g.type===3){let b=0,M=null;for(let x of m){x.length>1&&x[0][0]===x[x.length-1][0]&&x[0][1]===x[x.length-1][1]&&x.pop();let U=Gy(x);b||(b=Math.sign(U));let C=Vy(x,0,d).map(p);Math.sign(U)===b?(M=C.length?[C]:null,M&&u.push({poly:M,props:g.properties})):M&&C.length&&M.push(C)}}}}return c}async function lu(i,t,e=fetch,n=[0,0]){let s={lat:i.lat+n[1]/no/vi,lng:i.lng+n[0]/(no*Math.cos(i.lat*vi))/vi},o=(await(await e(zy)).json()).tiles[0],a=Hy(s.lng,s.lat,t),l=await Promise.all(a.map(async h=>{let f=await e(o.replace("{z}",h.z).replace("{x}",h.x).replace("{y}",h.y));if(f.status===204||f.status===404)return null;if(!f.ok)throw new Error(`map data: ${f.status}`);return Wy(await f.arrayBuffer(),h,i,n)})),c=Object.fromEntries(au.map(h=>[h,[]]));for(let h of l)if(h)for(let f of au)c[f].push(...h[f]);return c}var pn=(i,t=2)=>Math.round(i*10**t)/10**t,Xy=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},Wo=i=>{let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i)r<t&&(t=r),r>n&&(n=r),o<e&&(e=o),o>s&&(s=o);return[t,e,n,s]};function qy(i){let t=[];for(let e=0;e<i.length;e++){let n=t.length?t[t.length-1]:i[(e+i.length-1)%i.length],s=i[e],r=i[(e+1)%i.length];Math.hypot(s[0]-n[0],s[1]-n[1])<.12||In(s[0],s[1],n[0],n[1],r[0],r[1])<.12&&(s[0]-n[0])*(r[0]-s[0])+(s[1]-n[1])*(r[1]-s[1])>0||t.push(s)}return t}var Yy={motorway:["main",16],trunk:["main",14],primary:["main",13],secondary:["main",10],tertiary:["main",8.5],minor:["road",6.5],busway:["road",6.5],raceway:["road",6.5],service:["road",3.8],track:["trail",2.6],path:["trail",1.7]};function cu(i,t=400,{canopy:e=null}={}){let n=Ye(7),s=(y,A=0)=>y[2]>-t-A&&y[0]<t+A&&y[3]>-t-A&&y[1]<t+A,r=y=>y.map(([A,X])=>[pn(A),pn(X)]),o=[];for(let y of i.transportation){if(!y.line||y.props.brunnel==="tunnel")continue;let A=Yy[y.props.class];if(!A)continue;let[X,O]=A;y.props.class==="path"&&y.props.subclass==="pedestrian"&&(O=3),y.props.class==="path"&&y.props.subclass==="cycleway"&&(O=2.2);for(let P of Sl(y.line,-t,-t,t,t)){let F=0;for(let k=1;k<P.length;k++)F+=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]);F>4&&o.push({k:X,w:O,p:r(P)})}}let a=[],l=[],c=[];for(let y of i.water)!y.poly||y.props.brunnel==="tunnel"||!s(Wo(y.poly[0]))||(y.props.class==="swimming_pool"?l:a).push(y.poly.map(r));for(let y of i.waterway)if(!(!y.line||y.props.brunnel==="tunnel"))for(let A of Sl(y.line,-t,-t,t,t))c.push({w:y.props.class==="river"?6.4:4.4,p:r(A)});let h=[];for(let y of i.building){if(!y.poly||y.props.hide_3d)continue;let A=qy(y.poly[0]),X=Math.abs(Xy(A));if(A.length<3||X<6)continue;let O=Wo(A);if(!s([(O[0]+O[2])/2,(O[1]+O[3])/2,(O[0]+O[2])/2,(O[1]+O[3])/2]))continue;let P=+y.props.render_height;h.push({ring:A,A:X,b:O,h:P&&P!==5?P:0})}let f=h.map((y,A)=>A),u=y=>{for(;f[y]!==y;)f[y]=f[f[y]],y=f[y];return y};{let A=new Map;h.forEach((O,P)=>{for(let F=Math.floor((O.b[0]-1)/40);F<=Math.floor((O.b[2]+1)/40);F++)for(let k=Math.floor((O.b[1]-1)/40);k<=Math.floor((O.b[3]+1)/40);k++){let W=F*100003+k;A.has(W)||A.set(W,[]),A.get(W).push(P)}});let X=(O,P)=>{if(O.b[0]>P.b[2]+.45||P.b[0]>O.b[2]+.45||O.b[1]>P.b[3]+.45||P.b[1]>O.b[3]+.45)return!1;for(let[F,k]of[[O.ring,P.ring],[P.ring,O.ring]])for(let[W,E]of F)for(let j=0;j<k.length;j++){let ht=k[j],lt=k[(j+1)%k.length];if(In(W,E,ht[0],ht[1],lt[0],lt[1])<.45)return!0}return!1};for(let O of A.values())for(let P=0;P<O.length;P++)for(let F=P+1;F<O.length;F++){let k=u(O[P]),W=u(O[F]);k!==W&&X(h[O[P]],h[O[F]])&&(f[Math.max(k,W)]=Math.min(k,W))}}let d=new Map;h.forEach((y,A)=>{let X=u(A);d.has(X)||d.set(X,[]),d.get(X).push(y)});let p=[],v=[],g=[],m=0;for(let y of d.values()){let A=y.map(lt=>lt.h).filter(Boolean).sort((lt,St)=>lt-St),X=y.reduce((lt,St)=>lt+St.A,0),O=y.every(lt=>lt.A<28),P=X>900||A.length&&A[A.length>>1]>13,F=Math.max(2.4,A.length?A[A.length>>1]:O?2.6:P?9.5:6.4+n()*1.6),k=n(),W=P?null:Wi(y.flatMap(lt=>lt.ring),X),E=!!W&&W.fill>.72&&W.b<9,j=0,ht=0;E&&(j=Math.min(4.2,Math.max(1.2,W.b*.62)),ht=Math.max(2.2,F-j*.55)),y.forEach((lt,St)=>{let Tt=E||P?null:Wi(lt.ring,lt.A),z=!!Tt&&Tt.fill>.7&&Tt.b<9,K=E?ht:F,Rt=m*64+St%64;if(E){let N=1e9,st=-1e9;for(let[wt,Lt]of lt.ring){let at=(wt-W.c[0])*W.u[0]+(Lt-W.c[1])*W.u[1];at<N&&(N=at),at>st&&(st=at)}if(N=Math.max(-W.a,N),st=Math.min(W.a,st),st-N>1){let wt=(N+st)/2;K=ht+(n()-.5)*1.1;let Lt=n()<.8?k:n();v.push({c:[pn(W.c[0]+W.u[0]*wt),pn(W.c[1]+W.u[1]*wt)],u:W.u,a:pn((st-N)/2),b:W.b,h:pn(K),r:pn(j*(.9+n()*.25)),t:pn(Lt,3),g:Rt,row:1})}}if(z){let N=Math.min(4.2,Math.max(1,Tt.b*.62));K=Math.max(2.2,F-N*.55),v.push({c:Tt.c,u:Tt.u,a:Tt.a,b:Tt.b,h:pn(K),r:pn(N),t:pn(k,3),g:Rt})}let q=r([...lt.ring,lt.ring[0]]);p.push({p:q,h:pn(K),t:pn((k+n()*.25)%1,3),s:O?1:0,g:Rt}),!E&&!z&&g.push({p:q,h:pn(K),t:pn(k,3),g:m})}),m++}let b=[],M=[];for(let y of i.landcover)!y.poly||!s(Wo(y.poly[0]))||(y.props.class==="wood"?b.push(y.poly.map(r)):y.props.class==="grass"&&M.push({k:"lawn",p:y.poly.map(r)}));for(let y of i.landuse){if(!y.poly||!s(Wo(y.poly[0])))continue;let A=y.props.class==="pitch"||y.props.class==="stadium"?"pitch":y.props.class==="playground"?"play":y.props.class==="cemetery"?"lawn":null;A&&M.push({k:A,p:y.poly.map(r)})}for(let y of i.park)y.poly&&s(Wo(y.poly[0]))&&M.push({k:"lawn",p:y.poly.map(r)});let x=new kn(t),U=new kn(t),C=new kn(t);for(let y of o)x.stroke(y.p,y.w/2+(y.k==="trail"?.6:2));for(let y of p)x.fill([y.p]),x.stroke(y.p,3.2),C.stroke(y.p,18);for(let y of a)x.fill(y),x.stroke(y[0],.8,!0);for(let y of c)x.stroke(y.p,y.w/2+.8);for(let y of l)x.fill(y);for(let y of M)y.k!=="lawn"&&x.fill(y.p);for(let y of b)U.fill(y);let T=[],R=6.5,w=Math.floor(2*t/R);for(let y=0;y<w;y++)for(let A=0;A<w;A++){let X=-t+(y+.5+(n()-.5)*.9)*R,O=-t+(A+.5+(n()-.5)*.9)*R,P=n(),F=n();if(x.at(X,O))continue;let k=U.at(X,O);e?e(X,O)&&P<.9&&T.push([pn(X,1),pn(O,1),pn((k?5.5:4.5)+F*4.5,1),k?0:1]):k?P<.86&&T.push([pn(X,1),pn(O,1),pn(5.5+F*4.5,1),0]):P<(C.at(X,O)?.17:.06)&&T.push([pn(X,1),pn(O,1),pn(4+F*3.5,1),1])}return{half:t,walls:p,roofs:v,flats:g,lines:o,water:a,waterLines:c,pools:l,wood:b,lawns:M,trees:T}}var $y="https://nominatim.openstreetmap.org/search",zd="Search \xA9 OpenStreetMap contributors (Nominatim)",Zy="https://s3.amazonaws.com/elevation-tiles-prod/terrarium",Od=6371e3,Xo=Math.PI/180;function Jy(i){let t=String(i).trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(!t)return null;let e=+t[1],n=+t[2];return Math.abs(e)<=85&&Math.abs(n)<=180?{lat:e,lng:n,name:`${e.toFixed(4)}, ${n.toFixed(4)}`}:null}var kd=0;async function Hd(i,t=fetch){let e=Jy(i);if(e)return e;let n=kd+1100-Date.now();n>0&&await new Promise(l=>setTimeout(l,n)),kd=Date.now();let s=`${$y}?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,r=await t(s,{headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`search: ${r.status}`);let o=await r.json();if(!o.length)return null;let a=o.find(l=>l.category==="place")||o.find(l=>l.category!=="boundary")||o[0];return{lat:+a.lat,lng:+a.lon,name:Ky(a.display_name||i)}}var Ky=i=>i.split(",").slice(0,3).map(t=>t.trim()).join(", ");async function Vd(i,t,e=fetch,n=8){let o=Od*Xo*Math.cos(i.lat*Xo),a=Od*Xo,l=F=>(F+180)/360*8388608,c=F=>(1-Math.log(Math.tan(F*Xo)+1/Math.cos(F*Xo))/Math.PI)/2*8388608,h=l(i.lng-t/o),f=l(i.lng+t/o),u=c(i.lat+t/a),d=c(i.lat-t/a),p=Math.floor(h/256),v=Math.floor(f/256),g=Math.floor(u/256),m=Math.floor(d/256),b=(v-p+1)*256,M=(m-g+1)*256,U=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(b,M):Object.assign(document.createElement("canvas"),{width:b,height:M})).getContext("2d",{willReadFrequently:!0}),C=[];for(let F=p;F<=v;F++)for(let k=g;k<=m;k++)C.push((async()=>{let W=await e(`${Zy}/15/${F}/${k}.png`,{mode:"cors"});if(!W.ok)throw new Error(`heights: ${W.status}`);let E=await createImageBitmap(await W.blob());U.drawImage(E,(F-p)*256,(k-g)*256)})());try{await Promise.all(C)}catch{return null}let T;try{T=U.getImageData(0,0,b,M).data}catch{return null}let R=(F,k)=>{let W=(Math.min(M-1,Math.max(0,k))*b+Math.min(b-1,Math.max(0,F)))*4;return T[W]*256+T[W+1]+T[W+2]/256-32768},w=Math.floor(2*t/n)+1,y=new Array(w*w);for(let F=0;F<w;F++)for(let k=0;k<w;k++){let W=-t+k*n,E=-t+F*n,j=l(i.lng+W/o)-p*256,ht=c(i.lat+E/a)-g*256,lt=Math.floor(j),St=Math.floor(ht),Tt=j-lt,z=ht-St;y[F*w+k]=(R(lt,St)*(1-Tt)+R(lt+1,St)*Tt)*(1-z)+(R(lt,St+1)*(1-Tt)+R(lt+1,St+1)*Tt)*z}let A=y.filter(F=>F>-100);if(!A.length)return null;let X=Math.min(...A);for(let F=0;F<y.length;F++)y[F]<X&&(y[F]=X);let O=X,P=.1;return{n:w,step:n,min:Math.round(O*10)/10,q:P,d:y.map(F=>Math.round((F-O)/P))}}var pu=400,jy=230,mu=i=>i!=="waste",Yo={high:{ground:4096,shadow:4096,ratio:2,bloom:!0,trees:"near",rays:!0},mid:{ground:2048,shadow:2048,ratio:1.5,bloom:!0,trees:1,rays:!0},low:{ground:2048,shadow:2048,ratio:1.25,bloom:!1,trees:1,rays:!1}},Qy=[{dist:150,pitch:62,ahead:16},{dist:330,pitch:52,ahead:40}],gu=38,Rl=i=>{try{window.webkit.messageHandlers.layr.postMessage(i)}catch{(window.__said||=[]).push(i)}},qo=i=>i*Math.PI/180,Is=(i,t=1)=>new _e(i).multiplyScalar(t),Mn,Ui,Al,ti,_i,er,El,Cs=null,Un=null,_n=null,xu=[0,0],vu=!1,yu=!1,tr=null,Gd="",nr=0,_u=!1,Ge={x:0,y:0,h:0,dist:150,pitch:62,ahead:16,top:0,set:!1},ei={pins:new Map,rings:new Map,lines:new Map},io=new Map,Mi,yi,Li;function $d(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,El.ratio);if(Mn.setPixelRatio(e),Mn.setSize(i,t),Ui&&(Ui.setPixelRatio(e),Ui.setSize(i,t)),Cs){let n=Mn.getDrawingBufferSize(new Xt);Cs.setSize(n.x,n.y)}_i.aspect=i/t,_i.updateProjectionMatrix(),nr=performance.now()+500}function Mu(i){er=i,El=Yo[i],Ui=null,Cs&&(Cs.dispose(),Cs=null),Un&&mu(Un.theme)?Cs=new yl(Mn,{samples:i==="low"?0:2,rays:El.rays}):El.bloom&&(Ui=new fl(Mn,new gn(4,4,{type:Bn,samples:4})),Ui.addPass(new dl(ti,_i)),Al=new Yr(new Xt(256,256),_n?_n.theme.bloom:.5,.7,.9),Ui.addPass(Al),Ui.addPass(new pl),Ui.addPass(new qr({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.9, 0.3, length(d * vec2(0.9, 1.0)));
          c.rgb *= mix(0.8, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.02; gl_FragColor = c; }`}))),$d(),Rl({t:"tier",tier:i})}function t_(){Mn||(Mn=new Ha({canvas:document.getElementById("world"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__keep}),Mn.info.autoReset=!1,Mn.shadowMap.enabled=!0,Mn.shadowMap.type=Lh,Mn.shadowMap.autoUpdate=!1,Mn.toneMapping=Vr,ti=new Ss,_i=new Wn(gu,1,2,6e3),Mi=new an,ti.add(Mi),Mn.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),Zd("The graphics were taken away.")}),addEventListener("resize",$d),requestAnimationFrame(ep))}function Zd(i){yu||(yu=!0,Rl({t:"failed",why:String(i)}))}var e_=["ash","mud","cracked","asphalt","stained","rust"],Wd=null,Xd=null,Jd=!1;function n_(){let i={};return Promise.all(e_.map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{i[t]=n,e()},n.onerror=()=>e(),n.src=`${t}.jpg`}))).then(()=>i)}function i_(i,t){let n=Math.PI/180,s={lat:i.lat+t[1]/6371e3/n,lng:i.lng+t[0]/(6371e3*Math.cos(i.lat*n))/n};return Vd(s,pu).catch(()=>null)}async function hu(i){vu=!0;let t=performance.now();try{let e=Un.scene;if(!e){let[o,a]=await Promise.all([lu(Un.origin,pu,fetch,i),mu(Un.theme)?i_(Un.origin,i):null]);e=cu(o,pu),a&&(e.height=a)}let n=mu(Un.theme);n?Xd||=await Id():Wd||=await n_();let s=performance.now(),r=null;for(let o of Object.keys(Yo).slice(Object.keys(Yo).indexOf(er)))try{let a=Yo[o];if(n){let l=Dd(e,{art:Xd,tier:"phone",groundSize:a.ground,shadowSize:a.shadow,sunAzimuth:235,centre:[0,0]});r={root:l.root,fog:l.fog,town:l,theme:{fog:xi.fog,exposure:1,bloom:0}}}else r=vd(e,"apocalypse",{groundSize:a.ground,shadowSize:a.shadow,treeDetail:a.trees,chunk:130,art:Wd});o!==er&&Mu(o);break}catch(a){if(o==="low")throw a}if(_n&&(ti.remove(_n.root),Ho(_n.root)),_n=r,xu=i,_n.root.position.set(i[0],0,-i[1]),ti.add(_n.root),ti.fog=_n.fog,ti.background=new _e(_n.theme.fog),Mn.toneMappingExposure=_n.theme.exposure,Mn.toneMapping=n?pi:Vr,n){let o=new Or(Mn);ti.environment&&ti.environment.dispose(),ti.environment=o.fromEquirectangular(_n.town.sky).texture,ti.environmentIntensity=xi.envPower,o.dispose(),_n.town.trees.bake(Mn)}else ti.environment=null;Al&&(Al.strength=_n.theme.bloom),Mn.shadowMap.needsUpdate=!0,nr=performance.now()+1500,Rl({t:"ready",fetch:Math.round(s-t),build:Math.round(performance.now()-s),houses:e.walls.length,trees:e.trees.length,tier:er,credit:`${Bd} \xB7 Heights: Mapzen / USGS${Jd?` \xB7 ${zd}`:""}`})}catch(e){_n||Zd(e&&e.message?e.message:e)}vu=!1}function Kd(){let i=document.createElement("canvas");i.width=4,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,128,0,0);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.12,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,4,128);let n=new Kn(i);return n.colorSpace=fn,n}var jd;function Qd(i,t,e,n,s=1){let r=[],o=[],a=[],l=n?i.length:i.length-1;for(let h=0;h<l;h++){let f=i[h],u=i[(h+1)%i.length],d=r.length/3;r.push(f[0],0,-f[1],u[0],0,-u[1],u[0],t,-u[1],f[0],t,-f[1]),o.push(0,0,1,0,1,1,0,1),a.push(d,d+1,d+2,d,d+2,d+3)}let c=new Ve;return c.setAttribute("position",new Ee(r,3)),c.setAttribute("uv",new Ee(o,2)),c.setIndex(a),new Fe(c,new En({map:jd||=Kd(),color:Is(e,1.6*s),transparent:!0,blending:_s,side:en,depthWrite:!1,toneMapped:!1,fog:!1}))}function Tl(i,t,e,n,s=1){let r=[],o=[],a=n?i.length:i.length-1;for(let h=0;h<a;h++){let f=i[h],u=i[(h+1)%i.length],d=Math.hypot(u[0]-f[0],u[1]-f[1])||1,p=-(u[1]-f[1])/d*t/2,v=(u[0]-f[0])/d*t/2,g=r.length/3;r.push(f[0]-p,0,-(f[1]-v),f[0]+p,0,-(f[1]+v),u[0]+p,0,-(u[1]+v),u[0]-p,0,-(u[1]-v)),o.push(g,g+1,g+2,g,g+2,g+3)}let l=new Ve;l.setAttribute("position",new Ee(r,3)),l.setIndex(o);let c=new Fe(l,new En({color:Is(e,1.5),transparent:!0,opacity:s,side:en,depthWrite:!1,toneMapped:!1}));return c.position.y=.3,c}function s_(){Li&&(Mi.remove(Li),Ho(Li)),Li=new an;let i=Un.field;if(i&&i.boundary&&i.boundary.length>2){(i.lands||[]).forEach((e,n)=>{let s=new gi(e.map(([a,l])=>new Xt(a,l))),r=new os(s);r.rotateX(-Math.PI/2);let o=new Fe(r,new En({color:Is(i.colors[n]??16777215,.7),transparent:!0,opacity:.045,depthWrite:!1}));o.position.y=.14,Li.add(o,Tl(e,.45,i.colors[n]??16777215,!0,.4))});let t=Tl(i.boundary,4,i.edge??15779434,!0);Li.userData.wide=t,Li.add(Qd(i.boundary,9,i.edge??15779434,!0),Tl(i.boundary,.7,i.edge??15779434,!0),t)}Mi.add(Li)}function r_(){let i=new an,t=new gi;t.moveTo(0,1.25),t.lineTo(.85,-.9),t.lineTo(0,-.42),t.lineTo(-.85,-.9),t.closePath();let e=new Fe(new ja(t,{depth:.28,bevelEnabled:!1}),new En({color:16777215,toneMapped:!1,transparent:!0}));e.rotation.x=-Math.PI/2,e.position.y=1.4;let n=new Fe(new Zs(2.05,2.3,64),new En({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:en}));n.rotation.x=-Math.PI/2,n.position.y=.35;let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,0.55)"),o.addColorStop(.5,"rgba(255,255,255,0.16)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new Fe(new Es(5,48),new En({map:new Kn(s),transparent:!0,depthWrite:!1,toneMapped:!1,blending:_s}));return a.rotation.x=-Math.PI/2,a.position.y=.3,i.add(a,n,e),i.userData={arrow:e,halo:n,pool:a},i.visible=!1,i}function o_(i,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),s="#"+new _e(i).getHexString();if(t==="ping"){let o=n.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,s),o.addColorStop(.25,s),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,96,96)}else n.translate(48,48),n.rotate(Math.PI/4),n.fillStyle="rgba(10,9,8,0.85)",n.fillRect(-30,-30,60,60),n.strokeStyle=s,n.lineWidth=5,n.strokeRect(-30,-30,60,60),n.fillStyle=s,n.fillRect(-9,-9,18,18);let r=new Kn(e);return r.colorSpace=fn,r}function a_(){let i=new jn(.1,.32,1,10,1,!0);return i.translate(0,.5,0),i}var l_;function qd(i){let t=new Set;for(let e of i){t.add(e.id);let n=ei.pins.get(e.id);if(!n){let r=new Ga(new Do({depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1,transparent:!0}));r.renderOrder=10;let o=new Fe(l_||=a_(),new En({map:jd||=Kd(),transparent:!0,blending:_s,depthWrite:!1,toneMapped:!1,side:en,fog:!1}));n={group:new an,sprite:r,beam:o,art:null},n.group.add(o,r),Mi.add(n.group),ei.pins.set(e.id,n)}n.group.position.set(e.x,0,-e.y);let s=io.has(e.art)?e.art:`plain:${e.kind}:${e.tint}`;n.art!==s&&(io.has(s)||io.set(s,{tex:o_(e.tint,e.kind),w:e.kind==="ping"?26:e.size,h:e.kind==="ping"?26:e.size,plain:!0}),n.art=s,n.sprite.material.map=io.get(s).tex,n.sprite.material.needsUpdate=!0),n.pin=e,n.sprite.material.opacity=e.faded?.45:1,n.beam.material.color.copy(Is(e.tint,e.faded?.5:1.3)),n.beam.visible=e.kind!=="ping",n.sprite.center.set(.5,e.kind==="ping"?.5:0)}for(let[e,n]of ei.pins)t.has(e)||(Mi.remove(n.group),n.sprite.material.dispose(),n.beam.material.dispose(),ei.pins.delete(e))}var c_,h_;function u_(i){let t=new Set;for(let e of i){t.add(e.id);let n=ei.rings.get(e.id);if(!n){let s=new Fe(c_||=new Es(1,64),new En({transparent:!0,depthWrite:!1,toneMapped:!1,side:en})),r=new Fe(h_||=new Zs(.955,1,96),new En({transparent:!0,depthWrite:!1,toneMapped:!1,side:en}));n=new an,n.add(s,r),n.rotation.x=-Math.PI/2,n.userData={disc:s,rim:r},Mi.add(n),ei.rings.set(e.id,n)}n.position.set(e.x,.22,-e.y),n.scale.setScalar(e.r),n.userData.disc.material.color.copy(Is(e.tint)),n.userData.disc.material.opacity=e.fill,n.userData.rim.material.color.copy(Is(e.tint,1.5)),n.userData.rim.material.opacity=.9}for(let[e,n]of ei.rings)t.has(e)||(Mi.remove(n),n.userData.disc.material.dispose(),n.userData.rim.material.dispose(),ei.rings.delete(e))}function f_(i){let t=new Set;for(let e of i){let n=e.id+JSON.stringify(e.pts)+e.tint;t.add(e.id);let s=ei.lines.get(e.id);if(s&&s.key===n)continue;s&&(Mi.remove(s.group),Ho(s.group));let r=new an;r.add(Tl(e.pts,Math.max(.35,e.w*.16),e.tint,!1,.9)),e.tall&&r.add(Qd(e.pts,2.4,e.tint,!1,1.4)),Mi.add(r),ei.lines.set(e.id,{key:n,group:r})}for(let[e,n]of ei.lines)t.has(e)||(Mi.remove(n.group),Ho(n.group),ei.lines.delete(e))}var uu=0,fu=0,du=0,Yd=0,tp=0;function ep(i){requestAnimationFrame(ep);let t=Math.min(.1,(i-uu)/1e3);if(i-Yd<30||_u||!_n||!tr){(_u||!_n||!tr)&&(uu=i);return}uu=i;let e=tr.me,n=tr.zoom|0,s=n===2&&Un.field?1:0,r=Qy[Math.min(n,1)],o=Ge.set?1-Math.exp(-t*5):1,a=Ge.set?1-Math.exp(-t*3.2):1,l=s?0:e.x,c=s?0:e.y,f=(((s?0:e.h)-Ge.h)%360+540)%360-180,u=Ge.x+Ge.y+Ge.h+Ge.dist+Ge.pitch;Ge.x+=(l-Ge.x)*o,Ge.y+=(c-Ge.y)*o,Ge.h+=f*o;let p=(Un.field?Un.field.radius*2.7:300)/(2*Math.tan(qo(gu)/2)*Math.min(1,_i.aspect));if(Ge.dist+=((s?p:r.dist)-Ge.dist)*a,Ge.pitch+=((s?.5:r.pitch)-Ge.pitch)*a,Ge.ahead+=((s?0:r.ahead)-Ge.ahead)*a,Ge.set=!0,Math.abs(Ge.x+Ge.y+Ge.h+Ge.dist+Ge.pitch-u)>.002&&(nr=Math.max(nr,i+250)),i>nr&&!window.__keep)return;Yd=i;let v=qo(Ge.h),g=Math.sin(v),m=-Math.cos(v),b=qo(Ge.pitch),M=Ge.x+g*Ge.ahead,x=-Ge.y+m*Ge.ahead;_i.position.set(M-g*Ge.dist*Math.sin(b),Ge.dist*Math.cos(b),x-m*Ge.dist*Math.sin(b)),_i.up.set(g,0,m),_i.lookAt(M,0,x),Li&&Li.userData.wide&&(Li.userData.wide.visible=Ge.dist>420);let U=Ge.dist/150;if(yi.visible=!!e.show,e.show){yi.position.set(e.x,0,-e.y),yi.rotation.y=-qo(e.h),yi.scale.setScalar(Math.max(1.5,U*1.5));let T=Is(e.tint,1.9);yi.userData.arrow.material.color.copy(T),yi.userData.halo.material.color.copy(T),yi.userData.pool.material.color.copy(Is(e.tint)),yi.userData.arrow.material.opacity=e.faded?.4:1,yi.userData.halo.material.opacity=e.faded?.3:.8}let C=2*Math.tan(qo(gu)/2)/innerHeight;for(let T of ei.pins.values()){let R=io.get(T.art),w=T.pin.kind==="ping"?1.5:7*U;T.sprite.position.y=w,T.sprite.scale.set(R.w*C,R.h*C,1),T.beam.scale.set(U,w,U)}if(Mn.info.reset(),tp++,_n.town){let T=_n.town,R=_i.clone();R.position.x-=_n.root.position.x,R.position.z-=_n.root.position.z,R.updateMatrixWorld(),T.update(R)&&(Mn.shadowMap.needsUpdate=!0),Cs.aim(_i,T.sunDir),Cs.render(ti,_i)}else Ui?Ui.render():Mn.render(ti,_i);du++,t>.055&&fu++,du>=90&&(fu>55&&er!=="low"&&!window.__keep&&Mu(er==="high"?"mid":"low"),du=fu=0)}window.LayrWorld={async goTo(i){return!Un||!i||!isFinite(i.lat)||!isFinite(i.lng)?null:(Un={...Un,origin:{lat:+i.lat,lng:+i.lng},scene:null},await hu([0,0]),i)},async goToAddress(i){Jd=!0;let t=await Hd(i);return t?this.goTo(t):null},start(i){Un=i,yu=!1,t_(),yi||(yi=r_(),Mi.add(yi)),Mu(Yo[i.tier]?i.tier:"mid"),s_(),hu(i.centre||[0,0])},update(i){if(!Un)return;let t=JSON.stringify(i);t!==Gd&&(Gd=t,tr=i,_u=!!i.hidden,qd(i.pins||[]),u_(i.rings||[]),f_(i.lines||[]),nr=performance.now()+400,!Un.scene&&_n&&!vu&&Math.hypot(i.me.x-xu[0],i.me.y-xu[1])>jy&&hu([i.me.x,i.me.y]))},stats(){let i=Mn.info;return{triangles:i.render.triangles,calls:i.render.calls,textures:i.memory.textures,geometries:i.memory.geometries,tier:er,frames:tp}},art(i,t,e,n){new el().load(t,s=>{s.colorSpace=fn,io.set(i,{tex:s,w:e,h:n});for(let r of ei.pins.values())r.pin.art===i&&(r.art=null);tr&&qd(tr.pins||[]),nr=performance.now()+400})}};Rl({t:"loaded"});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
