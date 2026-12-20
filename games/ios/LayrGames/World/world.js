(()=>{var jd=0,vu=1,Qd=2;var Lf=1,Ch=2,ji=3,_s=0,Xn=1,Qe=2,Bi=0,wr=1,Ms=2,yu=3,_u=4,tp=5,Hs=100,ep=101,np=102,ip=103,sp=104,rp=200,op=201,ap=202,lp=203,oc=204,ac=205,cp=206,hp=207,up=208,fp=209,dp=210,pp=211,mp=212,gp=213,xp=214,lc=0,cc=1,hc=2,Rr=3,uc=4,fc=5,dc=6,pc=7,Uf=0,vp=1,yp=2,hi=0,Ih=1,Ph=2,Dh=3,Or=4,_p=5,Lh=6,Uh=7;var Nf=300,Cr=301,Ir=302,_o=303,mc=304,rl=306,bs=1e3,Gs=1001,gc=1002,ei=1003,Mp=1004;var Zo=1005;var ci=1006,Al=1007;var Qi=1008;var ns=1009,Ff=1010,Bf=1011,Mo=1012,Nh=1013,Ws=1014,Fi=1015,Fn=1016,Fh=1017,Bh=1018,Pr=1020,Of=35902,kf=1021,zf=1022,Ti=1023,Hf=1024,Vf=1025,Er=1026,Dr=1027,Oh=1028,kh=1029,Gf=1030,zh=1031;var Hh=1033,Ea=33776,Ta=33777,Aa=33778,Ra=33779,xc=35840,vc=35841,yc=35842,_c=35843,Mc=36196,bc=37492,Sc=37496,wc=37808,Ec=37809,Tc=37810,Ac=37811,Rc=37812,Cc=37813,Ic=37814,Pc=37815,Dc=37816,Lc=37817,Uc=37818,Nc=37819,Fc=37820,Bc=37821,Ca=36492,Oc=36494,kc=36495,Wf=36283,zc=36284,Hc=36285,Vc=36286;var Ia=2300,Gc=2301,Rl=2302,Mu=2400,bu=2401,Su=2402;var bp=3200,Vh=3201;var Xf=0,Sp=1,xs="",an="srgb",kr="srgb-linear",ol="linear",Je="srgb";var ir=7680;var wu=519,wp=512,Ep=513,Tp=514,qf=515,Ap=516,Rp=517,Cp=518,Ip=519,Wc=35044;var Eu="300 es",ts=2e3,Pa=2001,Ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,mo=Math.PI/180,bo=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function In(i,t,e){return Math.max(t,Math.min(e,i))}function Gh(i,t){return(i%t+t)%t}function Pp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dp(i,t,e){return i!==t?(e-i)/(t-i):0}function go(i,t,e){return(1-e)*i+e*t}function Lp(i,t,e,n){return go(i,t,1-Math.exp(-e*n))}function Up(i,t=1){return t-Math.abs(Gh(i,t*2)-t)}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Op(i,t){return i+Math.random()*(t-i)}function kp(i){return i*(.5-Math.random())}function zp(i){i!==void 0&&(Tu=i);let t=Tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hp(i){return i*mo}function Vp(i){return i*bo}function Gp(i){return(i&i-1)===0&&i!==0}function Wp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yf={DEG2RAD:mo,RAD2DEG:bo,generateUUID:Oi,clamp:In,euclideanModulo:Gh,mapLinear:Pp,inverseLerp:Dp,lerp:go,damp:Lp,pingpong:Up,smoothstep:Np,smootherstep:Fp,randInt:Bp,randFloat:Op,randFloatSpread:kp,seededRandom:zp,degToRad:Hp,radToDeg:Vp,isPowerOfTwo:Gp,ceilPowerOfTwo:Wp,floorPowerOfTwo:Xp,setQuaternionFromProperEuler:qp,normalize:je,denormalize:Ei},Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],b=s[1],M=s[4],x=s[7],I=s[2],C=s[5],P=s[8];return r[0]=o*v+a*b+l*I,r[3]=o*g+a*M+l*C,r[6]=o*m+a*x+l*P,r[1]=c*v+h*b+f*I,r[4]=c*g+h*M+f*C,r[7]=c*m+h*x+f*P,r[2]=u*v+d*b+p*I,r[5]=u*g+d*M+p*C,r[8]=u*m+d*x+p*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new Fe;function $f(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yp(){let i=So("canvas");return i.style.display="block",i}var Au={};function fo(i){i in Au||(Au[i]=!0,console.warn(i))}function $p(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ve={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Je&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Je&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xs?ol:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ru=[.64,.33,.3,.6,.15,.06],Cu=[.2126,.7152,.0722],Iu=[.3127,.329],Pu=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ve.define({[kr]:{primaries:Ru,whitePoint:Iu,transfer:ol,toXYZ:Pu,fromXYZ:Du,luminanceCoefficients:Cu,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Ru,whitePoint:Iu,transfer:Je,toXYZ:Pu,fromXYZ:Du,luminanceCoefficients:Cu,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var sr,Xc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{sr===void 0&&(sr=So("canvas")),sr.width=t.width,sr.height=t.height;let n=sr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=sr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=So("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kp=0,Da=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Il(s[o].image)):r.push(Il(s[o]))}else r=Il(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jp=0,Sn=class i extends Ss{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gs,s=Gs,r=ci,o=Qi,a=Ti,l=ns,c=i.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Oi(),this.name="",this.source=new Da(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Gs:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Gs:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Nf;Sn.DEFAULT_ANISOTROPY=1;var ln=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(d+1)/2,I=(m+1)/2,C=(h+u)/4,P=(f+v)/4,U=(p+g)/4;return M>x&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=C/n,r=P/n):x>I?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=C/s,r=U/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=U/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends Ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ln(0,0,t,e),this.scissorTest=!1,this.viewport=new ln(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Da(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends qc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},La=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(f!==v||l!==u||c!==d||h!==p){let g=1-a,m=l*u+c*d+h*p+f*v,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let I=Math.sqrt(M),C=Math.atan2(I,m*b);g=Math.sin(g*C)/I,a=Math.sin(a*C)/I}let x=a*b;if(l=l*g+u*x,c=c*g+d*x,h=h*g+p*x,f=f*g+v*x,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(In(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},it=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new it,Lu=new ki,is=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),Ko.subVectors(this.max,io),rr.subVectors(t.a,io),or.subVectors(t.b,io),ar.subVectors(t.c,io),us.subVectors(or,rr),fs.subVectors(ar,or),Us.subVectors(rr,ar);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Us.z,Us.y,us.z,0,-us.x,fs.z,0,-fs.x,Us.z,0,-Us.x,-us.y,us.x,0,-fs.y,fs.x,0,-Us.y,Us.x,0];return!Dl(e,rr,or,ar,Ko)||(e=[1,0,0,0,1,0,0,0,1],!Dl(e,rr,or,ar,Ko))?!1:(jo.crossVectors(us,fs),e=[jo.x,jo.y,jo.z],Dl(e,rr,or,ar,Ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Yi=[new it,new it,new it,new it,new it,new it,new it,new it],Mi=new it,Jo=new is,rr=new it,or=new it,ar=new it,us=new it,fs=new it,Us=new it,io=new it,Ko=new it,jo=new it,Ns=new it;function Dl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ns.fromArray(i,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=t.dot(Ns),c=e.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qp=new is,so=new it,Ll=new it,ss=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let e=so.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(so,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(Ll)),this.expandByPoint(so.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new it,Ul=new it,Qo=new it,ds=new it,Nl=new it,ta=new it,Fl=new it,Ua=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ul.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),ds.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),a=ds.dot(this.direction),l=-ds.dot(Qo),c=ds.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ul).addScaledVector(Qo,u),d}intersectSphere(t,e){$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){Nl.subVectors(e,t),ta.subVectors(n,t),Fl.crossVectors(Nl,ta);let o=this.direction.dot(Fl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,t);let l=a*this.direction.dot(ta.crossVectors(ds,ta));if(l<0)return null;let c=a*this.direction.dot(Nl.cross(ds));if(c<0||l+c>o)return null;let h=-a*ds.dot(Fl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t0,t,e0)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ps.crossVectors(n,Qn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ps.crossVectors(n,Qn)),ps.normalize(),ea.crossVectors(Qn,ps),s[0]=ps.x,s[4]=ea.x,s[8]=Qn.x,s[1]=ps.y,s[5]=ea.y,s[9]=Qn.y,s[2]=ps.z,s[6]=ea.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],b=n[3],M=n[7],x=n[11],I=n[15],C=s[0],P=s[4],U=s[8],w=s[12],y=s[1],R=s[5],X=s[9],z=s[13],L=s[2],F=s[6],O=s[10],q=s[14],T=s[3],tt=s[7],ct=s[11],at=s[15];return r[0]=o*C+a*y+l*L+c*T,r[4]=o*P+a*R+l*F+c*tt,r[8]=o*U+a*X+l*O+c*ct,r[12]=o*w+a*z+l*q+c*at,r[1]=h*C+f*y+u*L+d*T,r[5]=h*P+f*R+u*F+d*tt,r[9]=h*U+f*X+u*O+d*ct,r[13]=h*w+f*z+u*q+d*at,r[2]=p*C+v*y+g*L+m*T,r[6]=p*P+v*R+g*F+m*tt,r[10]=p*U+v*X+g*O+m*ct,r[14]=p*w+v*z+g*q+m*at,r[3]=b*C+M*y+x*L+I*T,r[7]=b*P+M*R+x*F+I*tt,r[11]=b*U+M*X+x*O+I*ct,r[15]=b*w+M*z+x*q+I*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+v*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],b=f*g*c-v*u*c+v*l*d-a*g*d-f*l*m+a*u*m,M=p*u*c-h*g*c-p*l*d+o*g*d+h*l*m-o*u*m,x=h*v*c-p*f*c+p*a*d-o*v*d-h*a*m+o*f*m,I=p*f*l-h*v*l-p*a*u+o*v*u+h*a*g-o*f*g,C=e*b+n*M+s*x+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=b*P,t[1]=(v*u*r-f*g*r-v*s*d+n*g*d+f*s*m-n*u*m)*P,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*P,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*P,t[4]=M*P,t[5]=(h*g*r-p*u*r+p*s*d-e*g*d-h*s*m+e*u*m)*P,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*P,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*P,t[8]=x*P,t[9]=(p*f*r-h*v*r-p*n*d+e*v*d+h*n*m-e*f*m)*P,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*P,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*P,t[12]=I*P,t[13]=(h*v*s-p*f*s+p*n*u-e*v*u-h*n*g+e*f*g)*P,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*P,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,v=o*h,g=o*f,m=a*f,b=l*c,M=l*h,x=l*f,I=n.x,C=n.y,P=n.z;return s[0]=(1-(v+m))*I,s[1]=(d+x)*I,s[2]=(p-M)*I,s[3]=0,s[4]=(d-x)*C,s[5]=(1-(u+m))*C,s[6]=(g+b)*C,s[7]=0,s[8]=(p+M)*P,s[9]=(g-b)*P,s[10]=(1-(u+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);let c=1/r,h=1/o,f=1/a;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=f,bi.elements[9]*=f,bi.elements[10]*=f,e.setFromRotationMatrix(bi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ts){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,p;if(a===ts)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Pa)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ts){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,d=(n+s)*h,p,v;if(a===ts)p=(o+r)*f,v=-2*f;else if(a===Pa)p=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},lr=new it,bi=new ke,t0=new it(0,0,0),e0=new it(1,1,1),ps=new it,ea=new it,Qn=new it,Uu=new ke,Nu=new ki,zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(In(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-In(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(In(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-In(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(In(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-In(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},n0=0,Fu=new it,cr=new ki,Zi=new ke,na=new it,ro=new it,i0=new it,s0=new ki,Bu=new it(1,0,0),Ou=new it(0,1,0),ku=new it(0,0,1),zu={type:"added"},r0={type:"removed"},hr={type:"childadded",child:null},Bl={type:"childremoved",child:null},fn=class i extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new zi,n=new ki,s=new it(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Fe}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(Ou,t)}rotateZ(t){return this.rotateOnAxis(ku,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(Ou,t)}translateZ(t){return this.translateOnAxis(ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(ro,na,this.up):Zi.lookAt(na,ro,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Zi),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zu),hr.child=t,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r0),Bl.child=t,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zu),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,i0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,s0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};fn.DEFAULT_UP=new it(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new it,Ji=new it,Ol=new it,Ki=new it,ur=new it,fr=new it,Hu=new it,kl=new it,zl=new it,Hl=new it,Vl=new ln,Gl=new ln,Wl=new ln,vs=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Si.subVectors(s,e),Ji.subVectors(n,e),Ol.subVectors(t,e);let o=Si.dot(Si),a=Si.dot(Ji),l=Si.dot(Ol),c=Ji.dot(Ji),h=Ji.dot(Ol),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Vl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(t,e),Gl.fromBufferAttribute(t,n),Wl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vl,r.x),o.addScaledVector(Gl,r.y),o.addScaledVector(Wl,r.z),o}static isFrontFacing(t,e,n,s){return Si.subVectors(n,e),Ji.subVectors(t,e),Si.cross(Ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Si.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),fr.subVectors(r,n),kl.subVectors(t,n);let l=ur.dot(kl),c=fr.dot(kl);if(l<=0&&c<=0)return e.copy(n);zl.subVectors(t,s);let h=ur.dot(zl),f=fr.dot(zl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ur,o);Hl.subVectors(t,r);let d=ur.dot(Hl),p=fr.dot(Hl);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(fr,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Hu.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Hu,a);let m=1/(g+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(ur,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ve.workingColorSpace){if(t=Gh(t,1),e=In(e,0,1),n=In(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xl(o,r,t+1/3),this.g=Xl(o,r,t),this.b=Xl(o,r,t-1/3)}return Ve.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Ve.fromWorkingColorSpace(Un.copy(this),t),Math.round(In(Un.r*255,0,255))*65536+Math.round(In(Un.g*255,0,255))*256+Math.round(In(Un.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Un.copy(this),e);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=an){Ve.fromWorkingColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,s=Un.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+e,ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ms),t.getHSL(ia);let n=go(ms.h,ia.h,e),s=go(ms.s,ia.s,e),r=go(ms.l,ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new xe;xe.NAMES=Zf;var o0=0,ws=class extends Ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Oi(),this.name="",this.blending=wr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(n.blending=this.blending),this.side!==_s&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==ac&&(n.blendDst=this.blendDst),this.blendEquation!==Hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _n=new it,sa=new Gt,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix3(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wc&&(t.usage=this.usage),t}};var Na=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fa=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},a0=0,li=new ke,ql=new fn,dr=new it,ti=new is,oo=new is,Rn=new it,We=class i extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($f(t)?Fa:Na)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(ti.min,oo.min),ti.expandByPoint(Rn),Rn.addVectors(ti.max,oo.max),ti.expandByPoint(Rn)):(ti.expandByPoint(oo.min),ti.expandByPoint(oo.max))}ti.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Rn.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(t,c),Rn.add(dr)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new it,l[U]=new it;let c=new it,h=new it,f=new it,u=new Gt,d=new Gt,p=new Gt,v=new it,g=new it;function m(U,w,y){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,U),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,y),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[U].add(v),a[w].add(v),a[y].add(v),l[U].add(g),l[w].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let U=0,w=b.length;U<w;++U){let y=b[U],R=y.start,X=y.count;for(let z=R,L=R+X;z<L;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new it,x=new it,I=new it,C=new it;function P(U){I.fromBufferAttribute(s,U),C.copy(I);let w=a[U];M.copy(w),M.sub(I.multiplyScalar(I.dot(w))).normalize(),x.crossVectors(C,w);let R=x.dot(l[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,R)}for(let U=0,w=b.length;U<w;++U){let y=b[U],R=y.start,X=y.count;for(let z=R,L=R+X;z<L;z+=3)P(t.getX(z+0)),P(t.getX(z+1)),P(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new it,r=new it,o=new it,a=new it,l=new it,c=new it,h=new it,f=new it;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new nn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vu=new ke,Fs=new Ua,ra=new ss,Gu=new it,oa=new it,aa=new it,la=new it,Yl=new it,ca=new it,Wu=new it,ha=new it,Ne=class extends fn{constructor(t=new We,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Yl.fromBufferAttribute(f,t),o?ca.addScaledVector(Yl,h):ca.addScaledVector(Yl.sub(e),h))}e.add(ca)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(ra.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(ra,Gu)===null||Fs.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Vu.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,I=M;x<I;x+=3){let C=a.getX(x),P=a.getX(x+1),U=a.getX(x+2);s=ua(this,m,t,n,c,h,f,C,P,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=ua(this,o,t,n,c,h,f,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,I=M;x<I;x+=3){let C=x,P=x+1,U=x+2;s=ua(this,m,t,n,c,h,f,C,P,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=g,M=g+1,x=g+2;s=ua(this,o,t,n,c,h,f,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function l0(i,t,e,n,s,r,o,a){let l;if(t.side===Xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===_s,a),l===null)return null;ha.copy(a),ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:i}}function ua(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,oa),i.getVertexPosition(l,aa),i.getVertexPosition(c,la);let h=l0(i,t,e,n,oa,aa,la,Wu);if(h){let f=new it;vs.getBarycoord(Wu,oa,aa,la,f),s&&(h.uv=vs.getInterpolatedAttribute(s,a,l,c,f,new Gt)),r&&(h.uv1=vs.getInterpolatedAttribute(r,a,l,c,f,new Gt)),o&&(h.normal=vs.getInterpolatedAttribute(o,a,l,c,f,new it),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new it,materialIndex:0};vs.getNormal(oa,aa,la,u.normal),h.face=u,h.barycoord=f}return h}var vn=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(f,2));function p(v,g,m,b,M,x,I,C,P,U,w){let y=x/P,R=I/U,X=x/2,z=I/2,L=C/2,F=P+1,O=U+1,q=0,T=0,tt=new it;for(let ct=0;ct<O;ct++){let at=ct*R-z;for(let At=0;At<F;At++){let It=At*y-X;tt[v]=It*b,tt[g]=at*M,tt[m]=L,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[g]=0,tt[m]=C>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(At/P),f.push(1-ct/U),q+=1}}for(let ct=0;ct<U;ct++)for(let at=0;at<P;at++){let At=u+at+F*ct,It=u+at+F*(ct+1),k=u+(at+1)+F*(ct+1),K=u+(at+1)+F*ct;l.push(At,It,K),l.push(It,k,K),T+=6}a.addGroup(d,T,w),d+=T,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let s in n)t[s]=n[s]}return t}function c0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ve.workingColorSpace}var As={clone:Lr,merge:Hn},h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=c0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ba=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ts}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new it,Xu=new Gt,qu=new Gt,Vn=class extends Ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pr=-90,mr=1,$c=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new Vn(pr,mr,t,e);r.layers=this.layers,this.add(r);let o=new Vn(pr,mr,t,e);o.layers=this.layers,this.add(o);let a=new Vn(pr,mr,t,e);a.layers=this.layers,this.add(a);let l=new Vn(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new Vn(pr,mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ts)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Oa=class extends Sn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Cr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zc=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Bi});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=ci),new $c(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$l=new it,f0=new it,d0=new Fe,wi=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||d0.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new ss,fa=new it,Xs=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ts){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],v=s[10],g=s[11],m=s[12],b=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-r,u-c,g-d,x-m).normalize(),n[1].setComponents(l+r,u+c,g+d,x+m).normalize(),n[2].setComponents(l+o,u+h,g+p,x+b).normalize(),n[3].setComponents(l-o,u-h,g-p,x-b).normalize(),n[4].setComponents(l-a,u-f,g-v,x-M).normalize(),e===ts)n[5].setComponents(l+a,u+f,g+v,x+M).normalize();else if(e===Pa)n[5].setComponents(a,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){return Bs.center.set(0,0,0),Bs.radius=.7071067811865476,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function p0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Nn=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let b=m*u-o;for(let M=0;M<c;M++){let x=M*f-r;p.push(x,-b,0),v.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let M=b+c*m,x=b+c*(m+1),I=b+1+c*(m+1),C=b+1+c*m;d.push(M,x,C),d.push(x,I,C)}this.setIndex(d),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,k0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,dm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:v0,alphatest_fragment:y0,alphatest_pars_fragment:_0,aomap_fragment:M0,aomap_pars_fragment:b0,batching_pars_vertex:S0,batching_vertex:w0,begin_vertex:E0,beginnormal_vertex:T0,bsdfs:A0,iridescence_fragment:R0,bumpmap_pars_fragment:C0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:L0,color_fragment:U0,color_pars_fragment:N0,color_pars_vertex:F0,color_vertex:B0,common:O0,cube_uv_reflection_fragment:k0,defaultnormal_vertex:z0,displacementmap_pars_vertex:H0,displacementmap_vertex:V0,emissivemap_fragment:G0,emissivemap_pars_fragment:W0,colorspace_fragment:X0,colorspace_pars_fragment:q0,envmap_fragment:Y0,envmap_common_pars_fragment:$0,envmap_pars_fragment:Z0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:am,envmap_vertex:K0,fog_vertex:j0,fog_pars_vertex:Q0,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:om,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:fm,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:_m,map_fragment:Mm,map_pars_fragment:bm,map_particle_fragment:Sm,map_particle_pars_fragment:wm,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Im,morphtarget_vertex:Pm,normal_fragment_begin:Dm,normal_fragment_maps:Lm,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:Fm,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Hm,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:Km,shadowmap_vertex:jm,shadowmask_pars_fragment:Qm,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:og,tonemapping_pars_fragment:ag,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:fg,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:xg,cube_vert:vg,cube_frag:yg,depth_vert:_g,depth_frag:Mg,distanceRGBA_vert:bg,distanceRGBA_frag:Sg,equirect_vert:wg,equirect_frag:Eg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Ig,meshlambert_frag:Pg,meshmatcap_vert:Dg,meshmatcap_frag:Lg,meshnormal_vert:Ug,meshnormal_frag:Ng,meshphong_vert:Fg,meshphong_frag:Bg,meshphysical_vert:Og,meshphysical_frag:kg,meshtoon_vert:zg,meshtoon_frag:Hg,points_vert:Vg,points_frag:Gg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:Yg},ue={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Ni={basic:{uniforms:Hn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Hn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new xe(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Hn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Hn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Hn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new xe(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Hn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Hn([ue.points,ue.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Hn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Hn([ue.common,ue.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Hn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Hn([ue.sprite,ue.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Hn([ue.common,ue.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Hn([ue.lights,ue.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Ni.physical={uniforms:Hn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var da={r:0,b:0,g:0},Os=new zi,$g=new ke;function Zg(i,t,e,n,s,r,o){let a=new xe(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function v(b){let M=!1,x=p(b);x===null?m(a,l):x&&x.isColor&&(m(x,1),M=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let x=p(M);x&&(x.isCubeTexture||x.mapping===rl)?(h===void 0&&(h=new Ne(new vn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Lr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Os.copy(M.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(Os)),h.material.toneMapped=Ve.getTransfer(x.colorSpace)!==Je,(f!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ne(new Nn(2,2),new sn({name:"BackgroundMaterial",uniforms:Lr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(x.colorSpace)!==Je,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(da,Jf(i)),n.buffers.color.setClear(da.r,da.g,da.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:v,addToRenderList:g}}function Jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,R,X,z,L){let F=!1,O=f(z,X,R);r!==O&&(r=O,c(r.object)),F=d(y,z,X,L),F&&p(y,z,X,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(y,R,X,z),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,R,X){let z=X.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let F=L[R.id];F===void 0&&(F={},L[R.id]=F);let O=F[z];return O===void 0&&(O=u(l()),F[z]=O),O}function u(y){let R=[],X=[],z=[];for(let L=0;L<e;L++)R[L]=0,X[L]=0,z[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:X,attributeDivisors:z,object:y,attributes:{},index:null}}function d(y,R,X,z){let L=r.attributes,F=R.attributes,O=0,q=X.getAttributes();for(let T in q)if(q[T].location>=0){let ct=L[T],at=F[T];if(at===void 0&&(T==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),T==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),ct===void 0||ct.attribute!==at||at&&ct.data!==at.data)return!0;O++}return r.attributesNum!==O||r.index!==z}function p(y,R,X,z){let L={},F=R.attributes,O=0,q=X.getAttributes();for(let T in q)if(q[T].location>=0){let ct=F[T];ct===void 0&&(T==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),T==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let at={};at.attribute=ct,ct&&ct.data&&(at.data=ct.data),L[T]=at,O++}r.attributes=L,r.attributesNum=O,r.index=z}function v(){let y=r.newAttributes;for(let R=0,X=y.length;R<X;R++)y[R]=0}function g(y){m(y,0)}function m(y,R){let X=r.newAttributes,z=r.enabledAttributes,L=r.attributeDivisors;X[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),L[y]!==R&&(i.vertexAttribDivisor(y,R),L[y]=R)}function b(){let y=r.newAttributes,R=r.enabledAttributes;for(let X=0,z=R.length;X<z;X++)R[X]!==y[X]&&(i.disableVertexAttribArray(X),R[X]=0)}function M(y,R,X,z,L,F,O){O===!0?i.vertexAttribIPointer(y,R,X,L,F):i.vertexAttribPointer(y,R,X,z,L,F)}function x(y,R,X,z){v();let L=z.attributes,F=X.getAttributes(),O=R.defaultAttributeValues;for(let q in F){let T=F[q];if(T.location>=0){let tt=L[q];if(tt===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){let ct=tt.normalized,at=tt.itemSize,At=t.get(tt);if(At===void 0)continue;let It=At.buffer,k=At.type,K=At.bytesPerElement,Rt=k===i.INT||k===i.UNSIGNED_INT||tt.gpuType===Nh;if(tt.isInterleavedBufferAttribute){let W=tt.data,N=W.stride,et=tt.offset;if(W.isInstancedInterleavedBuffer){for(let Mt=0;Mt<T.locationSize;Mt++)m(T.location+Mt,W.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Mt=0;Mt<T.locationSize;Mt++)g(T.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let Mt=0;Mt<T.locationSize;Mt++)M(T.location+Mt,at/T.locationSize,k,ct,N*K,(et+at/T.locationSize*Mt)*K,Rt)}else{if(tt.isInstancedBufferAttribute){for(let W=0;W<T.locationSize;W++)m(T.location+W,tt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let W=0;W<T.locationSize;W++)g(T.location+W);i.bindBuffer(i.ARRAY_BUFFER,It);for(let W=0;W<T.locationSize;W++)M(T.location+W,at/T.locationSize,k,ct,at*K,at/T.locationSize*W*K,Rt)}}else if(O!==void 0){let ct=O[q];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(T.location,ct);break;case 3:i.vertexAttrib3fv(T.location,ct);break;case 4:i.vertexAttrib4fv(T.location,ct);break;default:i.vertexAttrib1fv(T.location,ct)}}}}b()}function I(){U();for(let y in n){let R=n[y];for(let X in R){let z=R[X];for(let L in z)h(z[L].object),delete z[L];delete R[X]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let X in R){let z=R[X];for(let L in z)h(z[L].object),delete z[L];delete R[X]}delete n[y.id]}function P(y){for(let R in n){let X=n[R];if(X[y.id]===void 0)continue;let z=X[y.id];for(let L in z)h(z[L].object),delete z[L];delete X[y.id]}}function U(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Kg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Ti&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let U=P===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ns&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Fi&&!U)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:I,maxSamples:C}}function Qg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wi,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,x=m.clippingState||null;l.value=x,x=h(p,u,M,d);for(let I=0;I!==M;++I)x[I]=e[I];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,x=d;M!==v;++M,x+=4)o.copy(f[M]).applyMatrix4(b,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function tx(i){let t=new WeakMap;function e(o,a){return a===_o?o.mapping=Cr:a===mc&&(o.mapping=Ir),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_o||a===mc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Hi=class extends Ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},br=4,Yu=[.125,.215,.35,.446,.526,.582],Vs=20,Zl=new Hi,$u=new xe,Jl=null,Kl=0,jl=0,Ql=!1,zs=(1+Math.sqrt(5))/2,gr=1/zs,Zu=[new it(-zs,gr,0),new it(zs,gr,0),new it(-gr,0,zs),new it(gr,0,zs),new it(0,zs,-gr),new it(0,zs,gr),new it(-1,1,-1),new it(1,1,-1),new it(-1,1,1),new it(1,1,1)],Ur=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jl,Kl,jl),this._renderer.xr.enabled=Ql,t.scissorTest=!1,pa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cr||t.mapping===Ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:Fn,format:Ti,colorSpace:kr,depthBuffer:!1},s=Ju(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ex(r)),this._blurMaterial=nx(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Zl)}_sceneToCubeUV(t,e,n,s){let a=new Vn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor($u),h.toneMapping=hi,h.autoClear=!1;let d=new Mn({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),p=new Ne(new vn,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy($u),v=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;pa(s,b*M,m>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Cr||t.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;pa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Zl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zu[(s-r-1)%Zu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ne(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vs-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):Vs;g>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vs}`);let m=[],b=0;for(let P=0;P<Vs;++P){let U=P/v,w=Math.exp(-U*U/2);m.push(w),P===0?b+=w:P<g&&(b+=2*w)}for(let P=0;P<m.length;P++)m[P]=m[P]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let x=this._sizeLods[s],I=3*x*(s>M-br?s-M+br:0),C=4*(this._cubeSize-x);pa(e,I,C,3*x,2*x),l.setRenderTarget(e),l.render(f,Zl)}};function ex(i){let t=[],e=[],n=[],s=i,r=i-br+1+Yu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-br?l=Yu[o-i+br-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,g=2,m=1,b=new Float32Array(v*p*d),M=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let C=0;C<d;C++){let P=C%3*2/3-1,U=C>2?0:-1,w=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];b.set(w,v*p*C),M.set(u,g*p*C);let y=[C,C,C,C,C,C];x.set(y,m*p*C)}let I=new We;I.setAttribute("position",new nn(b,v)),I.setAttribute("uv",new nn(M,g)),I.setAttribute("faceIndex",new nn(x,m)),t.push(I),s>br&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ju(i,t,e){let n=new un(i,t,e);return n.texture.mapping=rl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function nx(i,t,e){let n=new Float32Array(Vs),s=new it(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ku(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function ju(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function ix(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_o||l===mc,h=l===Cr||l===Ir;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ur(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ur(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rx(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let v=u.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let v=d[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let M=0,x=b.length;M<x;M+=3){let I=b[M+0],C=b[M+1],P=b[M+2];u.push(I,C,C,P,P,I)}}else if(p!==void 0){let b=p.array;v=p.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let I=M+0,C=M+1,P=M+2;u.push(I,C,C,P,P,I)}}else return;let g=new($f(u)?Fa:Na)(u,1);g.version=v;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function ox(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function f(u,d,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,p);let m=0;for(let b=0;b<p;b++)m+=d[b]*v[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ax(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lx(i,t,e){let n=new WeakMap,s=new ln;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,I=1;x>t.maxTextureSize&&(I=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let C=new Float32Array(x*I*4*f),P=new La(C,x,I,f);P.type=Fi,P.needsUpdate=!0;let U=M*4;for(let y=0;y<f;y++){let R=g[y],X=m[y],z=b[y],L=x*I*4*y;for(let F=0;F<R.count;F++){let O=F*U;d===!0&&(s.fromBufferAttribute(R,F),C[L+O+0]=s.x,C[L+O+1]=s.y,C[L+O+2]=s.z,C[L+O+3]=0),p===!0&&(s.fromBufferAttribute(X,F),C[L+O+4]=s.x,C[L+O+5]=s.y,C[L+O+6]=s.z,C[L+O+7]=0),v===!0&&(s.fromBufferAttribute(z,F),C[L+O+8]=s.x,C[L+O+9]=s.y,C[L+O+10]=s.z,C[L+O+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new Gt(x,I)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function cx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ka=class extends Sn{constructor(t,e,n,s,r,o,a,l,c,h=Er){if(h!==Er&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Er&&(n=Ws),n===void 0&&h===Dr&&(n=Pr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ei,this.minFilter=l!==void 0?l:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jf=new Sn,Qu=new ka(1,1),Qf=new La,td=new Yc,ed=new Oa,tf=[],ef=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=tf[s];if(r===void 0&&(r=new Float32Array(s),tf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function En(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function al(i,t){let e=ef[t];e===void 0&&(e=new Int32Array(t),ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2fv(this.addr,t),En(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;i.uniform3fv(this.addr,t),En(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4fv(this.addr,t),En(e,t)}}function px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(wn(e,n))return;rf.set(n),i.uniformMatrix2fv(this.addr,!1,rf),En(e,n)}}function mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(wn(e,n))return;sf.set(n),i.uniformMatrix3fv(this.addr,!1,sf),En(e,n)}}function gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(wn(e,n))return;nf.set(n),i.uniformMatrix4fv(this.addr,!1,nf),En(e,n)}}function xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2iv(this.addr,t),En(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3iv(this.addr,t),En(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4iv(this.addr,t),En(e,t)}}function Mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2uiv(this.addr,t),En(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3uiv(this.addr,t),En(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4uiv(this.addr,t),En(e,t)}}function Ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qu.compareFunction=qf,r=Qu):r=jf,e.setTexture2D(t||r,s)}function Tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||td,s)}function Ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ed,s)}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qf,s)}function Cx(i){switch(i){case 5126:return hx;case 35664:return ux;case 35665:return fx;case 35666:return dx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return vx;case 35668:case 35672:return yx;case 35669:case 35673:return _x;case 5125:return Mx;case 36294:return bx;case 36295:return Sx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}function Ix(i,t){i.uniform1fv(this.addr,t)}function Px(i,t){let e=zr(t,this.size,2);i.uniform2fv(this.addr,e)}function Dx(i,t){let e=zr(t,this.size,3);i.uniform3fv(this.addr,e)}function Lx(i,t){let e=zr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ux(i,t){let e=zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nx(i,t){let e=zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fx(i,t){let e=zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bx(i,t){i.uniform1iv(this.addr,t)}function Ox(i,t){i.uniform2iv(this.addr,t)}function kx(i,t){i.uniform3iv(this.addr,t)}function zx(i,t){i.uniform4iv(this.addr,t)}function Hx(i,t){i.uniform1uiv(this.addr,t)}function Vx(i,t){i.uniform2uiv(this.addr,t)}function Gx(i,t){i.uniform3uiv(this.addr,t)}function Wx(i,t){i.uniform4uiv(this.addr,t)}function Xx(i,t,e){let n=this.cache,s=t.length,r=al(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||jf,r[o])}function qx(i,t,e){let n=this.cache,s=t.length,r=al(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||td,r[o])}function Yx(i,t,e){let n=this.cache,s=t.length,r=al(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ed,r[o])}function $x(i,t,e){let n=this.cache,s=t.length,r=al(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qf,r[o])}function Zx(i){switch(i){case 5126:return Ix;case 35664:return Px;case 35665:return Dx;case 35666:return Lx;case 35674:return Ux;case 35675:return Nx;case 35676:return Fx;case 5124:case 35670:return Bx;case 35667:case 35671:return Ox;case 35668:case 35672:return kx;case 35669:case 35673:return zx;case 5125:return Hx;case 36294:return Vx;case 36295:return Gx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return $x}}var Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cx(e.type)}},Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zx(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},tc=/(\w+)(\])?(\[|\.)?/g;function of(i,t){i.seq.push(t),i.map[t.id]=t}function Jx(i,t,e){let n=i.name,s=n.length;for(tc.lastIndex=0;;){let r=tc.exec(n),o=tc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){of(e,c===void 0?new Jc(a,i,t):new Kc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new jc(a),of(e,f)),e=f}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Jx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function af(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Kx=37297,jx=0;function Qx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var lf=new Fe;function tv(i){Ve._getMatrix(lf,Ve.workingColorSpace,i);let t=`mat3( ${lf.elements.map(e=>e.toFixed(4))} )`;switch(Ve.getTransfer(i)){case ol:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Qx(i.getShaderSource(t),o)}else return s}function ev(i,t){let e=tv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nv(i,t){let e;switch(t){case Ih:e="Linear";break;case Ph:e="Reinhard";break;case Dh:e="Cineon";break;case Or:e="ACESFilmic";break;case Lh:e="AgX";break;case Uh:e="Neutral";break;case _p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ma=new it;function iv(){Ve.getLuminanceCoefficients(ma);let i=ma.x.toFixed(4),t=ma.y.toFixed(4),e=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ov(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function po(i){return i!==""}function hf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(av,cv)}var lv=new Map;function cv(i,t){let e=Be[t];if(e===void 0){let n=lv.get(t);if(n!==void 0)e=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qc(e)}var hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(i){return i.replace(hv,uv)}function uv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function fv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function dv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cr:case Ir:t="ENVMAP_TYPE_CUBE";break;case rl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ir&&(t="ENVMAP_MODE_REFRACTION"),t}function mv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uf:t="ENVMAP_BLENDING_MULTIPLY";break;case vp:t="ENVMAP_BLENDING_MIX";break;case yp:t="ENVMAP_BLENDING_ADD";break}return t}function gv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=fv(e),c=dv(e),h=pv(e),f=mv(e),u=gv(e),d=sv(e),p=rv(r),v=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(po).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(po).join(`
`),m.length>0&&(m+=`
`)):(g=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),m=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Be.tonemapping_pars_fragment:"",e.toneMapping!==hi?nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,ev("linearToOutputTexel",e.outputColorSpace),iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=Qc(o),o=hf(o,e),o=uf(o,e),a=Qc(a),a=hf(a,e),a=uf(a,e),o=ff(o),a=ff(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+g+o,x=b+m+a,I=af(s,s.VERTEX_SHADER,M),C=af(s,s.FRAGMENT_SHADER,x);s.attachShader(v,I),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(R){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(I).trim(),L=s.getShaderInfoLog(C).trim(),F=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,C);else{let q=cf(s,I,"vertex"),T=cf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+q+`
`+T)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(z===""||L==="")&&(O=!1);O&&(R.diagnostics={runnable:F,programLog:X,vertexShader:{log:z,prefix:g},fragmentShader:{log:L,prefix:m}})}s.deleteShader(I),s.deleteShader(C),U=new Ar(s,v),w=ov(s,v)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Kx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=C,this}var vv=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eh(t),e.set(t,n)),n}},eh=class{constructor(t){this.id=vv++,this.code=t,this.usedTimes=0}};function yv(i,t,e,n,s,r,o){let a=new wo,l=new th,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,y,R,X,z){let L=X.fog,F=z.geometry,O=w.isMeshStandardMaterial?X.environment:null,q=(w.isMeshStandardMaterial?e:t).get(w.envMap||O),T=q&&q.mapping===rl?q.image.height:null,tt=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ct=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,at=ct!==void 0?ct.length:0,At=0;F.morphAttributes.position!==void 0&&(At=1),F.morphAttributes.normal!==void 0&&(At=2),F.morphAttributes.color!==void 0&&(At=3);let It,k,K,Rt;if(tt){let qe=Ni[tt];It=qe.vertexShader,k=qe.fragmentShader}else It=w.vertexShader,k=w.fragmentShader,l.update(w),K=l.getVertexShaderID(w),Rt=l.getFragmentShaderID(w);let W=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),et=z.isInstancedMesh===!0,Mt=z.isBatchedMesh===!0,Pt=!!w.map,lt=!!w.matcap,_t=!!q,E=!!w.aoMap,Bt=!!w.lightMap,xt=!!w.bumpMap,bt=!!w.normalMap,Dt=!!w.displacementMap,dt=!!w.emissiveMap,vt=!!w.metalnessMap,A=!!w.roughnessMap,S=w.anisotropy>0,nt=w.clearcoat>0,St=w.dispersion>0,wt=w.iridescence>0,mt=w.sheen>0,Xt=w.transmission>0,$t=S&&!!w.anisotropyMap,ne=nt&&!!w.clearcoatMap,te=nt&&!!w.clearcoatNormalMap,Wt=nt&&!!w.clearcoatRoughnessMap,oe=wt&&!!w.iridescenceMap,_e=wt&&!!w.iridescenceThicknessMap,ve=mt&&!!w.sheenColorMap,ae=mt&&!!w.sheenRoughnessMap,De=!!w.specularMap,Pe=!!w.specularColorMap,Ge=!!w.specularIntensityMap,ft=Xt&&!!w.transmissionMap,se=Xt&&!!w.thicknessMap,kt=!!w.gradientMap,Vt=!!w.alphaMap,fe=w.alphaTest>0,he=!!w.alphaHash,Ue=!!w.extensions,tn=hi;w.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(tn=i.toneMapping);let Tn={shaderID:tt,shaderType:w.type,shaderName:w.name,vertexShader:It,fragmentShader:k,defines:w.defines,customVertexShaderID:K,customFragmentShaderID:Rt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&z._colorsTexture!==null,instancing:et,instancingColor:et&&z.instanceColor!==null,instancingMorph:et&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:kr,alphaToCoverage:!!w.alphaToCoverage,map:Pt,matcap:lt,envMap:_t,envMapMode:_t&&q.mapping,envMapCubeUVHeight:T,aoMap:E,lightMap:Bt,bumpMap:xt,normalMap:bt,displacementMap:u&&Dt,emissiveMap:dt,normalMapObjectSpace:bt&&w.normalMapType===Sp,normalMapTangentSpace:bt&&w.normalMapType===Xf,metalnessMap:vt,roughnessMap:A,anisotropy:S,anisotropyMap:$t,clearcoat:nt,clearcoatMap:ne,clearcoatNormalMap:te,clearcoatRoughnessMap:Wt,dispersion:St,iridescence:wt,iridescenceMap:oe,iridescenceThicknessMap:_e,sheen:mt,sheenColorMap:ve,sheenRoughnessMap:ae,specularMap:De,specularColorMap:Pe,specularIntensityMap:Ge,transmission:Xt,transmissionMap:ft,thicknessMap:se,gradientMap:kt,opaque:w.transparent===!1&&w.blending===wr&&w.alphaToCoverage===!1,alphaMap:Vt,alphaTest:fe,alphaHash:he,combine:w.combine,mapUv:Pt&&v(w.map.channel),aoMapUv:E&&v(w.aoMap.channel),lightMapUv:Bt&&v(w.lightMap.channel),bumpMapUv:xt&&v(w.bumpMap.channel),normalMapUv:bt&&v(w.normalMap.channel),displacementMapUv:Dt&&v(w.displacementMap.channel),emissiveMapUv:dt&&v(w.emissiveMap.channel),metalnessMapUv:vt&&v(w.metalnessMap.channel),roughnessMapUv:A&&v(w.roughnessMap.channel),anisotropyMapUv:$t&&v(w.anisotropyMap.channel),clearcoatMapUv:ne&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:ae&&v(w.sheenRoughnessMap.channel),specularMapUv:De&&v(w.specularMap.channel),specularColorMapUv:Pe&&v(w.specularColorMap.channel),specularIntensityMapUv:Ge&&v(w.specularIntensityMap.channel),transmissionMapUv:ft&&v(w.transmissionMap.channel),thicknessMapUv:se&&v(w.thicknessMap.channel),alphaMapUv:Vt&&v(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(bt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!F.attributes.uv&&(Pt||Vt),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:N,skinning:z.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:At,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:tn,decodeVideoTexture:Pt&&w.map.isVideoTexture===!0&&Ve.getTransfer(w.map.colorSpace)===Je,decodeVideoTextureEmissive:dt&&w.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(w.emissiveMap.colorSpace)===Je,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Qe,flipSided:w.side===Xn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ue&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&w.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Tn.vertexUv1s=c.has(1),Tn.vertexUv2s=c.has(2),Tn.vertexUv3s=c.has(3),c.clear(),Tn}function m(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)y.push(R),y.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(b(y,w),M(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function b(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let y=p[w.type],R;if(y){let X=Ni[y];R=As.clone(X.uniforms)}else R=w.uniforms;return R}function I(w,y){let R;for(let X=0,z=h.length;X<z;X++){let L=h[X];if(L.cacheKey===y){R=L,++R.usedTimes;break}}return R===void 0&&(R=new xv(i,y,w,r),h.push(R)),R}function C(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:I,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:U}}function _v(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,p,v,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:v,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=v,m.group=g),t++,m}function a(f,u,d,p,v,g){let m=o(f,u,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,u,d,p,v,g){let m=o(f,u,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,u){e.length>1&&e.sort(f||Mv),n.length>1&&n.sort(u||pf),s.length>1&&s.sort(u||pf)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function bv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new mf,i.set(n,[o])):s>=r.length?(o=new mf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new it,color:new xe};break;case"SpotLight":e={position:new it,direction:new it,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ev=0;function Tv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Av(i){let t=new Sv,e=wv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new it);let s=new it,r=new ke,o=new ke;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,b=0,M=0,x=0,I=0,C=0,P=0;c.sort(Tv);for(let w=0,y=c.length;w<y;w++){let R=c[w],X=R.color,z=R.intensity,L=R.distance,F=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=X.r*z,f+=X.g*z,u+=X.b*z;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],z);P++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,T=e.get(R);T.shadowIntensity=q.intensity,T.shadowBias=q.bias,T.shadowNormalBias=q.normalBias,T.shadowRadius=q.radius,T.shadowMapSize=q.mapSize,n.directionalShadow[d]=T,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=R.shadow.matrix,b++}n.directional[d]=O,d++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(X).multiplyScalar(z),O.distance=L,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[v]=O;let q=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,q.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[v]=q.matrix,R.castShadow){let T=e.get(R);T.shadowIntensity=q.intensity,T.shadowBias=q.bias,T.shadowNormalBias=q.normalBias,T.shadowRadius=q.radius,T.shadowMapSize=q.mapSize,n.spotShadow[v]=T,n.spotShadowMap[v]=F,x++}v++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(X).multiplyScalar(z),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=O,g++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let q=R.shadow,T=e.get(R);T.shadowIntensity=q.intensity,T.shadowBias=q.bias,T.shadowNormalBias=q.normalBias,T.shadowRadius=q.radius,T.shadowMapSize=q.mapSize,T.shadowCameraNear=q.camera.near,T.shadowCameraFar=q.camera.far,n.pointShadow[p]=T,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=O,p++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(z),O.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[m]=O,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.directionalLength!==d||U.pointLength!==p||U.spotLength!==v||U.rectAreaLength!==g||U.hemiLength!==m||U.numDirectionalShadows!==b||U.numPointShadows!==M||U.numSpotShadows!==x||U.numSpotMaps!==I||U.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,U.directionalLength=d,U.pointLength=p,U.spotLength=v,U.rectAreaLength=g,U.hemiLength=m,U.numDirectionalShadows=b,U.numPointShadows=M,U.numSpotShadows=x,U.numSpotMaps=I,U.numLightProbes=P,n.version=Ev++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function gf(i){let t=new Av(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Rv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new gf(i),t.set(s,[a])):r>=o.length?(a=new gf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Eo=class extends ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nh=class extends ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`;function Pv(i,t,e){let n=new Xs,s=new Gt,r=new Gt,o=new ln,a=new Eo({depthPacking:Vh}),l=new nh,c={},h=e.maxTextureSize,f={[_s]:Xn,[Xn]:_s,[Qe]:Qe},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Cv,fragmentShader:Iv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lf;let m=this.type;this.render=function(C,P,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Bi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let z=m!==ji&&this.type===ji,L=m===ji&&this.type!==ji;for(let F=0,O=C.length;F<O;F++){let q=C[F],T=q.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let tt=T.getFrameExtents();if(s.multiply(tt),r.copy(T.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,T.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,T.mapSize.y=r.y)),T.map===null||z===!0||L===!0){let at=this.type!==ji?{minFilter:ei,magFilter:ei}:{};T.map!==null&&T.map.dispose(),T.map=new un(s.x,s.y,at),T.map.texture.name=q.name+".shadowMap",T.camera.updateProjectionMatrix()}i.setRenderTarget(T.map),i.clear();let ct=T.getViewportCount();for(let at=0;at<ct;at++){let At=T.getViewport(at);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),X.viewport(o),T.updateMatrices(q,at),n=T.getFrustum(),x(P,U,T.camera,q,this.type)}T.isPointLightShadow!==!0&&this.type===ji&&b(T,U),T.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,y,R)};function b(C,P){let U=t.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new un(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,U,u,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,U,d,v,null)}function M(C,P,U,w){let y=null,R=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)y=R;else if(y=U.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let X=y.uuid,z=P.uuid,L=c[X];L===void 0&&(L={},c[X]=L);let F=L[z];F===void 0&&(F=y.clone(),L[z]=F,P.addEventListener("dispose",I)),y=F}if(y.visible=P.visible,y.wireframe=P.wireframe,w===ji?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:f[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let X=i.properties.get(y);X.light=U}return y}function x(C,P,U,w,y){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===ji)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let z=t.update(C),L=C.material;if(Array.isArray(L)){let F=z.groups;for(let O=0,q=F.length;O<q;O++){let T=F[O],tt=L[T.materialIndex];if(tt&&tt.visible){let ct=M(C,tt,w,y);C.onBeforeShadow(i,C,P,U,z,ct,T),i.renderBufferDirect(U,null,z,ct,C,T),C.onAfterShadow(i,C,P,U,z,ct,T)}}}else if(L.visible){let F=M(C,L,w,y);C.onBeforeShadow(i,C,P,U,z,F,null),i.renderBufferDirect(U,null,z,F,C,null),C.onAfterShadow(i,C,P,U,z,F,null)}}let X=C.children;for(let z=0,L=X.length;z<L;z++)x(X[z],P,U,w,y)}function I(C){C.target.removeEventListener("dispose",I);for(let U in c){let w=c[U],y=C.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var Dv={[lc]:cc,[hc]:dc,[uc]:pc,[Rr]:fc,[cc]:lc,[dc]:hc,[pc]:uc,[fc]:Rr};function Lv(i,t){function e(){let ft=!1,se=new ln,kt=null,Vt=new ln(0,0,0,0);return{setMask:function(fe){kt!==fe&&!ft&&(i.colorMask(fe,fe,fe,fe),kt=fe)},setLocked:function(fe){ft=fe},setClear:function(fe,he,Ue,tn,Tn){Tn===!0&&(fe*=tn,he*=tn,Ue*=tn),se.set(fe,he,Ue,tn),Vt.equals(se)===!1&&(i.clearColor(fe,he,Ue,tn),Vt.copy(se))},reset:function(){ft=!1,kt=null,Vt.set(-1,0,0,0)}}}function n(){let ft=!1,se=!1,kt=null,Vt=null,fe=null;return{setReversed:function(he){if(se!==he){let Ue=t.get("EXT_clip_control");se?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);let tn=fe;fe=null,this.setClear(tn)}se=he},getReversed:function(){return se},setTest:function(he){he?W(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(he){kt!==he&&!ft&&(i.depthMask(he),kt=he)},setFunc:function(he){if(se&&(he=Dv[he]),Vt!==he){switch(he){case lc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case hc:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=he}},setLocked:function(he){ft=he},setClear:function(he){fe!==he&&(se&&(he=1-he),i.clearDepth(he),fe=he)},reset:function(){ft=!1,kt=null,Vt=null,fe=null,se=!1}}}function s(){let ft=!1,se=null,kt=null,Vt=null,fe=null,he=null,Ue=null,tn=null,Tn=null;return{setTest:function(qe){ft||(qe?W(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(qe){se!==qe&&!ft&&(i.stencilMask(qe),se=qe)},setFunc:function(qe,dn,oi){(kt!==qe||Vt!==dn||fe!==oi)&&(i.stencilFunc(qe,dn,oi),kt=qe,Vt=dn,fe=oi)},setOp:function(qe,dn,oi){(he!==qe||Ue!==dn||tn!==oi)&&(i.stencilOp(qe,dn,oi),he=qe,Ue=dn,tn=oi)},setLocked:function(qe){ft=qe},setClear:function(qe){Tn!==qe&&(i.clearStencil(qe),Tn=qe)},reset:function(){ft=!1,se=null,kt=null,Vt=null,fe=null,he=null,Ue=null,tn=null,Tn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,b=null,M=null,x=null,I=null,C=null,P=new xe(0,0,0),U=0,w=!1,y=null,R=null,X=null,z=null,L=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(T)[1]),O=q>=1):T.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),O=q>=2);let tt=null,ct={},at=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),It=new ln().fromArray(at),k=new ln().fromArray(At);function K(ft,se,kt,Vt){let fe=new Uint8Array(4),he=i.createTexture();i.bindTexture(ft,he),i.texParameteri(ft,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ft,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<kt;Ue++)ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(se+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return he}let Rt={};Rt[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(Rr),xt(!1),bt(vu),W(i.CULL_FACE),E(Bi);function W(ft){h[ft]!==!0&&(i.enable(ft),h[ft]=!0)}function N(ft){h[ft]!==!1&&(i.disable(ft),h[ft]=!1)}function et(ft,se){return f[ft]!==se?(i.bindFramebuffer(ft,se),f[ft]=se,ft===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=se),ft===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Mt(ft,se){let kt=d,Vt=!1;if(ft){kt=u.get(se),kt===void 0&&(kt=[],u.set(se,kt));let fe=ft.textures;if(kt.length!==fe.length||kt[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ue=fe.length;he<Ue;he++)kt[he]=i.COLOR_ATTACHMENT0+he;kt.length=fe.length,Vt=!0}}else kt[0]!==i.BACK&&(kt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(kt)}function Pt(ft){return p!==ft?(i.useProgram(ft),p=ft,!0):!1}let lt={[Hs]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};lt[ip]=i.MIN,lt[sp]=i.MAX;let _t={[rp]:i.ZERO,[op]:i.ONE,[ap]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[dp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[cp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[fp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function E(ft,se,kt,Vt,fe,he,Ue,tn,Tn,qe){if(ft===Bi){v===!0&&(N(i.BLEND),v=!1);return}if(v===!1&&(W(i.BLEND),v=!0),ft!==tp){if(ft!==g||qe!==w){if((m!==Hs||x!==Hs)&&(i.blendEquation(i.FUNC_ADD),m=Hs,x=Hs),qe)switch(ft){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.ONE,i.ONE);break;case yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _u:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ft);break}else switch(ft){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _u:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ft);break}b=null,M=null,I=null,C=null,P.set(0,0,0),U=0,g=ft,w=qe}return}fe=fe||se,he=he||kt,Ue=Ue||Vt,(se!==m||fe!==x)&&(i.blendEquationSeparate(lt[se],lt[fe]),m=se,x=fe),(kt!==b||Vt!==M||he!==I||Ue!==C)&&(i.blendFuncSeparate(_t[kt],_t[Vt],_t[he],_t[Ue]),b=kt,M=Vt,I=he,C=Ue),(tn.equals(P)===!1||Tn!==U)&&(i.blendColor(tn.r,tn.g,tn.b,Tn),P.copy(tn),U=Tn),g=ft,w=!1}function Bt(ft,se){ft.side===Qe?N(i.CULL_FACE):W(i.CULL_FACE);let kt=ft.side===Xn;se&&(kt=!kt),xt(kt),ft.blending===wr&&ft.transparent===!1?E(Bi):E(ft.blending,ft.blendEquation,ft.blendSrc,ft.blendDst,ft.blendEquationAlpha,ft.blendSrcAlpha,ft.blendDstAlpha,ft.blendColor,ft.blendAlpha,ft.premultipliedAlpha),o.setFunc(ft.depthFunc),o.setTest(ft.depthTest),o.setMask(ft.depthWrite),r.setMask(ft.colorWrite);let Vt=ft.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(ft.stencilWriteMask),a.setFunc(ft.stencilFunc,ft.stencilRef,ft.stencilFuncMask),a.setOp(ft.stencilFail,ft.stencilZFail,ft.stencilZPass)),dt(ft.polygonOffset,ft.polygonOffsetFactor,ft.polygonOffsetUnits),ft.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(ft){y!==ft&&(ft?i.frontFace(i.CW):i.frontFace(i.CCW),y=ft)}function bt(ft){ft!==jd?(W(i.CULL_FACE),ft!==R&&(ft===vu?i.cullFace(i.BACK):ft===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),R=ft}function Dt(ft){ft!==X&&(O&&i.lineWidth(ft),X=ft)}function dt(ft,se,kt){ft?(W(i.POLYGON_OFFSET_FILL),(z!==se||L!==kt)&&(i.polygonOffset(se,kt),z=se,L=kt)):N(i.POLYGON_OFFSET_FILL)}function vt(ft){ft?W(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function A(ft){ft===void 0&&(ft=i.TEXTURE0+F-1),tt!==ft&&(i.activeTexture(ft),tt=ft)}function S(ft,se,kt){kt===void 0&&(tt===null?kt=i.TEXTURE0+F-1:kt=tt);let Vt=ct[kt];Vt===void 0&&(Vt={type:void 0,texture:void 0},ct[kt]=Vt),(Vt.type!==ft||Vt.texture!==se)&&(tt!==kt&&(i.activeTexture(kt),tt=kt),i.bindTexture(ft,se||Rt[ft]),Vt.type=ft,Vt.texture=se)}function nt(){let ft=ct[tt];ft!==void 0&&ft.type!==void 0&&(i.bindTexture(ft.type,null),ft.type=void 0,ft.texture=void 0)}function St(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function wt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function mt(){try{i.texSubImage2D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function Xt(){try{i.texSubImage3D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function $t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function ne(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function Wt(){try{i.texStorage3D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function oe(){try{i.texImage2D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function _e(){try{i.texImage3D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function ve(ft){It.equals(ft)===!1&&(i.scissor(ft.x,ft.y,ft.z,ft.w),It.copy(ft))}function ae(ft){k.equals(ft)===!1&&(i.viewport(ft.x,ft.y,ft.z,ft.w),k.copy(ft))}function De(ft,se){let kt=c.get(se);kt===void 0&&(kt=new WeakMap,c.set(se,kt));let Vt=kt.get(ft);Vt===void 0&&(Vt=i.getUniformBlockIndex(se,ft.name),kt.set(ft,Vt))}function Pe(ft,se){let Vt=c.get(se).get(ft);l.get(se)!==Vt&&(i.uniformBlockBinding(se,Vt,ft.__bindingPointIndex),l.set(se,Vt))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,ct={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,b=null,M=null,x=null,I=null,C=null,P=new xe(0,0,0),U=0,w=!1,y=null,R=null,X=null,z=null,L=null,It.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:N,bindFramebuffer:et,drawBuffers:Mt,useProgram:Pt,setBlending:E,setMaterial:Bt,setFlipSided:xt,setCullFace:bt,setLineWidth:Dt,setPolygonOffset:dt,setScissorTest:vt,activeTexture:A,bindTexture:S,unbindTexture:nt,compressedTexImage2D:St,compressedTexImage3D:wt,texImage2D:oe,texImage3D:_e,updateUBOMapping:De,uniformBlockBinding:Pe,texStorage2D:te,texStorage3D:Wt,texSubImage2D:mt,texSubImage3D:Xt,compressedTexSubImage2D:$t,compressedTexSubImage3D:ne,scissor:ve,viewport:ae,reset:Ge}}function xf(i,t,e,n){let s=Uv(n);switch(e){case kf:return i*t;case Hf:return i*t;case Vf:return i*t*2;case Oh:return i*t/s.components*s.byteLength;case kh:return i*t/s.components*s.byteLength;case Gf:return i*t*2/s.components*s.byteLength;case zh:return i*t*2/s.components*s.byteLength;case zf:return i*t*3/s.components*s.byteLength;case Ti:return i*t*4/s.components*s.byteLength;case Hh:return i*t*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case _c:return Math.max(i,16)*Math.max(t,8)/4;case xc:case yc:return Math.max(i,8)*Math.max(t,8)/2;case Mc:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ca:case Oc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wf:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uv(i){switch(i){case ns:case Ff:return{byteLength:1,components:1};case Mo:case Bf:case Fn:return{byteLength:2,components:1};case Fh:case Bh:return{byteLength:2,components:4};case Ws:case Nh:case Fi:return{byteLength:4,components:1};case Of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Nv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return d?new OffscreenCanvas(A,S):So("canvas")}function v(A,S,nt){let St=1,wt=vt(A);if((wt.width>nt||wt.height>nt)&&(St=nt/Math.max(wt.width,wt.height)),St<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let mt=Math.floor(St*wt.width),Xt=Math.floor(St*wt.height);f===void 0&&(f=p(mt,Xt));let $t=S?p(mt,Xt):f;return $t.width=mt,$t.height=Xt,$t.getContext("2d").drawImage(A,0,0,mt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+mt+"x"+Xt+")."),$t}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,S,nt,St,wt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let mt=S;if(S===i.RED&&(nt===i.FLOAT&&(mt=i.R32F),nt===i.HALF_FLOAT&&(mt=i.R16F),nt===i.UNSIGNED_BYTE&&(mt=i.R8)),S===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.R8UI),nt===i.UNSIGNED_SHORT&&(mt=i.R16UI),nt===i.UNSIGNED_INT&&(mt=i.R32UI),nt===i.BYTE&&(mt=i.R8I),nt===i.SHORT&&(mt=i.R16I),nt===i.INT&&(mt=i.R32I)),S===i.RG&&(nt===i.FLOAT&&(mt=i.RG32F),nt===i.HALF_FLOAT&&(mt=i.RG16F),nt===i.UNSIGNED_BYTE&&(mt=i.RG8)),S===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RG16UI),nt===i.UNSIGNED_INT&&(mt=i.RG32UI),nt===i.BYTE&&(mt=i.RG8I),nt===i.SHORT&&(mt=i.RG16I),nt===i.INT&&(mt=i.RG32I)),S===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),nt===i.UNSIGNED_INT&&(mt=i.RGB32UI),nt===i.BYTE&&(mt=i.RGB8I),nt===i.SHORT&&(mt=i.RGB16I),nt===i.INT&&(mt=i.RGB32I)),S===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(mt=i.RGBA32UI),nt===i.BYTE&&(mt=i.RGBA8I),nt===i.SHORT&&(mt=i.RGBA16I),nt===i.INT&&(mt=i.RGBA32I)),S===i.RGB&&nt===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),S===i.RGBA){let Xt=wt?ol:Ve.getTransfer(St);nt===i.FLOAT&&(mt=i.RGBA32F),nt===i.HALF_FLOAT&&(mt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(mt=Xt===Je?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function x(A,S){let nt;return A?S===null||S===Ws||S===Pr?nt=i.DEPTH24_STENCIL8:S===Fi?nt=i.DEPTH32F_STENCIL8:S===Mo&&(nt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ws||S===Pr?nt=i.DEPTH_COMPONENT24:S===Fi?nt=i.DEPTH_COMPONENT32F:S===Mo&&(nt=i.DEPTH_COMPONENT16),nt}function I(A,S){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==ei&&A.minFilter!==ci?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){let S=A.target;S.removeEventListener("dispose",C),U(S),S.isVideoTexture&&h.delete(S)}function P(A){let S=A.target;S.removeEventListener("dispose",P),y(S)}function U(A){let S=n.get(A);if(S.__webglInit===void 0)return;let nt=A.source,St=u.get(nt);if(St){let wt=St[S.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&w(A),Object.keys(St).length===0&&u.delete(nt)}n.remove(A)}function w(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let nt=A.source,St=u.get(nt);delete St[S.__cacheKey],o.memory.textures--}function y(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(S.__webglFramebuffer[St]))for(let wt=0;wt<S.__webglFramebuffer[St].length;wt++)i.deleteFramebuffer(S.__webglFramebuffer[St][wt]);else i.deleteFramebuffer(S.__webglFramebuffer[St]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[St])}else{if(Array.isArray(S.__webglFramebuffer))for(let St=0;St<S.__webglFramebuffer.length;St++)i.deleteFramebuffer(S.__webglFramebuffer[St]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let St=0;St<S.__webglColorRenderbuffer.length;St++)S.__webglColorRenderbuffer[St]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[St]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let nt=A.textures;for(let St=0,wt=nt.length;St<wt;St++){let mt=n.get(nt[St]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(nt[St])}n.remove(A)}let R=0;function X(){R=0}function z(){let A=R;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function L(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function F(A,S){let nt=n.get(A);if(A.isVideoTexture&&Dt(A),A.isRenderTargetTexture===!1&&A.version>0&&nt.__version!==A.version){let St=A.image;if(St===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(nt,A,S);return}}e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+S)}function O(A,S){let nt=n.get(A);if(A.version>0&&nt.__version!==A.version){k(nt,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+S)}function q(A,S){let nt=n.get(A);if(A.version>0&&nt.__version!==A.version){k(nt,A,S);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+S)}function T(A,S){let nt=n.get(A);if(A.version>0&&nt.__version!==A.version){K(nt,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+S)}let tt={[bs]:i.REPEAT,[Gs]:i.CLAMP_TO_EDGE,[gc]:i.MIRRORED_REPEAT},ct={[ei]:i.NEAREST,[Mp]:i.NEAREST_MIPMAP_NEAREST,[Zo]:i.NEAREST_MIPMAP_LINEAR,[ci]:i.LINEAR,[Al]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},at={[wp]:i.NEVER,[Ip]:i.ALWAYS,[Ep]:i.LESS,[qf]:i.LEQUAL,[Tp]:i.EQUAL,[Cp]:i.GEQUAL,[Ap]:i.GREATER,[Rp]:i.NOTEQUAL};function At(A,S){if(S.type===Fi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ci||S.magFilter===Al||S.magFilter===Zo||S.magFilter===Qi||S.minFilter===ci||S.minFilter===Al||S.minFilter===Zo||S.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,tt[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,tt[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,tt[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ct[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ct[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ei||S.minFilter!==Zo&&S.minFilter!==Qi||S.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function It(A,S){let nt=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",C));let St=S.source,wt=u.get(St);wt===void 0&&(wt={},u.set(St,wt));let mt=L(S);if(mt!==A.__cacheKey){wt[mt]===void 0&&(wt[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),wt[mt].usedTimes++;let Xt=wt[A.__cacheKey];Xt!==void 0&&(wt[A.__cacheKey].usedTimes--,Xt.usedTimes===0&&w(S)),A.__cacheKey=mt,A.__webglTexture=wt[mt].texture}return nt}function k(A,S,nt){let St=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(St=i.TEXTURE_3D);let wt=It(A,S),mt=S.source;e.bindTexture(St,A.__webglTexture,i.TEXTURE0+nt);let Xt=n.get(mt);if(mt.version!==Xt.__version||wt===!0){e.activeTexture(i.TEXTURE0+nt);let $t=Ve.getPrimaries(Ve.workingColorSpace),ne=S.colorSpace===xs?null:Ve.getPrimaries(S.colorSpace),te=S.colorSpace===xs||$t===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Wt=v(S.image,!1,s.maxTextureSize);Wt=dt(S,Wt);let oe=r.convert(S.format,S.colorSpace),_e=r.convert(S.type),ve=M(S.internalFormat,oe,_e,S.colorSpace,S.isVideoTexture);At(St,S);let ae,De=S.mipmaps,Pe=S.isVideoTexture!==!0,Ge=Xt.__version===void 0||wt===!0,ft=mt.dataReady,se=I(S,Wt);if(S.isDepthTexture)ve=x(S.format===Dr,S.type),Ge&&(Pe?e.texStorage2D(i.TEXTURE_2D,1,ve,Wt.width,Wt.height):e.texImage2D(i.TEXTURE_2D,0,ve,Wt.width,Wt.height,0,oe,_e,null));else if(S.isDataTexture)if(De.length>0){Pe&&Ge&&e.texStorage2D(i.TEXTURE_2D,se,ve,De[0].width,De[0].height);for(let kt=0,Vt=De.length;kt<Vt;kt++)ae=De[kt],Pe?ft&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,ae.width,ae.height,oe,_e,ae.data):e.texImage2D(i.TEXTURE_2D,kt,ve,ae.width,ae.height,0,oe,_e,ae.data);S.generateMipmaps=!1}else Pe?(Ge&&e.texStorage2D(i.TEXTURE_2D,se,ve,Wt.width,Wt.height),ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Wt.width,Wt.height,oe,_e,Wt.data)):e.texImage2D(i.TEXTURE_2D,0,ve,Wt.width,Wt.height,0,oe,_e,Wt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Pe&&Ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,ve,De[0].width,De[0].height,Wt.depth);for(let kt=0,Vt=De.length;kt<Vt;kt++)if(ae=De[kt],S.format!==Ti)if(oe!==null)if(Pe){if(ft)if(S.layerUpdates.size>0){let fe=xf(ae.width,ae.height,S.format,S.type);for(let he of S.layerUpdates){let Ue=ae.data.subarray(he*fe/ae.data.BYTES_PER_ELEMENT,(he+1)*fe/ae.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,he,ae.width,ae.height,1,oe,Ue)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,ae.width,ae.height,Wt.depth,oe,ae.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,kt,ve,ae.width,ae.height,Wt.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,ae.width,ae.height,Wt.depth,oe,_e,ae.data):e.texImage3D(i.TEXTURE_2D_ARRAY,kt,ve,ae.width,ae.height,Wt.depth,0,oe,_e,ae.data)}else{Pe&&Ge&&e.texStorage2D(i.TEXTURE_2D,se,ve,De[0].width,De[0].height);for(let kt=0,Vt=De.length;kt<Vt;kt++)ae=De[kt],S.format!==Ti?oe!==null?Pe?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,kt,0,0,ae.width,ae.height,oe,ae.data):e.compressedTexImage2D(i.TEXTURE_2D,kt,ve,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?ft&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,ae.width,ae.height,oe,_e,ae.data):e.texImage2D(i.TEXTURE_2D,kt,ve,ae.width,ae.height,0,oe,_e,ae.data)}else if(S.isDataArrayTexture)if(Pe){if(Ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,ve,Wt.width,Wt.height,Wt.depth),ft)if(S.layerUpdates.size>0){let kt=xf(Wt.width,Wt.height,S.format,S.type);for(let Vt of S.layerUpdates){let fe=Wt.data.subarray(Vt*kt/Wt.data.BYTES_PER_ELEMENT,(Vt+1)*kt/Wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,Wt.width,Wt.height,1,oe,_e,fe)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Wt.width,Wt.height,Wt.depth,oe,_e,Wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,Wt.width,Wt.height,Wt.depth,0,oe,_e,Wt.data);else if(S.isData3DTexture)Pe?(Ge&&e.texStorage3D(i.TEXTURE_3D,se,ve,Wt.width,Wt.height,Wt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Wt.width,Wt.height,Wt.depth,oe,_e,Wt.data)):e.texImage3D(i.TEXTURE_3D,0,ve,Wt.width,Wt.height,Wt.depth,0,oe,_e,Wt.data);else if(S.isFramebufferTexture){if(Ge)if(Pe)e.texStorage2D(i.TEXTURE_2D,se,ve,Wt.width,Wt.height);else{let kt=Wt.width,Vt=Wt.height;for(let fe=0;fe<se;fe++)e.texImage2D(i.TEXTURE_2D,fe,ve,kt,Vt,0,oe,_e,null),kt>>=1,Vt>>=1}}else if(De.length>0){if(Pe&&Ge){let kt=vt(De[0]);e.texStorage2D(i.TEXTURE_2D,se,ve,kt.width,kt.height)}for(let kt=0,Vt=De.length;kt<Vt;kt++)ae=De[kt],Pe?ft&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,oe,_e,ae):e.texImage2D(i.TEXTURE_2D,kt,ve,oe,_e,ae);S.generateMipmaps=!1}else if(Pe){if(Ge){let kt=vt(Wt);e.texStorage2D(i.TEXTURE_2D,se,ve,kt.width,kt.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,_e,Wt)}else e.texImage2D(i.TEXTURE_2D,0,ve,oe,_e,Wt);g(S)&&m(St),Xt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function K(A,S,nt){if(S.image.length!==6)return;let St=It(A,S),wt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+nt);let mt=n.get(wt);if(wt.version!==mt.__version||St===!0){e.activeTexture(i.TEXTURE0+nt);let Xt=Ve.getPrimaries(Ve.workingColorSpace),$t=S.colorSpace===xs?null:Ve.getPrimaries(S.colorSpace),ne=S.colorSpace===xs||Xt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let te=S.isCompressedTexture||S.image[0].isCompressedTexture,Wt=S.image[0]&&S.image[0].isDataTexture,oe=[];for(let Vt=0;Vt<6;Vt++)!te&&!Wt?oe[Vt]=v(S.image[Vt],!0,s.maxCubemapSize):oe[Vt]=Wt?S.image[Vt].image:S.image[Vt],oe[Vt]=dt(S,oe[Vt]);let _e=oe[0],ve=r.convert(S.format,S.colorSpace),ae=r.convert(S.type),De=M(S.internalFormat,ve,ae,S.colorSpace),Pe=S.isVideoTexture!==!0,Ge=mt.__version===void 0||St===!0,ft=wt.dataReady,se=I(S,_e);At(i.TEXTURE_CUBE_MAP,S);let kt;if(te){Pe&&Ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,De,_e.width,_e.height);for(let Vt=0;Vt<6;Vt++){kt=oe[Vt].mipmaps;for(let fe=0;fe<kt.length;fe++){let he=kt[fe];S.format!==Ti?ve!==null?Pe?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe,0,0,he.width,he.height,ve,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe,De,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe,0,0,he.width,he.height,ve,ae,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe,De,he.width,he.height,0,ve,ae,he.data)}}}else{if(kt=S.mipmaps,Pe&&Ge){kt.length>0&&se++;let Vt=vt(oe[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,De,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(Wt){Pe?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,oe[Vt].width,oe[Vt].height,ve,ae,oe[Vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,De,oe[Vt].width,oe[Vt].height,0,ve,ae,oe[Vt].data);for(let fe=0;fe<kt.length;fe++){let Ue=kt[fe].image[Vt].image;Pe?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe+1,0,0,Ue.width,Ue.height,ve,ae,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe+1,De,Ue.width,Ue.height,0,ve,ae,Ue.data)}}else{Pe?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,ve,ae,oe[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,De,ve,ae,oe[Vt]);for(let fe=0;fe<kt.length;fe++){let he=kt[fe];Pe?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe+1,0,0,ve,ae,he.image[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe+1,De,ve,ae,he.image[Vt])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),mt.__version=wt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Rt(A,S,nt,St,wt,mt){let Xt=r.convert(nt.format,nt.colorSpace),$t=r.convert(nt.type),ne=M(nt.internalFormat,Xt,$t,nt.colorSpace),te=n.get(S),Wt=n.get(nt);if(Wt.__renderTarget=S,!te.__hasExternalTextures){let oe=Math.max(1,S.width>>mt),_e=Math.max(1,S.height>>mt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,mt,ne,oe,_e,S.depth,0,Xt,$t,null):e.texImage2D(wt,mt,ne,oe,_e,0,Xt,$t,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),bt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,wt,Wt.__webglTexture,0,xt(S)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,wt,Wt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(A,S,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let St=S.depthTexture,wt=St&&St.isDepthTexture?St.type:null,mt=x(S.stencilBuffer,wt),Xt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=xt(S);bt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,mt,S.width,S.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,A)}else{let St=S.textures;for(let wt=0;wt<St.length;wt++){let mt=St[wt],Xt=r.convert(mt.format,mt.colorSpace),$t=r.convert(mt.type),ne=M(mt.internalFormat,Xt,$t,mt.colorSpace),te=xt(S);nt&&bt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,ne,S.width,S.height):bt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ne,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function N(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let St=n.get(S.depthTexture);St.__renderTarget=S,(!St.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);let wt=St.__webglTexture,mt=xt(S);if(S.depthTexture.format===Er)bt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0);else if(S.depthTexture.format===Dr)bt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function et(A){let S=n.get(A),nt=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let St=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),St){let wt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,St.removeEventListener("dispose",wt)};St.addEventListener("dispose",wt),S.__depthDisposeCallback=wt}S.__boundDepthTexture=St}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");N(S.__webglFramebuffer,A)}else if(nt){S.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[St]),S.__webglDepthbuffer[St]===void 0)S.__webglDepthbuffer[St]=i.createRenderbuffer(),W(S.__webglDepthbuffer[St],A,!1);else{let wt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),W(S.__webglDepthbuffer,A,!1);else{let St=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(A,S,nt){let St=n.get(A);S!==void 0&&Rt(St.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&et(A)}function Pt(A){let S=A.texture,nt=n.get(A),St=n.get(S);A.addEventListener("dispose",P);let wt=A.textures,mt=A.isWebGLCubeRenderTarget===!0,Xt=wt.length>1;if(Xt||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=S.version,o.memory.textures++),mt){nt.__webglFramebuffer=[];for(let $t=0;$t<6;$t++)if(S.mipmaps&&S.mipmaps.length>0){nt.__webglFramebuffer[$t]=[];for(let ne=0;ne<S.mipmaps.length;ne++)nt.__webglFramebuffer[$t][ne]=i.createFramebuffer()}else nt.__webglFramebuffer[$t]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){nt.__webglFramebuffer=[];for(let $t=0;$t<S.mipmaps.length;$t++)nt.__webglFramebuffer[$t]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Xt)for(let $t=0,ne=wt.length;$t<ne;$t++){let te=n.get(wt[$t]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&bt(A)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let $t=0;$t<wt.length;$t++){let ne=wt[$t];nt.__webglColorRenderbuffer[$t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[$t]);let te=r.convert(ne.format,ne.colorSpace),Wt=r.convert(ne.type),oe=M(ne.internalFormat,te,Wt,ne.colorSpace,A.isXRRenderTarget===!0),_e=xt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,oe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,nt.__webglColorRenderbuffer[$t])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),W(nt.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),At(i.TEXTURE_CUBE_MAP,S);for(let $t=0;$t<6;$t++)if(S.mipmaps&&S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)Rt(nt.__webglFramebuffer[$t][ne],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,ne);else Rt(nt.__webglFramebuffer[$t],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let $t=0,ne=wt.length;$t<ne;$t++){let te=wt[$t],Wt=n.get(te);e.bindTexture(i.TEXTURE_2D,Wt.__webglTexture),At(i.TEXTURE_2D,te),Rt(nt.__webglFramebuffer,A,te,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,0),g(te)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let $t=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($t=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($t,St.__webglTexture),At($t,S),S.mipmaps&&S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)Rt(nt.__webglFramebuffer[ne],A,S,i.COLOR_ATTACHMENT0,$t,ne);else Rt(nt.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,$t,0);g(S)&&m($t),e.unbindTexture()}A.depthBuffer&&et(A)}function lt(A){let S=A.textures;for(let nt=0,St=S.length;nt<St;nt++){let wt=S[nt];if(g(wt)){let mt=b(A),Xt=n.get(wt).__webglTexture;e.bindTexture(mt,Xt),m(mt),e.unbindTexture()}}}let _t=[],E=[];function Bt(A){if(A.samples>0){if(bt(A)===!1){let S=A.textures,nt=A.width,St=A.height,wt=i.COLOR_BUFFER_BIT,mt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=n.get(A),$t=S.length>1;if($t)for(let ne=0;ne<S.length;ne++)e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let ne=0;ne<S.length;ne++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),$t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[ne]);let te=n.get(S[ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,nt,St,0,0,nt,St,wt,i.NEAREST),l===!0&&(_t.length=0,E.length=0,_t.push(i.COLOR_ATTACHMENT0+ne),A.depthBuffer&&A.resolveDepthBuffer===!1&&(_t.push(mt),E.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$t)for(let ne=0;ne<S.length;ne++){e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[ne]);let te=n.get(S[ne]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function bt(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Dt(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function dt(A,S){let nt=A.colorSpace,St=A.format,wt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||nt!==kr&&nt!==xs&&(Ve.getTransfer(nt)===Je?(St!==Ti||wt!==ns)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),S}function vt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=X,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=T,this.rebindTextures=Mt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=bt}function Fv(i,t){function e(n,s=xs){let r,o=Ve.getTransfer(s);if(n===ns)return i.UNSIGNED_BYTE;if(n===Fh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ff)return i.BYTE;if(n===Bf)return i.SHORT;if(n===Mo)return i.UNSIGNED_SHORT;if(n===Nh)return i.INT;if(n===Ws)return i.UNSIGNED_INT;if(n===Fi)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===kf)return i.ALPHA;if(n===zf)return i.RGB;if(n===Ti)return i.RGBA;if(n===Hf)return i.LUMINANCE;if(n===Vf)return i.LUMINANCE_ALPHA;if(n===Er)return i.DEPTH_COMPONENT;if(n===Dr)return i.DEPTH_STENCIL;if(n===Oh)return i.RED;if(n===kh)return i.RED_INTEGER;if(n===Gf)return i.RG;if(n===zh)return i.RG_INTEGER;if(n===Hh)return i.RGBA_INTEGER;if(n===Ea||n===Ta||n===Aa||n===Ra)if(o===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===vc||n===yc||n===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===bc)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Dc||n===Lc||n===Uc||n===Nc||n===Fc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ca||n===Oc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ca)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wf||n===zc||n===Hc||n===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ih=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},rn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bv={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:Ov,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends Ss{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=new sh,g=e.getContextAttributes(),m=null,b=null,M=[],x=[],I=new Gt,C=null,P=new Vn;P.viewport=new ln;let U=new Vn;U.viewport=new ln;let w=[P,U],y=new ih,R=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=M[k];return K===void 0&&(K=new xo,M[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=M[k];return K===void 0&&(K=new xo,M[k]=K),K.getGripSpace()},this.getHand=function(k){let K=M[k];return K===void 0&&(K=new xo,M[k]=K),K.getHandSpace()};function z(k){let K=x.indexOf(k.inputSource);if(K===-1)return;let Rt=M[K];Rt!==void 0&&(Rt.update(k.inputSource,k.frame,c||o),Rt.dispatchEvent({type:k.type,data:k.inputSource}))}function L(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",F);for(let k=0;k<M.length;k++){let K=x[k];K!==null&&(x[k]=null,M[k].disconnect(K))}R=null,X=null,v.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,b=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",L),s.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new un(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:ns,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,Rt=null,W=null;g.depth&&(W=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=g.stencil?Dr:Er,Rt=g.stencil?Pr:Ws);let N={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(N),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new un(u.textureWidth,u.textureHeight,{format:Ti,type:ns,depthTexture:new ka(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(k){for(let K=0;K<k.removed.length;K++){let Rt=k.removed[K],W=x.indexOf(Rt);W>=0&&(x[W]=null,M[W].disconnect(Rt))}for(let K=0;K<k.added.length;K++){let Rt=k.added[K],W=x.indexOf(Rt);if(W===-1){for(let et=0;et<M.length;et++)if(et>=x.length){x.push(Rt),W=et;break}else if(x[et]===null){x[et]=Rt,W=et;break}if(W===-1)break}let N=M[W];N&&N.connect(Rt)}}let O=new it,q=new it;function T(k,K,Rt){O.setFromMatrixPosition(K.matrixWorld),q.setFromMatrixPosition(Rt.matrixWorld);let W=O.distanceTo(q),N=K.projectionMatrix.elements,et=Rt.projectionMatrix.elements,Mt=N[14]/(N[10]-1),Pt=N[14]/(N[10]+1),lt=(N[9]+1)/N[5],_t=(N[9]-1)/N[5],E=(N[8]-1)/N[0],Bt=(et[8]+1)/et[0],xt=Mt*E,bt=Mt*Bt,Dt=W/(-E+Bt),dt=Dt*-E;if(K.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(dt),k.translateZ(Dt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),N[10]===-1)k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let vt=Mt+Dt,A=Pt+Dt,S=xt-dt,nt=bt+(W-dt),St=lt*Pt/A*vt,wt=_t*Pt/A*vt;k.projectionMatrix.makePerspective(S,nt,St,wt,vt,A),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function tt(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let K=k.near,Rt=k.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(Rt=v.depthFar)),y.near=U.near=P.near=K,y.far=U.far=P.far=Rt,(R!==y.near||X!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,X=y.far),P.layers.mask=k.layers.mask|2,U.layers.mask=k.layers.mask|4,y.layers.mask=P.layers.mask|U.layers.mask;let W=k.parent,N=y.cameras;tt(y,W);for(let et=0;et<N.length;et++)tt(N[et],W);N.length===2?T(y,P,U):y.projectionMatrix.copy(P.projectionMatrix),ct(k,y,W)};function ct(k,K,Rt){Rt===null?k.matrix.copy(K.matrixWorld):(k.matrix.copy(Rt.matrixWorld),k.matrix.invert(),k.matrix.multiply(K.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=bo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let at=null;function At(k,K){if(h=K.getViewerPose(c||o),p=K,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let W=!1;Rt.length!==y.cameras.length&&(y.cameras.length=0,W=!0);for(let et=0;et<Rt.length;et++){let Mt=Rt[et],Pt=null;if(d!==null)Pt=d.getViewport(Mt);else{let _t=f.getViewSubImage(u,Mt);Pt=_t.viewport,et===0&&(t.setRenderTargetTextures(b,_t.colorTexture,u.ignoreDepthValues?void 0:_t.depthStencilTexture),t.setRenderTarget(b))}let lt=w[et];lt===void 0&&(lt=new Vn,lt.layers.enable(et),lt.viewport=new ln,w[et]=lt),lt.matrix.fromArray(Mt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Mt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),et===0&&(y.matrix.copy(lt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),W===!0&&y.cameras.push(lt)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")){let et=f.getDepthInformation(Rt[0]);et&&et.isValid&&et.texture&&v.init(t,et,s.renderState)}}for(let Rt=0;Rt<M.length;Rt++){let W=x[Rt],N=M[Rt];W!==null&&N!==void 0&&N.update(W,K,c||o)}at&&at(k,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}let It=new Kf;It.setAnimationLoop(At),this.setAnimationLoop=function(k){at=k},this.dispose=function(){}}},ks=new zi,zv=new ke;function Hv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Jf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,M,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),M=b.envMap,x=b.envMapRotation;M&&(g.envMap.value=M,ks.copy(x),ks.x*=-1,ks.y*=-1,ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),g.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(ks)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let x=M.program;n.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(p(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",g));let I=M.program;n.updateUBOMapping(b,I);let C=t.render.frame;r[b.id]!==C&&(u(b),r[b.id]=C)}function h(b){let M=f();b.__bindingPointIndex=M;let x=i.createBuffer(),I=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],x=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,P=x.length;C<P;C++){let U=Array.isArray(x[C])?x[C]:[x[C]];for(let w=0,y=U.length;w<y;w++){let R=U[w];if(d(R,C,w,I)===!0){let X=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],L=0;for(let F=0;F<z.length;F++){let O=z[F],q=v(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,X+L,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,L),L+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,x,I){let C=b.value,P=M+"_"+x;if(I[P]===void 0)return typeof C=="number"||typeof C=="boolean"?I[P]=C:I[P]=C.clone(),!0;{let U=I[P];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return I[P]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function p(b){let M=b.uniforms,x=0,I=16;for(let P=0,U=M.length;P<U;P++){let w=Array.isArray(M[P])?M[P]:[M[P]];for(let y=0,R=w.length;y<R;y++){let X=w[y],z=Array.isArray(X.value)?X.value:[X.value];for(let L=0,F=z.length;L<F;L++){let O=z[L],q=v(O),T=x%I,tt=T%q.boundary,ct=T+tt;x+=tt,ct!==0&&I-ct<q.storage&&(x+=I-ct),X.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=x,x+=q.storage}}}let C=x%I;return C>0&&(x+=I-C),b.__size=x,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var za=class{constructor(t={}){let{canvas:e=Yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=hi,this.toneMappingExposure=1;let x=this,I=!1,C=0,P=0,U=null,w=-1,y=null,R=new ln,X=new ln,z=null,L=new xe(0),F=0,O=e.width,q=e.height,T=1,tt=null,ct=null,at=new ln(0,0,O,q),At=new ln(0,0,O,q),It=!1,k=new Xs,K=!1,Rt=!1,W=new ke,N=new ke,et=new it,Mt=new ln,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function _t(){return U===null?T:1}let E=n;function Bt(D,pt){return e.getContext(D,pt)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",he,!1),E===null){let pt="webgl2";if(E=Bt(pt,D),E===null)throw Bt(pt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let xt,bt,Dt,dt,vt,A,S,nt,St,wt,mt,Xt,$t,ne,te,Wt,oe,_e,ve,ae,De,Pe,Ge,ft;function se(){xt=new sx(E),xt.init(),Pe=new Fv(E,xt),bt=new jg(E,xt,t,Pe),Dt=new Lv(E,xt),bt.reverseDepthBuffer&&u&&Dt.buffers.depth.setReversed(!0),dt=new ax(E),vt=new _v,A=new Nv(E,xt,Dt,vt,bt,Pe,dt),S=new tx(x),nt=new ix(x),St=new p0(E),Ge=new Jg(E,St),wt=new rx(E,St,dt,Ge),mt=new cx(E,wt,St,dt),ve=new lx(E,bt,A),Wt=new Qg(vt),Xt=new yv(x,S,nt,xt,bt,Ge,Wt),$t=new Hv(x,vt),ne=new bv,te=new Rv(xt),_e=new Zg(x,S,nt,Dt,mt,d,l),oe=new Pv(x,mt,bt),ft=new Vv(E,dt,bt,Dt),ae=new Kg(E,xt,dt),De=new ox(E,xt,dt),dt.programs=Xt.programs,x.capabilities=bt,x.extensions=xt,x.properties=vt,x.renderLists=ne,x.shadowMap=oe,x.state=Dt,x.info=dt}se();let kt=new rh(x,E);this.xr=kt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let D=xt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=xt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(D){D!==void 0&&(T=D,this.setSize(O,q,!1))},this.getSize=function(D){return D.set(O,q)},this.setSize=function(D,pt,Ft=!0){if(kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=D,q=pt,e.width=Math.floor(D*T),e.height=Math.floor(pt*T),Ft===!0&&(e.style.width=D+"px",e.style.height=pt+"px"),this.setViewport(0,0,D,pt)},this.getDrawingBufferSize=function(D){return D.set(O*T,q*T).floor()},this.setDrawingBufferSize=function(D,pt,Ft){O=D,q=pt,T=Ft,e.width=Math.floor(D*Ft),e.height=Math.floor(pt*Ft),this.setViewport(0,0,D,pt)},this.getCurrentViewport=function(D){return D.copy(R)},this.getViewport=function(D){return D.copy(at)},this.setViewport=function(D,pt,Ft,Lt){D.isVector4?at.set(D.x,D.y,D.z,D.w):at.set(D,pt,Ft,Lt),Dt.viewport(R.copy(at).multiplyScalar(T).round())},this.getScissor=function(D){return D.copy(At)},this.setScissor=function(D,pt,Ft,Lt){D.isVector4?At.set(D.x,D.y,D.z,D.w):At.set(D,pt,Ft,Lt),Dt.scissor(X.copy(At).multiplyScalar(T).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(D){Dt.setScissorTest(It=D)},this.setOpaqueSort=function(D){tt=D},this.setTransparentSort=function(D){ct=D},this.getClearColor=function(D){return D.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(D=!0,pt=!0,Ft=!0){let Lt=0;if(D){let gt=!1;if(U!==null){let ee=U.texture.format;gt=ee===Hh||ee===zh||ee===kh}if(gt){let ee=U.texture.type,re=ee===ns||ee===Ws||ee===Mo||ee===Pr||ee===Fh||ee===Bh,ye=_e.getClearColor(),Me=_e.getClearAlpha(),Ce=ye.r,Re=ye.g,be=ye.b;re?(p[0]=Ce,p[1]=Re,p[2]=be,p[3]=Me,E.clearBufferuiv(E.COLOR,0,p)):(v[0]=Ce,v[1]=Re,v[2]=be,v[3]=Me,E.clearBufferiv(E.COLOR,0,v))}else Lt|=E.COLOR_BUFFER_BIT}pt&&(Lt|=E.DEPTH_BUFFER_BIT),Ft&&(Lt|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(Lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",he,!1),ne.dispose(),te.dispose(),vt.dispose(),S.dispose(),nt.dispose(),mt.dispose(),Ge.dispose(),ft.dispose(),Xt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",Xo),kt.removeEventListener("sessionend",qo),Di.stop()};function Vt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let D=dt.autoReset,pt=oe.enabled,Ft=oe.autoUpdate,Lt=oe.needsUpdate,gt=oe.type;se(),dt.autoReset=D,oe.enabled=pt,oe.autoUpdate=Ft,oe.needsUpdate=Lt,oe.type=gt}function he(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ue(D){let pt=D.target;pt.removeEventListener("dispose",Ue),tn(pt)}function tn(D){Tn(D),vt.remove(D)}function Tn(D){let pt=vt.get(D).programs;pt!==void 0&&(pt.forEach(function(Ft){Xt.releaseProgram(Ft)}),D.isShaderMaterial&&Xt.releaseShaderCache(D))}this.renderBufferDirect=function(D,pt,Ft,Lt,gt,ee){pt===null&&(pt=Pt);let re=gt.isMesh&&gt.matrixWorld.determinant()<0,ye=Xi(D,pt,Ft,Lt,gt);Dt.setMaterial(Lt,re);let Me=Ft.index,Ce=1;if(Lt.wireframe===!0){if(Me=wt.getWireframeAttribute(Ft),Me===void 0)return;Ce=2}let Re=Ft.drawRange,be=Ft.attributes.position,He=Re.start*Ce,Oe=(Re.start+Re.count)*Ce;ee!==null&&(He=Math.max(He,ee.start*Ce),Oe=Math.min(Oe,(ee.start+ee.count)*Ce)),Me!==null?(He=Math.max(He,0),Oe=Math.min(Oe,Me.count)):be!=null&&(He=Math.max(He,0),Oe=Math.min(Oe,be.count));let Ze=Oe-He;if(Ze<0||Ze===1/0)return;Ge.setup(gt,Lt,ye,Ft,Me);let Dn,Xe=ae;if(Me!==null&&(Dn=St.get(Me),Xe=De,Xe.setIndex(Dn)),gt.isMesh)Lt.wireframe===!0?(Dt.setLineWidth(Lt.wireframeLinewidth*_t()),Xe.setMode(E.LINES)):Xe.setMode(E.TRIANGLES);else if(gt.isLine){let Ae=Lt.linewidth;Ae===void 0&&(Ae=1),Dt.setLineWidth(Ae*_t()),gt.isLineSegments?Xe.setMode(E.LINES):gt.isLineLoop?Xe.setMode(E.LINE_LOOP):Xe.setMode(E.LINE_STRIP)}else gt.isPoints?Xe.setMode(E.POINTS):gt.isSprite&&Xe.setMode(E.TRIANGLES);if(gt.isBatchedMesh)if(gt._multiDrawInstances!==null)Xe.renderMultiDrawInstances(gt._multiDrawStarts,gt._multiDrawCounts,gt._multiDrawCount,gt._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))Xe.renderMultiDraw(gt._multiDrawStarts,gt._multiDrawCounts,gt._multiDrawCount);else{let Ae=gt._multiDrawStarts,vi=gt._multiDrawCounts,Ye=gt._multiDrawCount,Jn=Me?St.get(Me).bytesPerElement:1,cs=vt.get(Lt).currentProgram.getUniforms();for(let On=0;On<Ye;On++)cs.setValue(E,"_gl_DrawID",On),Xe.render(Ae[On]/Jn,vi[On])}else if(gt.isInstancedMesh)Xe.renderInstances(He,Ze,gt.count);else if(Ft.isInstancedBufferGeometry){let Ae=Ft._maxInstanceCount!==void 0?Ft._maxInstanceCount:1/0,vi=Math.min(Ft.instanceCount,Ae);Xe.renderInstances(He,Ze,vi)}else Xe.render(He,Ze)};function qe(D,pt,Ft){D.transparent===!0&&D.side===Qe&&D.forceSinglePass===!1?(D.side=Xn,D.needsUpdate=!0,nr(D,pt,Ft),D.side=_s,D.needsUpdate=!0,nr(D,pt,Ft),D.side=Qe):nr(D,pt,Ft)}this.compile=function(D,pt,Ft=null){Ft===null&&(Ft=D),m=te.get(Ft),m.init(pt),M.push(m),Ft.traverseVisible(function(gt){gt.isLight&&gt.layers.test(pt.layers)&&(m.pushLight(gt),gt.castShadow&&m.pushShadow(gt))}),D!==Ft&&D.traverseVisible(function(gt){gt.isLight&&gt.layers.test(pt.layers)&&(m.pushLight(gt),gt.castShadow&&m.pushShadow(gt))}),m.setupLights();let Lt=new Set;return D.traverse(function(gt){if(!(gt.isMesh||gt.isPoints||gt.isLine||gt.isSprite))return;let ee=gt.material;if(ee)if(Array.isArray(ee))for(let re=0;re<ee.length;re++){let ye=ee[re];qe(ye,Ft,gt),Lt.add(ye)}else qe(ee,Ft,gt),Lt.add(ee)}),M.pop(),m=null,Lt},this.compileAsync=function(D,pt,Ft=null){let Lt=this.compile(D,pt,Ft);return new Promise(gt=>{function ee(){if(Lt.forEach(function(re){vt.get(re).currentProgram.isReady()&&Lt.delete(re)}),Lt.size===0){gt(D);return}setTimeout(ee,10)}xt.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let dn=null;function oi(D){dn&&dn(D)}function Xo(){Di.stop()}function qo(){Di.start()}let Di=new Kf;Di.setAnimationLoop(oi),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(D){dn=D,kt.setAnimationLoop(D),D===null?Di.stop():Di.start()},kt.addEventListener("sessionstart",Xo),kt.addEventListener("sessionend",qo),this.render=function(D,pt){if(pt!==void 0&&pt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),pt.parent===null&&pt.matrixWorldAutoUpdate===!0&&pt.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(pt),pt=kt.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,pt,U),m=te.get(D,M.length),m.init(pt),M.push(m),N.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),k.setFromProjectionMatrix(N),Rt=this.localClippingEnabled,K=Wt.init(this.clippingPlanes,Rt),g=ne.get(D,b.length),g.init(),b.push(g),kt.enabled===!0&&kt.isPresenting===!0){let ee=x.xr.getDepthSensingMesh();ee!==null&&er(ee,pt,-1/0,x.sortObjects)}er(D,pt,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(tt,ct),lt=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,lt&&_e.addToRenderList(g,D),this.info.render.frame++,K===!0&&Wt.beginShadows();let Ft=m.state.shadowsArray;oe.render(Ft,D,pt),K===!0&&Wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Lt=g.opaque,gt=g.transmissive;if(m.setupLights(),pt.isArrayCamera){let ee=pt.cameras;if(gt.length>0)for(let re=0,ye=ee.length;re<ye;re++){let Me=ee[re];eo(Lt,gt,D,Me)}lt&&_e.render(D);for(let re=0,ye=ee.length;re<ye;re++){let Me=ee[re];to(g,D,Me,Me.viewport)}}else gt.length>0&&eo(Lt,gt,D,pt),lt&&_e.render(D),to(g,D,pt);U!==null&&(A.updateMultisampleRenderTarget(U),A.updateRenderTargetMipmap(U)),D.isScene===!0&&D.onAfterRender(x,D,pt),Ge.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(m=M[M.length-1],K===!0&&Wt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function er(D,pt,Ft,Lt){if(D.visible===!1)return;if(D.layers.test(pt.layers)){if(D.isGroup)Ft=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(pt);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||k.intersectsSprite(D)){Lt&&Mt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(N);let re=mt.update(D),ye=D.material;ye.visible&&g.push(D,re,ye,Ft,Mt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||k.intersectsObject(D))){let re=mt.update(D),ye=D.material;if(Lt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Mt.copy(D.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),Mt.copy(re.boundingSphere.center)),Mt.applyMatrix4(D.matrixWorld).applyMatrix4(N)),Array.isArray(ye)){let Me=re.groups;for(let Ce=0,Re=Me.length;Ce<Re;Ce++){let be=Me[Ce],He=ye[be.materialIndex];He&&He.visible&&g.push(D,re,He,Ft,Mt.z,be)}}else ye.visible&&g.push(D,re,ye,Ft,Mt.z,null)}}let ee=D.children;for(let re=0,ye=ee.length;re<ye;re++)er(ee[re],pt,Ft,Lt)}function to(D,pt,Ft,Lt){let gt=D.opaque,ee=D.transmissive,re=D.transparent;m.setupLightsView(Ft),K===!0&&Wt.setGlobalState(x.clippingPlanes,Ft),Lt&&Dt.viewport(R.copy(Lt)),gt.length>0&&Ps(gt,pt,Ft),ee.length>0&&Ps(ee,pt,Ft),re.length>0&&Ps(re,pt,Ft),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function eo(D,pt,Ft,Lt){if((Ft.isScene===!0?Ft.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Lt.id]===void 0&&(m.state.transmissionRenderTarget[Lt.id]=new un(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?Fn:ns,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let ee=m.state.transmissionRenderTarget[Lt.id],re=Lt.viewport||R;ee.setSize(re.z,re.w);let ye=x.getRenderTarget();x.setRenderTarget(ee),x.getClearColor(L),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),lt&&_e.render(Ft);let Me=x.toneMapping;x.toneMapping=hi;let Ce=Lt.viewport;if(Lt.viewport!==void 0&&(Lt.viewport=void 0),m.setupLightsView(Lt),K===!0&&Wt.setGlobalState(x.clippingPlanes,Lt),Ps(D,Ft,Lt),A.updateMultisampleRenderTarget(ee),A.updateRenderTargetMipmap(ee),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let be=0,He=pt.length;be<He;be++){let Oe=pt[be],Ze=Oe.object,Dn=Oe.geometry,Xe=Oe.material,Ae=Oe.group;if(Xe.side===Qe&&Ze.layers.test(Lt.layers)){let vi=Xe.side;Xe.side=Xn,Xe.needsUpdate=!0,Yo(Ze,Ft,Lt,Dn,Xe,Ae),Xe.side=vi,Xe.needsUpdate=!0,Re=!0}}Re===!0&&(A.updateMultisampleRenderTarget(ee),A.updateRenderTargetMipmap(ee))}x.setRenderTarget(ye),x.setClearColor(L,F),Ce!==void 0&&(Lt.viewport=Ce),x.toneMapping=Me}function Ps(D,pt,Ft){let Lt=pt.isScene===!0?pt.overrideMaterial:null;for(let gt=0,ee=D.length;gt<ee;gt++){let re=D[gt],ye=re.object,Me=re.geometry,Ce=Lt===null?re.material:Lt,Re=re.group;ye.layers.test(Ft.layers)&&Yo(ye,pt,Ft,Me,Ce,Re)}}function Yo(D,pt,Ft,Lt,gt,ee){D.onBeforeRender(x,pt,Ft,Lt,gt,ee),D.modelViewMatrix.multiplyMatrices(Ft.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),gt.onBeforeRender(x,pt,Ft,Lt,D,ee),gt.transparent===!0&&gt.side===Qe&&gt.forceSinglePass===!1?(gt.side=Xn,gt.needsUpdate=!0,x.renderBufferDirect(Ft,pt,Lt,gt,D,ee),gt.side=_s,gt.needsUpdate=!0,x.renderBufferDirect(Ft,pt,Lt,gt,D,ee),gt.side=Qe):x.renderBufferDirect(Ft,pt,Lt,gt,D,ee),D.onAfterRender(x,pt,Ft,Lt,gt,ee)}function nr(D,pt,Ft){pt.isScene!==!0&&(pt=Pt);let Lt=vt.get(D),gt=m.state.lights,ee=m.state.shadowsArray,re=gt.state.version,ye=Xt.getParameters(D,gt.state,ee,pt,Ft),Me=Xt.getProgramCacheKey(ye),Ce=Lt.programs;Lt.environment=D.isMeshStandardMaterial?pt.environment:null,Lt.fog=pt.fog,Lt.envMap=(D.isMeshStandardMaterial?nt:S).get(D.envMap||Lt.environment),Lt.envMapRotation=Lt.environment!==null&&D.envMap===null?pt.environmentRotation:D.envMapRotation,Ce===void 0&&(D.addEventListener("dispose",Ue),Ce=new Map,Lt.programs=Ce);let Re=Ce.get(Me);if(Re!==void 0){if(Lt.currentProgram===Re&&Lt.lightsStateVersion===re)return Ds(D,ye),Re}else ye.uniforms=Xt.getUniforms(D),D.onBeforeCompile(ye,x),Re=Xt.acquireProgram(ye,Me),Ce.set(Me,Re),Lt.uniforms=ye.uniforms;let be=Lt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(be.clippingPlanes=Wt.uniform),Ds(D,ye),Lt.needsLights=no(D),Lt.lightsStateVersion=re,Lt.needsLights&&(be.ambientLightColor.value=gt.state.ambient,be.lightProbe.value=gt.state.probe,be.directionalLights.value=gt.state.directional,be.directionalLightShadows.value=gt.state.directionalShadow,be.spotLights.value=gt.state.spot,be.spotLightShadows.value=gt.state.spotShadow,be.rectAreaLights.value=gt.state.rectArea,be.ltc_1.value=gt.state.rectAreaLTC1,be.ltc_2.value=gt.state.rectAreaLTC2,be.pointLights.value=gt.state.point,be.pointLightShadows.value=gt.state.pointShadow,be.hemisphereLights.value=gt.state.hemi,be.directionalShadowMap.value=gt.state.directionalShadowMap,be.directionalShadowMatrix.value=gt.state.directionalShadowMatrix,be.spotShadowMap.value=gt.state.spotShadowMap,be.spotLightMatrix.value=gt.state.spotLightMatrix,be.spotLightMap.value=gt.state.spotLightMap,be.pointShadowMap.value=gt.state.pointShadowMap,be.pointShadowMatrix.value=gt.state.pointShadowMatrix),Lt.currentProgram=Re,Lt.uniformsList=null,Re}function Wn(D){if(D.uniformsList===null){let pt=D.currentProgram.getUniforms();D.uniformsList=Ar.seqWithValue(pt.seq,D.uniforms)}return D.uniformsList}function Ds(D,pt){let Ft=vt.get(D);Ft.outputColorSpace=pt.outputColorSpace,Ft.batching=pt.batching,Ft.batchingColor=pt.batchingColor,Ft.instancing=pt.instancing,Ft.instancingColor=pt.instancingColor,Ft.instancingMorph=pt.instancingMorph,Ft.skinning=pt.skinning,Ft.morphTargets=pt.morphTargets,Ft.morphNormals=pt.morphNormals,Ft.morphColors=pt.morphColors,Ft.morphTargetsCount=pt.morphTargetsCount,Ft.numClippingPlanes=pt.numClippingPlanes,Ft.numIntersection=pt.numClipIntersection,Ft.vertexAlphas=pt.vertexAlphas,Ft.vertexTangents=pt.vertexTangents,Ft.toneMapping=pt.toneMapping}function Xi(D,pt,Ft,Lt,gt){pt.isScene!==!0&&(pt=Pt),A.resetTextureUnits();let ee=pt.fog,re=Lt.isMeshStandardMaterial?pt.environment:null,ye=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:kr,Me=(Lt.isMeshStandardMaterial?nt:S).get(Lt.envMap||re),Ce=Lt.vertexColors===!0&&!!Ft.attributes.color&&Ft.attributes.color.itemSize===4,Re=!!Ft.attributes.tangent&&(!!Lt.normalMap||Lt.anisotropy>0),be=!!Ft.morphAttributes.position,He=!!Ft.morphAttributes.normal,Oe=!!Ft.morphAttributes.color,Ze=hi;Lt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ze=x.toneMapping);let Dn=Ft.morphAttributes.position||Ft.morphAttributes.normal||Ft.morphAttributes.color,Xe=Dn!==void 0?Dn.length:0,Ae=vt.get(Lt),vi=m.state.lights;if(K===!0&&(Rt===!0||D!==y)){let kn=D===y&&Lt.id===w;Wt.setState(Lt,D,kn)}let Ye=!1;Lt.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==vi.state.version||Ae.outputColorSpace!==ye||gt.isBatchedMesh&&Ae.batching===!1||!gt.isBatchedMesh&&Ae.batching===!0||gt.isBatchedMesh&&Ae.batchingColor===!0&&gt.colorTexture===null||gt.isBatchedMesh&&Ae.batchingColor===!1&&gt.colorTexture!==null||gt.isInstancedMesh&&Ae.instancing===!1||!gt.isInstancedMesh&&Ae.instancing===!0||gt.isSkinnedMesh&&Ae.skinning===!1||!gt.isSkinnedMesh&&Ae.skinning===!0||gt.isInstancedMesh&&Ae.instancingColor===!0&&gt.instanceColor===null||gt.isInstancedMesh&&Ae.instancingColor===!1&&gt.instanceColor!==null||gt.isInstancedMesh&&Ae.instancingMorph===!0&&gt.morphTexture===null||gt.isInstancedMesh&&Ae.instancingMorph===!1&&gt.morphTexture!==null||Ae.envMap!==Me||Lt.fog===!0&&Ae.fog!==ee||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Wt.numPlanes||Ae.numIntersection!==Wt.numIntersection)||Ae.vertexAlphas!==Ce||Ae.vertexTangents!==Re||Ae.morphTargets!==be||Ae.morphNormals!==He||Ae.morphColors!==Oe||Ae.toneMapping!==Ze||Ae.morphTargetsCount!==Xe)&&(Ye=!0):(Ye=!0,Ae.__version=Lt.version);let Jn=Ae.currentProgram;Ye===!0&&(Jn=nr(Lt,pt,gt));let cs=!1,On=!1,yi=!1,en=Jn.getUniforms(),Kn=Ae.uniforms;if(Dt.useProgram(Jn.program)&&(cs=!0,On=!0,yi=!0),Lt.id!==w&&(w=Lt.id,On=!0),cs||y!==D){Dt.buffers.depth.getReversed()?(W.copy(D.projectionMatrix),Zp(W),Jp(W),en.setValue(E,"projectionMatrix",W)):en.setValue(E,"projectionMatrix",D.projectionMatrix),en.setValue(E,"viewMatrix",D.matrixWorldInverse);let _i=en.map.cameraPosition;_i!==void 0&&_i.setValue(E,et.setFromMatrixPosition(D.matrixWorld)),bt.logarithmicDepthBuffer&&en.setValue(E,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Lt.isMeshPhongMaterial||Lt.isMeshToonMaterial||Lt.isMeshLambertMaterial||Lt.isMeshBasicMaterial||Lt.isMeshStandardMaterial||Lt.isShaderMaterial)&&en.setValue(E,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,On=!0,yi=!0)}if(gt.isSkinnedMesh){en.setOptional(E,gt,"bindMatrix"),en.setOptional(E,gt,"bindMatrixInverse");let kn=gt.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),en.setValue(E,"boneTexture",kn.boneTexture,A))}gt.isBatchedMesh&&(en.setOptional(E,gt,"batchingTexture"),en.setValue(E,"batchingTexture",gt._matricesTexture,A),en.setOptional(E,gt,"batchingIdTexture"),en.setValue(E,"batchingIdTexture",gt._indirectTexture,A),en.setOptional(E,gt,"batchingColorTexture"),gt._colorsTexture!==null&&en.setValue(E,"batchingColorTexture",gt._colorsTexture,A));let qi=Ft.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&ve.update(gt,Ft,Jn),(On||Ae.receiveShadow!==gt.receiveShadow)&&(Ae.receiveShadow=gt.receiveShadow,en.setValue(E,"receiveShadow",gt.receiveShadow)),Lt.isMeshGouraudMaterial&&Lt.envMap!==null&&(Kn.envMap.value=Me,Kn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),Lt.isMeshStandardMaterial&&Lt.envMap===null&&pt.environment!==null&&(Kn.envMapIntensity.value=pt.environmentIntensity),On&&(en.setValue(E,"toneMappingExposure",x.toneMappingExposure),Ae.needsLights&&Tl(Kn,yi),ee&&Lt.fog===!0&&$t.refreshFogUniforms(Kn,ee),$t.refreshMaterialUniforms(Kn,Lt,T,q,m.state.transmissionRenderTarget[D.id]),Ar.upload(E,Wn(Ae),Kn,A)),Lt.isShaderMaterial&&Lt.uniformsNeedUpdate===!0&&(Ar.upload(E,Wn(Ae),Kn,A),Lt.uniformsNeedUpdate=!1),Lt.isSpriteMaterial&&en.setValue(E,"center",gt.center),en.setValue(E,"modelViewMatrix",gt.modelViewMatrix),en.setValue(E,"normalMatrix",gt.normalMatrix),en.setValue(E,"modelMatrix",gt.matrixWorld),Lt.isShaderMaterial||Lt.isRawShaderMaterial){let kn=Lt.uniformsGroups;for(let _i=0,Li=kn.length;_i<Li;_i++){let _=kn[_i];ft.update(_,Jn),ft.bind(_,Jn)}}return Jn}function Tl(D,pt){D.ambientLightColor.needsUpdate=pt,D.lightProbe.needsUpdate=pt,D.directionalLights.needsUpdate=pt,D.directionalLightShadows.needsUpdate=pt,D.pointLights.needsUpdate=pt,D.pointLightShadows.needsUpdate=pt,D.spotLights.needsUpdate=pt,D.spotLightShadows.needsUpdate=pt,D.rectAreaLights.needsUpdate=pt,D.hemisphereLights.needsUpdate=pt}function no(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(D,pt,Ft){vt.get(D.texture).__webglTexture=pt,vt.get(D.depthTexture).__webglTexture=Ft;let Lt=vt.get(D);Lt.__hasExternalTextures=!0,Lt.__autoAllocateDepthBuffer=Ft===void 0,Lt.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,pt){let Ft=vt.get(D);Ft.__webglFramebuffer=pt,Ft.__useDefaultFramebuffer=pt===void 0},this.setRenderTarget=function(D,pt=0,Ft=0){U=D,C=pt,P=Ft;let Lt=!0,gt=null,ee=!1,re=!1;if(D){let Me=vt.get(D);if(Me.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(E.FRAMEBUFFER,null),Lt=!1;else if(Me.__webglFramebuffer===void 0)A.setupRenderTarget(D);else if(Me.__hasExternalTextures)A.rebindTextures(D,vt.get(D.texture).__webglTexture,vt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let be=D.depthTexture;if(Me.__boundDepthTexture!==be){if(be!==null&&vt.has(be)&&(D.width!==be.image.width||D.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(D)}}let Ce=D.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(re=!0);let Re=vt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Re[pt])?gt=Re[pt][Ft]:gt=Re[pt],ee=!0):D.samples>0&&A.useMultisampledRTT(D)===!1?gt=vt.get(D).__webglMultisampledFramebuffer:Array.isArray(Re)?gt=Re[Ft]:gt=Re,R.copy(D.viewport),X.copy(D.scissor),z=D.scissorTest}else R.copy(at).multiplyScalar(T).floor(),X.copy(At).multiplyScalar(T).floor(),z=It;if(Dt.bindFramebuffer(E.FRAMEBUFFER,gt)&&Lt&&Dt.drawBuffers(D,gt),Dt.viewport(R),Dt.scissor(X),Dt.setScissorTest(z),ee){let Me=vt.get(D.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Me.__webglTexture,Ft)}else if(re){let Me=vt.get(D.texture),Ce=pt||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Me.__webglTexture,Ft||0,Ce)}w=-1},this.readRenderTargetPixels=function(D,pt,Ft,Lt,gt,ee,re){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=vt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&re!==void 0&&(ye=ye[re]),ye){Dt.bindFramebuffer(E.FRAMEBUFFER,ye);try{let Me=D.texture,Ce=Me.format,Re=Me.type;if(!bt.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}pt>=0&&pt<=D.width-Lt&&Ft>=0&&Ft<=D.height-gt&&E.readPixels(pt,Ft,Lt,gt,Pe.convert(Ce),Pe.convert(Re),ee)}finally{let Me=U!==null?vt.get(U).__webglFramebuffer:null;Dt.bindFramebuffer(E.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(D,pt,Ft,Lt,gt,ee,re){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=vt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&re!==void 0&&(ye=ye[re]),ye){let Me=D.texture,Ce=Me.format,Re=Me.type;if(!bt.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(pt>=0&&pt<=D.width-Lt&&Ft>=0&&Ft<=D.height-gt){Dt.bindFramebuffer(E.FRAMEBUFFER,ye);let be=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,be),E.bufferData(E.PIXEL_PACK_BUFFER,ee.byteLength,E.STREAM_READ),E.readPixels(pt,Ft,Lt,gt,Pe.convert(Ce),Pe.convert(Re),0);let He=U!==null?vt.get(U).__webglFramebuffer:null;Dt.bindFramebuffer(E.FRAMEBUFFER,He);let Oe=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await $p(E,Oe,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,be),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ee),E.deleteBuffer(be),E.deleteSync(Oe),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,pt=null,Ft=0){D.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),pt=arguments[0]||null,D=arguments[1]);let Lt=Math.pow(2,-Ft),gt=Math.floor(D.image.width*Lt),ee=Math.floor(D.image.height*Lt),re=pt!==null?pt.x:0,ye=pt!==null?pt.y:0;A.setTexture2D(D,0),E.copyTexSubImage2D(E.TEXTURE_2D,Ft,0,0,re,ye,gt,ee),Dt.unbindTexture()},this.copyTextureToTexture=function(D,pt,Ft=null,Lt=null,gt=0){D.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),Lt=arguments[0]||null,D=arguments[1],pt=arguments[2],gt=arguments[3]||0,Ft=null);let ee,re,ye,Me,Ce,Re,be,He,Oe,Ze=D.isCompressedTexture?D.mipmaps[gt]:D.image;Ft!==null?(ee=Ft.max.x-Ft.min.x,re=Ft.max.y-Ft.min.y,ye=Ft.isBox3?Ft.max.z-Ft.min.z:1,Me=Ft.min.x,Ce=Ft.min.y,Re=Ft.isBox3?Ft.min.z:0):(ee=Ze.width,re=Ze.height,ye=Ze.depth||1,Me=0,Ce=0,Re=0),Lt!==null?(be=Lt.x,He=Lt.y,Oe=Lt.z):(be=0,He=0,Oe=0);let Dn=Pe.convert(pt.format),Xe=Pe.convert(pt.type),Ae;pt.isData3DTexture?(A.setTexture3D(pt,0),Ae=E.TEXTURE_3D):pt.isDataArrayTexture||pt.isCompressedArrayTexture?(A.setTexture2DArray(pt,0),Ae=E.TEXTURE_2D_ARRAY):(A.setTexture2D(pt,0),Ae=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,pt.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pt.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,pt.unpackAlignment);let vi=E.getParameter(E.UNPACK_ROW_LENGTH),Ye=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Jn=E.getParameter(E.UNPACK_SKIP_PIXELS),cs=E.getParameter(E.UNPACK_SKIP_ROWS),On=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ze.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ze.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Me),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ce),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Re);let yi=D.isDataArrayTexture||D.isData3DTexture,en=pt.isDataArrayTexture||pt.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let Kn=vt.get(D),qi=vt.get(pt),kn=vt.get(Kn.__renderTarget),_i=vt.get(qi.__renderTarget);Dt.bindFramebuffer(E.READ_FRAMEBUFFER,kn.__webglFramebuffer),Dt.bindFramebuffer(E.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let Li=0;Li<ye;Li++)yi&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,vt.get(D).__webglTexture,gt,Re+Li),D.isDepthTexture?(en&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,vt.get(pt).__webglTexture,gt,Oe+Li),E.blitFramebuffer(Me,Ce,ee,re,be,He,ee,re,E.DEPTH_BUFFER_BIT,E.NEAREST)):en?E.copyTexSubImage3D(Ae,gt,be,He,Oe+Li,Me,Ce,ee,re):E.copyTexSubImage2D(Ae,gt,be,He,Oe+Li,Me,Ce,ee,re);Dt.bindFramebuffer(E.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else en?D.isDataTexture||D.isData3DTexture?E.texSubImage3D(Ae,gt,be,He,Oe,ee,re,ye,Dn,Xe,Ze.data):pt.isCompressedArrayTexture?E.compressedTexSubImage3D(Ae,gt,be,He,Oe,ee,re,ye,Dn,Ze.data):E.texSubImage3D(Ae,gt,be,He,Oe,ee,re,ye,Dn,Xe,Ze):D.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,gt,be,He,ee,re,Dn,Xe,Ze.data):D.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,gt,be,He,Ze.width,Ze.height,Dn,Ze.data):E.texSubImage2D(E.TEXTURE_2D,gt,be,He,ee,re,Dn,Xe,Ze);E.pixelStorei(E.UNPACK_ROW_LENGTH,vi),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ye),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Jn),E.pixelStorei(E.UNPACK_SKIP_ROWS,cs),E.pixelStorei(E.UNPACK_SKIP_IMAGES,On),gt===0&&pt.generateMipmaps&&E.generateMipmap(Ae),Dt.unbindTexture()},this.copyTextureToTexture3D=function(D,pt,Ft=null,Lt=null,gt=0){return D.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Ft=arguments[0]||null,Lt=arguments[1]||null,D=arguments[2],pt=arguments[3],gt=arguments[4]||0),fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,pt,Ft,Lt,gt)},this.initRenderTarget=function(D){vt.get(D).__webglFramebuffer===void 0&&A.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?A.setTextureCube(D,0):D.isData3DTexture?A.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?A.setTexture2DArray(D,0):A.setTexture2D(D,0),Dt.unbindTexture()},this.resetState=function(){C=0,P=0,U=null,Dt.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ve._getUnpackColorSpace()}},Nr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Es=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zn=new it,To=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ao=class extends ws{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xr,ao=new it,vr=new it,yr=new it,_r=new Gt,lo=new Gt,nd=new ke,ga=new it,co=new it,xa=new it,vf=new Gt,ec=new Gt,yf=new Gt,Va=class extends fn{constructor(t=new Ao){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ha(e,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new To(n,3,0,!1)),xr.setAttribute("uv",new To(n,2,3,!1))}this.geometry=xr,this.material=t,this.center=new Gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),nd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;va(ga.set(-.5,-.5,0),yr,o,vr,s,r),va(co.set(.5,-.5,0),yr,o,vr,s,r),va(xa.set(.5,.5,0),yr,o,vr,s,r),vf.set(0,0),ec.set(1,0),yf.set(1,1);let a=t.ray.intersectTriangle(ga,co,xa,!1,ao);if(a===null&&(va(co.set(-.5,.5,0),yr,o,vr,s,r),ec.set(0,1),a=t.ray.intersectTriangle(ga,xa,co,!1,ao),a===null))return;let l=t.ray.origin.distanceTo(ao);l<t.near||l>t.far||e.push({distance:l,point:ao.clone(),uv:vs.getInterpolation(ao,ga,co,xa,vf,ec,yf,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function va(i,t,e,n,s,r){_r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(lo.x=r*_r.x-s*_r.y,lo.y=s*_r.x+r*_r.y):lo.copy(_r),i.copy(t),i.x+=lo.x,i.y+=lo.y,i.applyMatrix4(nd)}var ya=new it,_f=new it,Ga=class extends fn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){ya.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(ya);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){ya.setFromMatrixPosition(t.matrixWorld),_f.setFromMatrixPosition(this.matrixWorld);let n=ya.distanceTo(_f)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var oh=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ei,h=ei,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new ke,Mf=new ke,_a=[],bf=new is,Gv=new ke,ho=new Ne,uo=new ss,qn=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),bf.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),uo.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),Mf.multiplyMatrices(n,Mr),ho.matrixWorld=Mf,ho.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oh(new Float32Array(s*this.count),s,this.count,Oh,Fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Yn=class extends Sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Gt:new it);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new it,s=[],r=[],o=[],a=new it,l=new ke;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new it)}r[0]=new it,o[0]=new it;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(In(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(In(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ro=class extends ui{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ah=class extends Ro{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ma=new it,nc=new Xh,ic=new Xh,sc=new Xh,lh=class extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new it){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ma.subVectors(s[0],s[1]).add(s[0]),c=Ma);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),nc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),ic.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),sc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ic.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),sc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(nc.calc(l),ic.calc(l),sc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Wv(i,t){let e=1-i;return e*e*t}function Xv(i,t){return 2*(1-i)*i*t}function qv(i,t){return i*i*t}function vo(i,t,e,n){return Wv(i,t)+Xv(i,e)+qv(i,n)}function Yv(i,t){let e=1-i;return e*e*e*t}function $v(i,t){let e=1-i;return 3*e*e*i*t}function Zv(i,t){return 3*(1-i)*i*i*t}function Jv(i,t){return i*i*i*t}function yo(i,t,e,n,s){return Yv(i,t)+$v(i,e)+Zv(i,n)+Jv(i,s)}var Wa=class extends ui{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(t,s.x,r.x,o.x,a.x),yo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ch=class extends ui{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(t,s.x,r.x,o.x,a.x),yo(t,s.y,r.y,o.y,a.y),yo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends ui{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hh=class extends ui{constructor(t=new it,e=new it){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends ui{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uh=class extends ui{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y),vo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Sf(a,l.x,c.x,h.x,f.x),Sf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},fh=Object.freeze({__proto__:null,ArcCurve:ah,CatmullRomCurve3:lh,CubicBezierCurve:Wa,CubicBezierCurve3:ch,EllipseCurve:Ro,LineCurve:Xa,LineCurve3:hh,QuadraticBezierCurve:qa,QuadraticBezierCurve3:uh,SplineCurve:Ya}),dh=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new fh[s.type]().fromJSON(s))}return this}},$a=class extends dh{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xa(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qa(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Wa(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s),new Gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ro(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Co=class i extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new it,h=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ni=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],g=n/2,m=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(d,2));function b(){let x=new it,I=new it,C=0,P=(e-t)/n;for(let U=0;U<=r;U++){let w=[],y=U/r,R=y*(e-t)+t;for(let X=0;X<=s;X++){let z=X/s,L=z*l+a,F=Math.sin(L),O=Math.cos(L);I.x=R*F,I.y=-y*n+g,I.z=R*O,f.push(I.x,I.y,I.z),x.set(F,P,O).normalize(),u.push(x.x,x.y,x.z),d.push(z,1-y),w.push(p++)}v.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){let y=v[w][U],R=v[w+1][U],X=v[w+1][U+1],z=v[w][U+1];(t>0||w!==0)&&(h.push(y,R,z),C+=3),(e>0||w!==r-1)&&(h.push(R,X,z),C+=3)}c.addGroup(m,C,0),m+=C}function M(x){let I=p,C=new Gt,P=new it,U=0,w=x===!0?t:e,y=x===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,g*y,0),u.push(0,y,0),d.push(.5,.5),p++;let R=p;for(let X=0;X<=s;X++){let L=X/s*l+a,F=Math.cos(L),O=Math.sin(L);P.x=w*O,P.y=g*y,P.z=w*F,f.push(P.x,P.y,P.z),u.push(0,y,0),C.x=F*.5+.5,C.y=O*.5*y+.5,d.push(C.x,C.y),p++}for(let X=0;X<s;X++){let z=I+X,L=R+X;x===!0?h.push(L,L+1,z):h.push(L+1,L,z),U+=3}c.addGroup(m,U,x===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Za=class i extends We{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new it,x=new it,I=new it;for(let C=0;C<e.length;C+=3)d(e[C+0],M),d(e[C+1],x),d(e[C+2],I),l(M,x,I,b)}function l(b,M,x,I){let C=I+1,P=[];for(let U=0;U<=C;U++){P[U]=[];let w=b.clone().lerp(x,U/C),y=M.clone().lerp(x,U/C),R=C-U;for(let X=0;X<=R;X++)X===0&&U===C?P[U][X]=w:P[U][X]=w.clone().lerp(y,X/R)}for(let U=0;U<C;U++)for(let w=0;w<2*(C-U)-1;w++){let y=Math.floor(w/2);w%2===0?(u(P[U][y+1]),u(P[U+1][y]),u(P[U][y])):(u(P[U][y+1]),u(P[U+1][y+1]),u(P[U+1][y]))}}function c(b){let M=new it;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(b),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let b=new it;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let x=g(b)/2/Math.PI+.5,I=m(b)/Math.PI+.5;o.push(x,1-I)}p(),f()}function f(){for(let b=0;b<o.length;b+=6){let M=o[b+0],x=o[b+2],I=o[b+4],C=Math.max(M,x,I),P=Math.min(M,x,I);C>.9&&P<.1&&(M<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,M){let x=b*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function p(){let b=new it,M=new it,x=new it,I=new it,C=new Gt,P=new Gt,U=new Gt;for(let w=0,y=0;w<r.length;w+=9,y+=6){b.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),C.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),U.set(o[y+4],o[y+5]),I.copy(b).add(M).add(x).divideScalar(3);let R=g(I);v(C,y+0,b,R),v(P,y+2,M,R),v(U,y+4,x,R)}}function v(b,M,x,I){I<0&&b.x===1&&(o[M]=b.x-1),x.x===0&&x.z===0&&(o[M]=I/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Ja=class i extends Za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var fi=class extends $a{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new $a().fromJSON(s))}return this}},Kv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=id(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=ny(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)f=i[p],u=i[p+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Io(r,o,e,a,l,d,0),o}};function id(i,t,e,n,s){let r,o;if(s===dy(i,t,e,n)>0)for(r=t;r<e;r+=n)o=wf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=wf(r,i[r],i[r+1],o);return o&&ll(o,o.next)&&(Do(o),o=o.next),o}function qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ll(e,e.next)||hn(e.prev,e,e.next)===0)){if(Do(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Io(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ay(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Qv(i,n,s,r):jv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Do(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ty(qs(i),t,e),Io(i,t,e,n,s,r,2)):o===2&&ey(i,t,e,n,s,r):Io(qs(i),t,e,n,s,r,1);break}}}function jv(i){let t=i.prev,e=i,n=i.next;if(hn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Sr(s,a,r,l,o,c,p.x,p.y)&&hn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(hn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<f?h<u?h:u:f<u?f:u,v=a>l?a>c?a:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,m=ph(d,p,t,e,n),b=ph(v,g,t,e,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=m&&x&&x.z<=b;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Sr(a,h,l,f,c,u,M.x,M.y)&&hn(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Sr(a,h,l,f,c,u,x.x,x.y)&&hn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Sr(a,h,l,f,c,u,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Sr(a,h,l,f,c,u,x.x,x.y)&&hn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ty(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ll(s,r)&&sd(s,n,n.next,r)&&Po(s,r)&&Po(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Do(n),Do(n.next),n=i=r),n=n.next}while(n!==i);return qs(n)}function ey(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hy(o,a)){let l=rd(o,a);o=qs(o,o.next),l=qs(l,l.next),Io(o,t,e,n,s,r,0),Io(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ny(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=id(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(cy(c));for(s.sort(iy),r=0;r<s.length;r++)e=sy(s[r],e);return e}function iy(i,t){return i.x-t.x}function sy(i,t){let e=ry(i,t);if(!e)return t;let n=rd(e,i);return qs(n,n.next),qs(e,e.next)}function ry(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Sr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Po(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&oy(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function oy(i,t){return hn(i.prev,i,t.prev)<0&&hn(t.next,i,i.next)<0}function ay(i,t,e,n){let s=i;do s.z===0&&(s.z=ph(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ly(s)}function ly(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function ph(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function hy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!uy(i,t)&&(Po(i,t)&&Po(t,i)&&fy(i,t)&&(hn(i.prev,i,t.prev)||hn(i,t.prev,t))||ll(i,t)&&hn(i.prev,i,i.next)>0&&hn(t.prev,t,t.next)>0)}function hn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ll(i,t){return i.x===t.x&&i.y===t.y}function sd(i,t,e,n){let s=Sa(hn(i,t,e)),r=Sa(hn(i,t,n)),o=Sa(hn(e,n,i)),a=Sa(hn(e,n,t));return!!(s!==r&&o!==a||s===0&&ba(i,e,t)||r===0&&ba(i,n,t)||o===0&&ba(e,i,n)||a===0&&ba(e,t,n))}function ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sa(i){return i>0?1:i<0?-1:0}function uy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Po(i,t){return hn(i.prev,i,i.next)<0?hn(i,t,i.next)>=0&&hn(i,i.prev,t)>=0:hn(i,t,i.prev)<0||hn(i,i.next,t)<0}function fy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rd(i,t){let e=new mh(i.i,i.x,i.y),n=new mh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wf(i,t,e,n){let s=new mh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Do(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ef(t),Tf(n,t);let o=t.length;e.forEach(Ef);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Tf(n,e[l]);let a=Kv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ef(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Tf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ka=class i extends We{constructor(t=new fi([new Gt(.5,.5),new Gt(-.5,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:py,M,x=!1,I,C,P,U;m&&(M=m.getSpacedPoints(h),x=!0,u=!1,I=m.computeFrenetFrames(h,!1),C=new it,P=new it,U=new it),u||(g=0,d=0,p=0,v=0);let w=a.extractPoints(c),y=w.shape,R=w.holes;if(!ys.isClockWise(y)){y=y.reverse();for(let lt=0,_t=R.length;lt<_t;lt++){let E=R[lt];ys.isClockWise(E)&&(R[lt]=E.reverse())}}let z=ys.triangulateShape(y,R),L=y;for(let lt=0,_t=R.length;lt<_t;lt++){let E=R[lt];y=y.concat(E)}function F(lt,_t,E){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(_t,E)}let O=y.length,q=z.length;function T(lt,_t,E){let Bt,xt,bt,Dt=lt.x-_t.x,dt=lt.y-_t.y,vt=E.x-lt.x,A=E.y-lt.y,S=Dt*Dt+dt*dt,nt=Dt*A-dt*vt;if(Math.abs(nt)>Number.EPSILON){let St=Math.sqrt(S),wt=Math.sqrt(vt*vt+A*A),mt=_t.x-dt/St,Xt=_t.y+Dt/St,$t=E.x-A/wt,ne=E.y+vt/wt,te=(($t-mt)*A-(ne-Xt)*vt)/(Dt*A-dt*vt);Bt=mt+Dt*te-lt.x,xt=Xt+dt*te-lt.y;let Wt=Bt*Bt+xt*xt;if(Wt<=2)return new Gt(Bt,xt);bt=Math.sqrt(Wt/2)}else{let St=!1;Dt>Number.EPSILON?vt>Number.EPSILON&&(St=!0):Dt<-Number.EPSILON?vt<-Number.EPSILON&&(St=!0):Math.sign(dt)===Math.sign(A)&&(St=!0),St?(Bt=-dt,xt=Dt,bt=Math.sqrt(S)):(Bt=Dt,xt=dt,bt=Math.sqrt(S/2))}return new Gt(Bt/bt,xt/bt)}let tt=[];for(let lt=0,_t=L.length,E=_t-1,Bt=lt+1;lt<_t;lt++,E++,Bt++)E===_t&&(E=0),Bt===_t&&(Bt=0),tt[lt]=T(L[lt],L[E],L[Bt]);let ct=[],at,At=tt.concat();for(let lt=0,_t=R.length;lt<_t;lt++){let E=R[lt];at=[];for(let Bt=0,xt=E.length,bt=xt-1,Dt=Bt+1;Bt<xt;Bt++,bt++,Dt++)bt===xt&&(bt=0),Dt===xt&&(Dt=0),at[Bt]=T(E[Bt],E[bt],E[Dt]);ct.push(at),At=At.concat(at)}for(let lt=0;lt<g;lt++){let _t=lt/g,E=d*Math.cos(_t*Math.PI/2),Bt=p*Math.sin(_t*Math.PI/2)+v;for(let xt=0,bt=L.length;xt<bt;xt++){let Dt=F(L[xt],tt[xt],Bt);W(Dt.x,Dt.y,-E)}for(let xt=0,bt=R.length;xt<bt;xt++){let Dt=R[xt];at=ct[xt];for(let dt=0,vt=Dt.length;dt<vt;dt++){let A=F(Dt[dt],at[dt],Bt);W(A.x,A.y,-E)}}}let It=p+v;for(let lt=0;lt<O;lt++){let _t=u?F(y[lt],At[lt],It):y[lt];x?(P.copy(I.normals[0]).multiplyScalar(_t.x),C.copy(I.binormals[0]).multiplyScalar(_t.y),U.copy(M[0]).add(P).add(C),W(U.x,U.y,U.z)):W(_t.x,_t.y,0)}for(let lt=1;lt<=h;lt++)for(let _t=0;_t<O;_t++){let E=u?F(y[_t],At[_t],It):y[_t];x?(P.copy(I.normals[lt]).multiplyScalar(E.x),C.copy(I.binormals[lt]).multiplyScalar(E.y),U.copy(M[lt]).add(P).add(C),W(U.x,U.y,U.z)):W(E.x,E.y,f/h*lt)}for(let lt=g-1;lt>=0;lt--){let _t=lt/g,E=d*Math.cos(_t*Math.PI/2),Bt=p*Math.sin(_t*Math.PI/2)+v;for(let xt=0,bt=L.length;xt<bt;xt++){let Dt=F(L[xt],tt[xt],Bt);W(Dt.x,Dt.y,f+E)}for(let xt=0,bt=R.length;xt<bt;xt++){let Dt=R[xt];at=ct[xt];for(let dt=0,vt=Dt.length;dt<vt;dt++){let A=F(Dt[dt],at[dt],Bt);x?W(A.x,A.y+M[h-1].y,M[h-1].x+E):W(A.x,A.y,f+E)}}}k(),K();function k(){let lt=s.length/3;if(u){let _t=0,E=O*_t;for(let Bt=0;Bt<q;Bt++){let xt=z[Bt];N(xt[2]+E,xt[1]+E,xt[0]+E)}_t=h+g*2,E=O*_t;for(let Bt=0;Bt<q;Bt++){let xt=z[Bt];N(xt[0]+E,xt[1]+E,xt[2]+E)}}else{for(let _t=0;_t<q;_t++){let E=z[_t];N(E[2],E[1],E[0])}for(let _t=0;_t<q;_t++){let E=z[_t];N(E[0]+O*h,E[1]+O*h,E[2]+O*h)}}n.addGroup(lt,s.length/3-lt,0)}function K(){let lt=s.length/3,_t=0;Rt(L,_t),_t+=L.length;for(let E=0,Bt=R.length;E<Bt;E++){let xt=R[E];Rt(xt,_t),_t+=xt.length}n.addGroup(lt,s.length/3-lt,1)}function Rt(lt,_t){let E=lt.length;for(;--E>=0;){let Bt=E,xt=E-1;xt<0&&(xt=lt.length-1);for(let bt=0,Dt=h+g*2;bt<Dt;bt++){let dt=O*bt,vt=O*(bt+1),A=_t+Bt+dt,S=_t+xt+dt,nt=_t+xt+vt,St=_t+Bt+vt;et(A,S,nt,St)}}}function W(lt,_t,E){l.push(lt),l.push(_t),l.push(E)}function N(lt,_t,E){Mt(lt),Mt(_t),Mt(E);let Bt=s.length/3,xt=b.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);Pt(xt[0]),Pt(xt[1]),Pt(xt[2])}function et(lt,_t,E,Bt){Mt(lt),Mt(_t),Mt(Bt),Mt(_t),Mt(E),Mt(Bt);let xt=s.length/3,bt=b.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);Pt(bt[0]),Pt(bt[1]),Pt(bt[3]),Pt(bt[1]),Pt(bt[2]),Pt(bt[3])}function Mt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function Pt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return my(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fh[s.type]().fromJSON(s)),new i(n,t.options)}},py={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Gt(r,o),new Gt(a,l),new Gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Gt(o,1-l),new Gt(c,1-f),new Gt(u,1-p),new Gt(v,1-m)]:[new Gt(a,1-l),new Gt(h,1-f),new Gt(d,1-p),new Gt(g,1-m)]}};function my(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ys=class i extends Za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var $s=class i extends We{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new it,p=new Gt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let b=m+g,M=b,x=b+n+1,I=b+n+2,C=b+1;a.push(M,x,C),a.push(x,I,C)}}this.setIndex(a),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},os=class i extends We{constructor(t=new fi([new Gt(0,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;ys.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];ys.isClockWise(b)===!0&&(p[g]=b.reverse())}let v=ys.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];d=d.concat(b)}for(let g=0,m=d.length;g<m;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,m=v.length;g<m;g++){let b=v[g],M=b[0]+f,x=b[1]+f,I=b[2]+f;n.push(M,x,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gy(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function gy(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ts=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new it,u=new it,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let I=0;I<=e;I++){let C=I/e;f.x=-t*Math.cos(s+C*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+C*r)*Math.sin(o+M*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(C+x,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let M=h[m][b+1],x=h[m][b],I=h[m+1][b],C=h[m+1][b+1];(m!==0||o>0)&&d.push(M,x,C),(m!==n-1||l<Math.PI)&&d.push(x,I,C)}this.setIndex(d),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ja=class extends sn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Ke=class extends ws{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xf,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function wa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gh=class extends Fr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bu:r=t,a=2*e-n;break;case Su:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:o=t,l=2*n-e;break;case Su:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+b*o[c+I]+M*o[l+I]+x*o[f+I];return r}},xh=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},vh=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case Gc:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&xy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=Gc;var Zs=class extends Ai{constructor(t,e,n){super(t,e,n)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Ia;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends Ai{};yh.prototype.ValueTypeName="color";var _h=class extends Ai{};_h.prototype.ValueTypeName="number";var Mh=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ki.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qa=class extends Ai{InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Ai{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Ia;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends Ai{};bh.prototype.ValueTypeName="vector";var Af={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Sh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},vy=new Sh,Lo=class{constructor(t){this.manager=t!==void 0?t:vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var wh=class extends Lo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Af.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=So("img");function l(){h(),Af.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var tl=class extends Lo{constructor(t){super(t)}load(t,e,n,s){let r=new Sn,o=new wh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},el=class extends fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},nl=class extends el{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rc=new ke,Rf=new it,Cf=new it,Eh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rf),Cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cf),e.updateMatrixWorld(),rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Th=class extends Eh{constructor(){super(new Hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends el{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Th}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var il=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=If(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=If();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function If(){return performance.now()}var qh="\\[\\]\\.:\\/",yy=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",_y="[^"+qh.replace("\\.","")+"]",My=/((?:WC+[\/:])*)/.source.replace("WC",Yh),by=/(WCOD+)?/.source.replace("WCOD",_y),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),Ey=new RegExp("^"+My+by+Sy+wy+"$"),Ty=["material","materials","bones","map"],Ah=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yy,"")}static parseTrackName(t){let e=Ey.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ty.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Ah;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n1=new Float32Array(1);var Pf=new ke,sl=class{constructor(t,e,n=0,s=1/0){this.ray=new Ua(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(t,e=!0,n=[]){return Rh(t,this,n,e),n.sort(Df),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Rh(t[s],this,n,e);return n.sort(Df),n}};function Df(i,t){return i.distance-t.distance}function Rh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Rh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var cl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ay=new Hi(-1,1,1,-1,0,1),$h=class extends We{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}},Ry=new $h,Rs=class{constructor(t){this._mesh=new Ne(Ry,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ay)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Vr=class extends ii{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof sn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=As.clone(t.uniforms),this.material=new sn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Rs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Uo=class extends ii{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},hl=class extends ii{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ul=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Gt);this._width=n.width,this._height=n.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vr(cl),this.copyPass.material.blending=Bi,this.clock=new il}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Uo!==void 0&&(o instanceof Uo?n=!0:o instanceof hl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fl=class extends ii{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xe}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var od={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Gr=class i extends ii{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Gt(t.x,t.y):new Gt(256,256),this.clearColor=new xe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,o,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new un(r,o,{type:Fn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new un(r,o,{type:Fn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=od;this.highPassUniforms=As.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Gt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new it(1,1,1),new it(1,1,1),new it(1,1,1),new it(1,1,1),new it(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=cl;this.copyUniforms=As.clone(h.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ms,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new xe,this.oldClearAlpha=1,this.basic=new Mn,this.fsQuad=new Rs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Gt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new sn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Gt(.5,.5)},direction:{value:new Gt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new sn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Gr.BlurDirectionX=new Gt(1,0);Gr.BlurDirectionY=new Gt(0,1);var ad={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var dl=class extends ii{constructor(){super();let t=ad;this.uniforms=As.clone(t.uniforms),this.material=new ja({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Rs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ve.getTransfer(this._outputColorSpace)===Je&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ih?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ph?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Or?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Gn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new We,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=ld(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let p=ld(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function ld(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new nn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);a.setComponent(u+f,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function No(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,M=a.length;b<M;b++){let x=a[b],I=i.attributes[x];l[x]=new I.constructor(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let C=i.morphAttributes[x];C&&(c[x]||(c[x]=[]),C.forEach((P,U)=>{let w=new P.array.constructor(P.count*P.itemSize);c[x][U]=new P.constructor(w,P.itemSize,P.normalized)}))}let d=t*.5,p=Math.log10(1/t),v=Math.pow(10,p),g=d*v;for(let b=0;b<r;b++){let M=n?n.getX(b):b,x="";for(let I=0,C=a.length;I<C;I++){let P=a[I],U=i.getAttribute(P),w=U.itemSize;for(let y=0;y<w;y++)x+=`${~~(U[f[y]](M)*v+g)},`}if(x in e)h.push(e[x]);else{for(let I=0,C=a.length;I<C;I++){let P=a[I],U=i.getAttribute(P),w=i.morphAttributes[P],y=U.itemSize,R=l[P],X=c[P];for(let z=0;z<y;z++){let L=f[z],F=u[z];if(R[F](o,U[L](M)),w)for(let O=0,q=w.length;O<q;O++)X[O][F](o,w[O][L](M))}}e[x]=o,h.push(o),o++}}let m=i.clone();for(let b in i.attributes){let M=l[b];if(m.setAttribute(b,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),b in c)for(let x=0;x<c[b].length;x++){let I=c[b][x];m.morphAttributes[b][x]=new I.constructor(I.array.slice(0,o*I.itemSize),I.itemSize,I.normalized)}}return m.setIndex(h),m}function $e(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Wr=(i,t=2)=>Math.round(i*10**t)/10**t;function Cn(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l?Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)):0;return Math.hypot(i-e-o*c,t-n-a*c)}function as(i,t){let e=[...i].sort((x,I)=>x[0]-I[0]||x[1]-I[1]),n=(x,I,C)=>(I[0]-x[0])*(C[1]-x[1])-(I[1]-x[1])*(C[0]-x[0]),s=[],r=[];for(let x of e){for(;s.length>=2&&n(s[s.length-2],s[s.length-1],x)<=0;)s.pop();s.push(x)}for(let x of e.reverse()){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],x)<=0;)r.pop();r.push(x)}let o=s.slice(0,-1).concat(r.slice(0,-1)),a=null;for(let x=0;x<o.length;x++){let I=o[x],C=o[(x+1)%o.length],P=Math.hypot(C[0]-I[0],C[1]-I[1]);if(P<1e-6)continue;let U=(C[0]-I[0])/P,w=(C[1]-I[1])/P,y=1e9,R=-1e9,X=1e9,z=-1e9;for(let[F,O]of o){let q=F*U+O*w,T=-F*w+O*U;q<y&&(y=q),q>R&&(R=q),T<X&&(X=T),T>z&&(z=T)}let L=(R-y)*(z-X);(!a||L<a.A)&&(a={A:L,ux:U,uy:w,s0:y,s1:R,t0:X,t1:z})}if(!a)return null;let{ux:l,uy:c,s0:h,s1:f,t0:u,t1:d}=a,p=f-h,v=d-u,g=(h+f)/2,m=(u+d)/2,b=g*l-m*c,M=g*c+m*l;return p<v&&([l,c]=[-c,l],[p,v]=[v,p]),p<.5||v<.5?null:{c:[Wr(b),Wr(M)],u:[Wr(l,4),Wr(c,4)],a:Wr(p/2),b:Wr(v/2),fill:t/Math.max(1,p*v)}}var Bn=class{constructor(t){this.half=t,this.n=Math.ceil(2*t),this.d=new Uint8Array(this.n*this.n)}at(t,e){let n=Math.floor(t+this.half),s=Math.floor(e+this.half);return n>=0&&s>=0&&n<this.n&&s<this.n?this.d[s*this.n+n]:0}fill(t){let{n:e,half:n,d:s}=this,r=1e9,o=-1e9;for(let a of t)for(let l of a)l[1]<r&&(r=l[1]),l[1]>o&&(o=l[1]);for(let a=Math.max(0,Math.floor(r+n));a<=Math.min(e-1,Math.floor(o+n));a++){let l=a-n+.5,c=[];for(let h of t)for(let f=0;f<h.length;f++){let u=h[f],d=h[(f+1)%h.length];u[1]>l!=d[1]>l&&c.push(u[0]+(l-u[1])/(d[1]-u[1])*(d[0]-u[0]))}c.sort((h,f)=>h-f);for(let h=0;h+1<c.length;h+=2)for(let f=Math.max(0,Math.round(c[h]+n));f<Math.min(e,Math.round(c[h+1]+n));f++)s[a*e+f]=1}}stroke(t,e,n=!1){let{n:s,half:r,d:o}=this,a=n?t.length:t.length-1;for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%t.length],f=Math.max(1,Math.ceil(Math.hypot(h[0]-c[0],h[1]-c[1])/8));for(let u=0;u<f;u++){let d=c[0]+(h[0]-c[0])*u/f,p=c[1]+(h[1]-c[1])*u/f,v=c[0]+(h[0]-c[0])*(u+1)/f,g=c[1]+(h[1]-c[1])*(u+1)/f,m=Math.max(0,Math.floor(Math.min(d,v)-e+r)),b=Math.min(s-1,Math.floor(Math.max(d,v)+e+r)),M=Math.max(0,Math.floor(Math.min(p,g)-e+r)),x=Math.min(s-1,Math.floor(Math.max(p,g)+e+r));for(let I=M;I<=x;I++)for(let C=m;C<=b;C++)!o[I*s+C]&&Cn(C-r+.5,I-r+.5,d,p,v,g)<=e&&(o[I*s+C]=1)}}}};var Xr=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Ri=(i,t,e)=>i+(t-i)*e,hd=i=>[i>>16&255,i>>8&255,i&255],bn=(i,t=1)=>`rgba(${hd(i).join(",")},${t})`;function cd(i){let t=$e(i),e=256,n=new Float32Array(e*e);for(let o=0;o<n.length;o++)n[o]=t();let s=(o,a)=>n[(a&255)<<8|o&255],r=(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,f=a-c,u=h*h*(3-2*h),d=f*f*(3-2*f);return Ri(Ri(s(l,c),s(l+1,c),u),Ri(s(l,c+1),s(l+1,c+1),u),d)};return(o,a,l=4)=>{let c=0,h=.5,f=0;for(let u=0;u<l;u++)c+=r(o,a)*h,f+=h,o*=2.03,a*=2.03,h*=.5;return c/f}}var Cy={apocalypse:{sun:15786672,sunPower:3.6,sunDir:[-.45,.66,.42],skyLight:11186320,groundLight:3814698,ambient:2.1,fog:9277807,fogDensity:.0012,exposure:1.25,ground:[6051655,8024665,9537636,2762274],woodFloor:3815215,pitch:6772794,play:6112822,trail:5524797,trailEdge:2499357,road:3355442,roadEdge:1776152,main:3815992,mainEdge:1907738,water:4155938,waterRim:10935356,waterGlow:5213978,wall:[9407616,8025964,10130564,7104348,8747626],roof:[3815734,5913900,4473404,3026219,5064248],trunk:2827810,leaf:[5065260,5919282,4144424],accent:[6965802],accentShare:.1,glow:16742954,bloom:.45,detail:{grass:["ash",11],wood:["mud",10],trail:["cracked",7],road:["asphalt",13]}}};function Iy(i,t,e,n,s={}){let r=n,o=i.half,a=r/(2*o),l=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=T=>(T+o)*a,f=T=>(o-T)*a,u=cd(11),d=cd(29),p=$e(5),v=e==="apocalypse";{let tt=c.createImageData(1024,1024),ct=t.ground.map(hd);for(let At=0;At<1024;At++)for(let It=0;It<1024;It++){let k=u(It/90,At/90,5),K=d(It/28,At/28,4),Rt=d(It/260+9,At/260+3,3),W=Math.min(1,Math.max(0,(k-.3)*2.2)),N=W<.5?ct[0].map((lt,_t)=>Ri(lt,ct[1][_t],W*2)):ct[1].map((lt,_t)=>Ri(lt,ct[2][_t],(W-.5)*2)),et=Math.min(1,Math.max(0,(Rt-(v?.5:.58))*6));N=N.map((lt,_t)=>Ri(lt,ct[3][_t],et*(v?.85:.55)));let Mt=.86+K*.28,Pt=(At*1024+It)*4;tt.data[Pt]=N[0]*Mt,tt.data[Pt+1]=N[1]*Mt,tt.data[Pt+2]=N[2]*Mt,tt.data[Pt+3]=255}let at=document.createElement("canvas");at.width=at.height=1024,at.getContext("2d").putImageData(tt,0,0),c.imageSmoothingQuality="high",c.drawImage(at,0,0,r,r)}let g=T=>{c.beginPath();for(let tt of T)for(let ct of tt)ct.forEach(([at,At],It)=>It?c.lineTo(h(at),f(At)):c.moveTo(h(at),f(At))),c.closePath()},m=(T,tt)=>{let ct=Math.max(2,T),at=Math.ceil(r/ct),At=document.createElement("canvas");At.width=At.height=at;let It=At.getContext("2d");It.scale(1/ct,1/ct);let k=[c.beginPath,c.moveTo,c.lineTo,c.closePath];tt(It),c.imageSmoothingEnabled=!0,c.drawImage(At,0,0,r,r)},b=(T,tt)=>{T.beginPath();for(let ct of tt)for(let at of ct)at.forEach(([At,It],k)=>k?T.lineTo(h(At),f(It)):T.moveTo(h(At),f(It))),T.closePath()};{let T=v?[1841686,8024400,2762272,9077864]:[8824906,3103274,11124060,4091440];for(let ct=0;ct<9e4;ct++){let at=p()*r,At=p()*r,It=(.25+p()*.5)*a;c.strokeStyle=bn(T[Math.floor(p()*T.length)],.28+p()*.3),c.lineWidth=.09*a,c.beginPath(),c.moveTo(at,At),c.lineTo(at+(p()-.5)*It,At-It),c.stroke()}let tt=v?[]:[15919824,15254090,11832024,14711402];for(let ct=0;ct<(v?0:420);ct++){let at=p()*r,At=p()*r,It=tt[Math.floor(p()*tt.length)];if(!(u(at/300,At/300,2)<.5))for(let k=0;k<26;k++)c.fillStyle=bn(It,.5+p()*.4),c.beginPath(),c.arc(at+(p()-.5)*7*a,At+(p()-.5)*7*a,(.09+p()*.1)*a,0,7),c.fill()}}m(10,T=>{b(T,i.wood),T.fillStyle=bn(t.woodFloor,.78),T.fill("evenodd")});for(let T of i.lawns){let tt=T.k==="pitch"?t.pitch:T.k==="play"?t.play:t.ground[2];if(m(4,ct=>{b(ct,[T.p]),ct.fillStyle=bn(tt,T.k==="lawn"?.45:.95),ct.fill("evenodd")}),T.k==="pitch"){c.save(),g([T.p]),c.clip("evenodd"),c.fillStyle=bn(v?0:16777215,.05);for(let ct=-r;ct<r*2;ct+=14*a)c.save(),c.translate(ct,0),c.rotate(.5),c.fillRect(0,-r,7*a,r*3),c.restore();c.restore(),c.strokeStyle=bn(v?9077350:15787720,v?.35:.6),c.lineWidth=.5*a,g([T.p]),c.stroke()}}m(8,T=>{T.fillStyle="rgba(0,0,0,0.55)",T.strokeStyle="rgba(0,0,0,0.5)",T.lineWidth=5*a,b(T,i.walls.map(tt=>[tt.p])),T.fill(),T.stroke()});let M=document.createElement("canvas");M.width=M.height=r;let x=M.getContext("2d");x.lineCap=x.lineJoin=c.lineCap=c.lineJoin="round";let I=(T,tt)=>{T.beginPath(),tt.p.forEach(([ct,at],At)=>At?T.lineTo(h(ct),f(at)):T.moveTo(h(ct),f(at)))},C=(T,tt,ct=0)=>{for(let at of tt)T.lineWidth=Math.max(.2,at.w+ct)*a,I(T,at),T.stroke()},P=(T,tt)=>{x.globalCompositeOperation="source-over",x.clearRect(0,0,r,r),x.fillStyle=x.strokeStyle="#fff",T(x),x.globalCompositeOperation="source-atop",tt(x),x.globalCompositeOperation="source-over",c.drawImage(M,0,0)},U=(T,tt,ct,at,At,It)=>{for(let k=0;k<tt;k++)T.fillStyle=bn(ct[Math.floor(p()*ct.length)],It*(.4+p()*.6)),T.beginPath(),T.ellipse(p()*r,p()*r,at+p()*(At-at),at+p()*(At-at),p()*3,0,7),T.fill()},w=T=>i.lines.filter(tt=>tt.k===T),y=w("trail");m(3,T=>{T.lineCap=T.lineJoin="round",T.strokeStyle=bn(t.trailEdge,.6),C(T,y,1.6)}),P(T=>C(T,y),T=>{T.fillStyle=bn(t.trail,.95),T.fillRect(0,0,r,r),U(T,9e3,[t.trailEdge,t.ground[2]],.15*a,.5*a,.5)});let R=()=>{let T=.85*a,tt=Math.max(8,Math.round(60/.85)),ct=Math.round(tt*T),at=document.createElement("canvas");at.width=at.height=ct;let At=at.getContext("2d"),It=$e(17);for(let k=0;k<tt;k++)for(let K=0;K<tt;K++){let Rt=It(),W=(K+k%2*.5)*(ct/tt),N=(k+.5)*(ct/tt);At.fillStyle=Rt<.5?`rgba(255,244,220,${.05+Rt*.16})`:`rgba(30,22,12,${(Rt-.5)*.3})`;for(let et of[0,-ct])At.beginPath(),At.ellipse(W+et+(It()-.5)*2,N+(It()-.5)*2,T*.36,T*.3,0,0,7),At.fill()}return c.createPattern(at,"repeat")},X=w("main"),z=[];for(let[T,tt,ct]of[[w("road"),t.road,t.roadEdge],[X,t.main,t.mainEdge]])T.length&&(m(6,at=>{at.lineCap=at.lineJoin="round",at.strokeStyle=bn(ct,.75),C(at,T,4.5)}),c.strokeStyle=bn(ct,.9),C(c,T,.45),P(at=>C(at,T),at=>{if(at.fillStyle=bn(tt),at.fillRect(0,0,r,r),v){U(at,26e3,[1710617,4473664,3814699],.2*a,1.6*a,.55),at.strokeStyle="rgba(8,8,8,0.75)",at.lineWidth=.16*a;for(let At=0;At<5200;At++){let It=p()*r,k=p()*r,K=p()*7;at.beginPath(),at.moveTo(It,k);for(let Rt=0;Rt<6;Rt++)K+=(p()-.5)*1.6,It+=Math.cos(K)*a*1.6,k+=Math.sin(K)*a*1.6,at.lineTo(It,k);at.stroke()}U(at,5e3,[4868650,5920306],.3*a,1.1*a,.5)}else s.cobbles||(at.fillStyle=R(),at.fillRect(0,0,r,r))}));if(v){c.strokeStyle=bn(10130034,.42),c.lineWidth=.18*a,c.lineCap="butt";for(let T of i.lines)T.k==="trail"||T.w<6||(c.setLineDash([3*a,4.5*a+p()*8*a]),c.lineDashOffset=p()*40,I(c,T),c.stroke());c.setLineDash([]),c.lineCap="round"}let L=[...i.waterLines||[],...z],F=(T,tt=0)=>{i.water.length&&(b(T,i.water),T.fill("evenodd"),tt&&(T.globalCompositeOperation="destination-out",T.lineWidth=2*tt*a,T.stroke(),T.globalCompositeOperation="source-over")),C(T,L,-2*tt)};m(5,T=>{T.lineCap=T.lineJoin="round",T.fillStyle=T.strokeStyle=bn(v?1842962:2306076,.8),b(T,i.water),T.lineWidth=4*a,T.stroke(),C(T,L,4)}),P(T=>F(T),T=>{T.fillStyle=bn(t.waterRim),T.fillRect(0,0,r,r)}),P(T=>F(T,.55),T=>{T.fillStyle=bn(t.water),T.fillRect(0,0,r,r)}),g(i.pools),c.fillStyle=bn(v?2832924:4165530),c.fill("evenodd");let O=document.createElement("canvas");O.width=O.height=Math.min(r,2048);{let T=O.getContext("2d");T.fillStyle="#000",T.fillRect(0,0,O.width,O.height),T.scale(O.width/r,O.width/r),T.lineCap=T.lineJoin="round",T.fillStyle=T.strokeStyle="#fff",F(T,.2)}let q=document.createElement("canvas");q.width=q.height=1024;{let T=q.getContext("2d");T.fillStyle="#000",T.fillRect(0,0,1024,1024),T.scale(1024/r,1024/r),T.lineCap=T.lineJoin="round",T.fillStyle="#00f",b(T,i.wood),T.fill("evenodd"),T.strokeStyle="#0f0",C(T,y),T.strokeStyle="#f00",C(T,w("road")),C(T,X),T.fillStyle=T.strokeStyle="#fff",F(T)}M.width=M.height=1;for(let[T,tt,ct,at]of i.trees){let At=ct*(v?.22:.42)*a,It=c.createRadialGradient(h(T),f(tt),0,h(T),f(tt),At);It.addColorStop(0,`rgba(0,0,0,${at?.42:.3})`),It.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=It,c.fillRect(h(T)-At,f(tt)-At,At*2,At*2)}return{canvas:l,X:h,Y:f,k:a,ctx:c,wetMask:O,kinds:q,wet:i.water.length+L.length>0}}function Py(i,t={}){let s=document.createElement("canvas"),r=document.createElement("canvas");s.width=r.width=512,s.height=r.height=256;let o=s.getContext("2d"),a=r.getContext("2d"),l=$e(3);a.fillStyle="#000",a.fillRect(0,0,512,256);{o.fillStyle="#e8e6de",o.fillRect(0,0,512,256),t.stained&&(o.drawImage(t.stained,0,0,256,256),o.drawImage(t.stained,256,0,256,256),o.fillStyle="rgba(232,230,222,0.3)",o.fillRect(0,0,512,256));for(let h=0;h<256;h+=16)o.fillStyle=`rgba(0,0,0,${.06+l()*.08})`,o.fillRect(0,h,512,2);for(let h=0;h<90;h++){let f=l()*512,u=3+l()*22,d=o.createLinearGradient(0,0,0,120+l()*136);d.addColorStop(0,`rgba(${30+l()*50},${22+l()*25},10,${.25+l()*.3})`),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(f,0,u,256)}for(let h=0;h<1800;h++)o.fillStyle=`rgba(0,0,0,${l()*.16})`,o.fillRect(l()*512,l()*256,1+l()*9,1+l()*9);let c=o.createLinearGradient(0,166,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(18,16,12,0.75)"),o.fillStyle=c,o.fillRect(0,166,512,90);for(let[h,f]of[[90,!1],[346,!0]]){if(o.fillStyle="#1b1a18",o.fillRect(h-5,96,86,96),o.fillStyle="#050505",o.fillRect(h,101,76,86),f){o.fillStyle="#5a4a36";for(let d=0;d<4;d++)o.save(),o.translate(h+38,112+d*22),o.rotate((l()-.5)*.25),o.fillRect(-46,-7,92,13),o.restore()}else o.strokeStyle="rgba(190,200,200,0.35)",o.lineWidth=2,o.beginPath(),o.moveTo(h,187),o.lineTo(h+22,150),o.lineTo(h+40,176),o.lineTo(h+60,140),o.lineTo(h+76,187),o.stroke();let u=o.createLinearGradient(0,30,0,100);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=u,o.fillRect(h-12,30,100,70)}}return[s,r]}function Dy(i,t={}){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=$e(8);{s.fillStyle="#b8b4aa",s.fillRect(0,0,256,256),t.rust&&(s.drawImage(t.rust,0,0,256,256),s.fillStyle="rgba(210,200,185,0.45)",s.fillRect(0,0,256,256));for(let o=0;o<256;o+=32)s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(o,0,3,256),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+3,0,3,256);for(let o=0;o<500;o++)s.fillStyle=`rgba(${90+r()*70},${40+r()*30},${15+r()*15},${r()*.4})`,s.beginPath(),s.ellipse(r()*256,r()*256,2+r()*22,2+r()*12,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";for(let o=0;o<7;o++){let a=r()*256,l=r()*256;s.beginPath();for(let c=0;c<7;c+=.5){let h=10+r()*26;s.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h*.8)}s.closePath(),s.fill()}s.globalCompositeOperation="source-over"}return n}function pl(i,t=!0){let e=new Yn(i);return e.colorSpace=an,e.anisotropy=8,t&&(e.wrapS=e.wrapT=bs),e}var Fo=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2];(u*g-d*v)*s[0]+(d*p-f*g)*s[1]+(f*v-u*p)*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}mesh(t){let e=new We;e.setAttribute("position",new Ee(this.pos,3)),e.setAttribute("normal",new Ee(this.nor,3)),e.setAttribute("uv",new Ee(this.uv,2)),e.setAttribute("color",new Ee(this.col,3));let n=new Ne(e,t);return n.castShadow=n.receiveShadow=!0,n}},qr=(i,t=1)=>{let e=new xe(i);return[e.r*t,e.g*t,e.b*t]},Yr=(i,t,e)=>[i,e,-t];function ud(i,t,e={}){let n=Cy.apocalypse,s=!0,r=new rn,o=$e(21),a=i.half,l=e.art||{},c=Iy(i,n,t,e.groundSize||4096,l),h=[],f=3.2,u=3,[d,p]=Py(t,l),v=new Ke({map:pl(d),vertexColors:!0,roughness:.92,side:Qe});s||(v.emissiveMap=pl(p),v.emissive=new xe(16757338),v.emissiveIntensity=2.6);let g=new Ke({map:pl(Dy(t,l)),vertexColors:!0,roughness:s?.8:.72,metalness:s?.25:0,side:Qe,alphaTest:s?.5:0}),m=new Fo,b=new Fo,M=new Fo,x=[],I=W=>s&&Xr(W*3.7+1)<.32;for(let W of i.walls){let N=W.p,et=N.length-1,Mt=0;for(let xt=0;xt<et;xt++)Mt+=N[xt][0]*N[xt+1][1]-N[xt+1][0]*N[xt][1];let Pt=Mt>0?1:-1,lt=qr(n.wall[Math.floor(W.t*n.wall.length)%n.wall.length],W.s?.75:1),_t=lt.map(xt=>xt*(s?.5:.62)),E=I(W.g),Bt=Math.floor(Xr(W.g+.5)*2)*f;for(let xt=0;xt<et;xt++){let[bt,Dt]=N[xt],[dt,vt]=N[xt+1],A=Math.hypot(dt-bt,vt-Dt);if(A<.15)continue;let S=(vt-Dt)/A*Pt,nt=-(dt-bt)/A*Pt,St=[S,0,-nt];for(let Xt=1+o()*3;Xt<A-.5;Xt+=2.2+o()*5)o()<(E?.9:.42)&&x.push([bt+(dt-bt)*Xt/A+S*(.9+o()*1.4),Dt+(vt-Dt)*Xt/A+nt*(.9+o()*1.4),E]);let wt=E?Math.max(1,Math.round(A/1.3)):1,mt=E?W.h*(.3+.7*Xr(bt*13.1+Dt*7.3)):W.h;for(let Xt=0;Xt<wt;Xt++){let $t=Xt/wt,ne=(Xt+1)/wt,te=Ri(bt,dt,$t),Wt=Ri(Dt,vt,$t),oe=Ri(bt,dt,ne),_e=Ri(Dt,vt,ne),ve=E?Xt===wt-1?W.h*(.3+.7*Xr(dt*13.1+vt*7.3)):W.h*(.25+.75*o()):W.h,ae=(Bt+A*$t)/f,De=(Bt+A*ne)/f,Pe=Ge=>lt.map((ft,se)=>Ri(_t[se],ft,Math.min(1,Ge/2.2)));m.quad(Yr(te,Wt,0),Yr(oe,_e,0),Yr(oe,_e,ve),Yr(te,Wt,mt),St,[ae,0],[De,0],[De,ve/u],[ae,mt/u],_t,_t,Pe(ve),Pe(mt)),mt=ve}Bt+=A}}for(let W of i.roofs){if(I(W.g))continue;let[N,et]=W.c,[Mt,Pt]=W.u,lt=-Pt,_t=Mt,E=.45,Bt=(mt,Xt,$t)=>Yr(N+Mt*mt+lt*Xt,et+Pt*mt+_t*Xt,$t),xt=s?.82:1,bt=W.h+W.r*xt,Dt=W.a+(W.row?.1:E),dt=W.b+E,vt=W.h-.22,A=qr(n.roof[Math.floor(W.t*n.roof.length)%n.roof.length]),S=A.map(mt=>mt*.8),nt=Math.hypot(dt,bt-vt),St=!s&&l.tiles?4.6:2.4;for(let mt of[1,-1]){let Xt=Math.hypot(bt-vt,dt),$t=[lt*mt*(bt-vt)/Xt,dt/Xt,-_t*mt*(bt-vt)/Xt];b.quad(Bt(-Dt,mt*dt,vt),Bt(Dt,mt*dt,vt),Bt(Dt,0,bt),Bt(-Dt,0,bt),$t,[0,0],[2*Dt/St,0],[2*Dt/St,nt/St],[0,nt/St],S,S,A,A)}let wt=qr(n.wall[Math.floor(W.t*7.3*n.wall.length)%n.wall.length],.9);for(let mt of[1,-1]){let Xt=[Mt*mt,0,-Pt*mt];m.tri(Bt(mt*W.a,-W.b,W.h),Bt(mt*W.a,W.b,W.h),Bt(mt*W.a,0,W.h+W.r*xt),Xt,[.5-W.b/f+.5,.02],[.5+W.b/f+.5,.02],[1,.02+W.r*xt/u],wt)}if(!s&&W.a>3&&Xr(W.g*9.1)<.7){let mt=(Xr(W.g*2.3)-.5)*W.a*1.2,Xt=W.b*.35,$t=W.h+W.r*.4,ne=bt+.9,te=.42,Wt=qr(8222316),oe=qr(5920078),_e=[[-te,-te],[te,-te],[te,te],[-te,te]];for(let ve=0;ve<4;ve++){let[ae,De]=_e[ve],[Pe,Ge]=_e[(ve+1)%4],ft=(ae+Pe)/2,se=(De+Ge)/2,kt=Math.hypot(ft,se),Vt=[(Mt*ft+lt*se)/kt,0,-(Pt*ft+_t*se)/kt];b.quad(Bt(mt+ae,Xt+De,$t),Bt(mt+Pe,Xt+Ge,$t),Bt(mt+Pe,Xt+Ge,ne),Bt(mt+ae,Xt+De,ne),Vt,[.5,.5],[.5,.5],[.5,.5],[.5,.5],Wt,Wt,oe,oe)}}}for(let W of i.flats){let N=new fi(W.p.map(([_t,E])=>new Gt(_t,E))),et=new os(N),Mt=et.getAttribute("position"),Pt=et.getIndex(),lt=qr(s?3486510:7038556);for(let _t=0;_t<Pt.count;_t+=3){let E=[0,1,2].map(Bt=>{let xt=Pt.getX(_t+Bt);return Yr(Mt.getX(xt),Mt.getY(xt),W.h-(s?.4:.15))});M.tri(E[0],E[1],E[2],[0,1,0],[.5,.5],[.5,.5],[.5,.5],lt)}}r.add(m.mesh(v),b.mesh(g)),r.add(M.mesh(new Ke({vertexColors:!0,roughness:1,side:Qe})));let C=(W,N,et=e.treeDetail===1?1:2)=>{let Mt=$e(W),Pt=[];for(let Bt=0;Bt<N;Bt++){let xt=new Ys(1,et),bt=xt.getAttribute("position");for(let A=0;A<bt.count;A++){let S=bt.getX(A),nt=bt.getY(A),St=bt.getZ(A),wt=1+.16*Math.sin(S*5.1+W+Bt)*Math.sin(nt*4.3+Bt*2)+.1*Math.sin(St*7.3+W*3);bt.setXYZ(A,S*wt,nt*wt*.85,St*wt)}let Dt=Bt===0?.5:.28+Mt()*.16,dt=Mt()*6.3,vt=Bt===0?0:.2+Mt()*.22;xt.scale(Dt,Dt,Dt),xt.translate(Math.cos(dt)*vt,.62+(Bt===0?0:(Mt()-.35)*.3),Math.sin(dt)*vt),Pt.push(xt)}let lt=No(Zh(Pt),.001);lt.computeVertexNormals();let _t=lt.getAttribute("position"),E=new Float32Array(_t.count*3);for(let Bt=0;Bt<_t.count;Bt++){let xt=.5+Math.min(1,Math.max(0,(_t.getY(Bt)-.25)/.7))*.62;E[Bt*3]=E[Bt*3+1]=E[Bt*3+2]=xt}return lt.setAttribute("color",new nn(E,3)),lt},P=new ni(.035,.06,.5,6);P.translate(0,.25,0);let U=W=>{let N=$e(W),et=[],Mt=new ni(.018,.06,.8,5);Mt.translate(0,.4,0),et.push(Mt);for(let lt=0;lt<6;lt++){let _t=.2+N()*.26,E=new ni(.006,.02,_t,4);E.translate(0,_t/2,0),E.rotateZ(.5+N()*.7),E.rotateY(N()*6.3),E.translate(0,.32+N()*.4,0),et.push(E)}let Pt=Zh(et);return Pt.computeVertexNormals(),Pt},w=new Ke({vertexColors:!0,roughness:.95,flatShading:!1}),y=new Ke({color:n.trunk,roughness:1}),R=(W,N,et,Mt={})=>({geo:C(W,N),far:e.treeDetail==="near"?C(W,N,1):null,mat:w,share:et,leafy:!0,...Mt}),X=s?[{geo:U(1),mat:y,share:.4},{geo:U(2),mat:y,share:.35},R(4,2,.25,{thin:!0})]:[R(1,4,.4),R(2,5,.35),R(3,3,.25)],z=e.chunk||1e6,L=new Map;for(let W of i.trees){if(s&&o()<.42)continue;let N=o(),et=0;for(;et<X.length-1&&N>X[et].share;)N-=X[et].share,et++;let Mt=`${et}:${Math.floor(W[0]/z)}:${Math.floor(W[1]/z)}`;L.has(Mt)||L.set(Mt,{kind:X[et],list:[],mid:e.chunk?[(Math.floor(W[0]/z)+.5)*z,(Math.floor(W[1]/z)+.5)*z]:[0,0]}),L.get(Mt).list.push(W)}let F=new fn,O=new xe;for(let{kind:W,list:N,mid:et}of L.values()){let Mt=new qn(W.geo,W.mat,N.length),Pt=W.leafy?new qn(P,y,N.length):null;N.forEach(([_t,E,Bt],xt)=>{let bt=s&&!W.leafy?(o()-.5)*.5:(o()-.5)*.08;F.position.set(_t-et[0],0,-(E-et[1])),F.rotation.set(bt,o()*6.3,bt*.6);let Dt=Bt*(W.thin?.6:1);if(F.scale.set(Dt*(.85+o()*.3),Dt,Dt*(.85+o()*.3)),F.updateMatrix(),Mt.setMatrixAt(xt,F.matrix),W.leafy){let dt=o()<n.accentShare,vt=dt?n.accent:n.leaf;O.setHex(vt[Math.floor(o()*vt.length)]).multiplyScalar(.8+o()*.4),Mt.setColorAt(xt,O),Pt.setMatrixAt(xt,F.matrix)}}),Mt.castShadow=Mt.receiveShadow=!0;let lt=new rn;if(lt.position.set(et[0],0,-et[1]),W.far){let _t=new qn(W.far,W.mat,N.length);_t.instanceMatrix=Mt.instanceMatrix,_t.instanceColor=Mt.instanceColor,_t.castShadow=_t.receiveShadow=!0;let E=new Ga;E.addLevel(Mt,0),E.addLevel(_t,e.nearTrees||300),lt.add(E)}else lt.add(Mt);Pt&&(Pt.castShadow=!0,lt.add(Pt)),r.add(lt)}{let W=s?new Ja(.5,0):No(new Ys(.5,1),.001);W.computeVertexNormals();let N=new qn(W,new Ke({roughness:1,flatShading:s}),x.length),et=s?[4867904,6051660,3749167,6971474]:[2906666,4027444,2377770,5933628,8014442];x.forEach(([Mt,Pt,lt],_t)=>{let E=s?lt?.8+o()*1.8:.4+o()*.7:1.1+o()*1.5;F.position.set(Mt,s?E*.12:E*.3,-Pt),F.rotation.set(o()*6,o()*6,o()*6),F.scale.set(E*(.8+o()*.6),E*(s?.5+o()*.5:.75),E*(.8+o()*.6)),F.updateMatrix(),N.setMatrixAt(_t,F.matrix),N.setColorAt(_t,O.setHex(et[Math.floor(o()*et.length)]).multiplyScalar(.8+o()*.4))}),N.castShadow=N.receiveShadow=!0,r.add(N)}let q=[];for(let W of i.lines){if(W.k==="trail")continue;let N=o()*20;for(let et=0;et<W.p.length-1;et++){let[Mt,Pt]=W.p[et],[lt,_t]=W.p[et+1],E=Math.hypot(lt-Mt,_t-Pt),Bt=(lt-Mt)/E,xt=(_t-Pt)/E,bt=30;for(let Dt=N;Dt<E;Dt+=bt){let dt=o()<.5?1:-1;o()<.55&&q.push([Mt+Bt*Dt-xt*dt*W.w*.22,Pt+xt*Dt+Bt*dt*W.w*.22,Math.atan2(xt,Bt)+(o()-.5)*.9])}N=(N-E)%bt,N<0&&(N+=bt)}}let T=([W,N])=>Math.abs(W)<a-4&&Math.abs(N)<a-4;{let W=q.filter(T),N=new vn(4.6,.85,1.95);N.translate(0,.68,0);let et=new vn(2.4,.7,1.75);et.translate(-.25,1.42,0);let Mt=Zh([N,et]);Mt.computeVertexNormals();let Pt=new qn(Mt,new Ke({roughness:.75,metalness:.35}),W.length),lt=[9062956,5591628,10117688,3815477,6715500,10239786,11569738];W.forEach(([Bt,xt,bt],Dt)=>{F.position.set(Bt,-.12,-xt),F.rotation.set((o()-.5)*.12,bt,(o()-.5)*.16),F.scale.set(1,1,1),F.updateMatrix(),Pt.setMatrixAt(Dt,F.matrix),Pt.setColorAt(Dt,O.setHex(lt[Math.floor(o()*lt.length)])),o()<.1&&h.push([Bt,xt,7,.75,!0])}),Pt.castShadow=Pt.receiveShadow=!0,r.add(Pt);let _t=h.filter(Bt=>Bt[4]),E=new qn(new Ts(.55,8,6),new Mn({color:new xe(n.glow).multiplyScalar(5),toneMapped:!1}),_t.length);_t.forEach(([Bt,xt],bt)=>{F.rotation.set(0,0,0),F.scale.set(1,1.5,1),F.position.set(Bt,1.5,-xt),F.updateMatrix(),E.setMatrixAt(bt,F.matrix)}),r.add(E)}{let W=c.ctx,{X:N,Y:et,k:Mt}=c;for(let[Pt,lt,_t,E,Bt]of h){if(Bt){let bt=W.createRadialGradient(N(Pt),et(lt),0,N(Pt),et(lt),6*Mt);bt.addColorStop(0,"rgba(0,0,0,0.8)"),bt.addColorStop(1,"rgba(0,0,0,0)"),W.fillStyle=bt,W.fillRect(N(Pt)-6*Mt,et(lt)-6*Mt,12*Mt,12*Mt)}W.globalCompositeOperation="lighter";let xt=W.createRadialGradient(N(Pt),et(lt),0,N(Pt),et(lt),_t*Mt);xt.addColorStop(0,bn(n.glow,E)),xt.addColorStop(.4,bn(n.glow,E*.3)),xt.addColorStop(1,bn(n.glow,0)),W.fillStyle=xt,W.fillRect(N(Pt)-_t*Mt,et(lt)-_t*Mt,2*_t*Mt,2*_t*Mt),W.globalCompositeOperation="source-over"}}let tt=pl(c.canvas,!1),ct=new Ke({map:tt,roughness:1});Ly(ct,n,l,c.kinds,2*a);let at=new Ne(new Nn(2*a,2*a),ct);at.rotation.x=-Math.PI/2,at.receiveShadow=!0,r.add(at);let At=new Ne(new Nn(9e3,9e3),new Ke({color:n.ground[1],roughness:1}));if(At.rotation.x=-Math.PI/2,At.position.y=-.05,At.receiveShadow=!0,r.add(At),c.wet){let W=new Yn(c.wetMask),N=new Ne(new Nn(2*a,2*a),new Ke({color:n.water,roughness:.12,metalness:.1,transparent:!0,opacity:.7,alphaMap:W,depthWrite:!1,emissive:n.waterGlow,emissiveIntensity:s?1.6:0}));N.rotation.x=-Math.PI/2,N.position.y=.06,N.receiveShadow=!0,r.add(N)}let It=new Br(n.sun,n.sunPower),k=new it(...n.sunDir).normalize();It.position.copy(k.multiplyScalar(900)),It.castShadow=!0,It.shadow.mapSize.set(e.shadowSize||4096,e.shadowSize||4096);let K=It.shadow.camera,Rt=e.shadowReach||a*1.05;return K.left=-Rt,K.right=Rt,K.top=Rt,K.bottom=-Rt,K.near=100,K.far=2e3,It.shadow.bias=-4e-4,It.shadow.normalBias=.35,It.shadow.radius=s?6:2.5,r.add(It,It.target,new nl(n.skyLight,n.groundLight,n.ambient)),{root:r,theme:n,fog:new Nr(n.fog,n.fogDensity)}}function Ly(i,t,e,n,s){let r=Object.entries(t.detail||{}).map(([a,[l,c]])=>[a,e[l],c]);if(r.some(([,a])=>!a))return;let o={dKinds:{value:new Yn(n)},dSize:{value:s}};for(let[a,l,c]of r){let h=new Sn(l);h.colorSpace=an,h.wrapS=h.wrapT=bs,h.anisotropy=4,h.needsUpdate=!0;let f=document.createElement("canvas");f.width=f.height=16;let u=f.getContext("2d");u.drawImage(l,0,0,16,16);let d=u.getImageData(0,0,16,16).data,p=g=>Math.pow(g/255,2.2),v=[0,0,0];for(let g=0;g<d.length;g+=4)for(let m=0;m<3;m++)v[m]+=p(d[g+m])/256;o[`d_${a}`]={value:h},o[`m_${a}`]={value:new it(...v)},o[`s_${a}`]={value:c}}i.userData.detail=o,i.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)}}function Bo(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n of Object.values(e))n&&n.isTexture&&n.dispose();e.dispose()}t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}function Zh(i){let t=[],e=[],n=0;for(let r of i){let o=r.getAttribute("position"),a=r.getIndex();for(let l=0;l<o.count;l++)t.push(o.getX(l),o.getY(l),o.getZ(l));if(a)for(let l=0;l<a.count;l++)e.push(n+a.getX(l));else for(let l=0;l<o.count;l++)e.push(n+l);n+=o.count}let s=new We;return s.setAttribute("position",new Ee(t,3)),s.setIndex(e),s}var $r=(i,t,e)=>Math.max(t,Math.min(e,i)),fd=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Uy(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=$e(17),r=(a,l,c,h,f,u)=>{e.save(),e.translate(a,l),e.rotate(f),e.fillStyle=`hsl(${86+s()*30}, ${22+s()*18}%, ${u*.82}%)`,e.beginPath(),e.moveTo(-c/2,0),e.quadraticCurveTo(0,-h,c/2,0),e.quadraticCurveTo(0,h,-c/2,0),e.fill(),e.strokeStyle="rgba(30,40,10,0.35)",e.lineWidth=Math.max(1,h*.12),e.beginPath(),e.moveTo(-c/2,0),e.lineTo(c/2,0),e.stroke(),e.restore()},o=(a,l,c,h,f)=>{let u=a+n/2,d=l+n/2;e.save(),e.beginPath(),e.rect(a+2,l+2,n-4,n-4),e.clip(),e.strokeStyle="#3a2a1c",e.lineWidth=i/300;for(let p=0;p<7;p++){let v=s()*6.28;e.beginPath(),e.moveTo(u,d+n*.25),e.lineTo(u+Math.cos(v)*n*.38,d+Math.sin(v)*n*.38),e.stroke()}for(let p=0;p<c;p++){let v=s()*6.28,g=Math.sqrt(s())*n*.43,m=u+Math.cos(v)*g,b=d+Math.sin(v)*g*.9,M=30+g/(n*.43)*26-(b-d)/n*22+s()*12;r(m,b,h*(.7+s()*.6),f*(.7+s()*.5),v+(s()-.5)*1.4,$r(M,18,64))}e.restore()};e.clearRect(0,0,i,i),o(0,0,650,i*.034,i*.015),o(n,0,1e3,i*.021,i*.01);{let l=n,c=0+n/2,h=l+n/2;e.save(),e.beginPath(),e.rect(2,l+2,n-4,n-4),e.clip();for(let f=0;f<40;f++){let u=s()*6.28,d=n*(.2+s()*.22),p=c+Math.cos(u)*d,v=h+Math.sin(u)*d*.7;e.strokeStyle="#2a2016",e.lineWidth=i/400,e.beginPath(),e.moveTo(c,h),e.lineTo(p,v),e.stroke();for(let g=0;g<40;g++){let m=s(),b=c+(p-c)*m,M=h+(v-h)*m,x=u+(s()<.5?1:-1)*(.5+s()*.6),I=n*.05*(1-m*.5);e.strokeStyle=`hsl(${120+s()*30}, ${22+s()*15}%, ${16+s()*22}%)`,e.lineWidth=i/500,e.beginPath(),e.moveTo(b,M),e.lineTo(b+Math.cos(x)*I,M+Math.sin(x)*I),e.stroke()}}e.restore()}{let a=n,l=n;e.fillStyle="#6e6458",e.fillRect(a,l,n,n);for(let c=0;c<900;c++){let h=a+s()*n,f=l+s()*n,u=8+s()*60,d=50+s()*80;e.fillStyle=`rgba(${d},${d*.9},${d*.78},${.25+s()*.4})`,e.fillRect(h,f,1+s()*4,u)}for(let c=0;c<160;c++)e.fillStyle=`rgba(20,16,12,${.3+s()*.4})`,e.fillRect(a+s()*n,l+s()*n,1+s()*2,20+s()*90)}return t}var dd={broad:[0,.5],small:[.5,.5],needle:[0,0],bark:[.5,0]},Jh={oak:{cell:"broad",cards:120,far:16,bark:[.42,.36,.3],tint:[.34,.43,.17],spread:.62,base:.34,top:.98,lumps:6},beech:{cell:"broad",cards:100,far:14,bark:[.55,.52,.48],tint:[.4,.5,.2],spread:.42,base:.3,top:1,lumps:5},birch:{cell:"small",cards:44,far:10,bark:[.92,.9,.85],tint:[.55,.62,.26],spread:.3,base:.42,top:1,lumps:4},pine:{cell:"needle",cards:54,far:12,bark:[.45,.33,.26],tint:[.22,.32,.2],spread:.3,base:.22,top:1,lumps:0},willow:{cell:"small",cards:100,far:14,bark:[.4,.36,.3],tint:[.46,.54,.24],spread:.6,base:.3,top:.85,lumps:6},dead:{cell:"broad",cards:8,far:4,bark:[.5,.46,.4],tint:[.42,.4,.22],spread:.55,base:.3,top:.95,lumps:5},bush:{cell:"broad",cards:26,far:8,bark:[.4,.35,.3],tint:[.3,.4,.16],spread:1,base:0,top:1,lumps:3}},V1=Object.keys(Jh);function pd(i,t,e,n){let s=Jh[i],r=$e(t*7+(e?1:0)*0+3),o=[],a=[],l=[],c=[],h=[],f=[],u=(w,y,R,X,z,L)=>{o.push(...w),a.push(...y),l.push(...R),c.push(...X),h.push(z),f.push(L)},d=(w,y,R,X,z,L,F,O,q,T,tt,ct,at,At,It,k)=>{u(w,X,F,T,at,k),u(y,z,O,tt,At,k),u(R,L,q,ct,It,k)},[p,v]=dd.bark,g=(w,y,R,X,z,L,F)=>{let O=[y[0]-w[0],y[1]-w[1],y[2]-w[2]],q=Math.hypot(...O)||1,T=O.map(K=>K/q),tt=Math.abs(T[1])<.9?[0,1,0]:[1,0,0],ct=[T[1]*tt[2]-T[2]*tt[1],T[2]*tt[0]-T[0]*tt[2],T[0]*tt[1]-T[1]*tt[0]],at=Math.hypot(...ct);for(let K=0;K<3;K++)ct[K]/=at;let At=[T[1]*ct[2]-T[2]*ct[1],T[2]*ct[0]-T[0]*ct[2],T[0]*ct[1]-T[1]*ct[0]],It=(K,Rt,W)=>{let N=W/z*Math.PI*2,et=Math.cos(N),Mt=Math.sin(N),Pt=[ct[0]*et+At[0]*Mt,ct[1]*et+At[1]*Mt,ct[2]*et+At[2]*Mt];return[[K[0]+Pt[0]*Rt,K[1]+Pt[1]*Rt,K[2]+Pt[2]*Rt],Pt]},k=s.bark;for(let K=0;K<z;K++){let[Rt,W]=It(w,R,K),[N,et]=It(w,R,K+1),[Mt,Pt]=It(y,X,K+1),[lt,_t]=It(y,X,K),E=p+.02+K/z*.46,Bt=p+.02+(K+1)/z*.46,xt=k.map(Dt=>Dt*.55),bt=k;d(Rt,N,Mt,W,et,Pt,[E,v+.02],[Bt,v+.02],[Bt,v+.48],xt,xt,bt,L,L,F,0),d(Rt,Mt,lt,W,Pt,_t,[E,v+.02],[Bt,v+.48],[E,v+.48],xt,bt,bt,L,F,F,0)}},[m,b]=dd[s.cell],M=[0,(s.base+s.top)/2+.02,0],x=(w,y,R,X=1,z=0)=>{let L=Math.abs(y[1])<.85?[0,1,0]:[1,0,0],F=[y[1]*L[2]-y[2]*L[1],y[2]*L[0]-y[0]*L[2],y[0]*L[1]-y[1]*L[0]],O=Math.hypot(...F);F=F.map(Pt=>Pt/O);let q=[y[1]*F[2]-y[2]*F[1],y[2]*F[0]-y[0]*F[2],y[0]*F[1]-y[1]*F[0]],T=r()*6.28,tt=Math.cos(T),ct=Math.sin(T),at=[F[0]*tt+q[0]*ct,F[1]*tt+q[1]*ct,F[2]*tt+q[2]*ct],At=[q[0]*tt-F[0]*ct,q[1]*tt-F[1]*ct,q[2]*tt-F[2]*ct];if(z){q=[0,-1,0],F=[y[2],0,-y[0]];let Pt=Math.hypot(...F)||1;F=F.map(lt=>lt/Pt),at.splice(0,3,...F),At.splice(0,3,...q)}let It=R/2,k=R*X/2,K=(Pt,lt)=>[w[0]+at[0]*It*Pt+At[0]*k*lt,w[1]+at[1]*It*Pt+At[1]*k*lt,w[2]+at[2]*It*Pt+At[2]*k*lt],Rt=[K(-1,-1),K(1,-1),K(1,1),K(-1,1)],W=Rt.map(Pt=>{let lt=[Pt[0]-M[0],(Pt[1]-M[1])*1.3,Pt[2]-M[2]],_t=Math.hypot(...lt)||1,E=[lt[0]/_t*.75+y[0]*.25,lt[1]/_t*.75+y[1]*.25,lt[2]/_t*.75+y[2]*.25],Bt=Math.hypot(...E);return E.map(xt=>xt/Bt)}),N=Rt.map(Pt=>{let lt=Math.hypot(Pt[0]-M[0],(Pt[1]-M[1])*1.2,Pt[2]-M[2])/(s.spread+.05),_t=$r((Pt[1]-s.base)/(s.top-s.base),0,1),E=$r(.32+.68*(.55*$r(lt,0,1)+.45*_t),.25,1);return[E,E,E]}),et=[[m+.01,b+.01],[m+.49,b+.01],[m+.49,b+.49],[m+.01,b+.49]],Mt=Rt.map(Pt=>$r(Pt[1],.2,1));d(Rt[0],Rt[1],Rt[2],W[0],W[1],W[2],et[0],et[1],et[2],N[0],N[1],N[2],Mt[0],Mt[1],Mt[2],1),d(Rt[0],Rt[2],Rt[3],W[0],W[2],W[3],et[0],et[2],et[3],N[0],N[2],N[3],Mt[0],Mt[2],Mt[3],1)},I=Math.max(4,Math.round((e?s.far:s.cards)*(n&&!e?.62:1))),C=e?4:6,P=[(r()-.5)*.06,0,(r()-.5)*.06];if(i==="pine"){g([0,0,0],[P[0],1,P[2]],.016,.003,C,0,.6);for(let w=0;w<I;w++){let y=w/I,R=s.base+(s.top-s.base)*(1-Math.pow(1-y,1.2))*.95,X=(1-(R-s.base)/(s.top-s.base))*.27+.03,z=w*2.4+r()*.6,L=X*(.5+r()*.5),F=[Math.cos(z)*L+P[0]*R,R,Math.sin(z)*L+P[2]*R];x(F,[Math.cos(z)*.5,.85,Math.sin(z)*.5],(e?.3:.17)*(.8+X*2),1)}}else if(i==="bush")for(let w=0;w<I;w++){let y=r()*6.28,R=r()*1.3,X=.35+r()*.2,z=[Math.cos(y)*Math.cos(R),Math.sin(R),Math.sin(y)*Math.cos(R)];x([z[0]*X,.35+z[1]*X*.7,z[2]*X],z,e?.75:.5,1)}else{let w=s.base+.04+r()*.06,y=[P[0],w,P[2]],R=i==="birch"?.011:i==="dead"?.026:.02;g([0,-.05,0],y,R*1.35,R,C,0,.15);let X=[],z=s.lumps+Math.floor(r()*2);for(let L=0;L<z;L++){let F=L/z*6.28+r()*.8,O=r(),q=s.spread*(.45+r()*.4)*(i==="beech"||i==="birch"?.75:1),T=s.base+.12+(s.top-s.base-.2)*(i==="beech"?O:.25+O*.6);X.push([Math.cos(F)*q*.7+P[0],T,Math.sin(F)*q*.7+P[2],s.spread*(.3+r()*.16)])}X.push([P[0],s.top-s.spread*.3,P[2],s.spread*.38]);for(let[L,F,O]of X){let q=[y[0]+(L-y[0])*.5+(r()-.5)*.05,y[1]+(F-y[1])*.55,y[2]+(O-y[2])*.5+(r()-.5)*.05];g(y,q,R*.75,R*.5,Math.max(4,C-2),.15,.4),e||g(q,[L*.92,F-.02,O*.92],R*.5,R*.22,4,.4,.7),i==="dead"&&g([L*.92,F-.02,O*.92],[L*1.25+(r()-.5)*.1,F+.1,O*1.25],R*.22,.003,4,.7,.9)}for(let L=0;L<I;L++){let F=X[L%X.length],O=r()*6.28,q=(r()-.3)*1.6,T=F[3]*(.45+.55*Math.sqrt(r())),tt=[Math.cos(O)*Math.cos(q),Math.sin(q),Math.sin(O)*Math.cos(q)],ct=[F[0]+tt[0]*T,F[1]+tt[1]*T*.8,F[2]+tt[2]*T],at=(e?.42:.19)*(i==="birch"?.8:1)*(.85+r()*.3);i==="willow"?x([ct[0]*1.08,ct[1]-.06,ct[2]*1.08],tt,at*.7,2.4,1):x(ct,tt,at,1)}}let U=new We;return U.setAttribute("position",new Ee(o,3)),U.setAttribute("normal",new Ee(a,3)),U.setAttribute("uv",new Ee(l,2)),U.setAttribute("color",new Ee(c,3)),U.setAttribute("wind",new Ee(h,1)),U.setAttribute("leaf",new Ee(f,1)),U.computeBoundingSphere(),U}function Ny(i,t,e){let n=new Ke({map:i,vertexColors:!0,roughness:.62,side:Qe,alphaTest:.42,envMapIntensity:.5});return n.alphaToCoverage=!0,n.customProgramCacheKey=()=>"forest",n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{uSunView:e,uSun:{value:new xe(16767144)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}var Kh=["oak","beech","birch","pine","willow","dead","bush"],Zr=4,gd=2,Fy=(i,t)=>{let e=i*2-1,n=t*2-1,s=(e+n)/2,r=(e-n)/2;return new it(s,Math.max(0,1-Math.abs(s)-Math.abs(r)),r).normalize()},By=`
  vec2 hemiEnc(vec3 d) {
    d.y = max(d.y, 0.0);
    d /= abs(d.x) + abs(d.y) + abs(d.z);
    return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
  }
  vec3 impRight(vec3 v) { vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;function md(i,t,e,n,s,r){let o={tImpA:{value:i},tImpN:{value:t},uBox:{value:n},uN:{value:e},uTime:s.uTime,uWind:s.uWind},a=r?new Eo({depthPacking:Vh}):new Ke({roughness:.8,envMapIntensity:.45,alphaTest:.5,side:Qe});return r||(a.alphaToCoverage=!0),a.customProgramCacheKey=()=>r?"imp-depth":"imp",a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 tint; attribute float fam; attribute float fade;
      uniform vec4 uBox[${Kh.length}]; uniform float uN, uTime, uWind;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      ${By}`).replace("#include <begin_vertex>",`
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
      vCell = vec2(mod(float(fi), ${Zr}.0), floor(float(fi) / ${Zr}.0));
      vTint = tint; vFade = fade;
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uN;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      vec2 impUV(vec2 f) { return (vCell * uN + f + clamp(vQ, 0.01, 0.99)) / vec2(${Zr}.0 * uN, ${gd}.0 * uN); }
      vec4 impA, impN;`);let c=`
      impA = texture2D(tImpA, impUV(vF01.xy)) * vWt.x + texture2D(tImpA, impUV(vF01.zw)) * vWt.y + texture2D(tImpA, impUV(vF2)) * vWt.z;
      if (fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) > vFade) discard;`;r?l.fragmentShader=l.fragmentShader.replace("#include <alphatest_fragment>",`${c}
        if (impA.a < 0.5) discard;`):l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`${c}
          impN = texture2D(tImpN, impUV(vF01.xy)) * vWt.x + texture2D(tImpN, impUV(vF01.zw)) * vWt.y + texture2D(tImpN, impUV(vF2)) * vWt.z;
          diffuseColor.rgb = impA.rgb / max(impA.a, 1e-3) * mix(vec3(1.0), vTint * 1.4, impN.a);
          diffuseColor.a = impA.a;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
          { vec3 nl = normalize(impN.xyz * 2.0 - 1.0);
            normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>")},a}function Oy(i,t,{N:e,F:n}){let s=Zr*e*n,r=gd*e*n,o={generateMipmaps:!0,minFilter:Qi,magFilter:ci,depthBuffer:!0},a=new un(s,r,{...o,colorSpace:an}),l=new un(s,r,o),c=`attribute float leaf; varying vec2 vUv; varying vec3 vCol; varying vec3 vN; varying float vLeaf;
    void main() { vUv = uv; vCol = color; vN = normal; vLeaf = leaf; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,h=(M,x)=>new sn({uniforms:{map:{value:x}},vertexColors:!0,side:Qe,vertexShader:c,fragmentShader:M}),f=t[0].map,u=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vCol; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(t.rgb * vCol * mix(1.0, 0.85, vLeaf), 1.0); }`,f),d=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vLeaf); }`,f),p=new Es,v=new Hi(-1,1,1,-1,.01,10),g=[],m={rt:i.getRenderTarget(),color:i.getClearColor(new xe),alpha:i.getClearAlpha(),auto:i.autoClear,tone:i.toneMapping};i.autoClear=!1,i.toneMapping=hi;let b=performance.now();for(let[M,x,I]of[[a,u,[0,0,0]],[l,d,[.5,1,.5]]])i.setRenderTarget(M),i.setClearColor(new xe(...I),0),i.clear(),Kh.forEach((C,P)=>{let w=t.find(O=>O.fam===C).hi;w.computeBoundingSphere();let y=w.boundingSphere,R=y.radius*1.02,X=y.center;g[P]=new ln(X.x,X.y,X.z,R);let z=new Ne(w,x);p.add(z),v.left=-R,v.right=R,v.top=R,v.bottom=-R,v.near=.01,v.far=R*6,v.updateProjectionMatrix();let L=P%Zr,F=Math.floor(P/Zr);for(let O=0;O<e;O++)for(let q=0;q<e;q++){let T=Fy(q/(e-1),O/(e-1)),tt=new it(T.z,0,-T.x);tt.length()<1e-4&&tt.set(1,0,0),tt.normalize(),v.up.copy(new it().crossVectors(T,tt)),v.position.copy(X).addScaledVector(T,R*3),v.lookAt(X),M.viewport.set((L*e+q)*n,(F*e+O)*n,n,n),M.scissor.copy(M.viewport),M.scissorTest=!0,i.setRenderTarget(M),i.render(p,v)}p.remove(z)}),M.scissorTest=!1,M.viewport.set(0,0,s,r),M.scissor.set(0,0,s,r);return i.setRenderTarget(m.rt),i.setClearColor(m.color,m.alpha),i.autoClear=m.auto,i.toneMapping=m.tone,u.dispose(),d.dispose(),{atlasA:a.texture,atlasN:l.texture,boxes:g,ms:performance.now()-b,bytes:s*r*4*2*4/3,size:[s,r]}}function xd(i,{phone:t,sunDir:e,bushes:n=[],hAt:s,U:r,nearWater:o,wild:a=null,impostors:l=!0}){let c=new Yn(Uy(t?512:1024));c.colorSpace=an,c.anisotropy=4;let h={value:new it},f=Ny(c,r,h),u=new rn,d=[],p=["oak","beech","birch","pine","willow","dead","bush"];for(let k of p)for(let K=0;K<(k==="dead"||k==="bush"?2:3);K++){let Rt=p.indexOf(k)*10+K;d.push({fam:k,map:c,hi:pd(k,Rt,!1,t),lo:pd(k,Rt,!0,t)})}let v=k=>d.map((K,Rt)=>K.fam===k?Rt:-1).filter(K=>K>=0),g=[],m=new fn,b=$e(29),M=k=>{let K=Jh[k].tint,Rt=.78+b()*.42,W=(b()-.5)*.18,N=b()<.06?1:0;return[K[0]*Rt*(1+W+N*.6),K[1]*Rt*(1-N*.15),K[2]*Rt*(1-W)]};function x(k,K,Rt,W,N,et=s){let Mt=v(k),Pt=Mt[Math.floor(b()*Mt.length)],lt=k==="bush"?W:$r(W*1.55+2.5,5,19)*(k==="pine"?1.25:k==="birch"?1.1:1)*(.85+b()*.3),_t=et(K,Rt);m.position.set(K,_t-.05,-Rt),m.rotation.set((b()-.5)*.08,b()*6.3,(b()-.5)*.08);let E=k==="bush"?1.6+b()*.8:.9+b()*.3;return m.scale.set(lt*E,lt*(k==="bush"?.8:1),lt*E*(.9+b()*.2)),m.updateMatrix(),{id:N,type:"tree",fam:k,kind:Pt,x:K,y:Rt,size:W,H:lt,z:_t,matrix:m.matrix.clone(),tint:M(k),r:lt*.35,blot:0}}i.forEach(([k,K,Rt,W],N)=>{let et=fd(k*.37+K*1.13),Mt;o(k,K)&&et<.55?Mt="willow":et<.03?Mt="dead":W?Mt=et<.42?"oak":et<.64?"beech":et<.84?"birch":"pine":Mt=et<.45?"oak":et<.75?"beech":et<.9?"pine":"birch",g.push(x(Mt,k,K,Rt,`t${N}`))}),n.forEach(([k,K,Rt],W)=>g.push(x("bush",k,K,Rt*1.6,`b${W}`)));let I=[];a&&a.list.forEach(([k,K,Rt],W)=>{let N=fd(k*.11+K*.7);I.push(x(N<.4?"pine":N<.75?"oak":"beech",k,K,Rt,`w${W}`,a.at))});let C=(k,K)=>(k.geometry.setAttribute("tint",new rs(new Float32Array(K*3),3)),k.geometry.setAttribute("fade",new rs(new Float32Array(K).fill(1),1)),k.count=0,k.frustumCulled=!1,k.userData.items=[],u.add(k),k),P=k=>g.filter(K=>K.kind===k).length+64,U=d.map((k,K)=>{let Rt=W=>{let N=P(K),et=C(new qn(W,f,N),N);return et.castShadow=!0,et.receiveShadow=!0,et};return{hi:Rt(k.hi.clone()),lo:Rt(k.lo.clone())}}),w=null,y=null,R=t?150:230,X=t?260:420,z=30,L=new Xs,F=new ke,O=new ss,q={p:new it(1e9,0,0),q:new ki},T=!0,tt=l,ct=(k,K,Rt)=>{let W=k.count++;k.instanceMatrix.array.set(K.matrix.elements,W*16),k.geometry.attributes.tint.array.set(K.tint,W*3),k.geometry.attributes.fade.array[W]=Rt,k.geometry.attributes.fam&&(k.geometry.attributes.fam.array[W]=Kh.indexOf(K.fam)),k.userData.items.push(K)};function at(k){F.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),L.setFromProjectionMatrix(F);let K=[...U.flatMap(et=>[et.hi,et.lo]),...w?[w]:[]];for(let et of K)et.count=0,et.userData.items.length=0;let Rt=k.position,W=w&&tt,N=(et,Mt)=>{if(et.edit?.del)return;let Pt=et.matrix.elements;if(O.center.set(Pt[12],Pt[13]+et.H*.5,Pt[14]),O.radius=et.H*.7+10,!L.intersectsSphere(O))return;let lt=Rt.distanceTo(O.center);if(Mt){W&&ct(w,et,1);return}lt<R?ct(U[et.kind].hi,et,1):(!W||lt<X)&&ct(U[et.kind].lo,et,W&&lt>X-z?(X-lt)/z:1),W&&lt>X-z&&ct(w,et,lt<X?1-(X-lt)/z:1)};for(let et of g)N(et,!1);for(let et of I)N(et,!0);for(let et of K){et.instanceMatrix.needsUpdate=!0;for(let Mt of["tint","fade","fam"])et.geometry.attributes[Mt]&&(et.geometry.attributes[Mt].needsUpdate=!0);et.visible=et.count>0}q.p.copy(Rt),q.q.copy(k.quaternion),T=!1}let At=0,It={impostorMs:0,impostorBytes:0,atlas:null};return{group:u,count:g.length,items:g,material:f,stats:It,lod(k){h.value.copy(e).transformDirection(k.matrixWorldInverse);let K=k.position.distanceTo(q.p)>Math.max(4,k.position.y*.04)||1-Math.abs(k.quaternion.dot(q.q))>4e-4;(T||K)&&at(k)},bake(k){if(y||!l)return;y=Oy(k,d,t?{N:8,F:64}:{N:8,F:96});let K=g.length+I.length+64;w=C(new qn(new Nn(1,1),md(y.atlasA,y.atlasN,8,y.boxes,r,!1),K),K),w.geometry.setAttribute("fam",new rs(new Float32Array(K),1)),w.customDepthMaterial=md(y.atlasA,y.atlasN,8,y.boxes,r,!0),w.castShadow=!0,w.receiveShadow=!0,It.impostorMs=Math.round(y.ms),It.impostorBytes=Math.round(y.bytes),It.atlas=y.size,T=!0},setImpostors(k){tt=k,T=!0},get baked(){return!!y},dirty(){T=!0},pickables(){return U.flatMap(k=>[k.hi,k.lo]).filter(k=>k.count>0)},add(k,K,Rt,W){let N=W?W.fam:k.startsWith("tree:")?k.slice(5):k==="bush"?"bush":["oak","beech","birch","pine"][Math.floor(b()*4)],et=x(N,K,Rt,W?W.size:N==="bush"?2:6,`ta${At++}`);return W&&(et.kind=W.kind,et.tint=W.tint.slice()),g.filter(Mt=>Mt.kind===et.kind).length+1>=U[et.kind].hi.instanceMatrix.count?null:(g.push(et),T=!0,et)}}}var vd=i=>i*i*(3-2*i);function ky(i,t,e=0){let n=(l,c)=>{let h=Math.sin(l*127.1+c*311.7+e*74.7)*43758.5453;return h-Math.floor(h)},s=Math.floor(i),r=Math.floor(t),o=vd(i-s),a=vd(t-r);return(n(s,r)*(1-o)+n(s+1,r)*o)*(1-a)+(n(s,r+1)*(1-o)+n(s+1,r+1)*o)*a}var jh=(i,t,e=5)=>{let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*ky(i*r,t*r,o),r*=2.03,s*=.5;return n};function yd({half:i,phone:t,noiseTex:e,U:n,floor:s=-150}){let r=new rn,o=i*.92,a=9e3,l=t?48:80,c=t?96:160,h=I=>o*2.1+Math.sin(I*3)*160+Math.sin(I*7+1.3)*70,f=(I,C)=>{let P=Math.hypot(I,C),U=jh(I/900,C/900)*150+jh(I/230+7,C/230)*40,w=Math.max(0,(P-1500)/6e3)*380,y=Math.abs(P-h(Math.atan2(C,I))),R=Math.exp(-((y/220)**2))*70,X=Math.min(1,Math.max(0,(P-o)/300));return s-30+(U-60-R)*(.35+.65*X)+w},u=[],d=[];for(let I=0;I<=l;I++){let C=I/l,P=o*.35,U=P*Math.pow(a/P,C*C*.4+C*.6);for(let w=0;w<=c;w++){let y=w/c*Math.PI*2,R=Math.cos(y)*U,X=Math.sin(y)*U;u.push(R,f(R,X),-X)}}for(let I=0;I<l;I++)for(let C=0;C<c;C++){let P=I*(c+1)+C,U=P+c+1;d.push(P,U,P+1,P+1,U,U+1)}let p=new We;p.setAttribute("position",new Ee(u,3)),p.setIndex(d),p.computeVertexNormals();let v={tNoise:{value:e},...n},g=new Ke({roughness:1,color:16777215});g.customProgramCacheKey=()=>"wild",g.onBeforeCompile=I=>{Object.assign(I.uniforms,v),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN;`).replace("#include <project_vertex>",`#include <project_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = normal;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN; uniform sampler2D tNoise;`).replace("#include <map_fragment>",`#include <map_fragment>
      {
        vec2 w = vW.xz;
        float a = texture2D(tNoise, w / 61.0).r, b = texture2D(tNoise, w / 17.0 + 0.3).g, c = texture2D(tNoise, w / 420.0).b;
        float crowns = smoothstep(0.3, 0.75, b * 0.7 + a * 0.4);
        vec3 forest = mix(vec3(0.05, 0.075, 0.035), vec3(0.16, 0.2, 0.08), crowns);
        forest = mix(forest, vec3(0.2, 0.16, 0.08), smoothstep(0.7, 0.85, c) * 0.6);
        vec3 meadow = mix(vec3(0.3, 0.33, 0.14), vec3(0.42, 0.38, 0.2), a);
        float open = smoothstep(0.62, 0.72, c * 0.8 + a * 0.3);
        vec3 col = mix(forest, meadow, open);
        col = mix(col, vec3(0.3, 0.27, 0.23), smoothstep(0.72, 0.55, normalize(vN).y));
        diffuseColor.rgb = col;
      }`)};let m=new Ne(p,g);m.receiveShadow=!1,r.add(m);let b=[];{let I=$e(55),C=t?2500:7e3;for(let P=0;P<C*3&&b.length<C;P++){let U=I()*Math.PI*2,w=o+30+Math.pow(I(),1.7)*1300,y=Math.cos(U)*w,R=Math.sin(U)*w;jh(y/400,R/400,3)<.42||b.push([y,R,7+I()*7])}}{let I=[];for(let R=0;R<=360;R++){let X=R/360*Math.PI*2,z=h(X);I.push([Math.cos(X)*z,Math.sin(X)*z])}let P=[];for(let R=0;R<I.length-1;R++){let[X,z]=I[R],[L,F]=I[R+1],O=Math.hypot(L-X,F-z),q=-(F-z)/O,T=(L-X)/O,tt=f(X,z)+3,ct=f(L,F)+3,at=[[X-q*9,z-T*9,tt],[X+q*9,z+T*9,tt],[L+q*9,F+T*9,ct],[L-q*9,F-T*9,ct]];for(let At of[0,2,1,0,3,2])P.push(at[At][0],at[At][2],-at[At][1])}let U=new We;U.setAttribute("position",new Ee(P,3));let w=new Float32Array(P.length);for(let R=1;R<w.length;R+=3)w[R]=1;U.setAttribute("normal",new nn(w,3));let y=new Ke({color:3820104,roughness:.22,metalness:.1,envMapIntensity:1.1,side:Qe});r.add(new Ne(U,y))}let M={tNoise:{value:e},uTime:n.uTime,uColor:{value:new xe(14208962)},uFog:{value:1},uR0:{value:o}},x=new sn({uniforms:M,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1400.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 520.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w);
        float a = smoothstep(0.3, 0.95, n) * smoothstep(uR0 * 1.02, uR0 * 1.35, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.32 * uFog);
      }`});for(let I of[s-55,s-25]){let C=new Ne(new $s(o,a*.95,96,1),x);C.rotation.x=-Math.PI/2,C.position.y=I,C.renderOrder=2,r.add(C)}return{group:r,height:f,trees:b,mist:M}}var Qt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Gi=(i,t,e)=>Math.max(t,Math.min(e,i)),Jr=(i,t,e)=>i+(t-i)*e,Vi=i=>i*Math.PI/180,si=0,Yt=(i,t,e)=>[i,e+si,-t],jt=(i,t=1)=>{let e=new xe(i);return[e.r*t,e.g*t,e.b*t]},zy=(i,t,e)=>[Jr(i[0],t[0],e),Jr(i[1],t[1],e),Jr(i[2],t[2],e)],Se=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],ri=i=>{let t=0;for(let e=0;e<i.length-1;e++)t+=i[e][0]*i[e+1][1]-i[e+1][0]*i[e][1];return t/2},Oo=i=>{let t=0,e=0,n=i.length-1;for(let s=0;s<n;s++)t+=i[s][0],e+=i[s][1];return[t/n,e/n]},Hy={clay:"town-clay.jpg",clayN:"town-clay-n.jpg",slate:"town-slate.jpg",slateN:"town-slate-n.jpg",road:"town-road.jpg",yard:"town-yard.jpg",grass:"town-grass.jpg",meadow:"town-meadow.jpg",stone:"town-stone.jpg",wood:"town-wood.jpg",plaster:"plaster.jpg"};function wd(i=""){let t={};return Promise.all(Object.entries(Hy).map(([e,n])=>new Promise(s=>{let r=new Image;r.onload=()=>{t[e]=r,s()},r.onerror=()=>s(),r.src=i+n}))).then(()=>t)}var di={sun:16765858,sunPower:3.6,elevation:22,sky:11056320,horizon:15912856,below:6114102,envPower:.62,fog:13217416,fogDensity:.0011};function Vy(i,t=[0,0]){if(Number.isInteger(i.landmark)&&i.walls[i.landmark])return Math.floor(i.walls[i.landmark].g/64);let e=new Map,n=new Set;for(let o of i.walls){let a=Math.floor(o.g/64);e.has(a)||e.set(a,{pts:[],A:0});let l=e.get(a);l.pts.push(...o.p.slice(0,-1)),l.A+=Math.abs(ri(o.p));for(let c=0;c<o.p.length-1;c++)Cn(t[0],t[1],...o.p[c],...o.p[c+1])<10&&n.add(a)}let s=-1,r=-1;for(let[o,a]of e){if(a.A<180||n.has(o))continue;let l=as(a.pts,a.A);if(!l||l.fill<.6||l.a>32||l.b<4)continue;let c=Math.hypot(l.c[0]-t[0],l.c[1]-t[1]),h=Math.min(a.A,600)*Math.exp(-c/70)*(.8+.4*Qt(o*1.37+.2));h>r&&(r=h,s=o)}return s}function Gy(i,t){let e=[],n=0;for(let s of i.walls)Math.floor(s.g/64)===t&&(e.push(...s.p.slice(0,-1)),n+=Math.abs(ri(s.p)));return e.length?as(e,n):null}function Wy(i,{exaggerate:t=1,area:e=null}={}){let n=i.height,s=i.half,r=2,o=Math.ceil(2*s/r)+1,a=new Float32Array(o*o),l=(p,v,g,m)=>{g=Gi(g,0,v-1.001),m=Gi(m,0,v-1.001);let b=Math.floor(g),M=Math.floor(m),x=g-b,I=m-M,C=M*v+b;return(p[C]*(1-x)+p[C+1]*x)*(1-I)+(p[C+v]*(1-x)+p[C+v+1]*x)*I},c=()=>0;if(n){let p=n.n,v=n.step,g=new Float32Array(p*p),m=new Float32Array(p*p);for(let M=0;M<p*p;M++)g[M]=n.min+n.d[M]*n.q;for(let M=0;M<2;M++){for(let x=0;x<p;x++)for(let I=0;I<p;I++){let C=0,P=0;for(let U=-1;U<=1;U++)for(let w=-1;w<=1;w++){let y=I+w,R=x+U;y>=0&&R>=0&&y<p&&R<p&&(C+=g[R*p+y],P++)}m[x*p+I]=C/P}[g,m]=[m,g]}let b=l(g,p,(p-1)/2,(p-1)/2);c=(M,x)=>(l(g,p,(M+s)/v,(x+s)/v)-b)*t}let h=(p,v,g,m)=>{for(let b=0;b<p.length-1;b++){let[M,x]=p[b],[I,C]=p[b+1],P=v/2+m,U=Math.max(0,Math.floor((Math.min(M,I)-P+s)/r)),w=Math.min(o-1,Math.ceil((Math.max(M,I)+P+s)/r)),y=Math.max(0,Math.floor((Math.min(x,C)-P+s)/r)),R=Math.min(o-1,Math.ceil((Math.max(x,C)+P+s)/r));for(let X=y;X<=R;X++)for(let z=U;z<=w;z++){let L=Cn(-s+z*r,-s+X*r,M,x,I,C);if(L>=P)continue;let F=L<v/2?1:1-(L-v/2)/m,O=F*F*(3-2*F),q=X*o+z;g*O>a[q]&&(a[q]=g*O)}}};for(let p of i.waterLines||[])h(p.p,p.w+1,1.5,6);for(let p of[...i.water||[],...i.pools||[]])for(let v of p){h(v,1,.9,3);let g=1e9,m=1e9,b=-1e9,M=-1e9;for(let[x,I]of v)g=Math.min(g,x),b=Math.max(b,x),m=Math.min(m,I),M=Math.max(M,I);for(let x=m;x<=M;x+=r)for(let I=g;I<=b;I+=r)if(ko(v,I,x)){let C=Math.round((x+s)/r)*o+Math.round((I+s)/r);C>=0&&C<a.length&&(a[C]=Math.max(a[C],1.2))}}for(let p of i.lines)p.k!=="trail"&&h(p.p,p.w,.12,1.5);let f=(p,v)=>c(p,v)-l(a,o,(p+s)/r,(v+s)/r);if(!e)return{at:f,flat:!n};let u=1e9;for(let p=0;p<e.length;p++)u=Math.min(u,Cn(0,0,...e[p],...e[(p+1)%e.length]));return{at:(p,v)=>{let g=f(p,v);if(Math.hypot(p,v)<u-8)return g;let m=tu(e,p,v);if(m>-5)return g;let b=Math.sin(p*.031+v*.017)*Math.sin(v*.027-p*.013),M=Math.sin(p*.09+1)*Math.sin(v*.083+2),x=Math.max(0,-m-5+b*10+M*4),I=Math.min(1,x/60),C=I*5+M*.3,P=C-Math.floor(C),U=(Math.floor(C)+_d(.5,1,P))/5,w=Math.min(1,U*.7+I*.3),y=_d(0,.08,I)*w,R=(Math.sin(p*.13+v*.05)*Math.sin(v*.11-p*.04)+.5*Math.sin(p*.41)*Math.sin(v*.37))*5;return g-y*(150+R*2)-Math.min(x,4)*.6+R*y-Math.min(140,Math.max(0,x-58)*1.5)},flat:!n,floor:-150}}var _d=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function ls(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Wi(i,{repeat:t=!0,srgb:e=!0,aniso:n=8}={}){let s=i instanceof HTMLCanvasElement?new Yn(i):new Sn(i);return e&&(s.colorSpace=an),t&&(s.wrapS=s.wrapT=bs),s.anisotropy=n,s.needsUpdate=!0,s}function Xy(i=256,t=9){let e=ls(i),n=e.getContext("2d"),s=n.createImageData(i,i),r=$e(t),o=l=>{let c=new Float32Array(l*l);for(let h=0;h<c.length;h++)c[h]=r();return(h,f)=>{let u=h/i*l,d=f/i*l,p=Math.floor(u),v=Math.floor(d),g=u-p,m=d-v,b=(I,C)=>c[(C%l+l)%l*l+(I%l+l)%l],M=g*g*(3-2*g),x=m*m*(3-2*m);return Jr(Jr(b(p,v),b(p+1,v),M),Jr(b(p,v+1),b(p+1,v+1),M),x)}},a=[[o(4),o(8),o(16)],[o(8),o(16),o(32)],[o(16),o(32),o(64)]];for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(l*i+c)*4;for(let f=0;f<3;f++){let[u,d,p]=a[f];s.data[h+f]=Gi((u(c,l)*.55+d(c,l)*.3+p(c,l)*.15)*255,0,255)}s.data[h+3]=255}return n.putImageData(s,0,0),e}function qy(i,t){let s=ls(512,512),r=s.getContext("2d"),o=$e(i.length*7+3),a=(u,d,p,v=1)=>{if(u){r.globalAlpha=v;for(let g=0;g<512;g+=p)for(let m=0;m<512;m+=d)r.drawImage(u,m,g,d,p);r.globalAlpha=1}},l=[],c=(u,d,p,v,g=!1)=>{if(r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-p/2-4,d-v/2-4,p+8,v+8),r.fillStyle="#0e0c0b",r.beginPath(),g?(r.moveTo(u-p/2,d+v/2),r.lineTo(u-p/2,d-v/2+p/2),r.arc(u,d-v/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+v/2)):r.rect(u-p/2,d-v/2,p,v),r.fill(),r.fillStyle="rgba(70,52,36,0.9)",r.fillRect(u-1.5,d-v/2,3,v),r.fillRect(u-p/2,d-1.5,p,3),r.fillStyle="rgba(150,140,120,0.55)",r.fillRect(u-p/2-6,d+v/2+2,p+12,5),!g&&o()<.7){let m=["#3f5a4a","#5a3f30","#44505e","#6a5a3a","#4a3a2a"][Math.floor(o()*5)];r.fillStyle=m,r.fillRect(u-p/2-4-p*.48,d-v/2-2,p*.46,v+4),r.fillRect(u+p/2+4,d-v/2-2,p*.46,v+4),r.fillStyle="rgba(0,0,0,0.25)";for(let b of[u-p/2-4-p*.48,u+p/2+4])for(let M=1;M<4;M++)r.fillRect(b,d-v/2+M*v/4,p*.46,2)}l.push([u,d,p,v,g])},h=(u,d,p)=>{r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-d/2-4,512-p-4,d+8,p+4),r.fillStyle="#4a3424",r.fillRect(u-d/2,512-p,d,p),r.fillStyle="rgba(0,0,0,0.3)";for(let v=1;v<4;v++)r.fillRect(u-d/2+v*d/4,512-p,2,p);r.fillStyle="#1c1814",r.fillRect(u+d/4,512-p/2,4,4)};if(i==="timber"){r.fillStyle="#e9e2d2",r.fillRect(0,0,512,512),a(t.plaster,256,256,.75);for(let d=0;d<1800;d++)r.fillStyle=`rgba(${80+o()*50},${62+o()*40},${40+o()*30},${o()*.08})`,r.fillRect(o()*512,o()*512,3+o()*30,2+o()*12);let u=(d,p,v,g,m)=>{r.strokeStyle="#2e2219",r.lineWidth=m,r.beginPath(),r.moveTo(d,p),r.lineTo(v,g),r.stroke()};for(let d of[0,256]){for(let v of[5,128,256,384,507])u(v,d,v,d+256,10);u(0,d+5,512,d+5,11),u(0,d+168,512,d+168,9),u(0,d+251,512,d+251,11);let p=d?1:-1;for(let[v,g]of[[5,128],[256,384]])u(p>0?v:g,d+168,p>0?g:v,d+8,7);for(let[v,g]of[[128,256],[507,384]])u(v,d+168,g,d+8,7)}t.wood&&(r.save(),r.globalCompositeOperation="multiply",r.globalAlpha=.35,a(t.wood,128,128),r.restore()),c(66,88,48,56),c(320,88,48,56),c(192,214,44,46),c(448,214,44,46),c(66,344,48,56),c(448,344,48,56),h(260,46,150)}else if(i==="stone")r.fillStyle="#b8ab98",r.fillRect(0,0,512,512),a(t.stone,256,256),c(128,110,34,64,!0),c(384,110,34,64,!0),c(100,370,34,64,!0),h(330,52,150);else{if(r.fillStyle="#7a6650",r.fillRect(0,0,512,512),t.wood){r.save(),r.translate(512,0),r.rotate(Math.PI/2);for(let u=0;u<512;u+=256)for(let d=0;d<768;d+=256)r.drawImage(t.wood,d-128,u,256,256);r.restore()}r.fillStyle="rgba(255,235,200,0.16)",r.fillRect(0,0,512,512),c(150,100,40,40),c(400,110,40,40),c(120,360,40,40),h(330,60,160)}for(let u=0;u<120;u++){let d=o()*512,p=4+o()*26,v=o()<.5?0:256,g=r.createLinearGradient(0,v,0,v+60+o()*120);g.addColorStop(0,`rgba(40,30,20,${.08+o()*.15})`),g.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=g,r.fillRect(d,v,p,200)}let f=r.createLinearGradient(0,422,0,512);f.addColorStop(0,"rgba(40,32,22,0)"),f.addColorStop(1,"rgba(40,32,22,0.35)"),r.fillStyle=f,r.fillRect(0,422,512,90),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="rgba(0,0,0,0.55)";for(let[u,d,p,v,g]of l)r.beginPath(),g?(r.moveTo(u-p/2,d+v/2),r.lineTo(u-p/2,d-v/2+p/2),r.arc(u,d-v/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+v/2)):r.rect(u-p/2+2,d-v/2+2,p-4,v-4),r.fill();return r.restore(),s}function Yy(i){let t=ls(256),e=t.getContext("2d");return e.fillStyle="#6a5440",e.fillRect(0,0,256,256),i.wood&&e.drawImage(i.wood,0,0,256,256),t}function $y(i,t){let s=ls(256,128),r=s.getContext("2d"),o=h=>`#${new xe(h).getHexString()}`,a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,o(di.sky)),a.addColorStop(.42,o(14206632)),a.addColorStop(.5,o(di.horizon)),a.addColorStop(.52,o(9074008)),a.addColorStop(1,o(di.below)),r.fillStyle=a,r.fillRect(0,0,256,128);let l=((-i+90)/360%1+1)%1,c=.5-t/180;for(let h of[-256,0,256]){let f=r.createRadialGradient(l*256+h,c*128,0,l*256+h,c*128,56.32);f.addColorStop(0,"rgba(255,236,190,1)"),f.addColorStop(.08,"rgba(255,214,150,0.85)"),f.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=f,r.fillRect(0,0,256,128)}return s}var ml=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}get count(){return this.pos.length/9}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2],m=u*g-d*v,b=d*p-f*g,M=f*v-u*p;if(!s){let x=Math.hypot(m,b,M)||1;s=[m/x,b/x,M/x],s[1]<-.01&&(s=s.map(I=>-I))}m*s[0]+b*s[1]+M*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}box(t,e,n,s,r,o,a,l,c=l,h=1){let f=Math.cos(a),u=Math.sin(a),d=-u,p=f,v=(m,b,M)=>Yt(t+f*m+d*b,e+u*m+p*b,M),g=[[-r,-o],[r,-o],[r,o],[-r,o]];for(let m=0;m<4;m++){let[b,M]=g[m],[x,I]=g[(m+1)%4],C=(b+x)/2,P=(M+I)/2,U=Math.hypot(C,P),w=[(f*C+d*P)/U,0,-(u*C+p*P)/U],y=Math.hypot(x-b,I-M)/h,R=(s-n)/h;this.quad(v(b,M,n),v(x,I,n),v(x,I,s),v(b,M,s),w,[0,0],[y,0],[y,R],[0,R],Se(l,.8),Se(l,.8),l,l)}this.quad(v(-r,-o,s),v(r,-o,s),v(r,o,s),v(-r,o,s),[0,1,0],[0,0],[2*r/h,0],[2*r/h,2*o/h],[0,2*o/h],c)}geometry(){let t=new We;return t.setAttribute("position",new Ee(this.pos,3)),t.setAttribute("normal",new Ee(this.nor,3)),t.setAttribute("uv",new Ee(this.uv,2)),t.setAttribute("color",new Ee(this.col,3)),t}mesh(t){let e=new Ne(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},Zy=["#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;`],Qh=["#include <project_vertex>",`#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
    vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
    vWorld = (modelMatrix * wp).xyz; vWorldN = normalize(mat3(modelMatrix) * wn); }`];function zo(i,t,e,n){return i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace(...Zy).replace(Qh[0],i.isMeshBasicMaterial?Qh[1].replace("objectNormal","vec3(0.0, 1.0, 0.0)"):Qh[1]),e.vhead&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+e.vhead)),e.vertex&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.vertex)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;
`+(e.head||""));for(let[r,o]of Object.entries(e))r==="head"||r==="vhead"||r==="vertex"||(r[0]==="="?s.fragmentShader=s.fragmentShader.replace(`#include <${r.slice(1)}>`,o):s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,`#include <${r}>
${o}`))},i}var Ed=`
  vec4 noTile(sampler2D t, vec2 uv, vec2 w, float scale) {
    float k = texture2D(tNoise, w / scale).r * 8.0;
    float i = floor(k), f = fract(k);
    vec2 oa = sin(vec2(3.0, 7.0) * i), ob = sin(vec2(3.0, 7.0) * (i + 1.0));
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec4 a = textureGrad(t, uv + oa, dx, dy), b = textureGrad(t, uv + ob, dx, dy);
    return mix(a, b, smoothstep(0.2, 0.8, f - 0.1 * dot(a.rgb - b.rgb, vec3(1.0))));
  }`;function Ks(i,t,{roof:e=!1,tiles:n=8,key:s,windows:r=!1,U:o={},noTile:a=!1}){return zo(i,{tNoise:{value:t},...o},{head:"uniform sampler2D tNoise; uniform float uNight, uWet; float gWin;"+Ed,...a?{"=map_fragment":`
      #ifdef USE_MAP
        vec4 sampledDiffuseColor = noTile(map, vMapUv, vWorld.xz + vWorld.y, 41.0);
        diffuseColor *= sampledDiffuseColor;
      #endif`}:{},map_fragment:`{
      float n1 = texture2D(tNoise, vWorld.xz / 29.0 + vWorld.y / 53.0).r;
      float n2 = texture2D(tNoise, vWorld.xz / 6.1 + vec2(vWorld.y / 9.0, 0.0)).g;
      float n3 = texture2D(tNoise, vWorld.xz / 1.7 + vec2(0.0, vWorld.y / 2.3)).b;
      float grime = smoothstep(0.38, 0.8, n1 * 0.65 + n2 * 0.45 + n3 * 0.1);
      diffuseColor.rgb *= mix(vec3(1.0), vec3(0.6, 0.55, 0.48), grime * ${e?"0.85":"0.6"});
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
      float moss = smoothstep(0.56, 0.82, n2 * 0.7 + n3 * 0.35 + n1 * 0.2);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.16, 0.07) * (0.7 + n3 * 0.6), moss * 0.6);
      float soot = smoothstep(0.7, 0.95, n1 * 0.6 + n2 * 0.5);
      diffuseColor.rgb *= 1.0 - soot * 0.35;`:`
      diffuseColor.rgb *= mix(0.86, 1.08, n3);`}
      diffuseColor.rgb *= 1.0 - uWet * ${e?"0.3":"0.18"};
    }`,roughnessmap_fragment:"roughnessFactor *= 1.0 - uWet * 0.45;",emissivemap_fragment:r?`{
      vec2 cell = floor(vMapUv * vec2(4.0, 2.0)) + floor(vWorld.xz / 5.0);
      float on = step(0.35, fract(sin(dot(cell, vec2(17.1, 91.7))) * 43758.5453));
      totalEmissiveRadiance += vec3(1.0, 0.58, 0.24) * smoothstep(0.2, 0.5, gWin) * on * uNight * 2.6;
    }`:""},s+(a?"-nt":"")+(r?"-w":""))}function Jy(i,t){let e=t||i.boundary;if(e&&e.length>2)return ri([...e,e[0]])<0?[...e].reverse():e.slice();let n=i.half-58,s=4.2,r=[];for(let o=0;o<112;o++){let a=o/112*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=n/Math.pow(Math.abs(l)**s+Math.abs(c)**s,1/s);r.push([Math.round(l*h*10)/10,Math.round(c*h*10)/10])}return r}function tu(i,t,e){let n=1e9,s=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[r],[c,h]=i[o];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s),n=Math.min(n,Cn(t,e,a,l,c,h))}return s?n:-n}function Ky(i,t={},e=[]){let n=[],s=(i.waterLines||[]).map(a=>({...a})),r=[...i.water||[]],o=(a,l)=>{let c=t[l];if(!c?.del){if(c?.k==="water"){s.push({p:a.p,w:Math.max(2.5,(c.w??a.w)*.7),i:l});return}n.push({...a,w:c?.w??a.w,i:l})}};return i.lines.forEach(o),e.forEach((a,l)=>{!a?.p||a.p.length<2||(a.k==="road"?o({k:"road",w:a.w||5,p:a.p,drawn:l},`d${l}`):a.k==="river"?s.push({p:a.p,w:a.w||6,i:`d${l}`,drawn:l}):a.k==="lake"&&a.p.length>2&&r.push([[...a.p,a.p[0]]]))}),{...i,lines:n,waterLines:s,water:r}}function Td(i,t={}){let e=t.art||{},n=t.tier==="phone",s=!n,r=t.edits||{},o=Ky(i,r.roads,r.drawn),a=o.half,l=new rn,c=$e(21),h=Jy(o,t.boundary),f=Wy(o,{exaggerate:t.exaggerate??1,area:h}),u=f.at,d=(_,B,G=0)=>tu(h,_,B)>G,p=t.landmark??Vy(o,t.centre||[0,0]),v=t.sunAzimuth??235,g=t.sunElevation??di.elevation,m=new it(Math.sin(Vi(v))*Math.cos(Vi(g)),Math.sin(Vi(g)),-Math.cos(Vi(v))*Math.cos(Vi(g))).normalize(),b={buildings:0,trees:0,clutter:0,infill:0,types:{}},M=Wi(Xy(),{srgb:!1,aniso:1}),x=new Bn(a),I=new Bn(a),C=[],P=[],U=[],w=[],y=[],R=new Bn(a);for(let _ of o.wood)R.fill(_);{let _=new Bn(a);_.fill([h]);for(let B=0;B<x.d.length;B++)_.d[B]||(x.d[B]=1);x.stroke(h,11,!0)}let X=(_,B=!0)=>e[_]?Wi(e[_],{repeat:B}):null,z=_=>e[_]?Wi(e[_],{srgb:!1}):null,L={uNight:{value:0},uWet:{value:0},uRain:{value:0},uTime:{value:0},uWind:{value:1}},F={};for(let _ of["timber","stone","plank"])F[_]=Ks(new Ke({map:Wi(qy(_,e)),vertexColors:!0,roughness:.93}),M,{key:"wall",windows:!0,U:L});let O={clay:Ks(new Ke({map:X("clay"),normalMap:z("clayN"),normalScale:new Gt(2.4,2.4),vertexColors:!0,roughness:.78}),M,{roof:!0,tiles:8,key:"clay",U:L,noTile:!0}),slate:Ks(new Ke({map:X("slate"),normalMap:z("slateN"),normalScale:new Gt(1.3,1.3),vertexColors:!0,roughness:.7}),M,{roof:!0,tiles:24,key:"slate",U:L,noTile:!0})},q=Ks(new Ke({map:Wi(Yy(e)),vertexColors:!0,roughness:.9}),M,{key:"trim",U:L}),T=Ks(new Ke({map:X("stone"),vertexColors:!0,roughness:.95}),M,{key:"stone",U:L,noTile:!0}),tt=zo(new Mn({vertexColors:!0,toneMapped:!1}),L,{head:"uniform float uNight;",color_fragment:"diffuseColor.rgb = mix(vec3(0.03, 0.026, 0.022), diffuseColor.rgb * 2.2, uNight) + diffuseColor.rgb * 0.06;"},"glow"),ct=["timber","stone","plank","clay","slate","trim","masonry","glow"],at=_=>_ in F?F[_]:_ in O?O[_]:_==="trim"?q:_==="glow"?tt:T,At=128,It=new Map,k=[],K=new Map,Rt=()=>Object.fromEntries(ct.map(_=>[_,new ml])),W=(_,B)=>{let G=`${Math.floor(_/At)}:${Math.floor(B/At)}`;return It.has(G)||It.set(G,Rt()),It.get(G)},N=null,et=null;function Mt(_,B,G,V,ut,rt,ot){N=ot||W(G,V);let Z=u(G,V),Et=Z;for(let[H,j]of rt||[]){let J=u(H,j);Z=Math.max(Z,J),Et=Math.min(Et,J)}return si=Z,et={id:_,type:B,x:G,y:V,r:ut,z:Z,drop:Et-Z,T:N,start:ct.map(H=>N[H].pos.length/3)},b.types[B]=(b.types[B]||0)+1,et}function Pt(_={}){let B=Object.assign(et,_);return B.end=ct.map(G=>B.T[G].pos.length/3),k.push(B),K.set(B.id,B),et=null,si=0,B}let lt=6.4,_t=6.4,E=[15853263,15259316,15722972,14468768,15127232,14077368,13615784].map(_=>jt(_,1)),Bt=[16777215,15260875,13682876,15786184,13156532].map(_=>jt(_)),xt=[16777215,14206124,12101780,10128508].map(_=>jt(_)),bt=[[1.35,1,.82],[1.2,1.02,.9],[1.05,.86,.74],[1.4,1,.74],[.9,.8,.7],[1.25,.92,.78],[.8,.72,.64],[1.15,.78,.6]],Dt=[[.85,.86,.9],[.7,.72,.77],[.6,.6,.6],[.8,.76,.72],[.55,.58,.62]],dt=(_,B)=>_[Math.floor(B*_.length)%_.length],vt=jt(13486271),A=jt(1183500),S=jt(13616046);function nt(_,B,G,V,ut=0,rt={}){let ot=_.length-1,Z=ri(_)>0?1:-1,Et=N[G],H=rt.jetty?Math.min(3,B-1.4):0,j=H?Md(_,.42):_,J=yt=>yt/Math.max(_t,B+.1),Y=Math.min(0,rt.drop??et?.drop??0)-.25,st=(yt,Ct,Ht,Ot,Ut,Tt)=>{let Nt=ut;for(let Zt=0;Zt<ot;Zt++){let[zt,qt]=yt[Zt],[me,pe]=yt[Zt+1],de=Math.hypot(me-zt,pe-qt);if(de<.1)continue;let ge=(pe-qt)/de*Z,Jt=-(me-zt)/de*Z,ie=Nt/lt,le=(Nt+de)/lt;if(Et.quad(Yt(zt,qt,Ct),Yt(me,pe,Ct),Yt(me,pe,Ht),Yt(zt,qt,Ht),[ge,0,-Jt],[ie,J(Ct)],[le,J(Ct)],[le,J(Ht)],[ie,J(Ht)],Ot,Ot,Ut,Ut),Tt){let Te=G==="stone"?.02:.07,we=G==="stone"?.25:.6;N.masonry.quad(Yt(zt+ge*Te,qt+Jt*Te,Y),Yt(me+ge*Te,pe+Jt*Te,Y),Yt(me+ge*Te,pe+Jt*Te,we),Yt(zt+ge*Te,qt+Jt*Te,we),[ge,0,-Jt],[Nt/2,Y/2],[(Nt+de)/2,Y/2],[(Nt+de)/2,we/2],[Nt/2,we/2],jt(6971476),jt(6971476),jt(10523780),jt(10523780))}Nt+=de}},Q=Se(V,.5),$=Se(V,.97),ht=Se(V,.78);if(H){st(_,0,1,Q,$,!0),st(_,1,H,$,Se(V,.8)),st(j,H,B,Se(V,.95),ht);for(let yt=0;yt<ot;yt++){let Ct=_[yt],Ht=_[yt+1],Ot=j[yt],Ut=j[yt+1],Tt=Math.hypot(Ht[0]-Ct[0],Ht[1]-Ct[1]);if(Tt<.1)continue;let Nt=(Ht[1]-Ct[1])/Tt*Z,Zt=-(Ht[0]-Ct[0])/Tt*Z;N.trim.quad(Yt(Ct[0],Ct[1],H),Yt(Ht[0],Ht[1],H),Yt(Ut[0],Ut[1],H),Yt(Ot[0],Ot[1],H),[0,-1,0],[0,0],[Tt/1.5,0],[Tt/1.5,.2],[0,.2],jt(2760728)),N.trim.quad(Yt(Ot[0]+Nt*.03,Ot[1]+Zt*.03,H-.02),Yt(Ut[0]+Nt*.03,Ut[1]+Zt*.03,H-.02),Yt(Ut[0]+Nt*.03,Ut[1]+Zt*.03,H+.3),Yt(Ot[0]+Nt*.03,Ot[1]+Zt*.03,H+.3),[Nt,0,-Zt],[0,0],[Tt/1.5,0],[Tt/1.5,.15],[0,.15],jt(4864040))}}else st(_,0,1,Q,$,!0),st(_,1,B,$,ht);rt.quoins&&St(_,B,Z)}function St(_,B,G){let V=_.length-1;for(let ut=0;ut<V;ut++){let rt=_[ut],ot=_[(ut-1+V)%V],Z=_[ut+1],Et=[ot[0]-rt[0],ot[1]-rt[1]],H=[Z[0]-rt[0],Z[1]-rt[1]],j=Math.hypot(...Et),J=Math.hypot(...H);if(!(j<1.5||J<1.5||Math.abs((Et[0]*H[0]+Et[1]*H[1])/(j*J))>.5))for(let[Y,st,Q,$]of[[Et,j,ot,rt],[H,J,rt,Z]]){let ht=($[1]-Q[1])/st*G,yt=-($[0]-Q[0])/st*G,Ct=Y[0]/st,Ht=Y[1]/st,Ot=0;for(let Ut=.6;Ut<B-.3;Ut+=.34,Ot++){let Tt=(Ot%2?.32:.6)*(.9+Qt(ut+Ut)*.2),Nt=rt[0]+ht*.035,Zt=rt[1]+yt*.035,zt=Se(jt(14866112),.85+Qt(Ut*7+ut)*.25);N.masonry.quad(Yt(Nt,Zt,Ut),Yt(Nt+Ct*Tt,Zt+Ht*Tt,Ut),Yt(Nt+Ct*Tt,Zt+Ht*Tt,Ut+.3),Yt(Nt,Zt,Ut+.3),[ht,0,-yt],[0,Ut/2],[Tt/2,Ut/2],[Tt/2,(Ut+.3)/2],[0,(Ut+.3)/2],zt)}}}}function wt(_){let[B,G]=_.c,[V,ut]=_.u,rt=-ut,ot=V,Z=(qt,me,pe)=>Yt(B+V*qt+rt*me,G+ut*qt+ot*me,pe),Et=N[_.mat],H=_.mat==="clay"?2.6:2.2,j=_.seed??0,J=_.eave+_.rise,Y=_.oe??.5,st=_.og??.3,Q=_.eave-_.rise*Y/_.b,$=_.b+Y,ht=_.a+st,yt=Math.hypot($,J-Q),Ct=Se(_.tint,.8),Ht=_.tint,Ot=_.hip?Math.max(0,ht-$):ht,Ut=Math.max(1,Math.min(6,Math.round(ht/2.2))),Tt=_.sag??0,Nt=qt=>J-Tt*Math.sin(Math.PI*qt),Zt=qt=>Q-Tt*.35*Math.sin(Math.PI*qt);for(let qt of[1,-1]){for(let me=0;me<Ut;me++){let pe=me/Ut,de=(me+1)/Ut,ge=-ht+2*ht*pe,Jt=-ht+2*ht*de,ie=ge*Ot/ht,le=Jt*Ot/ht,Te=.86+.28*Qt(j*3.7+me*5.1+qt),we=.94+.12*Qt(j+me*1.9-qt),Kt=[Ct[0]*Te*we,Ct[1]*Te,Ct[2]*Te/we],Le=[Ht[0]*Te*we,Ht[1]*Te,Ht[2]*Te/we];Et.quad(Z(ge,qt*$,Zt(pe)),Z(Jt,qt*$,Zt(de)),Z(le,0,Nt(de)),Z(ie,0,Nt(pe)),null,[ge/H,0],[Jt/H,0],[le/H,yt/H],[ie/H,yt/H],Kt,Kt,Le,Le)}N.trim.quad(Z(-ht,qt*$,Q),Z(ht,qt*$,Q),Z(ht,qt*$,Q-.22),Z(-ht,qt*$,Q-.22),[rt*qt,0,-ot*qt],[0,0],[2*ht/1.5,0],[2*ht/1.5,.15],[0,.15],jt(4864556))}if(_.hip){let qt=Math.hypot(ht-Ot,J-Q);for(let pe of[1,-1])Et.tri(Z(pe*ht,-$,Q),Z(pe*ht,$,Q),Z(pe*Ot,0,J),null,[-$/H,0],[$/H,0],[0,qt/H],Ct,Ct,Ht);let me=Se(_.tint,.62);for(let pe of[1,-1])for(let de of[1,-1]){let ge=Z(pe*Ot,0,J+.08),Jt=Z(pe*ht,de*$,Q+.06),ie=[rt*.12,0,-ot*.12];Et.quad([ge[0]-ie[0],ge[1],ge[2]-ie[2]],[ge[0]+ie[0],ge[1],ge[2]+ie[2]],[Jt[0]+ie[0],Jt[1],Jt[2]+ie[2]],[Jt[0]-ie[0],Jt[1],Jt[2]-ie[2]],null,[0,.1],[.1,.1],[.1,.2],[0,.2],me)}}else for(let qt of[1,-1]){let me=N[_.wall],pe=qt*_.a,de=.56;me.tri(Z(pe,-_.b,_.eave),Z(pe,_.b,_.eave),Z(pe,0,J-.05),[V*qt,0,-ut*qt],[0,de],[2*_.b/lt,de],[_.b/lt,Math.min(.98,de+(J-_.eave)/_t)],_.gable,_.gable,Se(_.gable,1.05));for(let ge of[1,-1])N.trim.quad(Z(qt*ht,ge*$,Q),Z(qt*ht,0,J),Z(qt*ht,0,J-.25),Z(qt*ht,ge*$,Q-.25),[V*qt,0,-ut*qt],[0,0],[1,0],[1,.1],[0,.1],jt(4075556))}if(Ot>.3){let qt=Se(_.tint,.62);for(let me=0;me<Ut;me++){let pe=me/Ut,de=(me+1)/Ut,ge=(-ht+2*ht*pe)*Ot/ht,Jt=(-ht+2*ht*de)*Ot/ht;for(let ie of[1,-1])Et.quad(Z(ge,0,Nt(pe)+.12),Z(Jt,0,Nt(de)+.12),Z(Jt,ie*.22,Nt(de)-.06),Z(ge,ie*.22,Nt(pe)-.06),null,[0,.1],[(Jt-ge)/H,.1],[(Jt-ge)/H,.18],[0,.18],qt)}}let zt=qt=>J-(J-_.eave)*qt/_.b;for(let qt of _.dormers||[]){let{s:me,side:pe}=qt,de=.75,ge=_.b*.72,Jt=zt(ge)-.1,ie=Jt+1.15,le=ie+.62;if(le>J-.3)continue;let Te=(J-le)*_.b/(J-_.eave),we=(J-ie)*_.b/(J-_.eave),Kt=(ce,Ie,xn)=>Z(me+ce,pe*Ie,xn),Le=zy(_.gable,[.3,.25,.2],.25);N.trim.quad(Kt(-de,ge,Jt),Kt(de,ge,Jt),Kt(de,ge,ie),Kt(-de,ge,ie),[rt*pe,0,-ot*pe],[0,0],[1,0],[1,.7],[0,.7],Le),N.trim.tri(Kt(-de,ge,ie),Kt(de,ge,ie),Kt(0,ge,le),[rt*pe,0,-ot*pe],[0,0],[1,0],[.5,.4],Le),N.glow.quad(Kt(-de*.55,ge+.02,Jt+.2),Kt(de*.55,ge+.02,Jt+.2),Kt(de*.55,ge+.02,ie-.15),Kt(-de*.55,ge+.02,ie-.15),[rt*pe,0,-ot*pe],[0,0],[.1,0],[.1,.1],[0,.1],[.9,.55,.22]);for(let ce of[1,-1])N.trim.tri(Kt(ce*de,ge,Jt),Kt(ce*de,ge,ie),Kt(ce*de,we,ie),[V*ce,0,-ut*ce],[0,0],[0,.5],[.8,.5],Se(Le,.8));for(let ce of[1,-1])Et.quad(Kt(ce*(de+.18),ge+.18,ie-.1),Kt(0,ge+.18,le+.04),Kt(0,Te,le+.04),Kt(ce*(de+.18),Te,ie-.1),null,[0,0],[.4,0],[.4,.6],[0,.6],Se(_.tint,.92))}for(let qt of _.chimneys||[]){let me=qt.t,pe=zt(Math.abs(me))-.6,de=J+.9+qt.up,ge=qt.big?.7:.42,Jt=B+V*qt.s+rt*me,ie=G+ut*qt.s+ot*me;N.masonry.box(Jt,ie,pe,de,ge,ge*.8,Math.atan2(ut,V),jt(11839638),jt(3814448),1.6),N.masonry.box(Jt,ie,de,de+.14,ge+.08,ge*.8+.08,Math.atan2(ut,V),jt(9076848),jt(2499102),1.6),w.push({x:Jt,y:ie,z:de+.2+si,owner:et?.id,dark:!!qt.big})}}function mt(_,B,G,V,ut={}){let rt=ut.sides||14,ot=N.masonry,Z=Math.min(0,et?.drop??0)-.5,Et=ut.tint||vt;for(let H=0;H<rt;H++){let j=H/rt*Math.PI*2,J=(H+1)/rt*Math.PI*2,Y=(j+J)/2,st=($,ht,yt=1)=>Yt(_+Math.cos($)*G*yt,B+Math.sin($)*G*yt,ht),Q=G*2*Math.PI/rt/3;if(ot.quad(st(j,Z),st(J,Z),st(J,V),st(j,V),[Math.cos(Y),0,-Math.sin(Y)],[H*Q,Z/3],[(H+1)*Q,Z/3],[(H+1)*Q,V/3],[H*Q,V/3],Se(Et,.55),Se(Et,.55),Et,Et),ut.slits&&H%3===0)for(let $ of ut.slits)N.glow.quad(st(Y-.04,$,1.01),st(Y+.04,$,1.01),st(Y+.04,$+1.1,1.01),st(Y-.04,$+1.1,1.01),[Math.cos(Y),0,-Math.sin(Y)],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}if(ut.cone){let H=ut.cone,j=1.18,J=ut.coneMat||"slate",Y=ut.coneTint||[.6,.6,.66];for(let st=0;st<rt;st++){let Q=st/rt*Math.PI*2,$=(st+1)/rt*Math.PI*2;N[J].tri(Yt(_+Math.cos(Q)*G*j,B+Math.sin(Q)*G*j,V-.3),Yt(_+Math.cos($)*G*j,B+Math.sin($)*G*j,V-.3),Yt(_,B,V+H),null,[st*.6,0],[(st+1)*.6,0],[(st+.5)*.6,H/2],Se(Y,.8),Se(Y,.8),Y)}N.trim.box(_,B,V+H,V+H+1.2,.05,.05,0,jt(2762274))}else{ot.box(_,B,V,V+.3,G+.35,G+.35,0,jt(11576464),jt(9076848),1.6);let H=Math.max(8,Math.round(G*2*Math.PI/1.9));for(let j=0;j<H;j+=2){let J=j/H*Math.PI*2;ot.box(_+Math.cos(J)*(G+.05),B+Math.sin(J)*(G+.05),V+.3,V+1.5,.45,.35,J+Math.PI/2,Se(Et,.95),Se(Et,.8),1.6)}}}let Xt=(_,B,G,V,ut,rt="lamp")=>y.push({x:_,y:B,z:G+si,c:V,s:ut,kind:rt,owner:et?.id});function $t(_,B,G,V){let[ut,rt]=B.u,ot=-rt,Z=ut,Et=(j,J)=>[B.c[0]+ut*j+ot*J,B.c[1]+rt*j+Z*J],H=Qt(V*2.2)<.5?1:-1;if(_==="tavern"){let[j,J]=Et(B.a*.6,H*(B.b+.1)),[Y,st]=Et(B.a*.6,H*(B.b+1.4));N.trim.quad(Yt(j,J,3.25),Yt(Y,st,3.25),Yt(Y,st,3.33),Yt(j,J,3.33),[ut,0,-rt],[0,0],[.5,0],[.5,.05],[0,.05],jt(1709844));let[Q,$]=Et(B.a*.6,H*(B.b+1));N.trim.box(Q,$,2.25,3.2,.04,.45,Math.atan2(rt,ut),jt(6965802),jt(6965802),.5),N.glow.box(Q,$,2.4,2.75,.06,.2,Math.atan2(rt,ut),[.8,.6,.15]);let[ht,yt]=Et(-B.a*.3,H*(B.b+.35));N.glow.box(ht,yt,2.4,2.75,.13,.13,0,[1.4,.9,.4]),Xt(ht,yt,2.6,[1,.62,.3],4.5);let[Ct,Ht]=Et(-B.a*.1,H*(B.b+.8));N.trim.box(Ct,Ht,0,.45,1.2,.2,Math.atan2(rt,ut),jt(5914672),jt(8018496),.6)}else if(_==="smithy"){let[j,J]=Et(B.a*.2,H*(B.b+.05)),Y=($,ht,yt)=>{let[Ct,Ht]=Et(B.a*.2+$,H*(B.b+ht));return Yt(Ct,Ht,yt)};N.glow.quad(Y(-1.1,.06,.2),Y(1.1,.06,.2),Y(1.1,.06,1.9),Y(-1.1,.06,1.9),[ot*H,0,-Z*H],[0,0],[0,0],[0,0],[0,0],[1.6,.55,.12],[1.6,.55,.12],[.5,.15,.03],[.5,.15,.03]),N.clay.quad(Y(-2,-.1,2.9),Y(2,-.1,2.9),Y(2,2.2,2.2),Y(-2,2.2,2.2),null,[0,1],[1.5,1],[1.5,0],[0,0],[.9,.75,.62]);for(let $ of[-1.9,1.9]){let[ht,yt]=Et(B.a*.2+$,H*(B.b+2.1));N.trim.box(ht,yt,0,2.25,.09,.09,0,jt(4864040))}let[st,Q]=Et(B.a*.2+1.2,H*(B.b+1.4));N.masonry.box(st,Q,0,.55,.3,.2,.3,jt(3814964)),Xt(j,J,1,[1,.45,.12],6,"forge")}else if(_==="mill"){let j=null,J=1e9;for(let Ct of o.waterLines||[])for(let Ht=0;Ht<Ct.p.length-1;Ht++){let Ot=Cn(B.c[0],B.c[1],...Ct.p[Ht],...Ct.p[Ht+1]);Ot<J&&(J=Ot,j=[...Ct.p[Ht],...Ct.p[Ht+1]])}let Y=j&&Math.sign(((j[0]+j[2])/2-B.c[0])*ot+((j[1]+j[3])/2-B.c[1])*Z)||1,[st,Q]=Et(0,Y*(B.b+.7)),$=2.6,ht=Math.atan2(rt,ut),yt=Math.max(1.2,$-.6+Math.min(0,et.drop));for(let Ct=0;Ct<12;Ct++){let Ht=Ct/12*Math.PI*2,Ot=Math.cos(Ht),Ut=Math.sin(Ht);N.trim.box(st+ut*Ot*$,Q+rt*Ot*$,yt+Ut*$-.08,yt+Ut*$+.5,.55,.06,ht+Math.PI/2,jt(5915696)),N.trim.box(st+ut*Ot*$*.5,Q+rt*Ot*$*.5,yt+Ut*$*.5-.05,yt+Ut*$*.5+.05,$*.5,.05,ht,jt(4864040))}N.trim.box(st,Q,yt-.3,yt+.3,.3,.6,ht,jt(3812384))}else if(_==="manor"){let[j,J]=Et(B.a,H*B.b);mt(j,J,2.2,G+3.5,{cone:5.5,sides:12,coneTint:[.55,.56,.62],slits:[3,6]})}else if(_==="hall"||_==="barn"){let j=(J,Y,st)=>{let[Q,$]=Et(J,H*(B.b+Y));return Yt(Q,$,st)};N.trim.quad(j(-1.4,.05,0),j(1.4,.05,0),j(1.4,.05,Math.min(3.2,G-.4)),j(-1.4,.05,Math.min(3.2,G-.4)),[ot*H,0,-Z*H],[0,0],[1.5,0],[1.5,1.5],[0,1.5],jt(3812384))}}let ne=(_,B)=>_==="timber"?dt(E,Qt(B*2.2)):_==="stone"?dt(Bt,Qt(B)):dt(xt,Qt(B*3.1)),te=_=>B=>Qt(B*_),Wt={cottage:{kind:_=>te(1)(_)<.62?"timber":te(1.9)(_)<.6?"stone":"plank",mat:_=>te(4.4)(_)<.3?"slate":"clay",eave:_=>3.4+te(5.1)(_)*1.6,pitch:50,hip:_=>te(7.3)(_)<.2,dormers:!0,chimney:!0},townhouse:{kind:_=>te(1)(_)<.8?"timber":"stone",mat:_=>te(4.4)(_)<.35?"slate":"clay",eave:_=>6.2+te(5.1)(_)*1.2,pitch:56,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},hall:{kind:_=>te(1)(_)<.5?"plank":"stone",mat:_=>te(4.4)(_)<.4?"slate":"clay",eave:_=>3.8+te(5.1)(_)*.8,pitch:54,hip:_=>te(7.3)(_)<.5},barn:{kind:()=>"plank",mat:_=>te(4.4)(_)<.3?"slate":"clay",eave:_=>3.2+te(5.1)(_)*.8,pitch:52,hip:_=>te(7.3)(_)<.6},manor:{kind:()=>"stone",mat:_=>te(4.4)(_)<.6?"slate":"clay",eave:_=>6.4+te(5.1)(_),pitch:52,hip:_=>te(7.3)(_)<.6,dormers:!0,chimney:!0},tavern:{kind:()=>"timber",mat:()=>"clay",eave:_=>5.8+te(5.1)(_)*.8,pitch:54,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},smithy:{kind:()=>"stone",mat:_=>te(4.4)(_)<.5?"slate":"clay",eave:()=>3,pitch:44,hip:()=>!1},mill:{kind:_=>te(1)(_)<.6?"stone":"timber",mat:()=>"clay",eave:_=>5+te(5.1)(_),pitch:52,hip:()=>!1},shed:{kind:_=>te(1)(_)<.6?"plank":te(1.9)(_)<.6?"timber":"stone",mat:_=>te(4.4)(_)<.25?"slate":"clay",eave:_=>2.3+te(5.1)(_),pitch:42,hip:()=>!1}},oe={market(_,B){let[G,V]=_.u,ut=-V,rt=G,ot=(H,j)=>[_.c[0]+G*H+ut*j,_.c[1]+V*H+rt*j];N.masonry.box(_.c[0],_.c[1],-.3,.35,_.a+.4,_.b+.4,Math.atan2(V,G),jt(11576464),jt(12629152),2);let Z=2*_.a/Math.max(2,Math.round(_.a/2));for(let H=-_.a;H<=_.a+.01;H+=Z)for(let j of[-_.b,_.b]){let[J,Y]=ot(H,j);N.trim.box(J,Y,.35,3.6,.17,.17,Math.atan2(V,G),jt(4864040))}wt({c:_.c,u:_.u,a:_.a,b:_.b,eave:3.6,rise:Math.min(_.b*1.3,6),hip:!0,mat:"clay",tint:dt(bt,Qt(B)),wall:"timber",gable:vt,oe:.7,og:.6,seed:B,sag:.1});let Et=[[1.2,.5,.35],[.4,.5,.75],[.9,.8,.45],[.4,.6,.4]];for(let H=0;H<4;H++){let[j,J]=ot((H-1.5)*_.a*.45,(Qt(B+H)-.5)*_.b);N.trim.box(j,J,.35,1.2,.8,.45,Math.atan2(V,G),jt(6966324),Se(Et[H],.6))}},windmill(_,B){let[G,V]=_.c,ut=3.2,rt=11;mt(G,V,ut,rt,{cone:3.2,sides:10,coneTint:[.62,.5,.42],coneMat:"clay",slits:[3,7]});let ot=Qt(B)*6.28,Z=Math.cos(ot),Et=Math.sin(ot),H=G+Z*(ut+.6),j=V+Et*(ut+.6),J=rt+.9;N.trim.box(H,j,J-.35,J+.35,.4,.35,ot,jt(3812384));for(let Y=0;Y<4;Y++){let st=Y*Math.PI/2+.4,Q=Math.cos(st),$=Math.sin(st);for(let ht=.6;ht<8.5;ht+=.5)N.trim.box(H-Et*Q*ht,j+Z*Q*ht,J+$*ht-.06,J+$*ht+.06,.06,ht>2?.8:.08,ot,jt(5916726))}},watchtower(_){let[B,G]=_.c,V=Math.atan2(_.u[1],_.u[0]),ut=15;N.masonry.box(B,G,Math.min(0,et.drop)-.5,ut,2.4,2.4,V,vt,jt(9076848),3),N.masonry.box(B,G,ut,ut+.4,2.8,2.8,V,jt(11576464),jt(9076848),3);for(let[rt,ot]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]])N.masonry.box(B+Math.cos(V)*rt*2.5-Math.sin(V)*ot*2.5,G+Math.sin(V)*rt*2.5+Math.cos(V)*ot*2.5,ut+.4,ut+1.6,.4,.4,V,Se(vt,.95),Se(vt,.8),3);Xt(B,G,ut+1,[1,.6,.3],5)},wizard(_){let[B,G]=_.c;mt(B,G,3.4,20,{cone:11,sides:16,coneTint:[.42,.42,.55],slits:[4,9,14,18],tint:jt(13616824)}),mt(B+3.2,G+1.2,1.4,14,{cone:5,sides:10,coneTint:[.42,.42,.55]}),Xt(B,G,18.5,[.55,.7,1.4],6,"magic")},well(_){let[B,G]=_.c;for(let V=0;V<10;V++){let ut=V/10*Math.PI*2;N.masonry.box(B+Math.cos(ut)*.95,G+Math.sin(ut)*.95,-.2,.85,.32,.2,ut+Math.PI/2,Se(vt,.8+Qt(V)*.3),jt(10129020),1)}for(let V of[-1,1])N.trim.box(B+V*1,G,0,2.3,.08,.08,0,jt(4864040));N.trim.box(B,G,2,2.1,1.1,.05,0,jt(3812384));for(let V of[-1,1])N.clay.quad(Yt(B-1.3,G+V*.9,2.1),Yt(B+1.3,G+V*.9,2.1),Yt(B+1.3,G,2.7),Yt(B-1.3,G,2.7),null,[0,0],[1,0],[1,.5],[0,.5],[1.1,.85,.7]);N.trim.quad(Yt(B-.75,G-.75,.6),Yt(B+.75,G-.75,.6),Yt(B+.75,G+.75,.6),Yt(B-.75,G+.75,.6),[0,1,0],[0,0],[0,0],[0,0],[0,0],jt(658444))},stones(_,B){let[G,V]=_.c,ut=9,rt=6.5;for(let ot=0;ot<ut;ot++){let Z=ot/ut*Math.PI*2+Qt(B+ot)*.2,Et=2.2+Qt(B*3+ot)*1.6,H=G+Math.cos(Z)*rt,j=V+Math.sin(Z)*rt;N.masonry.box(H,j,-.4,Et,.55,.32,Z+Math.PI/2+(Qt(ot)-.5)*.3,Se(jt(10131084),.8+Qt(ot*7)*.3),jt(6973022),1.5),N.glow.box(H-Math.cos(Z)*.34,j-Math.sin(Z)*.34,Et*.4,Et*.7,.12,.02,Z+Math.PI/2,[.15,.3,.6])}N.masonry.box(G,V,-.3,.9,1.4,.7,Qt(B)*3,jt(9078396),jt(6973022),1.5),Xt(G,V,1.2,[.45,.65,1.3],7,"magic")},lantern(_){let[B,G]=_.c;N.trim.box(B,G,0,3.1,.07,.07,0,jt(1973274)),N.trim.box(B+.35,G,3,3.06,.38,.03,0,jt(1973274)),N.glow.box(B+.62,G,2.55,2.9,.11,.11,0,[1.5,1,.45]),Xt(B+.62,G,2.7,[1,.66,.32],5)}},_e={shed:[1.6,2.6,1.4,1.3],cottage:[2.8,2.4,2.4,1.2],townhouse:[3.2,1.4,3,1],barn:[5.5,3,4,1.5],hall:[7,4,3.6,1],manor:[7,3,5,1.5],tavern:[5,2,3.4,.8],smithy:[3,1,2.6,.6],mill:[4,1.5,3.2,.8],market:[6,2,3.5,1],windmill:[3.4,0,3.4,0],watchtower:[2.8,0,2.8,0],wizard:[4.5,0,4.5,0],well:[1.3,0,1.3,0],stones:[7.5,0,7.5,0],lantern:[.8,0,.8,0]},ve=(_,B,G)=>{let[V,ut,rt,ot]=_e[_];return[V+B*ut,rt+G*ot]};function ae(_,B,G,V,ut,rt,ot,Z){let Et=Math.cos(ut),H=Math.sin(ut),j=Math.abs(G*3.7+V*1.3)+1,J=[[-rt,-ot],[rt,-ot],[rt,ot],[-rt,ot],[-rt,-ot]].map(([Nt,Zt])=>[G+Et*Nt-H*Zt,V+H*Nt+Et*Zt]),Y={c:[G,V],u:[Et,H],a:rt,b:ot};if(Mt(_,B,G,V,Math.hypot(rt,ot)+(B==="windmill"?7:0),J,Z),oe[B])return oe[B](Y,j),Pt({rings:[J]});let st=Wt[B]||Wt.cottage,Q=st.kind(j),$=ne(Q,j),ht=st.mat(j),yt=st.eave(j),Ct=dt(ht==="clay"?bt:Dt,Qt(j*6.6));nt(J,yt,Q,$,Qt(j)*lt,{jetty:st.jetty&&Q==="timber"&&yt>5,quoins:s&&Q==="stone"&&B!=="shed"});let Ht=Vi(st.pitch+Qt(j*6.2)*8),Ot=Math.min(ot*Math.tan(Ht),7.5),Ut=st.dormers&&rt>3&&Qt(j*2.1)<.5?[{s:(Qt(j*4.4)-.5)*rt*.6,side:Qt(j*3.3)<.5?1:-1}]:[],Tt=B==="smithy"?[{s:-rt+.8,t:0,up:1.2,big:!0}]:st.chimney&&Qt(j*8.1)<.8?[{s:(Qt(j*9.1)<.5?1:-1)*(rt-.4),t:0,up:Qt(j)*.5}]:[];return wt({c:[G,V],u:[Et,H],a:rt,b:ot,eave:yt,rise:Ot,hip:st.hip(j),mat:ht,tint:Ct,wall:Q,gable:$,oe:B==="shed"?.3:.45,og:.28,seed:j,sag:s?.05+Qt(j*8.8)*.15:.05,dormers:Ut,chimneys:Tt}),$t(B,Y,yt,j),Pt({rings:[J]})}function De(_,B,G,V,ut,rt,ot,Z,Et){let H=Qt(Et*6.3)<.5?1:-1,j=Gi(_.a*.3,1.5,2.6),J=Gi((Qt(Et*7.9)-.5)*2*(_.a-j),-(_.a-j-.3),_.a-j-.3),[Y,st]=_.u,Q=-st,$=Y,ht=(Ut,Tt)=>[_.c[0]+Y*Ut+Q*Tt,_.c[1]+st*Ut+$*Tt],yt=1.3+Qt(Et*8.3)*1.9;for(let Ut=J-j-.5;Ut<=J+j+.5&&yt;Ut+=1)for(let Tt=_.b+.6;Tt<=_.b+yt+.8;Tt+=1){let[Nt,Zt]=ht(Ut,H*Tt);if(x.at(Nt,Zt)){yt=0;break}}let Ct=null;yt&&(Ct=[ht(J-j,H*(_.b-.3)),ht(J+j,H*(_.b-.3)),ht(J+j,H*(_.b+yt)),ht(J-j,H*(_.b+yt)),ht(J-j,H*(_.b-.3))],nt(Ct,B,ut,rt,0,{quoins:s&&ut==="stone"}),x.fill([Ct.slice(0,-1)]),I.fill([Ct.slice(0,-1)]));let Ht=Math.min(j*Math.tan(V),G*.82),Ot=(_.b+yt)/2;return wt({c:ht(J,H*Ot),u:[Q*H,$*H],a:Ot,b:j,eave:B,rise:Ht,hip:!1,mat:ot,tint:Se(Z,.96),wall:ut,gable:Se(rt,.95),oe:.35,og:yt?.3:.12,seed:Et+5,sag:0}),Ct}function Pe(_,B,G,V,ut,rt,ot){let Z=Qt(ot*2.7)<.5?1:-1,Et=1.9+Qt(ot*3.9)*.9,H=_.a*(.4+Qt(ot*4.7)*.4),[j,J]=_.u,Y=-J,st=j,Q=(Qt(ot*5.3)-.5)*(_.a-H),$=(Tt,Nt)=>[_.c[0]+j*Tt+Y*Nt,_.c[1]+J*Tt+st*Nt];for(let Tt=Q-H;Tt<=Q+H;Tt+=1)for(let Nt=_.b+.6;Nt<=_.b+Et+.6;Nt+=1){let[Zt,zt]=$(Tt,Z*Nt);if(x.at(Zt,zt))return null}let ht=Math.min(B-.35,3.3),yt=Math.max(1.9,ht-Et*.6),Ct=[$(Q-H,Z*_.b),$(Q+H,Z*_.b),$(Q+H,Z*(_.b+Et)),$(Q-H,Z*(_.b+Et)),$(Q-H,Z*_.b)];nt(Ct,yt,G,V,0);for(let Tt of[-1,1]){let[Nt,Zt]=$(Q+Tt*H,Z*_.b),[zt,qt]=$(Q+Tt*H,Z*(_.b+Et));N[G].tri(Yt(Nt,Zt,yt),Yt(zt,qt,yt),Yt(Nt,Zt,ht),[j*Tt,0,-J*Tt],[0,.3],[Et/lt,.3],[0,.3+(ht-yt)/_t],Se(V,.8))}let Ht=ut==="clay"?2.6:2.2,Ot=Math.hypot(Et+.4,ht-yt),Ut=(Tt,Nt,Zt)=>{let[zt,qt]=$(Tt,Z*Nt);return Yt(zt,qt,Zt)};return N[ut].quad(Ut(Q-H-.2,_.b-.05,ht+.12),Ut(Q+H+.2,_.b-.05,ht+.12),Ut(Q+H+.2,_.b+Et+.35,yt-.12),Ut(Q-H-.2,_.b+Et+.35,yt-.12),null,[0,Ot/Ht],[2*H/Ht,Ot/Ht],[2*H/Ht,0],[0,0],Se(rt,.95),Se(rt,.95),Se(rt,.78),Se(rt,.78)),x.fill([Ct.slice(0,-1)]),I.fill([Ct.slice(0,-1)]),Ct}function Ge(_,B,G){let V=new fi(_.slice(0,-1).map(([Z,Et])=>new Gt(Z,Et))),ut=new os(V),rt=ut.getAttribute("position"),ot=ut.getIndex();for(let Z=0;Z<ot.count;Z+=3){let Et=[0,1,2].map(H=>{let j=ot.getX(Z+H);return Yt(rt.getX(j),rt.getY(j),B)});N.trim.tri(Et[0],Et[1],Et[2],[0,1,0],[0,0],[.3,0],[0,.3],G)}ut.dispose()}for(let _ of o.lines)x.stroke(_.p,_.k==="trail"?_.w/2+.3:_.w/2+.8);for(let _ of o.waterLines||[])x.stroke(_.p,_.w/2+1.2);let ft=(r.drawn||[]).filter(_=>_?.k==="wall"&&_.p?.length>1);for(let _ of ft)x.stroke(_.p,2.6);let se=(r.drawn||[]).filter(_=>_?.p?.length>1),kt=_=>se.some(B=>{let G=B.k==="wall"?2.2:B.k==="lake"?0:(B.w||5)/2+.6;return B.k==="lake"?_.some(([V,ut])=>ko([...B.p,B.p[0]],V,ut)):_.some(([V,ut])=>B.p.some((rt,ot)=>ot&&Cn(V,ut,...B.p[ot-1],...rt)<G))||B.p.some(([V,ut])=>ko(_,V,ut))});for(let _ of[...o.water,...o.pools])x.fill(_);let Vt=null;{let _=p>=0?Gy(o,p):null;if(_&&d(_.c[0],_.c[1],25)){let B=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([G,V])=>[_.c[0]+_.u[0]*G*_.a-_.u[1]*V*_.b,_.c[1]+_.u[1]*G*_.a+_.u[0]*V*_.b]);Mt("church","church",_.c[0],_.c[1],Math.hypot(_.a,_.b)+4,B),Vt=no(_),Pt({rings:[Vt.yard.concat([Vt.yard[0]])]}),x.fill([Vt.yard])}}let fe=_=>_.s?2.7:Gi(.5+(_.h>=9?2.4:_.h>=6.4?1.9:1.5)*2.75+(Qt(_.g*3.1)-.5)*.7+_.h%1*.3,3.4,7.6),he=new Map;for(let _ of o.roofs)he.has(_.g)||he.set(_.g,[]),he.get(_.g).push(_);let Ue=(_,B)=>Vi((B==="slate"?54:50)+Qt(_*5.3)*8),tn=o.walls.map(_=>{let[B,G]=Oo(_.p);return d(B,G,14)});o.walls.forEach((_,B)=>{tn[B]&&(x.fill([_.p.slice(0,-1)]),I.fill([_.p.slice(0,-1)]))});let Tn=(_,B,G,V)=>o.lines.some(ut=>G(ut)&&ut.p.some((rt,ot)=>ot&&Cn(_,B,...ut.p[ot-1],...rt)<V+ut.w/2)),qe=(_,B,G)=>(o.waterLines||[]).some(V=>V.p.some((ut,rt)=>rt&&Cn(_,B,...V.p[rt-1],...ut)<G)),dn=0,oi=-1,Xo=["timber","stone","plank"],qo=420,Di=1700,er=new Set;{let _=o.walls.map((V,ut)=>[ut,Math.abs(ri(V.p)),Oo(V.p)]).filter(([,V])=>V>=Di).sort((V,ut)=>ut[1]-V[1]),B=[],G=Math.max(1,Math.round(a*a/8e4));for(let[V,,ut]of _)B.length<G&&B.every(rt=>Math.hypot(rt[0]-ut[0],rt[1]-ut[1])>320)&&(B.push(ut),er.add(V))}let to=[jt(10103328),jt(2768778),jt(11569712),jt(2779706)];function eo(_,B,G,V,ut=!0){let rt=_.length,ot=vt;for(let Z=0;Z<(ut?rt:rt-1);Z++){let[Et,H]=_[Z],[j,J]=_[(Z+1)%rt],Y=Math.hypot(j-Et,J-H);if(Y<.5)continue;let st=(Et+j)/2,Q=(H+J)/2,$=Math.atan2(J-H,j-Et),ht=(J-H)/Y*V,yt=-(j-Et)/Y*V;N.masonry.box(st,Q,Math.min(0,et.drop)-.5,B,Y/2+.05,G/2,$,ot,jt(10129020),3);for(let Ct=-Y/2+.6;Ct<Y/2-.3;Ct+=1.9)N.masonry.box(st+Math.cos($)*Ct+ht*(G/2-.3),Q+Math.sin($)*Ct+yt*(G/2-.3),B,B+1.1,.5,.3,$,Se(ot,.92+Qt(Ct+st)*.12),Se(ot,.75),1.6)}}function Ps(_,B){let G=[];for(let V=0;V<_.length-1;V++){let ut=_[V];(!G.length||Math.hypot(ut[0]-G[G.length-1][0],ut[1]-G[G.length-1][1])>B)&&G.push(ut)}return G}function Yo(_,B,G,V,ut,rt,ot){Mt(_,"castle",G,V,ut,B);let Z=ri(B)>0?1:-1,Et=Md(B,-1.6),H=Ps(Et,2.5),j=9+Qt(ot)*3;eo(H,j,2.6,Z);let J=[];for(let Ot=0;Ot<H.length;Ot++){let Ut=H[(Ot-1+H.length)%H.length],Tt=H[Ot],Nt=H[(Ot+1)%H.length],Zt=Math.atan2(Tt[1]-Ut[1],Tt[0]-Ut[0]),zt=Math.atan2(Nt[1]-Tt[1],Nt[0]-Tt[0]),qt=Math.abs(zt-Zt);qt>Math.PI&&(qt=2*Math.PI-qt),qt>.5&&J.every(me=>Math.hypot(me[0]-Tt[0],me[1]-Tt[1])>14)&&J.push(Tt)}for(let Ot=0;Ot<H.length&&J.length<16;Ot++){let Ut=H[Ot];J.every(Tt=>Math.hypot(Tt[0]-Ut[0],Tt[1]-Ut[1])>34)&&J.push(Ut)}J.slice(0,16).forEach(([Ot,Ut],Tt)=>{let Nt=Qt(ot+Tt*1.7)<.5;if(mt(Ot,Ut,3.4,j+4.5,Nt?{cone:6,coneTint:[.5,.52,.58],slits:[4,8,11]}:{slits:[4,8,11]}),Tt%2===0){let Zt=to[Math.floor(Qt(ot)*4)];N.trim.box(Ot,Ut,j+5.5,j+(Nt?12.5:9),.04,.04,0,jt(2762274)),N.trim.quad(Yt(Ot,Ut,j+(Nt?12:8.5)),Yt(Ot+1.6,Ut,j+(Nt?12:8.5)),Yt(Ot+1.6,Ut,j+(Nt?11:7.5)),Yt(Ot,Ut,j+(Nt?11:7.5)),[0,0,1],[0,0],[0,0],[0,0],[0,0],Zt)}});let Y=0,st=1e9;for(let Ot=0;Ot<H.length;Ot++){let Ut=H[Ot],Tt=H[(Ot+1)%H.length],Nt=(Ut[0]+Tt[0])/2,Zt=(Ut[1]+Tt[1])/2;for(let zt of o.lines)for(let qt=1;qt<zt.p.length;qt++){let me=Cn(Nt,Zt,...zt.p[qt-1],...zt.p[qt]);me<st&&(st=me,Y=Ot)}}{let Ot=H[Y],Ut=H[(Y+1)%H.length],Tt=(Ot[0]+Ut[0])/2,Nt=(Ot[1]+Ut[1])/2,Zt=Math.hypot(Ut[0]-Ot[0],Ut[1]-Ot[1])||1,zt=(Ut[0]-Ot[0])/Zt,qt=(Ut[1]-Ot[1])/Zt,me=Math.atan2(qt,zt);for(let ge of[-1,1])mt(Tt+zt*ge*4.6,Nt+qt*ge*4.6,2.9,j+6,{slits:[5,9,12],sides:12});N.masonry.box(Tt,Nt,j-3,j+3,4.2,2.2,me,vt,jt(10129020),3);let pe=qt*Z,de=-zt*Z;N.trim.quad(Yt(Tt-zt*1.9+pe*2.25,Nt-qt*1.9+de*2.25,0),Yt(Tt+zt*1.9+pe*2.25,Nt+qt*1.9+de*2.25,0),Yt(Tt+zt*1.9+pe*2.25,Nt+qt*1.9+de*2.25,5),Yt(Tt-zt*1.9+pe*2.25,Nt-qt*1.9+de*2.25,5),[pe,0,-de],[0,0],[0,0],[0,0],[0,0],jt(920586));for(let ge of[-1,1])Xt(Tt+zt*ge*2.4+pe*2.6,Nt+qt*ge*2.4+de*2.6,4.5,[1,.6,.28],5,"torch")}let Q=G,$=V;ko(B,Q,$)||(Q=(B[0][0]+B[Math.floor(B.length/2)][0])/2,$=(B[0][1]+B[Math.floor(B.length/2)][1])/2);let ht=1e9;for(let Ot=0;Ot<H.length;Ot++)ht=Math.min(ht,Cn(Q,$,...H[Ot],...H[(Ot+1)%H.length]));let yt=Gi(Math.min(ht-6,Math.sqrt(rt)*.18),5,11),Ct=j+12+Qt(ot*3)*6,Ht=Math.atan2(H[1][1]-H[0][1],H[1][0]-H[0][0]);if(ht>9){N.masonry.box(Q,$,Math.min(0,et.drop)-.5,Ct,yt,yt,Ht,vt,jt(10129020),3);for(let Ut=0;Ut<4;Ut++){let Tt=Ht+Ut*Math.PI/2;for(let Nt=-yt+.6;Nt<yt-.3;Nt+=1.9)N.masonry.box(Q+Math.cos(Tt)*Nt-Math.sin(Tt)*(yt-.3),$+Math.sin(Tt)*Nt+Math.cos(Tt)*(yt-.3),Ct,Ct+1.2,.5,.3,Tt,vt,Se(vt,.8),1.6)}for(let[Ut,Tt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Nt=Q+Math.cos(Ht)*Ut*yt-Math.sin(Ht)*Tt*yt,Zt=$+Math.sin(Ht)*Ut*yt+Math.cos(Ht)*Tt*yt;si+=Ct-3,mt(Nt,Zt,1.8,6,{cone:4,coneTint:[.5,.52,.58],sides:10}),si-=Ct-3}for(let Ut=0;Ut<4;Ut++){let Tt=Ht+Ut*Math.PI/2,Nt=Math.cos(Tt),Zt=Math.sin(Tt);for(let zt of[Ct*.45,Ct*.7]){let qt=Q+Nt*(yt+.02),me=$+Zt*(yt+.02);N.glow.quad(Yt(qt-Zt*.35,me+Nt*.35,zt),Yt(qt+Zt*.35,me-Nt*.35,zt),Yt(qt+Zt*.35,me-Nt*.35,zt+1.6),Yt(qt-Zt*.35,me+Nt*.35,zt+1.6),[Nt,0,-Zt],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}}let Ot=to[Math.floor(Qt(ot*7)*4)];N.trim.box(Q,$,Ct,Ct+7,.06,.06,0,jt(2762274)),N.trim.quad(Yt(Q,$,Ct+6.8),Yt(Q+2.6,$,Ct+6.5),Yt(Q+2.6,$,Ct+5),Yt(Q,$,Ct+5.2),[0,0,1],[0,0],[0,0],[0,0],[0,0],Ot),w.push({x:Q+yt*.5,y:$,z:Ct+1+si,owner:_})}return b.castles=(b.castles||0)+1,Pt({rings:[B]})}function nr(_,B,G,V,ut,rt,ot,Z){let Et=ot.a/Math.max(ot.b,.5),H=Qt(Z*1.91),J=Et>1.7?H<.4?"chapel":H<.7?"greathall":"tithebarn":H<.45?"courtyard":H<.72?"covered":"guildhall";if(Mt(_,J,G,V,ut,B),J==="chapel"){let ht=no({...ot,a:Math.min(ot.a,17),b:Gi(ot.b,5.5,7)},!0);return b.big=(b.big||0)+1,Pt({rings:[B,ht.yard.concat([ht.yard[0]])]})}if(J==="covered")return oe.market({c:ot.c,u:ot.u,a:ot.a*.92,b:ot.b*.92},Z),b.big=(b.big||0)+1,Pt({rings:[B]});let Y=J==="guildhall"||J==="courtyard"?"stone":"timber",st=ne(Y,Z),Q=J==="tithebarn"?"clay":Qt(Z*2.2)<.5?"slate":"clay",$=dt(Q==="clay"?bt:Dt,Qt(Z*3.3));if(J==="courtyard"){let ht=Ps(B,4),yt=ri(B)>0?1:-1,Ct=3.6,Ht=6+Qt(Z)*1.5;for(let Ot=0;Ot<ht.length;Ot++){let[Ut,Tt]=ht[Ot],[Nt,Zt]=ht[(Ot+1)%ht.length],zt=Math.hypot(Nt-Ut,Zt-Tt);if(zt<6)continue;let qt=(Nt-Ut)/zt,me=(Zt-Tt)/zt,pe=-me*yt,de=qt*yt,ge=[(Ut+Nt)/2+pe*Ct,(Tt+Zt)/2+de*Ct],Jt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([ie,le])=>[ge[0]+qt*ie*zt/2-me*le*Ct,ge[1]+me*ie*zt/2+qt*le*Ct]);nt(Jt,Ht,Ot%3?Y:"timber",st,Ot*2.1,{quoins:s}),wt({c:ge,u:[qt,me],a:zt/2+.3,b:Ct,eave:Ht,rise:Ct*1.1,hip:!1,mat:Q,tint:$,wall:Y,gable:st,oe:.4,og:.25,seed:Z+Ot,sag:.08,dormers:zt>14?[{s:0,side:1}]:[],chimneys:Qt(Z+Ot)<.5?[{s:zt/2-1,t:0,up:.6}]:[]})}oe.well({c:ot.c,u:ot.u,a:1.3,b:1.3},Z)}else{let ht=J==="guildhall"?8.5:J==="greathall"?7.5:5.5;nt(B,ht,Y,st,Qt(Z)*lt,{quoins:s&&Y==="stone"});for(let yt of bd(B))wt({c:yt.c,u:yt.u,a:yt.a,b:yt.b,eave:ht,rise:Math.min(yt.b*1.25,11),hip:J!=="tithebarn"&&Qt(Z+yt.a)<.5,mat:Q,tint:$,wall:Y,gable:st,oe:.5,og:.3,seed:Z+yt.a,sag:J==="tithebarn"?.25:.1,dormers:[],chimneys:J==="tithebarn"?[]:[{s:yt.a*.6,t:0,up:1}]});if(J==="guildhall"){let[yt,Ct]=ot.u,Ht=ot.c[0]+yt*(ot.a+.5)-Ct*(ot.b*.5),Ot=ot.c[1]+Ct*(ot.a+.5)+yt*(ot.b*.5);mt(Ht,Ot,2.6,ht+9,{cone:6,coneTint:[.5,.52,.58],slits:[4,8,12]})}if(J==="tithebarn"){let[yt,Ct]=ot.u;for(let Ht of[-1,1]){let Ot=ot.c[0]-Ct*Ht*(ot.b+.05),Ut=ot.c[1]+yt*Ht*(ot.b+.05);N.trim.quad(Yt(Ot-yt*2,Ut-Ct*2,0),Yt(Ot+yt*2,Ut+Ct*2,0),Yt(Ot+yt*2,Ut+Ct*2,4.5),Yt(Ot-yt*2,Ut-Ct*2,4.5),[-Ct*Ht,0,-yt*Ht],[0,0],[0,0],[0,0],[0,0],jt(2760728))}}}return b.big=(b.big||0)+1,Pt({rings:[B]})}o.walls.forEach((_,B)=>{let G=_.p,V=Math.floor(_.g/64);if(V===p||!tn[B]||se.length&&kt(G))return;{let zt=Math.abs(ri(G)),qt=t.home&&Math.hypot(G[0][0]-t.home[0],G[0][1]-t.home[1])<70;if(zt>=qo&&!_.s&&!qt){let[me,pe]=Oo(G),de=0;for(let[Jt,ie]of G)de=Math.max(de,Math.hypot(Jt-me,ie-pe));let ge=as(G.slice(0,-1),zt);if(zt>=Di&&er.has(B)){Yo(`w${B}`,G,me,pe,de,zt,_.g*1.37+3);return}if(ge){nr(`w${B}`,G,me,pe,de,zt,ge,_.g*1.37+3);return}}}V!==oi?(dn=0,oi=V):dn++,b.buildings++;let[ut,rt]=Oo(G),ot=Math.abs(ri(G)),Z=as(G.slice(0,-1),ot),Et=0;for(let[zt,qt]of G)Et=Math.max(Et,Math.hypot(zt-ut,qt-rt));let H=he.get(_.g),j=!!(H&&H.some(zt=>zt.row)),J=Z?Z.a/Math.max(Z.b,.5):1,Y=Qt(_.g*2.71+.13),st="house";_.s||ot<32?st="shed":!j&&ot<320&&qe(ut,rt,18)?st="mill":!j&&ot>230&&J<2.2&&Y<.55?st="manor":!j&&J>2.5&&ot>100?st=Y<.5?"hall":"barn":ot>60&&ot<260&&Y<.14&&Tn(ut,rt,zt=>zt.k!=="trail"&&zt.w>=5,9)?st="tavern":!j&&ot<110&&Y>.93&&(st="smithy"),Mt(`w${B}`,st==="house"?j?"townhouse":"cottage":st,ut,rt,Et,G);let Q=st==="house"?null:Wt[st],$=st==="shed"?2.7:Q?Math.min(Q.eave(_.g),fe(_)+1.5):fe(_),ht=Q&&st!=="shed"?Q.kind(_.g):_.s?"plank":j?Xo[(Math.floor(Qt(V*1.7)*3)+dn)%3]:Qt(V*1.7+.3)<.62?"timber":Qt(V*2.9)<.6?"stone":"plank",yt=ne(ht,_.g*.37+V+dn),Ct=Q?Q.mat(_.g):Qt(V*4.1+.7)<.3!=(dn%3===2)?"slate":"clay",Ht=Ct==="clay"?dt(bt,Qt(_.g*2.3+.1)+dn*.37):dt(Dt,Qt(_.g*2.3+.1)+dn*.41),Ot=[],Ut=[],Tt=0;if(H&&H.length)for(let zt of H)zt.row&&zt.a>1.8&&zt.a<4.6&&Qt(_.g*6.1+.4)<.38?(Ot.push({c:zt.c,u:[-zt.u[1],zt.u[0]],a:zt.b,b:zt.a,row:!0,front:!0}),Tt=.9):Ot.push({c:zt.c,u:zt.u,a:zt.a,b:zt.b,row:!!zt.row});else for(let zt of bd(G))Ot.push(zt);$+=Tt+(j?(Qt(_.g*1.3+dn)-.5)*1.2:0);let Nt=(st==="house"||st==="tavern")&&ht==="timber"&&$>5&&Qt(V*3.3+dn*.7)<.75;nt(G,$,ht,yt,Qt(_.g)*lt,{jetty:Nt,quoins:s&&ht==="stone"});let Zt=0;for(let zt of Ot){Zt+=4*zt.a*zt.b;let qt=zt.b>10?Math.min(3,Math.ceil(zt.b/7)):1;for(let me=0;me<qt;me++){let pe=zt.b/qt,de=-zt.b+pe*(2*me+1),ge=[zt.c[0]-zt.u[1]*de,zt.c[1]+zt.u[0]*de],Jt=Q?Vi(Q.pitch+Qt(_.g+me)*6):Ue(_.g+me+dn,Ct),ie=Math.min(pe*Math.tan(Jt),7.5),le=_.g*7.7+me,Te=zt.a*pe>120,we=Q?Q.hip(le):!zt.row&&qt===1&&(Te||Qt(le*1.3)<.32&&zt.a<pe*2.4),Kt=[];if((!Q||Q.dormers)&&zt.a>3.2&&pe>2.6&&Qt(le*2.1)<(zt.row?.42:.55)){let Ie=zt.a>7?2:1,xn=Qt(le*3.3)<.5?1:-1;for(let An=0;An<Ie;An++)Kt.push({s:Ie===1?(Qt(le*4.4)-.5)*zt.a*.6:(An?1:-1)*zt.a*.45,side:xn});Qt(le*5.5)<.3&&Kt.push({s:(Qt(le*6.6)-.5)*zt.a*.5,side:-xn})}let Le=[];st==="smithy"?Le.push({s:-zt.a+.8,t:0,up:1.2,big:!0}):Q&&!Q.chimney||(zt.row?Qt(le*8.8)<.65&&Le.push({s:(Qt(le*9.1)<.5?1:-1)*(zt.a-.35),t:0,up:Qt(le)*.6}):Qt(le*8.8)<.7&&zt.a>2.5&&Le.push({s:(Qt(le*9.1)-.5)*zt.a*1.2,t:(Qt(le*9.9)-.5)*pe*.7,up:Qt(le)*.8}));let ce=s?(.04+Qt(le*7.1)*.2)*Math.min(1,zt.a/6):.06;if(wt({c:ge,u:zt.u,a:zt.a,b:pe,eave:$,rise:ie,hip:we,mat:Ct,tint:Ht,wall:ht,gable:Se(yt,.95),oe:zt.front?.05:Nt?.8:.5,og:zt.front?.45:zt.row?.04:.32,dormers:zt.front?[]:Kt,chimneys:Le,seed:le,sag:ce}),st==="house"&&!zt.row&&qt===1&&!Te&&Ot.length===1){if(zt.a>3.8&&pe>2.4&&Qt(le*4.9)<.5){let Ie=De({...zt,b:pe},$,ie,Jt,ht,yt,Ct,Ht,le);Ie&&Ut.push(Ie)}else if(zt.a>2.8&&Qt(le*5.9)<.45){let Ie=Pe({...zt,b:pe},$,ht,yt,Ct,Ht,le);Ie&&Ut.push(Ie)}}}}st!=="house"&&st!=="shed"&&Ot[0]&&$t(st,Ot[0],$,_.g),(!H||Zt<ot*.98)&&Ge(G,$+.05,jt(Ct==="clay"?6964784:4868684)),Pt({rings:[G,...Ut]})});let Wn=(_,B,G,V,ut,rt,ot)=>{for(let Z=-ut-ot;Z<=ut+ot;Z+=1)for(let Et=-rt-ot;Et<=rt+ot;Et+=1){let H=_+G*Z-V*Et,j=B+V*Z+G*Et;if(x.at(H,j)||R.at(H,j))return!1}return!0},Ds=_=>{for(let B of _.rings)x.fill([B.slice(0,-1)]),I.fill([B.slice(0,-1)])},Xi=new Bn(a);o.walls.forEach((_,B)=>{tn[B]&&Xi.stroke(_.p,40,!0)});{let _=$e(303),B=(J,Y)=>{for(let st=0;st<J;st++){let Q=(_()-.5)*2*a,$=(_()-.5)*2*a;if(Y(Q,$))return[Q,$]}return null},G=(J,Y,st=_()*Math.PI)=>{if(!Y)return;let[Q,$]=ve(J,.5,.5),ht=Math.cos(st),yt=Math.sin(st);Wn(Y[0],Y[1],ht,yt,Q,$,1)&&Ds(ae(`k${J}${k.length}`,J,Y[0],Y[1],st,Q,$))},V=null,ut=-1e9;for(let J=0;J<1500;J++){let Y=(_()-.5)*2*a,st=(_()-.5)*2*a;if(!d(Y,st,30)||x.at(Y,st)||R.at(Y,st))continue;let Q=u(Y,st);Q>ut&&Wn(Y,st,1,0,4,4,2)&&(ut=Q,V=[Y,st])}G("windmill",V);let rt=new Bn(a);for(let J of o.wood)rt.stroke(J[0],12,!0);G("wizard",B(4e3,(J,Y)=>d(J,Y,40)&&rt.at(J,Y)&&!R.at(J,Y)&&Wn(J,Y,1,0,5,5,2))),G("stones",B(4e3,(J,Y)=>d(J,Y,40)&&!Xi.at(J,Y)&&Wn(J,Y,1,0,8,8,1))||B(4e3,(J,Y)=>d(J,Y,40)&&Wn(J,Y,1,0,8,8,1)));let ot=null,Z=0;for(let J of o.lawns){if(J.k==="play")continue;let[Y,st]=Oo(J.p[0]),Q=Math.abs(ri(J.p[0])),$=Q*Math.exp(-Math.hypot(Y,st)/250);Q>150&&$>Z&&d(Y,st,30)&&(Z=$,ot=[Y,st])}G("market",ot||B(4e3,(J,Y)=>d(J,Y,30)&&Xi.at(J,Y)&&Wn(J,Y,1,0,7,4.5,1.5)),.3);for(let J=0;J<2;J++)G("watchtower",B(4e3,(Y,st)=>d(Y,st,20)&&tu(h,Y,st)<90&&Xi.at(Y,st)&&Wn(Y,st,1,0,3,3,1)));let Et=new Map;for(let J of o.lines)for(let Y of[J.p[0],J.p[J.p.length-1]]){let st=`${Math.round(Y[0]/4)}:${Math.round(Y[1]/4)}`;Et.set(st,(Et.get(st)||[]).concat([Y]))}let H=0;for(let J of Et.values()){if(J.length<3||H>=(n?5:9))continue;let[Y,st]=J[0];for(let Q of[.8,2.4,4,5.5]){let $=Y+Math.cos(Q)*7,ht=st+Math.sin(Q)*7;if(Xi.at($,ht)&&Wn($,ht,1,0,1.4,1.4,.5)){Ds(ae(`well${H++}`,"well",$,ht,0,1.3,1.3));break}}}let j=0;for(let J of o.lines){if(J.k==="trail"||J.w<5)continue;let Y=_()*20;for(let st=0;st<J.p.length-1;st++){let[Q,$]=J.p[st],[ht,yt]=J.p[st+1],Ct=Math.hypot(ht-Q,yt-$),Ht=(ht-Q)/Ct,Ot=(yt-$)/Ct;for(let Ut=Y;Ut<Ct&&j<(n?50:120);Ut+=32){let Tt=j%2*2-1,Nt=Q+Ht*Ut-Ot*Tt*(J.w/2+1.2),Zt=$+Ot*Ut+Ht*Tt*(J.w/2+1.2);Xi.at(Nt,Zt)&&!x.at(Nt,Zt)&&(ae(`lamp${j++}`,"lantern",Nt,Zt,Math.atan2(Ot,Ht)+(Tt>0?Math.PI/2:-Math.PI/2),.4,.4),x.stroke([[Nt,Zt],[Nt,Zt]],1))}Y=0}}}{let _=$e(77),B=n?420:900,G=0,V=["cottage","cottage","townhouse","cottage","smithy","cottage","townhouse","tavern","cottage","hall"];for(let ut of o.lines)if(!(ut.k==="trail"||G>=B))for(let rt of[1,-1]){let ot=_()*6;for(let Z=0;Z<ut.p.length-1&&G<B;Z++){let[Et,H]=ut.p[Z],[j,J]=ut.p[Z+1],Y=Math.hypot(j-Et,J-H);if(Y<4)continue;let st=(j-Et)/Y,Q=(J-H)/Y,$=Math.atan2(Q,st),ht=ot;for(;ht<Y-2;){let yt=_()<.9?V[Math.floor(_()*7)]:V[7+Math.floor(_()*3)],[Ct,Ht]=ve(yt,_(),_()),Ot=ut.w/2+1.8+Ht+_()*1.2,Ut=Et+st*(ht+Ct)-Q*rt*Ot,Tt=H+Q*(ht+Ct)+st*rt*Ot;Xi.at(Ut,Tt)&&Wn(Ut,Tt,st,Q,Ct,Ht,.6)?(Ds(ae(`f${G}`,yt,Ut,Tt,$+(rt<0?Math.PI:0),Ct,Ht)),G++,ht+=2*Ct+.15+(_()<.25?2+_()*7:0)):ht+=2.5}ot=Math.max(0,ht-Y)}}b.infill=G}{let _=new Map,B=12;for(let H of o.roofs)_.set(`${Math.floor(H.c[0]/B)}:${Math.floor(H.c[1]/B)}`,Math.atan2(H.u[1],H.u[0]));let G=(H,j)=>{let J=Math.floor(H/B),Y=Math.floor(j/B);for(let st=0;st<3;st++)for(let Q=-st;Q<=st;Q++)for(let $=-st;$<=st;$++){let ht=_.get(`${J+Q}:${Y+$}`);if(ht!==void 0)return ht}return null},V=new Bn(a);o.walls.forEach((H,j)=>{tn[j]&&V.stroke(H.p,20,!0)});let ut=n?420:1e3,rt=5,ot=$e(55),Z=[];for(let H=-a+8;H<a-8;H+=rt)for(let j=-a+8;j<a-8;j+=rt)Z.push([H+(ot()-.5)*3,j+(ot()-.5)*3,ot()]);Z.sort((H,j)=>H[2]-j[2]);let Et=0;for(let[H,j]of Z){if(Et>=ut)break;let J=ot();if(!V.at(H,j)||R.at(H,j)||x.at(H,j))continue;let Y=G(H,j)??ot()*Math.PI,st=Math.cos(Y),Q=Math.sin(Y);if(J>.55){J>.86&&!x.at(H+2,j)&&!x.at(H-2,j)?C.push([H,j,4.5+ot()*3.5,1]):J>.7&&P.push([H,j,.9+ot()*1.4]);continue}if(J<.08){let Ct=3+ot()*3,Ht=2.4+ot()*1.8;if(Wn(H,j,st,Q,Ct,Ht,.8)){U.push({c:[H,j],u:[st,Q],a:Ct,b:Ht});let Ot=[[-Ct,-Ht],[Ct,-Ht],[Ct,Ht],[-Ct,Ht]].map(([Ut,Tt])=>[H+st*Ut-Q*Tt,j+Q*Ut+st*Tt]);x.fill([Ot])}continue}let $=J<.11?"barn":J<.14?"hall":J<.2?"cottage":"shed",[ht,yt]=ve($,ot(),ot());Wn(H,j,st,Q,ht,yt,$==="shed"?.7:1)&&(Ds(ae(`s${Et}`,$,H,j,Y,ht,yt)),Et++)}b.sheds=Et}{let _=(V,ut,rt,ot)=>{let Z=[ut[0]-V[0],ut[1]-V[1]],Et=[ot[0]-rt[0],ot[1]-rt[1]],H=Z[0]*Et[1]-Z[1]*Et[0];if(Math.abs(H)<1e-9)return null;let j=((rt[0]-V[0])*Et[1]-(rt[1]-V[1])*Et[0])/H,J=((rt[0]-V[0])*Z[1]-(rt[1]-V[1])*Z[0])/H;return j>=0&&j<=1&&J>=0&&J<=1?[V[0]+Z[0]*j,V[1]+Z[1]*j]:null},B=0,G=[];for(let V of o.lines)for(let ut=1;ut<V.p.length;ut++)for(let rt of o.waterLines||[])for(let ot=1;ot<rt.p.length;ot++){let Z=_(V.p[ut-1],V.p[ut],rt.p[ot-1],rt.p[ot]);if(!Z||!d(Z[0],Z[1],4)||G.some(Nt=>Math.hypot(Nt[0]-Z[0],Nt[1]-Z[1])<8))continue;G.push(Z);let Et=V.p[ut][0]-V.p[ut-1][0],H=V.p[ut][1]-V.p[ut-1][1],j=Math.hypot(Et,H)||1,J=Et/j,Y=H/j,st=rt.w+5,Q=V.w/2+.4,$=Math.atan2(Y,J),ht=V.k==="main",yt=u(Z[0]-J*st/2,Z[1]-Y*st/2),Ct=u(Z[0]+J*st/2,Z[1]+Y*st/2),Ht=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([Nt,Zt])=>[Z[0]+J*Nt*st/2-Y*Zt*Q,Z[1]+Y*Nt*st/2+J*Zt*Q]);Mt(`br${B++}`,"bridge",Z[0],Z[1],st/2+2,Ht);let Ot=Math.max(yt,Ct)-et.z+.45,Ut=ht?N.masonry:N.trim,Tt=ht?vt:jt(9071178);Ut.box(Z[0],Z[1],Ot-(ht?1.4:.35),Ot,st/2,Q,$,Tt,Se(Tt,.9),ht?3:1.2);for(let Nt of[-1,1]){let Zt=Z[0]-Y*Nt*(Q-.15),zt=Z[1]+J*Nt*(Q-.15);if(ht)Ut.box(Zt,zt,Ot,Ot+.9,st/2,.22,$,Tt,Se(Tt,.85),3);else{N.trim.box(Zt,zt,Ot+.85,Ot+.95,st/2,.06,$,jt(5915696));for(let qt=-st/2;qt<=st/2+.01;qt+=1.6)N.trim.box(Zt+J*qt,zt+Y*qt,Ot-.3,Ot+.95,.07,.07,$,jt(4864040))}}if(ht)for(let Nt of[-st/4,st/4])N.masonry.box(Z[0]+J*Nt,Z[1]+Y*Nt,Math.min(0,et.drop)-1.5,Ot-1.4,.7,Q-.2,$,Se(vt,.8),vt,3);else for(let Nt of[-st/3,0,st/3])for(let Zt of[-1,1])N.trim.box(Z[0]+J*Nt-Y*Zt*(Q-.5),Z[1]+Y*Nt+J*Zt*(Q-.5),Math.min(0,et.drop)-1.5,Ot-.3,.12,.12,$,jt(3812384));Pt({rings:[Ht]})}b.bridges=B}(r.drawn||[]).forEach((_,B)=>{if(_?.k!=="wall"||!_.p||_.p.length<2)return;let G=[],V=[];for(let $=1;$<_.p.length;$++){let[ht,yt]=_.p[$-1],[Ct,Ht]=_.p[$],Ot=Math.hypot(Ct-ht,Ht-yt),Ut=Math.max(1,Math.ceil(Ot/2));for(let Tt=$===1?0:1;Tt<=Ut;Tt++)G.push([ht+(Ct-ht)*Tt/Ut,yt+(Ht-yt)*Tt/Ut])}let ut=($,ht)=>o.lines.some(yt=>yt.p.some((Ct,Ht)=>Ht&&Cn($,ht,...yt.p[Ht-1],...Ct)<yt.w/2+1.2)),rt=0,ot=0;for(let[$,ht]of G)rt+=$,ot+=ht;rt/=G.length,ot/=G.length;let Z=0;for(let[$,ht]of G)Z=Math.max(Z,Math.hypot($-rt,ht-ot));Mt(`dw${B}`,"wall",rt,ot,Z+4,G);let Et=_.h||8,H=2.2,j=[],J=()=>{j.length>1&&eo(j,Et,H,1,!1),j=[]},Y=!1;for(let $ of G){let ht=ut(...$);ht&&!Y&&(j.length&&V.push(j[j.length-1]),J(),Y=!0),!ht&&Y&&(V.push($),Y=!1),ht||j.push($)}J();let st=[G[0],G[G.length-1],...V],Q=0;for(let $=1;$<G.length-1;$++){Q+=Math.hypot(G[$][0]-G[$-1][0],G[$][1]-G[$-1][1]);let ht=Math.atan2(G[$][1]-G[$-1][1],G[$][0]-G[$-1][0]),yt=Math.atan2(G[$+1][1]-G[$][1],G[$+1][0]-G[$][0]),Ct=Math.abs(yt-ht);Ct>Math.PI&&(Ct=2*Math.PI-Ct),(Ct>.6||Q>34)&&st.every(Ht=>Math.hypot(Ht[0]-G[$][0],Ht[1]-G[$][1])>10)&&(st.push(G[$]),Q=0)}st.forEach(([$,ht],yt)=>mt($,ht,2.8,Et+4,Qt($+ht+yt)<.4?{cone:5,coneTint:[.5,.52,.58],slits:[3,7]}:{slits:[3,7]}));for(let $ of V)Xt($[0],$[1],4.5,[1,.6,.28],5,"torch");Pt({rings:[]})});let Tl=(()=>{let _=Rt();N=_,si=0;let B=h.length,G=12,V=4.4,ut=N.masonry,rt=vt,ot=[];for(let Y of o.lines)if(Y.k!=="trail")for(let st=0;st<Y.p.length-1;st++){let[Q,$]=Y.p[st],[ht,yt]=Y.p[st+1];if(d(Q,$)===d(ht,yt))continue;let Ct=0,Ht=1;for(let Tt=0;Tt<20;Tt++){let Nt=(Ct+Ht)/2;d(Q+(ht-Q)*Nt,$+(yt-$)*Nt)===d(Q,$)?Ct=Nt:Ht=Nt}let Ot=Q+(ht-Q)*Ct,Ut=$+(yt-$)*Ct;ot.every(Tt=>Math.hypot(Tt.x-Ot,Tt.y-Ut)>140)&&ot.push({x:Ot,y:Ut,w:Y.w,score:Y.w+(Y.k==="main"?10:0)})}ot.sort((Y,st)=>st.score-Y.score),ot.length=Math.min(ot.length,4);let Z=[];for(let Y=0;Y<B;Y++){let st=h[Y],Q=h[(Y+1)%B],$=Math.hypot(Q[0]-st[0],Q[1]-st[1]),ht=Math.max(1,Math.round($/6));for(let yt=0;yt<ht;yt++)Z.push([st[0]+(Q[0]-st[0])*yt/ht,st[1]+(Q[1]-st[1])*yt/ht])}let Et=(Y,st)=>ot.find(Q=>Math.hypot(Q.x-Y,Q.y-st)<Q.w/2+4.5),H=0,j=30,J=[];for(let Y=0;Y<Z.length;Y++){let[st,Q]=Z[Y],[$,ht]=Z[(Y+1)%Z.length],yt=Math.hypot($-st,ht-Q),Ct=(ht-Q)/yt,Ht=-($-st)/yt,Ot=(st+$)/2,Ut=(Q+ht)/2;if(H+=yt,j+=yt,Et(Ot,Ut))continue;let Tt=Math.min(u(st,Q),u($,ht)),Nt=Math.max(u(st,Q),u($,ht))+G,Zt=(Kt,Le,ce)=>[Kt+Ct*ce,Le+Ht*ce],[zt,qt]=Zt(st,Q,V/2),[me,pe]=Zt($,ht,V/2),[de,ge]=Zt(st,Q,-V/2),[Jt,ie]=Zt($,ht,-V/2),le=H/4.5,Te=(H+yt)/4.5,we=Tt-7;ut.quad(Yt(zt,qt,we),Yt(me,pe,we),Yt(me,pe,Nt+1.5),Yt(zt,qt,Nt+1.5),[Ct,0,-Ht],[le,we/4.5],[Te,we/4.5],[Te,(Nt+1.5)/4.5],[le,(Nt+1.5)/4.5],Se(rt,.4),Se(rt,.4),rt,rt),ut.quad(Yt(Jt,ie,Tt-1),Yt(de,ge,Tt-1),Yt(de,ge,Nt),Yt(Jt,ie,Nt),[-Ct,0,Ht],[Te,0],[le,0],[le,G/3.1],[Te,G/3.1],Se(rt,.5),Se(rt,.5),Se(rt,.92),Se(rt,.92)),ut.quad(Yt(de,ge,Nt),Yt(zt,qt,Nt),Yt(me,pe,Nt),Yt(Jt,ie,Nt),[0,1,0],[le,0],[le,1.4],[Te,1.4],[Te,0],jt(10129020)),ut.box(...Zt(Ot,Ut,-V/2+.2),Nt,Nt+.7,yt/2,.2,Math.atan2(ht-Q,$-st),Se(rt,.85),Se(rt,.7),1.6);for(let Kt=-yt/2+.7;Kt<yt/2-.4;Kt+=2.2){let Le=Ot+($-st)/yt*Kt,ce=Ut+(ht-Q)/yt*Kt,[Ie,xn]=Zt(Le,ce,V/2-.35);ut.box(Ie,xn,Nt+1.5,Nt+2.7,.6,.35,Math.atan2(ht-Q,$-st),Se(rt,.9+Qt(Le)*.15),Se(rt,.75),1.6)}j>72&&(J.push([Ot,Ut,Ct,Ht]),j=0)}for(let[Y,st,Q,$]of J)si=u(Y,st),et={drop:-8},mt(Y+Q*2,st+$*2,5.4,18+Qt(Y)*4,Qt(st)<.35?{cone:9,coneTint:[.5,.52,.58],slits:[5,10,15]}:{slits:[5,10,15]}),et=null;for(let Y of ot){si=u(Y.x,Y.y);let st=1e9,Q=[1,0];for(let yt=0;yt<B;yt++){let Ct=h[yt],Ht=h[(yt+1)%B],Ot=Cn(Y.x,Y.y,...Ct,...Ht);if(Ot<st){st=Ot;let Ut=Math.hypot(Ht[0]-Ct[0],Ht[1]-Ct[1]);Q=[(Ht[0]-Ct[0])/Ut,(Ht[1]-Ct[1])/Ut]}}let $=Y.w/2+4.5,ht=Math.atan2(Q[1],Q[0]);et={drop:-8};for(let yt of[-1,1])mt(Y.x+Q[0]*yt*($+2),Y.y+Q[1]*yt*($+2),4.6,20,{sides:12,slits:[6,12,16]});N.masonry.box(Y.x,Y.y,6.5,17,$+1,V/2+1,ht,rt,jt(10129020),3);for(let yt=-$;yt<=$;yt+=2.2)N.masonry.box(Y.x+Q[0]*yt-Q[1]*(V/2+.7),Y.y+Q[1]*yt+Q[0]*(V/2+.7),17,18.2,.6,.35,ht,Se(rt,.9),Se(rt,.75),1.6);for(let yt of[-1,1]){let Ct=-Q[1]*yt,Ht=Q[0]*yt,Ot=(Ut,Tt)=>Yt(Y.x+Q[0]*Ut+Ct*(V/2+1.02),Y.y+Q[1]*Ut+Ht*(V/2+1.02),Tt);N.trim.quad(Ot(-Y.w/2-.6,0),Ot(Y.w/2+.6,0),Ot(Y.w/2+.6,6.5),Ot(-Y.w/2-.6,6.5),[Ct,0,-Ht],[0,0],[0,0],[0,0],[0,0],jt(920586));for(let Ut=-Y.w/2;Ut<=Y.w/2;Ut+=.5)N.trim.box(Y.x+Q[0]*Ut+Ct*(V/2+1.1),Y.y+Q[1]*Ut+Ht*(V/2+1.1),5,6.4,.04,.04,ht,jt(1841688))}for(let yt of[-1,1])Xt(Y.x-Q[1]*yt*(V/2+2),Y.y+Q[0]*yt*(V/2+2),5.5,[1,.6,.28],6,"torch");et=null}si=0;for(let Y of ct)if(_[Y].count){let st=_[Y].mesh(at(Y));Y==="glow"&&(st.castShadow=!1),l.add(st)}return{gates:ot,towers:J}})();function no(_,B=!1){let[G,V]=_.u,ut=-V,rt=G,ot=Math.min(_.a,B?17:24),Z=Gi(_.b,5.5,8),Et=Gi(Z*1.45,7.5,10.5),H=ot-Et/2,j=(2*ot-Et)/2-.5,J=-ot+j,Y=(Jt,ie)=>[_.c[0]+G*Jt+ut*ie,_.c[1]+V*Jt+rt*ie],st=Math.min(0,et?.drop??0)-.3,Q=(Jt,ie,le,Te,we,Kt,Le=N.masonry,ce=jt(14208960))=>{let Ie=[Y(Jt,le),Y(ie,le),Y(ie,Te),Y(Jt,Te),Y(Jt,le)],xn=ri(Ie)>0?1:-1,An=we===0?st:we;for(let jn=0;jn<4;jn++){let[ai,Ui]=Ie[jn],[hs,Ls]=Ie[jn+1],$o=Math.hypot(hs-ai,Ls-Ui),Jd=(Ls-Ui)/$o*xn,Kd=-(hs-ai)/$o*xn;Le.quad(Yt(ai,Ui,An),Yt(hs,Ls,An),Yt(hs,Ls,Kt),Yt(ai,Ui,Kt),[Jd,0,-Kd],[0,An/4.5],[$o/4.5,An/4.5],[$o/4.5,Kt/4.5],[0,Kt/4.5],Se(ce,.55),Se(ce,.55),ce,ce)}Le.quad(Yt(...Ie[0],Kt),Yt(...Ie[1],Kt),Yt(...Ie[2],Kt),Yt(...Ie[3],Kt),[0,1,0],[0,0],[1,0],[1,1],[0,1],Se(ce,.7))},$=jt(15789284),ht=(Jt,ie,le,Te,we,Kt,Le=!0)=>{let ce=(xn,An,jn)=>{let[ai,Ui]=Le?Y(Jt+xn,ie+le*jn):Y(Jt+le*jn,ie+xn);return Yt(ai,Ui,An)},Ie=Le?[ut*le,0,-rt*le]:[G*le,0,-V*le];N.masonry.quad(ce(-Kt-.22,Te-.25,.06),ce(Kt+.22,Te-.25,.06),ce(Kt+.22,we,.06),ce(-Kt-.22,we,.06),Ie,[0,0],[.3,0],[.3,1],[0,1],S),N.masonry.tri(ce(-Kt-.22,we,.06),ce(Kt+.22,we,.06),ce(0,we+Kt*1.6+.3,.06),Ie,[0,0],[.3,0],[.15,.4],S),N.masonry.quad(ce(-Kt-.3,Te-.3,.2),ce(Kt+.3,Te-.3,.2),ce(Kt+.3,Te-.15,.2),ce(-Kt-.3,Te-.15,.2),Ie,[0,0],[.3,0],[.3,.05],[0,.05],Se(S,1.1)),N.glow.quad(ce(-Kt,Te,.1),ce(Kt,Te,.1),ce(Kt,we,.1),ce(-Kt,we,.1),Ie,[0,0],[0,0],[0,0],[0,0],[.8,.5,.25]),N.glow.tri(ce(-Kt,we,.1),ce(Kt,we,.1),ce(0,we+Kt*1.5,.1),Ie,[0,0],[0,0],[0,0],[.8,.5,.25])},yt=10.5;Q(J-j,J+j,-Z,Z,0,yt,N.masonry,$),Q(J-j-.12,J+j+.12,-Z-.12,Z+.12,yt-.7,yt-.4,N.masonry,jt(12102808));for(let Jt=J-j+4.8;Jt<J+j-2;Jt+=4.6)for(let ie of[-1,1])ht(Jt,ie*Z,ie,3,7.6,.62);wt({c:Y(J,0),u:_.u,a:j,b:Z,eave:yt,rise:Math.min(Z*Math.tan(Vi(56)),11),hip:!1,mat:"slate",tint:[.5,.52,.56],wall:"stone",gable:$,oe:.4,og:.3,seed:3,sag:.08,dormers:[{s:-j*.45,side:1},{s:j*.3,side:1},{s:-j*.1,side:-1}]});for(let Jt=J-j+2.5;Jt<J+j-1.5;Jt+=4.6)for(let ie of[-Z-.45,Z+.45]){let le=Math.sign(ie);Q(Jt-.42,Jt+.42,ie-.45,ie+.45,0,4.2,N.masonry,Se($,.92)),Q(Jt-.36,Jt+.36,ie-.3*le-.3,ie-.3*le+.3,4.2,7.8+Qt(Jt)*.6,N.masonry,Se($,.9))}let Ct=3.2,Ht=Z*.72,Ot=J-j-Ct+.2;Q(Ot-Ct,Ot+Ct,-Ht,Ht,0,7.5,N.masonry,$),ht(Ot-Ct,0,-1,2.6,5.6,.75,!1),wt({c:Y(Ot,0),u:_.u,a:Ct,b:Ht,eave:7.5,rise:Ht*Math.tan(Vi(54)),hip:!0,mat:"slate",tint:[.48,.5,.53],wall:"stone",gable:$,oe:.35,og:.2,seed:4});let Ut=J+j*.2;Q(Ut-1.8,Ut+1.8,Z,Z+3.6,0,3.6,N.masonry,$),wt({c:Y(Ut,Z+1.9),u:[ut,rt],a:1.9,b:1.8,eave:3.6,rise:2.4,hip:!1,mat:"slate",tint:[.52,.54,.58],wall:"stone",gable:$,oe:.3,og:.3,seed:5});{let Jt=(le,Te,we)=>{let[Kt,Le]=Y(Ut+le,Te);return Yt(Kt,Le,we)},ie=[ut,0,-rt];N.trim.quad(Jt(-.7,Z+3.62,0),Jt(.7,Z+3.62,0),Jt(.7,Z+3.62,2.6),Jt(-.7,Z+3.62,2.6),ie,[0,0],[.1,0],[.1,.1],[0,.1],A),Q(Ut-1.4,Ut+1.4,Z+3.6,Z+4.4,0,.18,N.masonry,jt(11576464)),Q(Ut-1.2,Ut+1.2,Z+3.6,Z+4,.18,.36,N.masonry,jt(12102808))}let Tt=Et/2,Nt=B?12:21,Zt=B?17:31;Q(H-Tt,H+Tt,-Tt,Tt,0,Nt,N.masonry,$),Q(H-Tt*.92,H+Tt*.92,-Tt*.92,Tt*.92,Nt,Zt,N.masonry,Se($,.95));for(let Jt of[7,14])Q(H-Tt-.12,H+Tt+.12,-Tt-.12,Tt+.12,Jt,Jt+.3,N.masonry,jt(12102808));Q(H-Tt-.25,H+Tt+.25,-Tt-.25,Tt+.25,Nt-.6,Nt,N.masonry,jt(11576464)),Q(H-Tt*.92-.3,H+Tt*.92+.3,-Tt*.92-.3,Tt*.92+.3,Zt,Zt+.7,N.masonry,jt(11576464));for(let Jt of[-1,1])for(let ie of[-1,1])Q(H+Jt*Tt-.65,H+Jt*Tt+.65,ie*Tt-.65,ie*Tt+.65,0,9,N.masonry,Se($,.9)),Q(H+Jt*Tt-.5,H+Jt*Tt+.5,ie*Tt-.5,ie*Tt+.5,9,Nt-2,N.masonry,Se($,.88));let zt=Tt*.92;for(let Jt=0;Jt<4;Jt++){let ie=Jt*Math.PI/2,le=Math.cos(ie),Te=Math.sin(ie),we=[G*le-ut*Te,0,-(V*le-rt*Te)];for(let Le of[-.42,.42]){let ce=(Ie,xn,An)=>{let jn=H+le*(zt+An)-Te*(Le*zt+Ie),ai=Te*(zt+An)+le*(Le*zt+Ie),[Ui,hs]=Y(jn,ai);return Yt(Ui,hs,xn)};N.masonry.quad(ce(-.8,Nt+2.7,.04),ce(.8,Nt+2.7,.04),ce(.8,Nt+7.6,.04),ce(-.8,Nt+7.6,.04),we,[0,0],[.4,0],[.4,1],[0,1],S),N.masonry.tri(ce(-.8,Nt+7.6,.04),ce(.8,Nt+7.6,.04),ce(0,Nt+8.6,.04),we,[0,0],[.4,0],[.2,.3],S),N.trim.quad(ce(-.55,Nt+3,.08),ce(.55,Nt+3,.08),ce(.55,Nt+7.4,.08),ce(-.55,Nt+7.4,.08),we,[0,0],[.1,0],[.1,.1],[0,.1],A),N.trim.tri(ce(-.55,Nt+7.4,.08),ce(.55,Nt+7.4,.08),ce(0,Nt+8.1,.08),we,[0,0],[.1,0],[0,.1],A);for(let Ie=Nt+3.4;Ie<Nt+7.2;Ie+=.55)N.trim.quad(ce(-.5,Ie,.14),ce(.5,Ie,.14),ce(.5,Ie+.12,.1),ce(-.5,Ie+.12,.1),[we[0],.5,we[2]],[0,0],[.2,0],[.2,.05],[0,.05],jt(3812900))}let Kt=(Le,ce,Ie)=>{let xn=H+le*(Tt+Ie)-Te*Le,An=Te*(Tt+Ie)+le*Le,[jn,ai]=Y(xn,An);return Yt(jn,ai,ce)};N.masonry.quad(Kt(-.7,8.7,.04),Kt(.7,8.7,.04),Kt(.7,13.2,.04),Kt(-.7,13.2,.04),we,[0,0],[.3,0],[.3,1],[0,1],S),N.trim.quad(Kt(-.45,9,.08),Kt(.45,9,.08),Kt(.45,13,.08),Kt(-.45,13,.08),we,[0,0],[.1,0],[.1,.1],[0,.1],A);for(let Le=0;Le<12;Le++){let ce=Le/12*Math.PI*2,Ie=(Le+1)/12*Math.PI*2;N.masonry.tri(Kt(0,17,.05),Kt(Math.cos(ce),17+Math.sin(ce),.05),Kt(Math.cos(Ie),17+Math.sin(Ie),.05),we,[0,0],[.1,0],[0,.1],jt(15722192))}}let qt=(Jt,ie,le,Te,we,Kt,Le,ce)=>{for(let Ie=0;Ie<Kt;Ie++){let xn=Ie/Kt*Math.PI*2+Math.PI/Kt,An=(Ie+1)/Kt*Math.PI*2+Math.PI/Kt,jn=Yt(Jt+Math.cos(xn)*we,ie+Math.sin(xn)*we,le),ai=Yt(Jt+Math.cos(An)*we,ie+Math.sin(An)*we,le),Ui=Yt(Jt,ie,Te),hs=Math.hypot(we,Te-le),Ls=2*we*Math.sin(Math.PI/Kt);N[Le].tri(jn,ai,Ui,null,[0,0],[Ls/2.4,0],[Ls/4.8,hs/2.4],Se(ce,.85),Se(ce,.85),ce)}};for(let Jt of[-1,1])for(let ie of[-1,1]){let[le,Te]=Y(H+Jt*(Tt*.92+.05),ie*(Tt*.92+.05));N.masonry.box(le,Te,Zt,Zt+1.6,.45,.45,Math.atan2(V,G),jt(13155238),jt(13155238),1.6),qt(le,Te,Zt+1.6,Zt+5.2,.5,4,"masonry",jt(12628636))}let[me,pe]=Y(H,0),de=Et*(B?1:2.35);qt(me,pe,Zt+.6,Zt+.6+de,Tt,8,"slate",[.5,.52,.56]);for(let Jt=0;Jt<4;Jt++){let ie=Jt*Math.PI/2+Math.atan2(V,G),le=Math.cos(ie),Te=Math.sin(ie),we=Tt*.62,Kt=Zt+.6+de*.28,Le=(ce,Ie,xn)=>Yt(me+le*ce-Te*Ie,pe+Te*ce+le*Ie,xn);N.trim.quad(Le(we,-.5,Kt),Le(we,.5,Kt),Le(we,.5,Kt+1.3),Le(we,-.5,Kt+1.3),[le,0,-Te],[0,0],[.1,0],[.1,.1],[0,.1],jt(1380622));for(let ce of[1,-1])N.slate.quad(Le(we+.3,ce*.7,Kt+1.2),Le(we+.3,0,Kt+1.9),Le(we-.9,0,Kt+1.9),Le(we-.9,ce*.7,Kt+1.2),null,[0,0],[.3,0],[.3,.4],[0,.4],[.55,.56,.6])}N.trim.box(me,pe,Zt+.6+de,Zt+2.4+de,.06,.06,0,jt(2762274)),N.trim.box(me,pe,Zt+1.6+de,Zt+1.75+de,.5,.05,Math.atan2(V,G),jt(2762274));let ge=[Y(-ot-6,-Z-6),Y(ot+4,-Z-6),Y(ot+4,Z+6),Y(-ot-6,Z+6)];return{centre:Y(H,0),top:Zt+.6+de+si,yard:ge,ring:[Y(-ot-7,-Z-2),Y(ot,-Z-2),Y(ot,Z+4),Y(-ot-7,Z+4)]}}let D=new rn,pt=[];l.add(D);function Ft(_,B){let G={};for(let V of ct){let ut=_[V];if(!ut.count)continue;let rt=ut.mesh(at(V));V==="glow"&&(rt.castShadow=!1),rt.userData.ranges=[],B.add(rt),pt.push(rt),G[V]=rt}for(let V of k)V.T===_&&(V.ranges=[],ct.forEach((ut,rt)=>{let ot=V.end[rt]-V.start[rt];if(ot>0){let Z={mesh:G[ut],start:V.start[rt],count:ot};V.ranges.push(Z),G[ut].userData.ranges.push([Z.start,Z.start+ot,V])}}),delete V.T,delete V.start,delete V.end);for(let V of ct)_[V]=null;return G}for(let _ of It.values())Ft(_,D);b.buildings+=b.infill+(b.sheds||0);let Lt=yd({half:a,phone:n,noiseTex:M,U:L,floor:f.floor??-150});l.add(Lt.group);let gt=k.filter(_=>_.rings).flatMap(_=>_.rings),ee=o.trees.filter(([_,B])=>!I.at(_,B)&&d(_,B,8)).concat(C),re=xd(ee,{phone:n,sunDir:m,bushes:P.filter(([_,B])=>d(_,B,8)),hAt:u,U:L,nearWater:(_,B)=>qe(_,B,14),wild:{list:Lt.trees,at:Lt.height},impostors:t.impostors!==!1});l.add(re.group),b.trees=re.count;let ye=x_(o,{occ:x,houses:I,r:c,art:e,noiseTex:M,church:Vt,phone:n,plots:U,hAt:u,U:L,inside:d,rings:gt});l.add(ye.group),b.clutter=ye.count;for(let _ of[...re.items,...ye.items])k.push(_),K.set(_.id,_);pt.push(...ye.pickables);let Me=()=>({rings:k.filter(_=>_.rings&&!_.edit?.del).flatMap(_=>_.edit?_.rings.map(B=>B.map(G=>yi(_,G))):_.rings),trees:k.filter(_=>_.type==="tree"&&!_.edit?.del).map(_=>{let[B,G]=_.edit?yi(_,[_.x,_.y]):[_.x,_.y];return[B,G,_.H*.6*(_.edit?.s??1)]}),blots:k.filter(_=>_.blot&&!_.edit?.del).map(_=>{let[B,G]=_.edit?yi(_,[_.x,_.y]):[_.x,_.y];return[B,G,_.blot*(_.edit?.s??1)]})}),Ce=v_(o,{art:e,size:t.groundSize||(n?2048:4096),noiseTex:M,church:Vt,half:a,plots:U,hAt:u,phone:n,U:L,...Me()});l.add(Ce.mesh),Ce.water&&l.add(Ce.water);let Re=new Br(di.sun,di.sunPower);Re.castShadow=!0;let be=t.shadowSize||(n?2048:4096);Re.shadow.mapSize.set(be,be),Re.shadow.bias=-3e-4,Re.shadow.normalBias=.25,Re.shadow.camera.near=1,Re.shadow.camera.far=1800,l.add(Re,Re.target);let He=Wi($y(v,g),{repeat:!1,aniso:1});He.mapping=_o;let Oe=null,Ze=new sl,Dn=new wi(new it(0,1,0),0),Xe=new it;function Ae(_,B){_.updateMatrixWorld();let G=1e9,V=1e9,ut=-1e9,rt=-1e9;for(let[Y,st]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){Ze.setFromCamera(new Gt(Y,st),_);let Q=Ze.ray.direction,$;Q.y<-.05&&Ze.ray.intersectPlane(Dn,Xe)?$=Xe.clone():$=Ze.ray.origin.clone().addScaledVector(new it(Q.x,0,Q.z).normalize(),900);let ht=Ze.ray.origin;$.distanceTo(ht)>1100&&($=ht.clone().add($.sub(ht).setLength(1100))),G=Math.min(G,$.x),ut=Math.max(ut,$.x),V=Math.min(V,$.z),rt=Math.max(rt,$.z)}let ot=(G+ut)/2,Z=(V+rt)/2,Et=Math.max(40,Math.hypot(ut-G,rt-V)/2)*1.1+30;if(Et=Math.min(Et,n?380:520),!B&&Oe&&Math.hypot(Oe.x-ot,Oe.z-Z)<Oe.R*.22&&Et<Oe.R*1&&Et>Oe.R*.6)return!1;Et=Math.ceil(Et/20)*20;let H=2*Et/be,j=Y=>Math.round(Y/H)*H;Oe={x:j(ot),z:j(Z),R:Et};let J=Re.shadow.camera;return J.left=-Et,J.right=Et,J.top=Et,J.bottom=-Et,J.updateProjectionMatrix(),Re.target.position.set(Oe.x,u(Oe.x,-Oe.z),Oe.z),Re.position.copy(Re.target.position).addScaledVector(m,800),Re.target.updateMatrixWorld(),Re.updateMatrixWorld(),!0}let vi=new ke,Ye=new ke,Jn=new ke,cs=new ke,On=new ke;function yi(_,[B,G]){let V=_.edit||{},ut=Math.cos(V.rot||0),rt=Math.sin(V.rot||0),ot=V.s??1,Z=B-_.x,Et=G-_.y;return[_.x+(V.dx||0)+ot*(ut*Z-rt*Et),_.y+(V.dy||0)+ot*(rt*Z+ut*Et)]}function en(_,B,G){let V=B.del?1e-4:B.s??1,ut=_.x+(B.dx||0),rt=_.y+(B.dy||0),ot=u(ut,rt)-u(_.x,_.y)+(B.lift||0);return G.makeTranslation(ut,_.z0+ot,-rt),G.multiply(Ye.makeRotationY(B.rot||0)).multiply(Jn.makeScale(V,V,V)).multiply(cs.makeTranslation(-_.x,-_.z0,_.y)),G}function Kn(_){_.z0===void 0&&(_.z0=_.z??u(_.x,_.y));let B=_.edit||{},G=en(_,B,vi),V=G.elements,ut=Math.cos(B.rot||0),rt=Math.sin(B.rot||0);for(let ot of _.ranges||[]){let Z=ot.mesh.geometry,Et=Z.attributes.position,H=Z.attributes.normal,j=ot.start*3,J=(ot.start+ot.count)*3;ot.base||(ot.base={p:Et.array.slice(j,J),n:H.array.slice(j,J)});let Y=ot.base.p,st=ot.base.n,Q=Et.array,$=H.array;for(let ht=0;ht<Y.length;ht+=3){let yt=Y[ht],Ct=Y[ht+1],Ht=Y[ht+2];Q[j+ht]=V[0]*yt+V[4]*Ct+V[8]*Ht+V[12],Q[j+ht+1]=V[1]*yt+V[5]*Ct+V[9]*Ht+V[13],Q[j+ht+2]=V[2]*yt+V[6]*Ct+V[10]*Ht+V[14];let Ot=st[ht],Ut=st[ht+2];$[j+ht]=ut*Ot+rt*Ut,$[j+ht+1]=st[ht+1],$[j+ht+2]=-rt*Ot+ut*Ut}Et.addUpdateRange(j,J-j),Et.needsUpdate=!0,H.addUpdateRange(j,J-j),H.needsUpdate=!0,ot.mesh.userData.dirty=!0}if(_.inst){let[ot,Z]=_.inst;_.baseM||(_.baseM=new ke,ot.getMatrixAt(Z,_.baseM)),ot.setMatrixAt(Z,On.multiplyMatrices(G,_.baseM)),ot.instanceMatrix.needsUpdate=!0,ot.userData.dirty=!0}_.matrix&&(_.baseM||(_.baseM=_.matrix.clone()),_.matrix.multiplyMatrices(G,_.baseM),re.dirty())}let qi=new rn;l.add(qi);function kn(_){let{id:B,x:G,y:V}=_;if(K.has(B))return K.get(B);let ut=null;if(_.from){let rt=K.get(_.from);if(!rt)return null;if(rt.ranges){ut={id:B,type:rt.type,x:G,y:V,r:rt.r,z:u(G,V),ranges:[],rings:rt.rings&&rt.rings.map(H=>H.map(([j,J])=>[j+G-rt.x,J+V-rt.y]))};let ot=ut.z-(rt.z0??rt.z),Z=G-rt.x,Et=V-rt.y;for(let H of rt.ranges){let j=H.mesh.geometry,J=H.start*3,Y=(H.start+H.count)*3,st=new We,Q=(H.base?H.base.p:j.attributes.position.array.slice(J,Y)).slice();for(let ht=0;ht<Q.length;ht+=3)Q[ht]+=Z,Q[ht+1]+=ot,Q[ht+2]-=Et;st.setAttribute("position",new nn(Q,3)),st.setAttribute("normal",new nn((H.base?H.base.n:j.attributes.normal.array.slice(J,Y)).slice(),3)),st.setAttribute("uv",new nn(j.attributes.uv.array.slice(H.start*2,(H.start+H.count)*2),2)),st.setAttribute("color",new nn(j.attributes.color.array.slice(J,Y),3));let $=new Ne(st,H.mesh.material);$.castShadow=H.mesh.castShadow,$.receiveShadow=!0,$.userData.ranges=[[0,H.count,ut]],qi.add($),pt.push($),ut.ranges.push({mesh:$,start:0,count:H.count})}}else rt.type==="tree"?ut=re.add(rt.kind,G,V,rt):rt.inst&&(ut=ye.add(rt.kind,G,V,rt))}else if(_e[_.type]||_.type==="church"){let rt=Rt(),ot=_.rot0??0;if(_.type==="church"){let Et={c:[G,V],u:[Math.cos(ot),Math.sin(ot)],a:17,b:6.5,fill:1},H=[[-17,-6.5],[17,-6.5],[17,6.5],[-17,6.5]].map(([J,Y])=>[G+Et.u[0]*J-Et.u[1]*Y,V+Et.u[1]*J+Et.u[0]*Y]);Mt(B,"church",G,V,22,H,rt);let j=no(Et);ut=Pt({rings:[j.yard.concat([j.yard[0]])]})}else{let[Et,H]=ve(_.type,.5,.5);ut=ae(B,_.type,G,V,ot,Et,H,rt)}k.pop(),K.delete(B),ut.T=rt;let Z=k.length;k.push(ut),Ft(rt,qi),k.length=Z}else _.type==="tree"||_.type==="bush"||_.type.startsWith("tree:")?ut=re.add(_.type,G,V,null):ut=ye.add(_.type,G,V,null);return ut?(ut.id=B,ut.added=!0,k.push(ut),K.set(B,ut),ut):null}for(let _ of r.added||[])kn(_);for(let[_,B]of Object.entries(r.objects||{})){let G=K.get(_);G&&(G.edit=B,Kn(G))}let _i=()=>{for(let _ of pt)_.userData.dirty&&(_.geometry.computeBoundingSphere(),_.isInstancedMesh&&_.computeBoundingSphere(),_.userData.dirty=!1)};(Object.keys(r.objects||{}).length||(r.added||[]).length)&&(_i(),Ce.repaint(Me()));let Li=(_,B)=>{let G=_.userData.ranges,V=0,ut=G.length-1;for(;V<=ut;){let rt=V+ut>>1;if(B<G[rt][0])ut=rt-1;else if(B>=G[rt][1])V=rt+1;else return G[rt][2]}return null};return{root:l,sun:Re,sunDir:m,sky:He,stats:b,church:Vt,scene:o,objects:k,byId:K,hAt:u,ground:Ce,U:L,smoke:w,glows:y,area:h,wall:Tl,inside:d,trees:re,wild:Lt,land:f,fog:new Nr(di.fog,di.fogDensity),background:new xe(di.fog),update(_,B=!1){return re.lod(_),Ae(_,B)},setSun(_){m.copy(_),Oe=null},materials:[re.material],pick(_){let B=_.intersectObjects([...pt,...re.pickables()],!1);for(let Z of B){let Et=Z.object.userData.ranges?Li(Z.object,Z.faceIndex*3):Z.object.userData.items?.[Z.instanceId];if(Et&&!Et.edit?.del)return{object:Et,point:Z.point}}let G=_.intersectObject(Ce.mesh,!1)[0];if(!G)return null;let V=G.point.x,ut=-G.point.z,rt=null,ot=1e9;for(let Z of[...o.lines,...o.waterLines||[]])if(Z.i!==void 0)for(let Et=0;Et<Z.p.length-1;Et++){let H=Cn(V,ut,...Z.p[Et],...Z.p[Et+1])-Z.w/2;H<ot&&(ot=H,rt=Z)}return{point:G.point,line:ot<1.5?rt:null}},groundAt(_){let B=_.intersectObject(Ce.mesh,!1)[0];return B?B.point:null},onBuilding(_,B){return I.at(_,B)===1},edit(_,B){_.edit=B,Kn(_)},add:kn,commit({ground:_=!0}={}){_i(),_&&Ce.repaint(Me())},smokeNow(){return w.map(_=>{let B=_.owner&&K.get(_.owner);if(!B||!B.edit)return _;if(B.edit.del)return null;let[G,V]=yi(B,[_.x,_.y]);return{..._,x:G,y:V,z:_.z+u(G,V)-u(_.x,_.y)}}).filter(Boolean)},glowsNow(){return y.map(_=>{let B=_.owner&&K.get(_.owner);if(!B||!B.edit)return _;if(B.edit.del)return null;let[G,V]=yi(B,[_.x,_.y]);return{..._,x:G,y:V,z:_.z+u(G,V)-u(_.x,_.y)}}).filter(Boolean)}}}function Md(i,t){let e=i.length-1,n=ri(i)>0?1:-1,s=[],r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[1]-o[1])/l*n,-(a[0]-o[0])/l*n]};for(let o=0;o<e;o++){let a=i[(o-1+e)%e],l=i[o],c=i[o+1],h=r(a,l),f=r(l,c),u=1+h[0]*f[0]+h[1]*f[1],d=t/Math.max(u,.3);s.push([l[0]+(h[0]+f[0])*d,l[1]+(h[1]+f[1])*d])}return s.push(s[0]),s}function ko(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function bd(i){let t=i.slice(0,-1),e=Math.abs(ri(i)),n=as(t,e);if(!n)return[];if(n.fill>.9||e<40)return[{c:n.c,u:n.u,a:n.a,b:n.b}];let[s,r]=n.u,o=-r,a=s,l=.5,c=Math.ceil(2*n.a/l),h=Math.ceil(2*n.b/l),f=t.map(([v,g])=>[(v-n.c[0])*s+(g-n.c[1])*r,(v-n.c[0])*o+(g-n.c[1])*a]),u=new Uint8Array(c*h);for(let v=0;v<h;v++){let g=-n.b+(v+.5)*l,m=[];for(let b=0;b<f.length;b++){let M=f[b],x=f[(b+1)%f.length];M[1]>g!=x[1]>g&&m.push(M[0]+(g-M[1])/(x[1]-M[1])*(x[0]-M[0]))}m.sort((b,M)=>b-M);for(let b=0;b+1<m.length;b+=2)for(let M=Math.max(0,Math.ceil((m[b]+n.a)/l-.5));M<Math.min(c,Math.floor((m[b+1]+n.a)/l+.5));M++)u[v*c+M]=1}let d=[],p=new Int32Array(c);for(let v=0;v<5;v++){let g=null;p.fill(0);for(let C=0;C<h;C++){for(let U=0;U<c;U++)p[U]=u[C*c+U]?p[U]+1:0;let P=[];for(let U=0;U<=c;U++){let w=U<c?p[U]:0,y=U;for(;P.length&&P[P.length-1][1]>=w;){let[R,X]=P.pop(),z=X*(U-R);X>0&&(!g||z>g.area)&&(g={area:z,i0:R,i1:U,j0:C-X+1,j1:C+1}),y=R}P.push([y,w])}}if(!g)break;let m=(g.i1-g.i0)*l,b=(g.j1-g.j0)*l;if(Math.min(m,b)<2.6||m*b<14)break;for(let C=g.j0;C<g.j1;C++)for(let P=g.i0;P<g.i1;P++)u[C*c+P]=0;let M=-n.a+(g.i0+g.i1)/2*l,x=-n.b+(g.j0+g.j1)/2*l,I=[n.c[0]+s*M+o*x,n.c[1]+r*M+a*x];d.push(m>=b?{c:I,u:[s,r],a:m/2,b:b/2}:{c:I,u:[o,a],a:b/2,b:m/2})}return d}function yn(i,t){let e=i.getAttribute("position").count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t[0],n[s*3+1]=t[1],n[s*3+2]=t[2];return i.setAttribute("color",new nn(n,3)),i.index?i.toNonIndexed():i}function jy(){let i=new ni(.32,.32,.92,12,4),t=i.getAttribute("position"),e=t.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){let r=t.getY(s),o=1+.12*Math.cos(r/.46*Math.PI*.5);t.setX(s,t.getX(s)*o),t.setZ(s,t.getZ(s)*o);let a=Math.abs(Math.abs(r)-.3)<.05||Math.abs(r)>.44?.45:1;n[s*3]=n[s*3+1]=n[s*3+2]=a}return i.translate(0,.46,0),i.computeVertexNormals(),i.setAttribute("color",new nn(n,3)),i.toNonIndexed()}function Qy(){let i=[],t=new vn(2.3,.18,1.25);t.translate(0,.72,0),i.push(yn(t,[1,1,1]));for(let s of[-.6,.6]){let r=new vn(2.3,.4,.07);r.translate(0,.98,s),i.push(yn(r,[.9,.9,.9]))}for(let s of[-1.12,1.12]){let r=new vn(.07,.4,1.25);r.translate(s,.98,0),i.push(yn(r,[.9,.9,.9]))}for(let s of[-.72,.72]){let r=new ni(.55,.55,.09,14);r.rotateX(Math.PI/2),r.translate(.15,.55,s),i.push(yn(r,[.5,.45,.4]))}for(let s of[-.35,.35]){let r=new vn(1.9,.08,.08);r.rotateZ(.28),r.translate(2,.42,s),i.push(yn(r,[.8,.8,.8]))}let e=new vn(1.4,.4,.9);e.translate(-.2,1,0),i.push(yn(e,[1.3,1.15,.8]));let n=Gn(i);return n.computeVertexNormals(),n}function t_(){let i=[],t=[[4,0],[3,1],[2,2]];for(let[e,n]of t)for(let s=0;s<e;s++){let r=new ni(.13,.13,1.6,7);r.rotateX(Math.PI/2),r.translate((s-(e-1)/2)*.27,.13+n*.23,0),i.push(yn(r,[.85+s%2*.15,.8,.72]))}return Gn(i)}function Sd(i){let t=new Ys(.5,0),e=t.getAttribute("position"),n=$e(i);for(let r=0;r<e.count;r++){let o=.75+n()*.4;e.setXYZ(r,e.getX(r)*o,e.getY(r)*o*.6,e.getZ(r)*o)}let s=No(t,.001);return s.computeVertexNormals(),yn(s.toNonIndexed(),[1,1,1])}function e_(){return yn(new vn(.8,.7,.8).translate(0,.35,0),[1,1,1])}function n_(){let i=new Ts(.32,8,6);return i.scale(1,.75,.8),i.translate(0,.22,0),yn(i,[1.5,1.35,1.05])}function i_(i){let t=$e(i),e=[],n=[];for(let o=0;o<9;o++){let a=t()*6.28,l=t()*.12,c=Math.cos(a)*l,h=Math.sin(a)*l,f=.25+t()*.35,u=.025+t()*.02,d=.1+t()*.18,p=a+(t()-.5),v=c+Math.cos(p)*d,g=h+Math.sin(p)*d,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,v,f,g);let M=.75+t()*.5;n.push(.35,.35,.3,.35,.35,.3,M,M,M*.9)}let s=new We;s.setAttribute("position",new Ee(e,3)),s.setAttribute("color",new Ee(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function s_(){let i=[],t=new vn(.11,1.05,.11);t.translate(-1.25,.52,0),i.push(yn(t,[.8,.8,.8]));for(let[e,n]of[[.42,.02],[.82,-.03]]){let s=new vn(2.55,.07,.05);s.rotateZ(n),s.translate(0,e,0),i.push(yn(s,[1,1,1]))}return Gn(i)}function r_(){let i=[];for(let t=0;t<5;t++){let e=new ni(.03,.035,.9,4);e.translate(-1+t*.5,.45,0),i.push(yn(e.toNonIndexed(),[.7,.7,.7]))}for(let t=0;t<6;t++){let e=new vn(2,.09,.07);e.translate(0,.12+t*.13,t%2?.02:-.02),i.push(yn(e,[.95-t%2*.12,.92,.85]))}return Gn(i)}function o_(){let i=new Ts(1.3,10,7,0,Math.PI*2,0,Math.PI*.62);i.scale(1,1.25,1);let t=i.attributes.position;for(let e=0;e<t.count;e++){let n=1+Math.sin(t.getX(e)*7+t.getY(e)*5)*.04;t.setXYZ(e,t.getX(e)*n,t.getY(e),t.getZ(e)*n)}return i.translate(0,-.35,0),i.computeVertexNormals(),yn(i,[1.6,1.35,.8])}function a_(){let i=[],t=new vn(2,.5,.7);t.translate(0,.35,0),i.push(yn(t,[.9,.9,.9]));let e=new vn(1.85,.05,.55);return e.translate(0,.58,0),i.push(yn(e,[.18,.2,.2])),Gn(i)}function pn(i,t,e,n,s,r,o,a=0,l=0){let c=new vn(i,t,e);return a&&c.rotateX(a),l&&c.rotateZ(l),c.translate(n,s,r),yn(c,o)}function l_(){let i=[],t=Math.atan2(.9,3.8);for(let e of[-.22,.22])i.push(pn(.06,3.9,.06,e,1.95,.5,[.9,.85,.75],t));for(let e=0;e<11;e++){let n=.3+e*.33;i.push(pn(.5,.04,.04,0,n,.95-n/3.9*.9,[.8,.75,.66]))}return Gn(i)}function c_(){return Gn([pn(1.6,.07,.34,0,.45,.35,[1,.95,.85]),pn(.08,.45,.3,-.65,.22,.35,[.8,.75,.68]),pn(.08,.45,.3,.65,.22,.35,[.8,.75,.68])])}function h_(i){let t=$e(i),e=[];for(let n=0;n<26;n++){let s=Math.pow(t(),.7)*4.2,r=(t()-.5)*(2.2-s*.3),o=.35+t()*.4,a=new Nn(o,o);a.rotateZ(t()*3),a.translate(r,s+.2,.06+t()*.06);let l=.6+t()*.5;e.push(yn(a,[.32*l,.42*l,.16*l]))}return Gn(e)}function u_(){let i=[pn(1.3,.8,1,0,.75,0,[1,.92,.8]),pn(1.5,.06,1.25,0,1.25,0,[.7,.6,.5],.25),pn(.3,.04,1,.55,.2,.75,[.85,.8,.7],-.45)];for(let[t,e]of[[-.55,-.4],[.55,-.4],[-.55,.4],[.55,.4]])i.push(pn(.07,.4,.07,t,.18,e,[.7,.65,.58]));return Gn(i)}function f_(){let i=[];for(let t=0;t<5;t++){i.push(pn(3.4,.12,.42,0,.06,-1.1+t*.55,[.42,.3,.2]));for(let e=0;e<8;e++){let n=new Ts(.17,5,3);n.scale(1,.7,1),n.translate(-1.5+e*.43,.2,-1.1+t*.55),i.push(yn(n,t%2?[.38,.55,.2]:[.3,.46,.22]))}}return Gn(i)}function d_(){let i=[pn(.08,2.2,.08,-2.4,1.1,0,[.7,.62,.52]),pn(.08,2.2,.08,2.4,1.1,0,[.7,.62,.52]),pn(4.8,.015,.015,0,2.05,0,[.5,.48,.45])],t=[[1.6,1.55,1.45],[1.5,1.4,1.2],[1.2,.5,.4],[1.45,1.45,1.5],[.6,.7,1.1]];for(let e=0;e<5;e++){let n=.5+e%3*.2,s=.6+e%2*.35,r=new Nn(n,s);r.translate(-1.8+e*.9,2.04-s/2,0),i.push(yn(r,t[e]))}return Gn(i)}function p_(){return Gn([pn(.06,.06,1,0,3.3,.5,[.35,.3,.26]),pn(.04,.5,.04,0,3.05,.95,[.35,.3,.26]),pn(.05,.55,.75,0,2.6,.75,[1.1,.9,.6])])}function m_(){return Gn([pn(.12,1.1,.12,-.9,.55,0,[.8,.72,.62]),pn(.12,1.1,.12,.9,.55,0,[.8,.72,.62]),pn(2,.09,.09,0,1,0,[.9,.82,.7])])}function g_(){let i=[];for(let t=0;t<3;t++)i.push(pn(3.2,.06,.28,(t-1)*.05,.05,(t-1)*.31,[.95-t*.07,.85,.72]));return i.push(pn(.2,.08,1,-1.3,.02,0,[.6,.55,.48]),pn(.2,.08,1,1.3,.02,0,[.6,.55,.48])),Gn(i)}function x_(i,{occ:t,houses:e,r:n,art:s,noiseTex:r,church:o,phone:a,plots:l=[],hAt:c,U:h,inside:f,rings:u}){let d=s.wood?Wi(s.wood):null,p=Ks(new Ke({map:d,vertexColors:!0,roughness:.9}),r,{key:"prop",U:h}),v=Ks(new Ke({vertexColors:!0,roughness:.95}),r,{key:"rock",U:h}),g=zo(new Ke({vertexColors:!0,roughness:1,side:Qe,color:9083472}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); transformed.xz += vec2(sin(uTime * 1.7 + ip.x * 0.3), cos(uTime * 1.3 + ip.z * 0.3)) * 0.05 * uWind * position.y; }"},"tuft"),m={barrel:{geo:jy(),mat:p,list:[],pal:[10516560,9071176,11569760],blot:.7},crate:{geo:e_(),mat:p,list:[],pal:[13149304,11045476,14203018],blot:.7},cart:{geo:Qy(),mat:p,list:[],pal:[10123864,8808522],blot:1.8},woodpile:{geo:t_(),mat:p,list:[],pal:[12095592,10517076],blot:1.1},fence:{geo:s_(),mat:p,list:[],pal:[9075300,10126440,8022614],blot:.8},wattle:{geo:r_(),mat:p,list:[],pal:[10126432,9074262],blot:.6},sack:{geo:n_(),mat:v,list:[],pal:[12101768,11049080,13154456],blot:.5},rock:{geo:Sd(3),mat:v,list:[],pal:[9077880,10261640,7104094,11577496],blot:.6},haystack:{geo:o_(),mat:v,list:[],pal:[13150312,12097624,11045456],blot:1.6},trough:{geo:a_(),mat:p,list:[],pal:[9075300,8022614],blot:1},pebble:{geo:Sd(7),mat:v,list:[],pal:[9077364,8024678,10130050,6972506],small:!0},ladder:{geo:l_(),mat:p,list:[],pal:[10123864,9071176],blot:.5},bench:{geo:c_(),mat:p,list:[],pal:[10123864,9071176,10518624],blot:.6},coop:{geo:u_(),mat:p,list:[],pal:[10520680,9073752],blot:.9},veg:{geo:f_(),mat:v,list:[],pal:[16777215,15790304],blot:0},washing:{geo:d_(),mat:v,list:[],pal:[16777215,16052198],blot:.3},hitch:{geo:m_(),mat:p,list:[],pal:[9075300,8022614],blot:.5},walkway:{geo:g_(),mat:p,list:[],pal:[10126440,9073752,10521712],blot:0},ivy:{geo:h_(3),mat:v,list:[],pal:[16777215,15266016,14213320],small:!0,noShadow:!0},sign:{geo:p_(),mat:p,list:[],pal:[11567168,9067066,6978186,10107434],small:!0},tuft:{geo:i_(5),mat:g,list:[],pal:[10135640,9083464,11579488,8030784,10525272],small:!0,noShadow:!0}},b=(L,F,O=.6)=>f(L,F,6)&&!t.at(L,F)&&!t.at(L+O,F)&&!t.at(L-O,F)&&!t.at(L,F+O)&&!t.at(L,F-O),M=new Bn(i.half);for(let L of u)M.stroke(L,9,!0);let x=(L,F,O,q,T=1,tt=0)=>{m[L].list.push([F,O,q,T,tt])},I=a?.65:1;for(let L of i.lines){if(L.k==="trail"&&n()<.5)continue;let F=n()*8;for(let O=0;O<L.p.length-1;O++){let[q,T]=L.p[O],[tt,ct]=L.p[O+1],at=Math.hypot(tt-q,ct-T),At=(tt-q)/at,It=(ct-T)/at,k=Math.atan2(It,At);for(let K=F;K<at;K+=5+n()*9){if(n()>I)continue;let Rt=n()<.5?1:-1,W=L.w/2+1.2+n()*2.2,N=q+At*K-It*Rt*W,et=T+It*K+At*Rt*W;if(!b(N,et,.9))continue;let Mt=M.at(N,et),Pt=n();if(!Mt){Pt<.25?x("rock",N,et,n()*6.3,.5+n()*.7):Pt<.36?x("fence",N,et,k+(n()-.5)*.2):Pt<.42&&x("haystack",N,et,n()*6.3,.8+n()*.4);continue}if(Pt<.06&&L.k!=="trail")x("cart",N,et,k+(n()<.5?0:Math.PI)+(n()-.5)*.4);else if(Pt<.3){let lt=1+Math.floor(n()*4);for(let _t=0;_t<lt;_t++)x("barrel",N+(n()-.5)*1.6,et+(n()-.5)*1.6,n()*6.3,.9+n()*.25)}else if(Pt<.5){let lt=1+Math.floor(n()*3);for(let _t=0;_t<lt;_t++){let E=N+(n()-.5)*1.8,Bt=et+(n()-.5)*1.8,xt=k+(n()-.5)*.6;x("crate",E,Bt,xt,.85+n()*.35),n()<.35&&x("crate",E,Bt,xt+(n()-.5)*.5,.75,.7)}}else if(Pt<.62)x("woodpile",N,et,k+(n()-.5)*.3,.9+n()*.3);else if(Pt<.72){let lt=2+Math.floor(n()*4);for(let _t=0;_t<lt;_t++)x("sack",N+(n()-.5)*1.4,et+(n()-.5)*1.4,n()*6.3,.9+n()*.3)}else Pt<.78?x("trough",N,et,k+(n()-.5)*.2):Pt<.92?x("fence",N,et,k+(n()-.5)*.15):x("rock",N,et,n()*6.3,.6+n()*.6)}F=0}}for(let{c:[L,F],u:[O,q],a:T,b:tt}of l){let ct=Math.atan2(q,O),at=Math.floor(n()*4);[[T,tt,0],[tt,T,Math.PI/2],[T,tt,Math.PI],[tt,T,-Math.PI/2]].forEach(([At,It,k],K)=>{let Rt=Math.cos(ct+k),W=Math.sin(ct+k),N=-W,et=Rt;for(let Mt=-At+1;Mt<=At-1+.001;Mt+=2)K===at&&Math.abs(Mt)<1.1||x("wattle",L+Rt*Mt-N*It,F+W*Mt-et*It,ct+k+(n()-.5)*.05)})}{let L=$e(77),F=new Bn(i.half);for(let O of i.lines)(O.k==="main"||O.k==="road")&&F.stroke(O.p,O.w/2+6);for(let O of u){let q=O.length-1;if(q<3)continue;let T=0;for(let at=0;at<q;at++)T+=O[at][0]*O[at+1][1]-O[at+1][0]*O[at][1];if(Math.abs(T/2)>700||Math.abs(T/2)<25)continue;let tt=T>0?1:-1,ct=L()<.3;for(let at=0;at<q;at++){let[At,It]=O[at],[k,K]=O[at+1],Rt=Math.hypot(k-At,K-It);if(Rt<3)continue;let W=(k-At)/Rt,N=(K-It)/Rt,et=N*tt,Mt=-W*tt,Pt=Math.atan2(Mt,et)+Math.PI/2;for(let lt=.9+L()*1.5;lt<Rt-.8;lt+=2.2+L()*2.5){let _t=At+W*lt+et*.05,E=It+N*lt+Mt*.05,Bt=_t+et*.8,xt=E+Mt*.8;if(e.at(Bt,xt)||!f(Bt,xt,4))continue;let bt=L();ct&&bt<.4?x("ivy",_t,E,Pt,.8+L()*.6):bt<.07?x("ladder",_t,E,Pt,1):bt<.17?x("bench",_t,E,Pt,1):bt<.27?x("barrel",_t+et*.4,E+Mt*.4,L()*6.3,.95):bt<.36&&F.at(Bt,xt)&&x("sign",_t,E,Pt,1)}}}for(let O=0;O<(a?900:2200);O++){let q=(L()-.5)*2*i.half,T=(L()-.5)*2*i.half;if(!M.at(q,T)||!b(q,T,2.2))continue;let tt=L(),ct=L()*6.3;tt<.25?x("coop",q,T,ct,.9+L()*.2):tt<.6?x("veg",q,T,ct,.8+L()*.4):tt<.85?x("washing",q,T,ct,.9+L()*.2):x("hitch",q,T,ct,1)}for(let O of i.lines)if(O.k!=="trail")for(let q=1;q<O.p.length;q++){let[T,tt]=O.p[q-1],[ct,at]=O.p[q],At=Math.hypot(ct-T,at-tt),It=(ct-T)/At,k=(at-tt)/At;for(let K=L()*20;K<At;K+=18+L()*30){let Rt=L()<.5?1:-1,W=O.w/2-.6,N=T+It*K-k*Rt*W,et=tt+k*K+It*Rt*W;M.at(N,et)&&!e.at(N,et)&&x("walkway",N,et,Math.atan2(k,It)+(L()-.5)*.15,1)}}}for(let L of i.lines)for(let F=0;F<L.p.length-1;F++){let[O,q]=L.p[F],[T,tt]=L.p[F+1],ct=Math.hypot(T-O,tt-q),at=(T-O)/ct,At=(tt-q)/ct;for(let It=n()*2;It<ct;It+=(a?2.6:1.5)+n()*2){let k=(n()-.5)*(L.w+4),K=O+at*It-At*k,Rt=q+At*It+at*k;e.at(K,Rt)||!f(K,Rt,6)||o&&ko(o.yard,K,Rt)||x("pebble",K,Rt,n()*6.3,.22+n()*.4)}for(let It=n()*3;It<ct;It+=(a?2.2:1.1)+n()*1.5){let k=n()<.5?1:-1,K=L.w/2+.2+n()*1.8,Rt=O+at*It-At*k*K,W=q+At*It+at*k*K;if(t.at(Rt,W)||!f(Rt,W,6))continue;let N=1+Math.floor(n()*3);for(let et=0;et<N;et++)x("tuft",Rt+(n()-.5)*.8,W+(n()-.5)*.8,n()*6.3,.7+n()*.8)}}{let L=$e(91),F=a?3500:9e3;for(let O=0;O<F;O++){let q=(L()-.5)*2*i.half,T=(L()-.5)*2*i.half;if(!M.at(q,T)||t.at(q,T)||!f(q,T,6))continue;let tt=L();tt<.4?x("pebble",q,T,L()*6.3,.25+L()*.45):tt<.75?x("tuft",q,T,L()*6.3,.7+L()*.9):tt<.84?x("rock",q,T,L()*6.3,.4+L()*.5):tt<.9?x("barrel",q,T,L()*6.3,.9+L()*.2):tt<.95?x("crate",q,T,L()*6.3,.8+L()*.3):tt<.98?x("sack",q,T,L()*6.3,1):x("haystack",q,T,L()*6.3,.7+L()*.3)}}let C=new rn,P=new fn,U=new xe,w=[],y=[],R=0,X={};for(let[L,F]of Object.entries(m)){let O=F.small?0:48;if(!F.list.length&&!O)continue;let q=new qn(F.geo,F.mat,F.list.length+O);q.userData.items=[],F.list.forEach(([T,tt,ct,at,At],It)=>{let k=c(T,tt);if(P.position.set(T,k+At-.03,-tt),P.rotation.set(L==="rock"||L==="pebble"?n()*.5:0,ct,0),P.scale.setScalar(at),P.updateMatrix(),q.setMatrixAt(It,P.matrix),q.setColorAt(It,U.setHex(F.pal[Math.floor(n()*F.pal.length)]).multiplyScalar(.85+n()*.3)),!F.small){let K={id:`p${L}${It}`,type:"prop",kind:L,x:T,y:tt,z:k,r:(F.blot||.6)*at*1.3,blot:At?0:F.blot*at,inst:[q,It]};w.push(K),q.userData.items[It]=K}}),q.count=F.list.length,q.instanceColor||q.setColorAt(0,U.set(1,1,1)),q.castShadow=!F.noShadow&&L!=="pebble",q.receiveShadow=!0,q.computeBoundingSphere(),C.add(q),X[L]=q,F.small||y.push(q),R+=F.list.length}let z=0;return{group:C,count:R,items:w,pickables:y,add(L,F,O,q){let T=q?q.kind:L,tt=X[T];if(!tt||tt.count>=tt.instanceMatrix.count)return null;let ct=tt.count++,at=c(F,O);if(q){let It=new ke;q.inst[0].getMatrixAt(q.inst[1],It),It.elements[12]=F,It.elements[13]=at-.03,It.elements[14]=-O,tt.setMatrixAt(ct,It),q.inst[0].getColorAt(q.inst[1],U)}else P.position.set(F,at-.03,-O),P.rotation.set(0,n()*6.3,0),P.scale.setScalar(1),P.updateMatrix(),tt.setMatrixAt(ct,P.matrix),U.setHex(m[T].pal[0]);tt.setColorAt(ct,U),tt.instanceMatrix.needsUpdate=!0,tt.instanceColor.needsUpdate=!0,tt.userData.dirty=!0;let At={id:`pa${z++}`,type:"prop",kind:T,x:F,y:O,z:at,r:m[T].blot*1.3,blot:m[T].blot,inst:[tt,ct]};return tt.userData.items[ct]=At,w.push(At),At}}}function v_(i,{art:t,size:e,noiseTex:n,church:s,half:r,plots:o=[],hAt:a,phone:l,U:c,rings:h,trees:f,blots:u}){let d=e,p=d/(2*r),v=E=>(E+r)*p,g=E=>(r-E)*p,m=ls(d),b=m.getContext("2d"),M=ls(d),x=M.getContext("2d"),I=Math.min(d,2048),C=I/(2*r),P=ls(I),U=P.getContext("2d"),w=E=>(E+r)*C,y=E=>(r-E)*C,R=(E,Bt,xt=v,bt=g)=>{E.beginPath();for(let Dt of Bt)for(let dt of Dt)dt.forEach(([vt,A],S)=>S?E.lineTo(xt(vt),bt(A)):E.moveTo(xt(vt),bt(A))),E.closePath()},X=(E,Bt)=>{E.beginPath(),Bt.forEach(([xt,bt],Dt)=>Dt?E.lineTo(v(xt),g(bt)):E.moveTo(v(xt),g(bt)))},z=(E,Bt)=>{let xt=Math.ceil(d/E),bt=ls(xt),Dt=bt.getContext("2d");Dt.lineCap=Dt.lineJoin="round",Dt.scale(1/E,1/E),Bt(Dt),x.imageSmoothingEnabled=!0,x.drawImage(bt,0,0,d,d)},L=E=>{x.globalCompositeOperation="multiply",x.fillStyle=E,x.fillRect(0,0,d,d),x.globalCompositeOperation="source-over",b.globalCompositeOperation="lighter",b.drawImage(M,0,0),b.globalCompositeOperation="source-over",x.fillStyle="#000",x.fillRect(0,0,d,d)},F=i.lines.filter(E=>E.k!=="trail"),O=i.lines.filter(E=>E.k==="trail"),q=i.waterLines||[],T=(E,Bt,xt,bt)=>{let Dt=$e(bt),dt=[],vt=0;for(let A=0;A<E.length;A++){let S=E[Math.max(0,A-1)],nt=E[Math.min(E.length-1,A+1)],St=Math.hypot(nt[0]-S[0],nt[1]-S[1])||1,wt=-(nt[1]-S[1])/St,mt=(nt[0]-S[0])/St;A&&(vt+=Math.hypot(E[A][0]-E[A-1][0],E[A][1]-E[A-1][1]));let Xt=Bt+Math.sin(vt/9+bt)*xt+(Dt()-.5)*xt*.5;dt.push([E[A][0]+wt*Xt,E[A][1]+mt*Xt])}return dt},tt=(E,Bt=2.5)=>{let xt=[E[0]];for(let bt=1;bt<E.length;bt++){let[Dt,dt]=E[bt-1],[vt,A]=E[bt],S=Math.max(1,Math.ceil(Math.hypot(vt-Dt,A-dt)/Bt));for(let nt=1;nt<=S;nt++)xt.push([Dt+(vt-Dt)*nt/S,dt+(A-dt)*nt/S])}return xt},ct=(E,Bt,xt,bt,Dt)=>{let dt=tt(Bt.p,3),vt=$e(bt);E.strokeStyle=`rgba(255,255,255,${Dt})`;for(let A=0;A<dt.length-1;A++){let S=(Bt.w+xt)*(.8+.5*vt())*(1+.3*Math.sin(A*.7+bt));E.lineWidth=Math.max(1,S*p),E.beginPath(),E.moveTo(v(dt[A][0]),g(dt[A][1])),E.lineTo(v(dt[A+1][0]),g(dt[A+1][1])),E.stroke()}},at=(E,Bt=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([xt,bt])=>[E.c[0]+E.u[0]*xt*(E.a-Bt)-E.u[1]*bt*(E.b-Bt),E.c[1]+E.u[1]*xt*(E.a-Bt)+E.u[0]*bt*(E.b-Bt)]),At=null,It=null;function k({rings:E,trees:Bt,blots:xt}){let bt=$e(77);b.globalCompositeOperation="source-over",b.fillStyle="#000",b.fillRect(0,0,d,d),x.lineCap=x.lineJoin="round",x.fillStyle="rgb(150,150,150)",x.fillRect(0,0,d,d),x.fillStyle="#fff",R(x,i.wood),x.fill("evenodd");for(let dt of i.lawns)x.fillStyle=dt.k==="play"?"#000":"rgb(175,175,175)",R(x,[dt.p]),x.fill("evenodd");z(6,dt=>{dt.strokeStyle="rgba(0,0,0,0.9)";for(let vt of F)dt.lineWidth=(vt.w+7)*p,X(dt,vt.p),dt.stroke();for(let vt of O)dt.lineWidth=(vt.w+2.5)*p,X(dt,vt.p),dt.stroke();dt.lineWidth=6*p,dt.fillStyle="rgba(0,0,0,0.85)",R(dt,E.map(vt=>[vt])),dt.stroke(),dt.fill();for(let vt of o)R(dt,[[at(vt)]]),dt.fill();s&&(dt.fillStyle="#000",R(dt,[[s.yard]]),dt.fill())}),L("#00ff00"),z(4,dt=>{dt.strokeStyle="rgba(255,255,255,0.35)";for(let vt of F)dt.lineWidth=(vt.w+6)*p,X(dt,vt.p),dt.stroke();dt.strokeStyle="rgba(255,255,255,0.4)",dt.lineWidth=5*p,R(dt,E.map(vt=>[vt])),dt.stroke(),s&&(dt.fillStyle="rgba(255,255,255,0.55)",R(dt,[[s.yard]]),dt.fill());for(let vt of F)for(let A of[vt.p[0],vt.p[vt.p.length-1]]){let S=(vt.w+4)*p,nt=dt.createRadialGradient(v(A[0]),g(A[1]),0,v(A[0]),g(A[1]),S);nt.addColorStop(0,"rgba(255,255,255,0.7)"),nt.addColorStop(1,"rgba(255,255,255,0)"),dt.fillStyle=nt,dt.fillRect(v(A[0])-S,g(A[1])-S,2*S,2*S)}}),F.forEach((dt,vt)=>ct(x,dt,.8,vt*13+1,1)),O.forEach((dt,vt)=>ct(x,dt,.2,vt*7+3,.75)),x.fillStyle="rgba(255,255,255,0.9)";for(let dt of o)R(x,[[at(dt,.3)]]),x.fill();L("#ff0000");let Dt=[];i.lines.forEach((dt,vt)=>{let A=tt(dt.p),S=dt.k==="trail"?.45:Math.min(dt.w/2-.3,.9);if((dt.k==="trail"?[-S,S]:[-S,S,(bt()-.5)*2.4,(bt()-.5)*1.6]).forEach((St,wt)=>{x.strokeStyle=`rgba(255,255,255,${(dt.k==="trail"?.3:.5)*(wt<2?1:.6)})`,x.lineWidth=(wt<2?.45:.32)*p,wt>=2&&(x.setLineDash([(6+bt()*14)*p,(1+bt()*6)*p]),x.lineDashOffset=bt()*50*p),X(x,T(A,St,wt<2?.22:.8,vt*7+wt)),x.stroke(),x.setLineDash([])}),dt.k!=="trail")for(let St=0;St<A.length;St++){if(bt()>.14)continue;let wt=A[Math.max(0,St-1)],mt=A[Math.min(A.length-1,St+1)],Xt=Math.hypot(mt[0]-wt[0],mt[1]-wt[1])||1;if(a(A[St][0],A[St][1])-(a(wt[0],wt[1])+a(mt[0],mt[1]))/2>.05&&bt()<.6)continue;let ne=Math.atan2(mt[1]-wt[1],mt[0]-wt[0]),te=-(mt[1]-wt[1])/Xt,Wt=(mt[0]-wt[0])/Xt,oe=bt()<.6?bt()<.5?-S:S:(bt()-.5)*dt.w*.8;Dt.push([A[St][0]+te*oe,A[St][1]+Wt*oe,.8+bt()*2.8,.4+bt()*.8,ne])}});for(let[dt,vt,A,S,nt]of Dt){x.save(),x.translate(v(dt),g(vt)),x.rotate(-nt);let St=2+Math.floor(bt()*4);for(let wt=0;wt<St;wt++){let mt=(bt()-.5)*A*1.6*p,Xt=(bt()-.5)*S*.9*p,$t=A*(.35+bt()*.5)*p,ne=S*(.6+bt()*.6)*p,te=x.createRadialGradient(mt,Xt,0,mt,Xt,$t);te.addColorStop(0,"rgba(255,255,255,1)"),te.addColorStop(.7,"rgba(255,255,255,0.9)"),te.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=te,x.save(),x.translate(mt,Xt),x.scale(1,ne/$t),x.translate(-mt,-Xt),x.beginPath(),x.arc(mt,Xt,$t,0,7),x.fill(),x.restore()}x.restore()}x.strokeStyle="rgba(255,255,255,0.35)",x.lineWidth=.25*p;for(let dt of o)for(let vt=-dt.b+.6;vt<dt.b-.4;vt+=.7){let A=dt.a-.5;X(x,[[dt.c[0]-dt.u[0]*A-dt.u[1]*vt,dt.c[1]-dt.u[1]*A+dt.u[0]*vt],[dt.c[0]+dt.u[0]*A-dt.u[1]*vt,dt.c[1]+dt.u[1]*A+dt.u[0]*vt]]),x.stroke()}z(4,dt=>{dt.strokeStyle="rgba(255,255,255,0.5)";for(let vt of q)dt.lineWidth=(vt.w+6)*p,X(dt,vt.p),dt.stroke()}),x.strokeStyle="#fff";for(let dt of q)x.lineWidth=(dt.w+.6)*p,X(x,dt.p),x.stroke();x.fillStyle="#fff",R(x,i.water),x.fill("evenodd"),R(x,i.pools),x.fill("evenodd"),L("#0000ff"),U.fillStyle="#fff",U.fillRect(0,0,I,I);{let vt=Math.ceil(I/3),A=ls(vt),S=A.getContext("2d");S.fillStyle="#fff",S.fillRect(0,0,vt,vt),S.scale(1/3,1/3),S.strokeStyle="rgba(40,30,20,0.6)",S.fillStyle="rgba(40,30,20,0.85)",S.lineWidth=2.4*C,S.lineJoin="round",R(S,E.map(nt=>[nt]),w,y),S.stroke(),S.fill(),U.drawImage(A,0,0,I,I)}for(let[dt,vt,A]of Bt){let S=Math.max(2,A*.55*C),nt=U.createRadialGradient(w(dt),y(vt),0,w(dt),y(vt),S);nt.addColorStop(0,"rgba(30,26,16,0.5)"),nt.addColorStop(1,"rgba(30,26,16,0)"),U.fillStyle=nt,U.fillRect(w(dt)-S,y(vt)-S,2*S,2*S)}for(let[dt,vt,A]of xt){let S=Math.max(1.2,A*1.7*C),nt=U.createRadialGradient(w(dt),y(vt),0,w(dt),y(vt),S);nt.addColorStop(0,"rgba(30,22,14,0.6)"),nt.addColorStop(1,"rgba(30,22,14,0)"),U.fillStyle=nt,U.fillRect(w(dt)-S,y(vt)-S,2*S,2*S)}At&&(At.needsUpdate=!0,It.needsUpdate=!0)}k({rings:h,trees:f,blots:u}),At=Wi(m,{repeat:!1,srgb:!1,aniso:4}),It=Wi(P,{repeat:!1,srgb:!1,aniso:4});let K=E=>t[E]?Wi(t[E]):null,Rt={tMask:{value:At},tAO:{value:It},tNoise:{value:n},uHalf:{value:r},tRoad:{value:K("road")},tYard:{value:K("yard")},tGrass:{value:K("grass")},tMeadow:{value:K("meadow")},tRock:{value:K("stone")},uRoad:{value:new xe(14207150)},uYard:{value:new xe(9073760)},uSky:{value:new xe(13157564)},...c},W=zo(new Ke({roughness:.95,color:16777215}),Rt,{head:"uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow, tRock; uniform float uHalf, uWet, uRain, uTime; uniform vec3 uRoad, uYard, uSky; float gWet, gPud;"+Ed,map_fragment:`{
      vec2 muv = vec2((vWorld.x + uHalf) / (2.0 * uHalf), 1.0 - (vWorld.z + uHalf) / (2.0 * uHalf));
      vec3 m = texture2D(tMask, muv).rgb;
      float ao = texture2D(tAO, muv).r;
      vec2 w = vWorld.xz;
      float nL = texture2D(tNoise, w / 83.0).r, nM = texture2D(tNoise, mat2(0.8, 0.6, -0.6, 0.8) * w / 23.0).g, nS = texture2D(tNoise, mat2(0.6, -0.8, 0.8, 0.6) * w / 9.7 + 0.21).b;
      float nXL = texture2D(tNoise, w / 310.0 + 0.13).g;
      vec3 road = noTile(tRoad, w / 3.6, w, 37.0).rgb; road = mix(vec3(dot(road, vec3(0.3, 0.59, 0.11))), road, 0.3) * uRoad * 1.45;
      float damp = smoothstep(0.38, 0.72, texture2D(tNoise, w / 31.0 + 0.5).g * 0.7 + nS * 0.4);
      road = mix(road, road * vec3(0.55, 0.47, 0.4), damp);
      road *= 0.88 + 0.24 * noTile(tRoad, w / 1.3 + 0.5, w * 1.7, 19.0).r;
      float hoof = smoothstep(0.78, 0.86, texture2D(tNoise, w * 1.9).r) * smoothstep(0.4, 0.7, nM);
      road *= 1.0 - hoof * 0.35;
      float straw = smoothstep(0.83, 0.9, texture2D(tNoise, vec2(w.x * 3.1 + w.y * 0.7, w.y * 0.35 - w.x * 0.2)).b) * (1.0 - damp);
      road = mix(road, vec3(0.62, 0.5, 0.3), straw * 0.55);
      vec3 yard = noTile(tYard, w / 2.9, w, 43.0).rgb * uYard * 1.3;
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
      // Stone where the ground is steep: the cliffs.
      float steep = smoothstep(0.75, 0.55, vWorldN.y);
      vec3 an = abs(vWorldN);
      vec3 rock = (texture2D(tRock, vec2(w.y, vWorld.y * 1.6) / 7.0).rgb * an.x + texture2D(tRock, vec2(w.x, vWorld.y * 1.6) / 7.0).rgb * an.z + texture2D(tRock, w / 7.0).rgb * an.y) / (an.x + an.y + an.z);
      float band = sin(vWorld.y * 0.55 + nM * 4.0 + nL * 2.0) * 0.5 + 0.5;
      rock *= mix(vec3(0.62, 0.6, 0.58), vec3(0.84, 0.76, 0.64), band) * (0.7 + 0.5 * nM) * mix(1.0, 0.6, smoothstep(-20.0, -140.0, vWorld.y));
      rock = mix(rock, vec3(0.16, 0.2, 0.09) * (0.7 + 0.6 * nS), smoothstep(0.35, 0.75, vWorldN.y) * smoothstep(0.4, 0.7, nM) * 0.8);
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
    }`},"ground"),N=l?4:2.5,et=Math.round(2*r/N),Mt=new Nn(2*r,2*r,et,et);Mt.rotateX(-Math.PI/2);let Pt=Mt.attributes.position;for(let E=0;E<Pt.count;E++)Pt.setY(E,a(Pt.getX(E),-Pt.getZ(E)));Mt.computeVertexNormals(),Mt.computeBoundingSphere(),Mt.computeBoundingBox();let lt=new Ne(Mt,W);lt.receiveShadow=!0;let _t=null;if(q.length||i.water.length||i.pools.length){let E=new ml,Bt=[1,1,1];for(let bt of q){let Dt=tt(bt.p,3),dt=bt.w*.45,vt=Dt.map(([S,nt])=>a(S,nt)),A=vt.map((S,nt)=>{let St=1e9;for(let wt=Math.max(0,nt-4);wt<=Math.min(vt.length-1,nt+4);wt++)St=Math.min(St,vt[wt]);return St+.35});for(let S=0;S<Dt.length-1;S++){let[nt,St]=Dt[S],[wt,mt]=Dt[S+1],Xt=Math.hypot(wt-nt,mt-St)||1,$t=-(mt-St)/Xt,ne=(wt-nt)/Xt;if(vt[S]<-40||vt[S+1]<-40)continue;let te=dt*(.85+.3*Qt(S+nt)),Wt=dt*(.85+.3*Qt(S+1+wt)),oe=A[S],_e=A[S+1];E.quad(Yt(nt-$t*te,St-ne*te,oe),Yt(nt+$t*te,St+ne*te,oe),Yt(wt+$t*Wt,mt+ne*Wt,_e),Yt(wt-$t*Wt,mt-ne*Wt,_e),[0,1,0],[0,0],[1,0],[1,1],[0,1],Bt);for(let ve=0;ve<6;ve++){let ae=ve/6*Math.PI*2,De=(ve+1)/6*Math.PI*2;E.tri(Yt(wt,mt,_e),Yt(wt+Math.cos(ae)*Wt,mt+Math.sin(ae)*Wt,_e),Yt(wt+Math.cos(De)*Wt,mt+Math.sin(De)*Wt,_e),[0,1,0],[0,0],[0,0],[0,0],Bt)}}}for(let bt of[...i.water,...i.pools]){let Dt=1e9;for(let[nt,St]of bt[0]){let wt=a(nt,St);wt>-40&&(Dt=Math.min(Dt,wt))}if(Dt>1e8)continue;let dt=new fi(bt[0].map(([nt,St])=>new Gt(nt,St))),vt=new os(dt),A=vt.getAttribute("position"),S=vt.getIndex();for(let nt=0;nt<S.count;nt+=3){let St=[0,1,2].map(wt=>{let mt=S.getX(nt+wt);return Yt(A.getX(mt),A.getY(mt),Dt-.15)});E.tri(St[0],St[1],St[2],[0,1,0],[0,0],[0,0],[0,0],Bt)}}let xt=zo(new Ke({color:1844768,roughness:.04,metalness:0,envMapIntensity:1.7}),c,{head:"uniform float uTime, uRain;",normal_fragment_maps:"{ vec2 w = vWorld.xz; vec2 rip = vec2(sin(w.x * 1.7 + w.y * 0.6 + uTime * 1.9) + sin(w.x * 4.1 - uTime * 2.7), cos(w.y * 1.9 - w.x * 0.4 + uTime * 1.6) + cos(w.y * 4.7 + uTime * 3.1)) * (0.03 + uRain * 0.06); normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz); }"},"water");_t=new Ne(E.geometry(),xt),_t.receiveShadow=!0}return{mesh:lt,water:_t,repaint:k,material:W}}var eu="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",gl=class{constructor(t,{samples:e=4,rays:n=!0}={}){this.renderer=t,this.rays=n,this.target=new un(4,4,{type:Fn,samples:e,depthBuffer:!0}),this.small=[0,1].map(()=>new un(4,4,{type:Fn,depthBuffer:!1})),this.quad=new Ne(new Nn(2,2)),this.quad.frustumCulled=!1,this.flat=new Es,this.flat.add(this.quad),this.cam=new Hi(-1,1,1,-1,0,1),this.sunUV=new Gt(.2,1.4),this.bright=new sn({uniforms:{tScene:{value:null}},vertexShader:eu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.3, 1.2, l) * (0.35 + 0.65 * vUv.y) + c * smoothstep(1.6, 4.0, l), 1.0); }`}),this.smear=new sn({uniforms:{tSrc:{value:null},uSun:{value:this.sunUV},uAspect:{value:1}},vertexShader:eu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = (uSun - vUv); float L = length(d * vec2(uAspect, 1.0)); d *= min(1.0, 0.55 / max(L, 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 24; i++) { s += texture2D(tSrc, p).rgb * w; tot += w; w *= 0.93; p += d / 24.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`}),this.final=new sn({uniforms:{tScene:{value:null},tRays:{value:null},uRays:{value:n?1:0},uSun:{value:this.sunUV},uAspect:{value:1},uExposure:{value:1.45},uTop:{value:1},uGrain:{value:.012},uHaze:{value:new xe(1,.78,.5)},uRaysK:{value:1},uRain:{value:0},uTime:{value:0},uNight:{value:0},uDim:{value:0},tBright:{value:null},uPx:{value:new Gt(1,1)}},vertexShader:eu,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene, tRays, tBright; uniform float uRays, uAspect, uExposure, uTop, uGrain, uRaysK, uRain, uTime, uNight, uDim; uniform vec2 uSun, uPx; uniform vec3 uHaze; varying vec2 vUv;
        vec3 aces(vec3 v){ v *= 0.6; return clamp((v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14), 0.0, 1.0); }
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
        void main(){
          vec3 c = texture2D(tScene, vUv).rgb * uExposure;
          vec2 d = (vUv - uSun) * vec2(uAspect, 1.0);
          float toward = exp(-length(d) * 1.1);
          // Warm air between us and the far ground, thickest toward the sun.
          vec3 haze = uHaze;
          c += haze * (0.015 + 0.16 * toward) * smoothstep(0.2, 1.0, vUv.y) * uTop;
          // The side of the frame toward the sun glows, as a lens does looking into low light.
          vec2 sd = normalize((uSun - 0.5) * vec2(uAspect, 1.0) + 1e-4);
          float side = clamp(dot((vUv - 0.5) * vec2(uAspect, 1.0), sd) * 1.4 + 0.15, 0.0, 1.0);
          // Shafts: the glow broken into rays fanning from the sun, through the haze.
          float ang = atan(d.y, d.x);
          float streak = 0.55 + 0.45 * sin(ang * 61.0 + sin(ang * 17.0) * 2.3) * sin(ang * 23.0 + 1.7);
          c += haze * side * side * 0.34 * uTop * uRaysK * mix(1.0, streak * 1.5, 0.7);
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
          c = pow(c, vec3(1.08)) * mix(vec3(0.86, 0.96, 1.1), warm, smoothstep(0.12, 0.55, l)) + vec3(0.012, 0.012, 0.01) * (1.0 - l);
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.45);
          // Lens: corners fall away, fine grain.
          vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0) / max(uAspect, 1.0);
          c *= mix(0.42, 1.0, smoothstep(0.85, 0.2, length(q)));
          c += (h(vUv * 911.7) - 0.5) * uGrain;
          c = mix(c, c * 0.55, uDim);
          gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
        }`})}setSize(t,e){this.target.setSize(t,e);for(let n of this.small)n.setSize(Math.max(4,Math.round(t/4)),Math.max(4,Math.round(e/4)));this.final.uniforms.uAspect.value=this.smear.uniforms.uAspect.value=t/e,this.final.uniforms.uPx.value.set(4/t,4/e)}aim(t,e){let n=t.position.clone().addScaledVector(e,5e3).project(t),s=t.getWorldDirection(new it).dot(e)<-.2;this.sunUV.set(n.x*.5+.5,n.y*.5+.5),(s||!isFinite(n.x))&&this.sunUV.set(.5,3),this.final.uniforms.uTop.value=Yf.clamp((t.getWorldDirection(new it).y+.98)*6,0,1)}mood({exposure:t,haze:e,rays:n,rain:s,night:r}){let o=this.final.uniforms;o.uExposure.value=t,o.uHaze.value.copy(e),o.uRaysK.value=n,o.uRain.value=s,o.uNight.value=r}render(t,e,n=0){let s=this.renderer;this.final.uniforms.uTime.value=n,s.setRenderTarget(this.target),s.render(t,e),this.quad.material=this.bright,this.bright.uniforms.tScene.value=this.target.texture,s.setRenderTarget(this.small[0]),s.render(this.flat,this.cam),this.rays&&(this.quad.material=this.smear,this.smear.uniforms.tSrc.value=this.small[0].texture,s.setRenderTarget(this.small[1]),s.render(this.flat,this.cam)),this.quad.material=this.final,this.final.uniforms.tScene.value=this.target.texture,this.final.uniforms.tRays.value=this.small[1].texture,this.final.uniforms.tBright.value=this.small[0].texture,s.setRenderTarget(null),s.render(this.flat,this.cam)}dispose(){this.target.dispose();for(let t of this.small)t.dispose();this.quad.geometry.dispose();for(let t of[this.bright,this.smear,this.final])t.dispose()}};var y_=12,__=32,Rd=new TextDecoder,M_=0,b_=1,Ad=2,S_=5,xl=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,w_(s,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?y_:__)?Rd.decode(this.buf.subarray(e,t)):E_(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd(),s=this.buf,r=this.pos;for(;r<n;){let o=s[r];if(o<128){t.push(o),r++;continue}let a=s[r+1];if(a<128){t.push(o&127|a<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Ad?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===M_)for(;this.buf[this.pos++]>127;);else if(e===Ad)this.pos=this.readVarint()+this.pos;else if(e===S_)this.pos+=4;else if(e===b_)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function w_(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return Kr(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function Kr(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function E_(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){let o=i[s+1]^128,a=i[s+2]^128;if(r>=194&&r<224&&o<64&&s+1<e)r=(r&31)<<6|o,s++;else if((r&240)===224&&o<64&&a<64&&s+2<e&&(r=(r&15)<<12|o<<6|a)>=2048&&(r<55296||r>57343))s+=2;else return Rd.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}function Ci(i,t){this.x=i,this.y=t}Ci.prototype={clone(){return new Ci(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Ci};Ci.convert=function(i){if(i instanceof Ci)return i;if(Array.isArray(i))return new Ci(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Ci(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var vl=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Ci(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Ci(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let f=t.readVarint();if(n=f&7,s=f>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(u){return[(u.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(u.y+o)*2/s)*Math.PI))-90]}function c(u){return u.map(l)}let h;if(this.type===1){let u=[];for(let p of a)u.push(p[0]);let d=c(u);h=u.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let u=a.map(c);h=u.length===1?{type:"LineString",coordinates:u[0]}:{type:"MultiLineString",coordinates:u}}else if(this.type===3){let u=T_(a),d=[];for(let p of u)d.push(p.map(c));h=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let f={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(f.id=this.id),f}};vl.types=["Unknown","Point","LineString","Polygon"];function T_(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=A_(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function A_(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var nu=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(R_(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new vl(this._pbf,e,this.extent,this._keys,this._values)}};function R_(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var yl=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new nu(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var C_="https://tiles.openfreemap.org/planet",Pd="\xA9 OpenStreetMap contributors \xB7 OpenMapTiles \xB7 OpenFreeMap",_l=14,jr=6371e3,pi=Math.PI/180,iu=["building","transportation","water","waterway","landcover","landuse","park"],Cd=i=>(i+180)/360*2**_l,Id=i=>(1-Math.log(Math.tan(i*pi)+1/Math.cos(i*pi))/Math.PI)/2*2**_l;function I_(i,t,e){let n=e/jr/pi,s=e/(jr*Math.cos(t*pi))/pi,r=Math.floor(Cd(i-s)),o=Math.floor(Cd(i+s)),a=Math.floor(Id(t+n)),l=Math.floor(Id(t-n)),c=[];for(let h=r;h<=o;h++)for(let f=a;f<=l;f++)c.push({z:_l,x:h,y:f});return c}function P_(i,t,e){let n=i;for(let[s,r,o]of[[0,t,!1],[0,e,!0],[1,t,!1],[1,e,!0]]){let a=[],l=c=>o?c[s]<=r:c[s]>=r;for(let c=0;c<n.length;c++){let h=n[c],f=n[(c+1)%n.length],u=l(h),d=l(f);if(u&&a.push(h),u!==d){let p=(r-h[s])/(f[s]-h[s]);a.push([h[0]+(f[0]-h[0])*p,h[1]+(f[1]-h[1])*p])}}if(n=a,n.length<3)return[]}return n}function Ml(i,t,e,n,s){let r=[],o=null;for(let a=0;a<i.length-1;a++){let l=i[a],c=i[a+1],h=c[0]-l[0],f=c[1]-l[1],u=0,d=1,p=!0;for(let[m,b]of[[-h,l[0]-t],[h,n-l[0]],[-f,l[1]-e],[f,s-l[1]]])if(m===0)b<0&&(p=!1);else{let M=b/m;m<0?M>d?p=!1:M>u&&(u=M):M<u?p=!1:M<d&&(d=M)}if(!p||u>=d){o=null;continue}let v=[l[0]+h*u,l[1]+f*u],g=[l[0]+h*d,l[1]+f*d];o&&u===0?o.push(g):(o=[v,g],r.push(o)),d<1&&(o=null)}return r}var D_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2};function L_(i,{x:t,y:e},n,s=[0,0]){let r=new yl(new xl(new Uint8Array(i))),o=jr*pi*Math.cos(n.lat*pi),a=jr*pi,l=2**_l,c={};for(let h of iu){let f=r.layers[h],u=c[h]=[];if(!f)continue;let d=f.extent,p=([v,g])=>{let m=(t+v/d)/l*360-180,b=Math.atan(Math.sinh(Math.PI*(1-2*(e+g/d)/l)))/pi;return[(m-n.lng)*o-s[0],(b-n.lat)*a-s[1]]};for(let v=0;v<f.length;v++){let g=f.feature(v),m=g.loadGeometry().map(b=>b.map(M=>[M.x,M.y]));if(g.type===2)for(let b of m)for(let M of Ml(b,0,0,d,d))u.push({line:M.map(p),props:g.properties});else if(g.type===3){let b=0,M=null;for(let x of m){x.length>1&&x[0][0]===x[x.length-1][0]&&x[0][1]===x[x.length-1][1]&&x.pop();let I=D_(x);b||(b=Math.sign(I));let C=P_(x,0,d).map(p);Math.sign(I)===b?(M=C.length?[C]:null,M&&u.push({poly:M,props:g.properties})):M&&C.length&&M.push(C)}}}}return c}async function su(i,t,e=fetch,n=[0,0]){let s={lat:i.lat+n[1]/jr/pi,lng:i.lng+n[0]/(jr*Math.cos(i.lat*pi))/pi},o=(await(await e(C_)).json()).tiles[0],a=I_(s.lng,s.lat,t),l=await Promise.all(a.map(async h=>{let f=await e(o.replace("{z}",h.z).replace("{x}",h.x).replace("{y}",h.y));if(f.status===204||f.status===404)return null;if(!f.ok)throw new Error(`map data: ${f.status}`);return L_(await f.arrayBuffer(),h,i,n)})),c=Object.fromEntries(iu.map(h=>[h,[]]));for(let h of l)if(h)for(let f of iu)c[f].push(...h[f]);return c}var cn=(i,t=2)=>Math.round(i*10**t)/10**t,U_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},Ho=i=>{let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i)r<t&&(t=r),r>n&&(n=r),o<e&&(e=o),o>s&&(s=o);return[t,e,n,s]};function N_(i){let t=[];for(let e=0;e<i.length;e++){let n=t.length?t[t.length-1]:i[(e+i.length-1)%i.length],s=i[e],r=i[(e+1)%i.length];Math.hypot(s[0]-n[0],s[1]-n[1])<.12||Cn(s[0],s[1],n[0],n[1],r[0],r[1])<.12&&(s[0]-n[0])*(r[0]-s[0])+(s[1]-n[1])*(r[1]-s[1])>0||t.push(s)}return t}var F_={motorway:["main",16],trunk:["main",14],primary:["main",13],secondary:["main",10],tertiary:["main",8.5],minor:["road",6.5],busway:["road",6.5],raceway:["road",6.5],service:["road",3.8],track:["trail",2.6],path:["trail",1.7]};function ru(i,t=400,{canopy:e=null}={}){let n=$e(7),s=(y,R=0)=>y[2]>-t-R&&y[0]<t+R&&y[3]>-t-R&&y[1]<t+R,r=y=>y.map(([R,X])=>[cn(R),cn(X)]),o=[];for(let y of i.transportation){if(!y.line||y.props.brunnel==="tunnel")continue;let R=F_[y.props.class];if(!R)continue;let[X,z]=R;y.props.class==="path"&&y.props.subclass==="pedestrian"&&(z=3),y.props.class==="path"&&y.props.subclass==="cycleway"&&(z=2.2);for(let L of Ml(y.line,-t,-t,t,t)){let F=0;for(let O=1;O<L.length;O++)F+=Math.hypot(L[O][0]-L[O-1][0],L[O][1]-L[O-1][1]);F>4&&o.push({k:X,w:z,p:r(L)})}}let a=[],l=[],c=[];for(let y of i.water)!y.poly||y.props.brunnel==="tunnel"||!s(Ho(y.poly[0]))||(y.props.class==="swimming_pool"?l:a).push(y.poly.map(r));for(let y of i.waterway)if(!(!y.line||y.props.brunnel==="tunnel"))for(let R of Ml(y.line,-t,-t,t,t))c.push({w:y.props.class==="river"?6.4:4.4,p:r(R)});let h=[];for(let y of i.building){if(!y.poly||y.props.hide_3d)continue;let R=N_(y.poly[0]),X=Math.abs(U_(R));if(R.length<3||X<6)continue;let z=Ho(R);if(!s([(z[0]+z[2])/2,(z[1]+z[3])/2,(z[0]+z[2])/2,(z[1]+z[3])/2]))continue;let L=+y.props.render_height;h.push({ring:R,A:X,b:z,h:L&&L!==5?L:0})}let f=h.map((y,R)=>R),u=y=>{for(;f[y]!==y;)f[y]=f[f[y]],y=f[y];return y};{let R=new Map;h.forEach((z,L)=>{for(let F=Math.floor((z.b[0]-1)/40);F<=Math.floor((z.b[2]+1)/40);F++)for(let O=Math.floor((z.b[1]-1)/40);O<=Math.floor((z.b[3]+1)/40);O++){let q=F*100003+O;R.has(q)||R.set(q,[]),R.get(q).push(L)}});let X=(z,L)=>{if(z.b[0]>L.b[2]+.45||L.b[0]>z.b[2]+.45||z.b[1]>L.b[3]+.45||L.b[1]>z.b[3]+.45)return!1;for(let[F,O]of[[z.ring,L.ring],[L.ring,z.ring]])for(let[q,T]of F)for(let tt=0;tt<O.length;tt++){let ct=O[tt],at=O[(tt+1)%O.length];if(Cn(q,T,ct[0],ct[1],at[0],at[1])<.45)return!0}return!1};for(let z of R.values())for(let L=0;L<z.length;L++)for(let F=L+1;F<z.length;F++){let O=u(z[L]),q=u(z[F]);O!==q&&X(h[z[L]],h[z[F]])&&(f[Math.max(O,q)]=Math.min(O,q))}}let d=new Map;h.forEach((y,R)=>{let X=u(R);d.has(X)||d.set(X,[]),d.get(X).push(y)});let p=[],v=[],g=[],m=0;for(let y of d.values()){let R=y.map(at=>at.h).filter(Boolean).sort((at,At)=>at-At),X=y.reduce((at,At)=>at+At.A,0),z=y.every(at=>at.A<28),L=X>900||R.length&&R[R.length>>1]>13,F=Math.max(2.4,R.length?R[R.length>>1]:z?2.6:L?9.5:6.4+n()*1.6),O=n(),q=L?null:as(y.flatMap(at=>at.ring),X),T=!!q&&q.fill>.72&&q.b<9,tt=0,ct=0;T&&(tt=Math.min(4.2,Math.max(1.2,q.b*.62)),ct=Math.max(2.2,F-tt*.55)),y.forEach((at,At)=>{let It=T||L?null:as(at.ring,at.A),k=!!It&&It.fill>.7&&It.b<9,K=T?ct:F,Rt=m*64+At%64;if(T){let N=1e9,et=-1e9;for(let[Mt,Pt]of at.ring){let lt=(Mt-q.c[0])*q.u[0]+(Pt-q.c[1])*q.u[1];lt<N&&(N=lt),lt>et&&(et=lt)}if(N=Math.max(-q.a,N),et=Math.min(q.a,et),et-N>1){let Mt=(N+et)/2;K=ct+(n()-.5)*1.1;let Pt=n()<.8?O:n();v.push({c:[cn(q.c[0]+q.u[0]*Mt),cn(q.c[1]+q.u[1]*Mt)],u:q.u,a:cn((et-N)/2),b:q.b,h:cn(K),r:cn(tt*(.9+n()*.25)),t:cn(Pt,3),g:Rt,row:1})}}if(k){let N=Math.min(4.2,Math.max(1,It.b*.62));K=Math.max(2.2,F-N*.55),v.push({c:It.c,u:It.u,a:It.a,b:It.b,h:cn(K),r:cn(N),t:cn(O,3),g:Rt})}let W=r([...at.ring,at.ring[0]]);p.push({p:W,h:cn(K),t:cn((O+n()*.25)%1,3),s:z?1:0,g:Rt}),!T&&!k&&g.push({p:W,h:cn(K),t:cn(O,3),g:m})}),m++}let b=[],M=[];for(let y of i.landcover)!y.poly||!s(Ho(y.poly[0]))||(y.props.class==="wood"?b.push(y.poly.map(r)):y.props.class==="grass"&&M.push({k:"lawn",p:y.poly.map(r)}));for(let y of i.landuse){if(!y.poly||!s(Ho(y.poly[0])))continue;let R=y.props.class==="pitch"||y.props.class==="stadium"?"pitch":y.props.class==="playground"?"play":y.props.class==="cemetery"?"lawn":null;R&&M.push({k:R,p:y.poly.map(r)})}for(let y of i.park)y.poly&&s(Ho(y.poly[0]))&&M.push({k:"lawn",p:y.poly.map(r)});let x=new Bn(t),I=new Bn(t),C=new Bn(t);for(let y of o)x.stroke(y.p,y.w/2+(y.k==="trail"?.6:2));for(let y of p)x.fill([y.p]),x.stroke(y.p,3.2),C.stroke(y.p,18);for(let y of a)x.fill(y),x.stroke(y[0],.8,!0);for(let y of c)x.stroke(y.p,y.w/2+.8);for(let y of l)x.fill(y);for(let y of M)y.k!=="lawn"&&x.fill(y.p);for(let y of b)I.fill(y);let P=[],U=6.5,w=Math.floor(2*t/U);for(let y=0;y<w;y++)for(let R=0;R<w;R++){let X=-t+(y+.5+(n()-.5)*.9)*U,z=-t+(R+.5+(n()-.5)*.9)*U,L=n(),F=n();if(x.at(X,z))continue;let O=I.at(X,z);e?e(X,z)&&L<.9&&P.push([cn(X,1),cn(z,1),cn((O?5.5:4.5)+F*4.5,1),O?0:1]):O?L<.86&&P.push([cn(X,1),cn(z,1),cn(5.5+F*4.5,1),0]):L<(C.at(X,z)?.17:.06)&&P.push([cn(X,1),cn(z,1),cn(4+F*3.5,1),1])}return{half:t,walls:p,roofs:v,flats:g,lines:o,water:a,waterLines:c,pools:l,wood:b,lawns:M,trees:P}}var B_="https://nominatim.openstreetmap.org/search",Ud="Search \xA9 OpenStreetMap contributors (Nominatim)",O_="https://s3.amazonaws.com/elevation-tiles-prod/terrarium",Dd=6371e3,Vo=Math.PI/180;function k_(i){let t=String(i).trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(!t)return null;let e=+t[1],n=+t[2];return Math.abs(e)<=85&&Math.abs(n)<=180?{lat:e,lng:n,name:`${e.toFixed(4)}, ${n.toFixed(4)}`}:null}var Ld=0;async function Nd(i,t=fetch){let e=k_(i);if(e)return e;let n=Ld+1100-Date.now();n>0&&await new Promise(l=>setTimeout(l,n)),Ld=Date.now();let s=`${B_}?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,r=await t(s,{headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`search: ${r.status}`);let o=await r.json();if(!o.length)return null;let a=o.find(l=>l.category==="place")||o.find(l=>l.category!=="boundary")||o[0];return{lat:+a.lat,lng:+a.lon,name:z_(a.display_name||i)}}var z_=i=>i.split(",").slice(0,3).map(t=>t.trim()).join(", ");async function Fd(i,t,e=fetch,n=8){let o=Dd*Vo*Math.cos(i.lat*Vo),a=Dd*Vo,l=F=>(F+180)/360*8388608,c=F=>(1-Math.log(Math.tan(F*Vo)+1/Math.cos(F*Vo))/Math.PI)/2*8388608,h=l(i.lng-t/o),f=l(i.lng+t/o),u=c(i.lat+t/a),d=c(i.lat-t/a),p=Math.floor(h/256),v=Math.floor(f/256),g=Math.floor(u/256),m=Math.floor(d/256),b=(v-p+1)*256,M=(m-g+1)*256,I=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(b,M):Object.assign(document.createElement("canvas"),{width:b,height:M})).getContext("2d",{willReadFrequently:!0}),C=[];for(let F=p;F<=v;F++)for(let O=g;O<=m;O++)C.push((async()=>{let q=await e(`${O_}/15/${F}/${O}.png`,{mode:"cors"});if(!q.ok)throw new Error(`heights: ${q.status}`);let T=await createImageBitmap(await q.blob());I.drawImage(T,(F-p)*256,(O-g)*256)})());try{await Promise.all(C)}catch{return null}let P;try{P=I.getImageData(0,0,b,M).data}catch{return null}let U=(F,O)=>{let q=(Math.min(M-1,Math.max(0,O))*b+Math.min(b-1,Math.max(0,F)))*4;return P[q]*256+P[q+1]+P[q+2]/256-32768},w=Math.floor(2*t/n)+1,y=new Array(w*w);for(let F=0;F<w;F++)for(let O=0;O<w;O++){let q=-t+O*n,T=-t+F*n,tt=l(i.lng+q/o)-p*256,ct=c(i.lat+T/a)-g*256,at=Math.floor(tt),At=Math.floor(ct),It=tt-at,k=ct-At;y[F*w+O]=(U(at,At)*(1-It)+U(at+1,At)*It)*(1-k)+(U(at,At+1)*(1-It)+U(at+1,At+1)*It)*k}let R=y.filter(F=>F>-100);if(!R.length)return null;let X=Math.min(...R);for(let F=0;F<y.length;F++)y[F]<X&&(y[F]=X);let z=X,L=.1;return{n:w,step:n,min:Math.round(z*10)/10,q:L,d:y.map(F=>Math.round((F-z)/L))}}var hu=400,H_=230,uu=i=>i!=="waste",Wo={high:{ground:4096,shadow:4096,ratio:2,bloom:!0,trees:"near",rays:!0},mid:{ground:2048,shadow:2048,ratio:1.5,bloom:!0,trees:1,rays:!0},low:{ground:2048,shadow:2048,ratio:1.25,bloom:!1,trees:1,rays:!1}},V_=[{dist:150,pitch:62,ahead:16},{dist:330,pitch:52,ahead:40}],fu=38,El=i=>{try{window.webkit.messageHandlers.layr.postMessage(i)}catch{(window.__said||=[]).push(i)}},Go=i=>i*Math.PI/180,Is=(i,t=1)=>new xe(i).multiplyScalar(t),gn,Pi,wl,$n,gi,Qs,bl,Cs=null,Pn=null,mn=null,du=[0,0],pu=!1,mu=!1,js=null,Bd="",tr=0,gu=!1,ze={x:0,y:0,h:0,dist:150,pitch:62,ahead:16,top:0,set:!1},Zn={pins:new Map,rings:new Map,lines:new Map},Qr=new Map,xi,mi,Ii;function Vd(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,bl.ratio);if(gn.setPixelRatio(e),gn.setSize(i,t),Pi&&(Pi.setPixelRatio(e),Pi.setSize(i,t)),Cs){let n=gn.getDrawingBufferSize(new Gt);Cs.setSize(n.x,n.y)}gi.aspect=i/t,gi.updateProjectionMatrix(),tr=performance.now()+500}function xu(i){Qs=i,bl=Wo[i],Pi=null,Cs&&(Cs.dispose(),Cs=null),Pn&&uu(Pn.theme)?Cs=new gl(gn,{samples:i==="low"?0:2,rays:bl.rays}):bl.bloom&&(Pi=new ul(gn,new un(4,4,{type:Fn,samples:4})),Pi.addPass(new fl($n,gi)),wl=new Gr(new Gt(256,256),mn?mn.theme.bloom:.5,.7,.9),Pi.addPass(wl),Pi.addPass(new dl),Pi.addPass(new Vr({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.9, 0.3, length(d * vec2(0.9, 1.0)));
          c.rgb *= mix(0.8, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.02; gl_FragColor = c; }`}))),Vd(),El({t:"tier",tier:i})}function G_(){gn||(gn=new za({canvas:document.getElementById("world"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__keep}),gn.info.autoReset=!1,gn.shadowMap.enabled=!0,gn.shadowMap.type=Ch,gn.shadowMap.autoUpdate=!1,gn.toneMapping=Or,$n=new Es,gi=new Vn(fu,1,2,6e3),xi=new rn,$n.add(xi),gn.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),Gd("The graphics were taken away.")}),addEventListener("resize",Vd),requestAnimationFrame(Zd))}function Gd(i){mu||(mu=!0,El({t:"failed",why:String(i)}))}var W_=["ash","mud","cracked","asphalt","stained","rust"],Od=null,kd=null,Wd=!1;function X_(){let i={};return Promise.all(W_.map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{i[t]=n,e()},n.onerror=()=>e(),n.src=`${t}.jpg`}))).then(()=>i)}function q_(i,t){let n=Math.PI/180,s={lat:i.lat+t[1]/6371e3/n,lng:i.lng+t[0]/(6371e3*Math.cos(i.lat*n))/n};return Fd(s,hu).catch(()=>null)}async function ou(i){pu=!0;let t=performance.now();try{let e=Pn.scene;if(!e){let[o,a]=await Promise.all([su(Pn.origin,hu,fetch,i),uu(Pn.theme)?q_(Pn.origin,i):null]);e=ru(o,hu),a&&(e.height=a)}let n=uu(Pn.theme);n?kd||=await wd():Od||=await X_();let s=performance.now(),r=null;for(let o of Object.keys(Wo).slice(Object.keys(Wo).indexOf(Qs)))try{let a=Wo[o];if(n){let l=Td(e,{art:kd,tier:"phone",groundSize:a.ground,shadowSize:a.shadow,sunAzimuth:235,centre:[0,0]});r={root:l.root,fog:l.fog,town:l,theme:{fog:di.fog,exposure:1,bloom:0}}}else r=ud(e,"apocalypse",{groundSize:a.ground,shadowSize:a.shadow,treeDetail:a.trees,chunk:130,art:Od});o!==Qs&&xu(o);break}catch(a){if(o==="low")throw a}if(mn&&($n.remove(mn.root),Bo(mn.root)),mn=r,du=i,mn.root.position.set(i[0],0,-i[1]),$n.add(mn.root),$n.fog=mn.fog,$n.background=new xe(mn.theme.fog),gn.toneMappingExposure=mn.theme.exposure,gn.toneMapping=n?hi:Or,n){let o=new Ur(gn);$n.environment&&$n.environment.dispose(),$n.environment=o.fromEquirectangular(mn.town.sky).texture,$n.environmentIntensity=di.envPower,o.dispose(),mn.town.trees.bake(gn)}else $n.environment=null;wl&&(wl.strength=mn.theme.bloom),gn.shadowMap.needsUpdate=!0,tr=performance.now()+1500,El({t:"ready",fetch:Math.round(s-t),build:Math.round(performance.now()-s),houses:e.walls.length,trees:e.trees.length,tier:Qs,credit:`${Pd} \xB7 Heights: Mapzen / USGS${Wd?` \xB7 ${Ud}`:""}`})}catch(e){mn||Gd(e&&e.message?e.message:e)}pu=!1}function Xd(){let i=document.createElement("canvas");i.width=4,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,128,0,0);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.12,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,4,128);let n=new Yn(i);return n.colorSpace=an,n}var qd;function Yd(i,t,e,n,s=1){let r=[],o=[],a=[],l=n?i.length:i.length-1;for(let h=0;h<l;h++){let f=i[h],u=i[(h+1)%i.length],d=r.length/3;r.push(f[0],0,-f[1],u[0],0,-u[1],u[0],t,-u[1],f[0],t,-f[1]),o.push(0,0,1,0,1,1,0,1),a.push(d,d+1,d+2,d,d+2,d+3)}let c=new We;return c.setAttribute("position",new Ee(r,3)),c.setAttribute("uv",new Ee(o,2)),c.setIndex(a),new Ne(c,new Mn({map:qd||=Xd(),color:Is(e,1.6*s),transparent:!0,blending:Ms,side:Qe,depthWrite:!1,toneMapped:!1,fog:!1}))}function Sl(i,t,e,n,s=1){let r=[],o=[],a=n?i.length:i.length-1;for(let h=0;h<a;h++){let f=i[h],u=i[(h+1)%i.length],d=Math.hypot(u[0]-f[0],u[1]-f[1])||1,p=-(u[1]-f[1])/d*t/2,v=(u[0]-f[0])/d*t/2,g=r.length/3;r.push(f[0]-p,0,-(f[1]-v),f[0]+p,0,-(f[1]+v),u[0]+p,0,-(u[1]+v),u[0]-p,0,-(u[1]-v)),o.push(g,g+1,g+2,g,g+2,g+3)}let l=new We;l.setAttribute("position",new Ee(r,3)),l.setIndex(o);let c=new Ne(l,new Mn({color:Is(e,1.5),transparent:!0,opacity:s,side:Qe,depthWrite:!1,toneMapped:!1}));return c.position.y=.3,c}function Y_(){Ii&&(xi.remove(Ii),Bo(Ii)),Ii=new rn;let i=Pn.field;if(i&&i.boundary&&i.boundary.length>2){(i.lands||[]).forEach((e,n)=>{let s=new fi(e.map(([a,l])=>new Gt(a,l))),r=new os(s);r.rotateX(-Math.PI/2);let o=new Ne(r,new Mn({color:Is(i.colors[n]??16777215,.7),transparent:!0,opacity:.045,depthWrite:!1}));o.position.y=.14,Ii.add(o,Sl(e,.45,i.colors[n]??16777215,!0,.4))});let t=Sl(i.boundary,4,i.edge??15779434,!0);Ii.userData.wide=t,Ii.add(Yd(i.boundary,9,i.edge??15779434,!0),Sl(i.boundary,.7,i.edge??15779434,!0),t)}xi.add(Ii)}function $_(){let i=new rn,t=new fi;t.moveTo(0,1.25),t.lineTo(.85,-.9),t.lineTo(0,-.42),t.lineTo(-.85,-.9),t.closePath();let e=new Ne(new Ka(t,{depth:.28,bevelEnabled:!1}),new Mn({color:16777215,toneMapped:!1,transparent:!0}));e.rotation.x=-Math.PI/2,e.position.y=1.4;let n=new Ne(new $s(2.05,2.3,64),new Mn({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:Qe}));n.rotation.x=-Math.PI/2,n.position.y=.35;let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,0.55)"),o.addColorStop(.5,"rgba(255,255,255,0.16)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new Ne(new Co(5,48),new Mn({map:new Yn(s),transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ms}));return a.rotation.x=-Math.PI/2,a.position.y=.3,i.add(a,n,e),i.userData={arrow:e,halo:n,pool:a},i.visible=!1,i}function Z_(i,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),s="#"+new xe(i).getHexString();if(t==="ping"){let o=n.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,s),o.addColorStop(.25,s),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,96,96)}else n.translate(48,48),n.rotate(Math.PI/4),n.fillStyle="rgba(10,9,8,0.85)",n.fillRect(-30,-30,60,60),n.strokeStyle=s,n.lineWidth=5,n.strokeRect(-30,-30,60,60),n.fillStyle=s,n.fillRect(-9,-9,18,18);let r=new Yn(e);return r.colorSpace=an,r}function J_(){let i=new ni(.1,.32,1,10,1,!0);return i.translate(0,.5,0),i}var K_;function zd(i){let t=new Set;for(let e of i){t.add(e.id);let n=Zn.pins.get(e.id);if(!n){let r=new Va(new Ao({depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1,transparent:!0}));r.renderOrder=10;let o=new Ne(K_||=J_(),new Mn({map:qd||=Xd(),transparent:!0,blending:Ms,depthWrite:!1,toneMapped:!1,side:Qe,fog:!1}));n={group:new rn,sprite:r,beam:o,art:null},n.group.add(o,r),xi.add(n.group),Zn.pins.set(e.id,n)}n.group.position.set(e.x,0,-e.y);let s=Qr.has(e.art)?e.art:`plain:${e.kind}:${e.tint}`;n.art!==s&&(Qr.has(s)||Qr.set(s,{tex:Z_(e.tint,e.kind),w:e.kind==="ping"?26:e.size,h:e.kind==="ping"?26:e.size,plain:!0}),n.art=s,n.sprite.material.map=Qr.get(s).tex,n.sprite.material.needsUpdate=!0),n.pin=e,n.sprite.material.opacity=e.faded?.45:1,n.beam.material.color.copy(Is(e.tint,e.faded?.5:1.3)),n.beam.visible=e.kind!=="ping",n.sprite.center.set(.5,e.kind==="ping"?.5:0)}for(let[e,n]of Zn.pins)t.has(e)||(xi.remove(n.group),n.sprite.material.dispose(),n.beam.material.dispose(),Zn.pins.delete(e))}var j_,Q_;function t1(i){let t=new Set;for(let e of i){t.add(e.id);let n=Zn.rings.get(e.id);if(!n){let s=new Ne(j_||=new Co(1,64),new Mn({transparent:!0,depthWrite:!1,toneMapped:!1,side:Qe})),r=new Ne(Q_||=new $s(.955,1,96),new Mn({transparent:!0,depthWrite:!1,toneMapped:!1,side:Qe}));n=new rn,n.add(s,r),n.rotation.x=-Math.PI/2,n.userData={disc:s,rim:r},xi.add(n),Zn.rings.set(e.id,n)}n.position.set(e.x,.22,-e.y),n.scale.setScalar(e.r),n.userData.disc.material.color.copy(Is(e.tint)),n.userData.disc.material.opacity=e.fill,n.userData.rim.material.color.copy(Is(e.tint,1.5)),n.userData.rim.material.opacity=.9}for(let[e,n]of Zn.rings)t.has(e)||(xi.remove(n),n.userData.disc.material.dispose(),n.userData.rim.material.dispose(),Zn.rings.delete(e))}function e1(i){let t=new Set;for(let e of i){let n=e.id+JSON.stringify(e.pts)+e.tint;t.add(e.id);let s=Zn.lines.get(e.id);if(s&&s.key===n)continue;s&&(xi.remove(s.group),Bo(s.group));let r=new rn;r.add(Sl(e.pts,Math.max(.35,e.w*.16),e.tint,!1,.9)),e.tall&&r.add(Yd(e.pts,2.4,e.tint,!1,1.4)),xi.add(r),Zn.lines.set(e.id,{key:n,group:r})}for(let[e,n]of Zn.lines)t.has(e)||(xi.remove(n.group),Bo(n.group),Zn.lines.delete(e))}var au=0,lu=0,cu=0,Hd=0,$d=0;function Zd(i){requestAnimationFrame(Zd);let t=Math.min(.1,(i-au)/1e3);if(i-Hd<30||gu||!mn||!js){(gu||!mn||!js)&&(au=i);return}au=i;let e=js.me,n=js.zoom|0,s=n===2&&Pn.field?1:0,r=V_[Math.min(n,1)],o=ze.set?1-Math.exp(-t*5):1,a=ze.set?1-Math.exp(-t*3.2):1,l=s?0:e.x,c=s?0:e.y,f=(((s?0:e.h)-ze.h)%360+540)%360-180,u=ze.x+ze.y+ze.h+ze.dist+ze.pitch;ze.x+=(l-ze.x)*o,ze.y+=(c-ze.y)*o,ze.h+=f*o;let p=(Pn.field?Pn.field.radius*2.7:300)/(2*Math.tan(Go(fu)/2)*Math.min(1,gi.aspect));if(ze.dist+=((s?p:r.dist)-ze.dist)*a,ze.pitch+=((s?.5:r.pitch)-ze.pitch)*a,ze.ahead+=((s?0:r.ahead)-ze.ahead)*a,ze.set=!0,Math.abs(ze.x+ze.y+ze.h+ze.dist+ze.pitch-u)>.002&&(tr=Math.max(tr,i+250)),i>tr&&!window.__keep)return;Hd=i;let v=Go(ze.h),g=Math.sin(v),m=-Math.cos(v),b=Go(ze.pitch),M=ze.x+g*ze.ahead,x=-ze.y+m*ze.ahead;gi.position.set(M-g*ze.dist*Math.sin(b),ze.dist*Math.cos(b),x-m*ze.dist*Math.sin(b)),gi.up.set(g,0,m),gi.lookAt(M,0,x),Ii&&Ii.userData.wide&&(Ii.userData.wide.visible=ze.dist>420);let I=ze.dist/150;if(mi.visible=!!e.show,e.show){mi.position.set(e.x,0,-e.y),mi.rotation.y=-Go(e.h),mi.scale.setScalar(Math.max(1.5,I*1.5));let P=Is(e.tint,1.9);mi.userData.arrow.material.color.copy(P),mi.userData.halo.material.color.copy(P),mi.userData.pool.material.color.copy(Is(e.tint)),mi.userData.arrow.material.opacity=e.faded?.4:1,mi.userData.halo.material.opacity=e.faded?.3:.8}let C=2*Math.tan(Go(fu)/2)/innerHeight;for(let P of Zn.pins.values()){let U=Qr.get(P.art),w=P.pin.kind==="ping"?1.5:7*I;P.sprite.position.y=w,P.sprite.scale.set(U.w*C,U.h*C,1),P.beam.scale.set(I,w,I)}if(gn.info.reset(),$d++,mn.town){let P=mn.town,U=gi.clone();U.position.x-=mn.root.position.x,U.position.z-=mn.root.position.z,U.updateMatrixWorld(),P.update(U)&&(gn.shadowMap.needsUpdate=!0),Cs.aim(gi,P.sunDir),Cs.render($n,gi)}else Pi?Pi.render():gn.render($n,gi);cu++,t>.055&&lu++,cu>=90&&(lu>55&&Qs!=="low"&&!window.__keep&&xu(Qs==="high"?"mid":"low"),cu=lu=0)}window.LayrWorld={async goTo(i){return!Pn||!i||!isFinite(i.lat)||!isFinite(i.lng)?null:(Pn={...Pn,origin:{lat:+i.lat,lng:+i.lng},scene:null},await ou([0,0]),i)},async goToAddress(i){Wd=!0;let t=await Nd(i);return t?this.goTo(t):null},start(i){Pn=i,mu=!1,G_(),mi||(mi=$_(),xi.add(mi)),xu(Wo[i.tier]?i.tier:"mid"),Y_(),ou(i.centre||[0,0])},update(i){if(!Pn)return;let t=JSON.stringify(i);t!==Bd&&(Bd=t,js=i,gu=!!i.hidden,zd(i.pins||[]),t1(i.rings||[]),e1(i.lines||[]),tr=performance.now()+400,!Pn.scene&&mn&&!pu&&Math.hypot(i.me.x-du[0],i.me.y-du[1])>H_&&ou([i.me.x,i.me.y]))},stats(){let i=gn.info;return{triangles:i.render.triangles,calls:i.render.calls,textures:i.memory.textures,geometries:i.memory.geometries,tier:Qs,frames:$d}},art(i,t,e,n){new tl().load(t,s=>{s.colorSpace=an,Qr.set(i,{tex:s,w:e,h:n});for(let r of Zn.pins.values())r.pin.art===i&&(r.art=null);js&&zd(js.pins||[]),tr=performance.now()+400})}};El({t:"loaded"});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
