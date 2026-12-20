(()=>{var sp=0,wu=1,rp=2;var kf=1,Lh=2,Ji=3,xs=0,$n=1,tn=2,Oi=0,Sr=1,vs=2,Eu=3,Tu=4,op=5,zs=100,ap=101,lp=102,cp=103,hp=104,up=200,fp=201,dp=202,pp=203,hc=204,uc=205,mp=206,gp=207,xp=208,vp=209,yp=210,_p=211,Mp=212,bp=213,Sp=214,fc=0,dc=1,pc=2,Ar=3,mc=4,gc=5,xc=6,vc=7,zf=0,wp=1,Ep=2,fi=0,Uh=1,Nh=2,Fh=3,kr=4,Tp=5,Bh=6,Oh=7;var Hf=300,Rr=301,Cr=302,So=303,yc=304,rl=306,ys=1e3,Vs=1001,_c=1002,ii=1003,Ap=1004;var Ko=1005;var ui=1006,Pl=1007;var Ki=1008;var ts=1009,Vf=1010,Gf=1011,wo=1012,kh=1013,Gs=1014,Bi=1015,Bn=1016,zh=1017,Hh=1018,Ir=1020,Wf=35902,Xf=1021,qf=1022,Ti=1023,Yf=1024,$f=1025,wr=1026,Pr=1027,Vh=1028,Gh=1029,Zf=1030,Wh=1031;var Xh=1033,Aa=33776,Ra=33777,Ca=33778,Ia=33779,Mc=35840,bc=35841,Sc=35842,wc=35843,Ec=36196,Tc=37492,Ac=37496,Rc=37808,Cc=37809,Ic=37810,Pc=37811,Dc=37812,Lc=37813,Uc=37814,Nc=37815,Fc=37816,Bc=37817,Oc=37818,kc=37819,zc=37820,Hc=37821,Pa=36492,Vc=36494,Gc=36495,Jf=36283,Wc=36284,Xc=36285,qc=36286;var Da=2300,Yc=2301,Dl=2302,Au=2400,Ru=2401,Cu=2402;var Rp=3200,qh=3201;var Kf=0,Cp=1,ps="",cn="srgb",zr="srgb-linear",ol="linear",Ke="srgb";var nr=7680;var Iu=519,Ip=512,Pp=513,Dp=514,jf=515,Lp=516,Up=517,Np=518,Fp=519,$c=35044;var Pu="300 es",ji=2e3,La=2001,_s=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,vo=Math.PI/180,Eo=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Ln(i,t,e){return Math.max(t,Math.min(e,i))}function Yh(i,t){return(i%t+t)%t}function Bp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Op(i,t,e){return i!==t?(e-i)/(t-i):0}function yo(i,t,e){return(1-e)*i+e*t}function kp(i,t,e,n){return yo(i,t,1-Math.exp(-e*n))}function zp(i,t=1){return t-Math.abs(Yh(i,t*2)-t)}function Hp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wp(i,t){return i+Math.random()*(t-i)}function Xp(i){return i*(.5-Math.random())}function qp(i){i!==void 0&&(Du=i);let t=Du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yp(i){return i*vo}function $p(i){return i*Eo}function Zp(i){return(i&i-1)===0&&i!==0}function Jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qf={DEG2RAD:vo,RAD2DEG:Eo,generateUUID:ki,clamp:Ln,euclideanModulo:Yh,mapLinear:Bp,inverseLerp:Op,lerp:yo,damp:kp,pingpong:zp,smoothstep:Hp,smootherstep:Vp,randInt:Gp,randFloat:Wp,randFloatSpread:Xp,seededRandom:qp,degToRad:Yp,radToDeg:$p,isPowerOfTwo:Zp,ceilPowerOfTwo:Jp,floorPowerOfTwo:Kp,setQuaternionFromProperEuler:jp,normalize:Qe,denormalize:Ei},Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],b=s[1],M=s[4],x=s[7],U=s[2],R=s[5],T=s[8];return r[0]=o*v+a*b+l*U,r[3]=o*g+a*M+l*R,r[6]=o*m+a*x+l*T,r[1]=c*v+h*b+u*U,r[4]=c*g+h*M+u*R,r[7]=c*m+h*x+u*T,r[2]=f*v+d*b+p*U,r[5]=f*g+d*M+p*R,r[8]=f*m+d*x+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new Be;function td(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function To(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qp(){let i=To("canvas");return i.style.display="block",i}var Lu={};function go(i){i in Lu||(Lu[i]=!0,console.warn(i))}function t0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function e0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function n0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ge={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ke&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ke&&(i.r=Er(i.r),i.g=Er(i.g),i.b=Er(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ps?ol:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Uu=[.64,.33,.3,.6,.15,.06],Nu=[.2126,.7152,.0722],Fu=[.3127,.329],Bu=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ge.define({[zr]:{primaries:Uu,whitePoint:Fu,transfer:ol,toXYZ:Bu,fromXYZ:Ou,luminanceCoefficients:Nu,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:Uu,whitePoint:Fu,transfer:Ke,toXYZ:Bu,fromXYZ:Ou,luminanceCoefficients:Nu,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}});var ir,Zc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ir===void 0&&(ir=To("canvas")),ir.width=t.width,ir.height=t.height;let n=ir.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ir}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=To("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},i0=0,Ua=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ul(s[o].image)):r.push(Ul(s[o]))}else r=Ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var s0=0,An=class i extends _s{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vs,s=Vs,r=ui,o=Ki,a=Ti,l=ts,c=i.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=ki(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ys:t.x=t.x-Math.floor(t.x);break;case Vs:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ys:t.y=t.y-Math.floor(t.y);break;case Vs:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Hf;An.DEFAULT_ANISOTROPY=1;var hn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(d+1)/2,U=(m+1)/2,R=(h+f)/4,T=(u+v)/4,I=(p+g)/4;return M>x&&M>U?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=T/n):x>U?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=R/s,r=I/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=T/r,s=I/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends _s{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new hn(0,0,t,e),this.scissorTest=!1,this.viewport=new hn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new An(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ua(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Jc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Na=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*v,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let U=Math.sqrt(M),R=Math.atan2(U,m*b);g=Math.sin(g*R)/U,a=Math.sin(a*R)/U}let x=a*b;if(l=l*g+f*x,c=c*g+d*x,h=h*g+p*x,u=u*g+v*x,g===1-a){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ln(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ot=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new ot,ku=new zi,es=class{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oo),Qo.subVectors(this.max,oo),sr.subVectors(t.a,oo),rr.subVectors(t.b,oo),or.subVectors(t.c,oo),ls.subVectors(rr,sr),cs.subVectors(or,rr),Ls.subVectors(sr,or);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ls.z,Ls.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ls.z,0,-Ls.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ls.y,Ls.x,0];return!Fl(e,sr,rr,or,Qo)||(e=[1,0,0,0,1,0,0,0,1],!Fl(e,sr,rr,or,Qo))?!1:(ta.crossVectors(ls,cs),e=[ta.x,ta.y,ta.z],Fl(e,sr,rr,or,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xi=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Mi=new ot,jo=new es,sr=new ot,rr=new ot,or=new ot,ls=new ot,cs=new ot,Ls=new ot,oo=new ot,Qo=new ot,ta=new ot,Us=new ot;function Fl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Us.fromArray(i,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var r0=new es,ao=new ot,Bl=new ot,ns=class{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):r0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ao.subVectors(t,this.center);let e=ao.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ao.copy(t.center).add(Bl)),this.expandByPoint(ao.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qi=new ot,Ol=new ot,ea=new ot,hs=new ot,kl=new ot,na=new ot,zl=new ot,Fa=class{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ol.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),hs.copy(this.origin).sub(Ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ea),a=hs.dot(this.direction),l=-hs.dot(ea),c=hs.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ol).addScaledVector(ea,f),d}intersectSphere(t,e){qi.subVectors(t.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,s,r){kl.subVectors(e,t),na.subVectors(n,t),zl.crossVectors(kl,na);let o=this.direction.dot(zl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hs.subVectors(this.origin,t);let l=a*this.direction.dot(na.crossVectors(hs,na));if(l<0)return null;let c=a*this.direction.dot(kl.cross(hs));if(c<0||l+c>o)return null;let h=-a*hs.dot(zl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),o=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o0,t,a0)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),us.crossVectors(n,ei),us.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),us.crossVectors(n,ei)),us.normalize(),ia.crossVectors(ei,us),s[0]=us.x,s[4]=ia.x,s[8]=ei.x,s[1]=us.y,s[5]=ia.y,s[9]=ei.y,s[2]=us.z,s[6]=ia.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],b=n[3],M=n[7],x=n[11],U=n[15],R=s[0],T=s[4],I=s[8],S=s[12],y=s[1],A=s[5],W=s[9],O=s[13],D=s[2],B=s[6],k=s[10],q=s[14],E=s[3],tt=s[7],ht=s[11],ct=s[15];return r[0]=o*R+a*y+l*D+c*E,r[4]=o*T+a*A+l*B+c*tt,r[8]=o*I+a*W+l*k+c*ht,r[12]=o*S+a*O+l*q+c*ct,r[1]=h*R+u*y+f*D+d*E,r[5]=h*T+u*A+f*B+d*tt,r[9]=h*I+u*W+f*k+d*ht,r[13]=h*S+u*O+f*q+d*ct,r[2]=p*R+v*y+g*D+m*E,r[6]=p*T+v*A+g*B+m*tt,r[10]=p*I+v*W+g*k+m*ht,r[14]=p*S+v*O+g*q+m*ct,r[3]=b*R+M*y+x*D+U*E,r[7]=b*T+M*A+x*B+U*tt,r[11]=b*I+M*W+x*k+U*ht,r[15]=b*S+M*O+x*q+U*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],b=u*g*c-v*f*c+v*l*d-a*g*d-u*l*m+a*f*m,M=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,x=h*v*c-p*u*c+p*a*d-o*v*d-h*a*m+o*u*m,U=p*u*l-h*v*l-p*a*f+o*v*f+h*a*g-o*u*g,R=e*b+n*M+s*x+r*U;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/R;return t[0]=b*T,t[1]=(v*f*r-u*g*r-v*s*d+n*g*d+u*s*m-n*f*m)*T,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*T,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,t[4]=M*T,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*T,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=x*T,t[9]=(p*u*r-h*v*r-p*n*d+e*v*d+h*n*m-e*u*m)*T,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*T,t[12]=U*T,t[13]=(h*v*s-p*u*s+p*n*f-e*v*f-h*n*g+e*u*g)*T,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,v=o*h,g=o*u,m=a*u,b=l*c,M=l*h,x=l*u,U=n.x,R=n.y,T=n.z;return s[0]=(1-(v+m))*U,s[1]=(d+x)*U,s[2]=(p-M)*U,s[3]=0,s[4]=(d-x)*R,s[5]=(1-(f+m))*R,s[6]=(g+b)*R,s[7]=0,s[8]=(p+M)*T,s[9]=(g-b)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),a=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);let c=1/r,h=1/o,u=1/a;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ji){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(a===ji)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===La)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ji){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,p,v;if(a===ji)p=(o+r)*u,v=-2*u;else if(a===La)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ar=new ot,bi=new ze,o0=new ot(0,0,0),a0=new ot(1,1,1),us=new ot,ia=new ot,ei=new ot,zu=new ze,Hu=new zi,Hi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l0=0,Vu=new ot,lr=new zi,Yi=new ze,sa=new ot,lo=new ot,c0=new ot,h0=new zi,Gu=new ot(1,0,0),Wu=new ot(0,1,0),Xu=new ot(0,0,1),qu={type:"added"},u0={type:"removed"},cr={type:"childadded",child:null},Hl={type:"childremoved",child:null},pn=class i extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ot,e=new Hi,n=new zi,s=new ot(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Be}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(Gu,t)}rotateY(t){return this.rotateOnAxis(Wu,t)}rotateZ(t){return this.rotateOnAxis(Xu,t)}translateOnAxis(t,e){return Vu.copy(t).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gu,t)}translateY(t){return this.translateOnAxis(Wu,t)}translateZ(t){return this.translateOnAxis(Xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sa.copy(t):sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(lo,sa,this.up):Yi.lookAt(sa,lo,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Yi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qu),cr.child=t,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u0),Hl.child=t,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qu),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,h0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};pn.DEFAULT_UP=new ot(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new ot,$i=new ot,Vl=new ot,Zi=new ot,hr=new ot,ur=new ot,Yu=new ot,Gl=new ot,Wl=new ot,Xl=new ot,ql=new hn,Yl=new hn,$l=new hn,ms=class i{constructor(t=new ot,e=new ot,n=new ot){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Si.subVectors(s,e),$i.subVectors(n,e),Vl.subVectors(t,e);let o=Si.dot(Si),a=Si.dot($i),l=Si.dot(Vl),c=$i.dot($i),h=$i.dot(Vl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ql.setScalar(0),Yl.setScalar(0),$l.setScalar(0),ql.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,n),$l.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ql,r.x),o.addScaledVector(Yl,r.y),o.addScaledVector($l,r.z),o}static isFrontFacing(t,e,n,s){return Si.subVectors(n,e),$i.subVectors(t,e),Si.cross($i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Si.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,n),ur.subVectors(r,n),Gl.subVectors(t,n);let l=hr.dot(Gl),c=ur.dot(Gl);if(l<=0&&c<=0)return e.copy(n);Wl.subVectors(t,s);let h=hr.dot(Wl),u=ur.dot(Wl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(hr,o);Xl.subVectors(t,r);let d=hr.dot(Xl),p=ur.dot(Xl);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ur,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Yu.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Yu,a);let m=1/(g+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ge.workingColorSpace){if(t=Yh(t,1),e=Ln(e,0,1),n=Ln(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zl(o,r,t+1/3),this.g=Zl(o,r,t),this.b=Zl(o,r,t-1/3)}return Ge.toWorkingColorSpace(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Ge.fromWorkingColorSpace(Fn.copy(this),t),Math.round(Ln(Fn.r*255,0,255))*65536+Math.round(Ln(Fn.g*255,0,255))*256+Math.round(Ln(Fn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.fromWorkingColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=cn){Ge.fromWorkingColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(ra);let n=yo(fs.h,ra.h,e),s=yo(fs.s,ra.s,e),r=yo(fs.l,ra.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new ve;ve.NAMES=ed;var f0=0,Ms=class extends _s{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ki(),this.name="",this.blending=Sr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(n.blending=this.blending),this.side!==xs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hc&&(n.blendSrc=this.blendSrc),this.blendDst!==uc&&(n.blendDst=this.blendDst),this.blendEquation!==zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wn=class extends Ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Sn=new ot,oa=new Yt,en=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$c&&(t.usage=this.usage),t}};var Dr=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},d0=0,hi=new ze,Jl=new pn,fr=new ot,ni=new es,co=new es,Pn=new ot,We=class i extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?Lr:Dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(ni.min,co.min),ni.expandByPoint(Pn),Pn.addVectors(ni.max,co.max),ni.expandByPoint(Pn)):(ni.expandByPoint(co.min),ni.expandByPoint(co.max))}ni.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pn.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(t,c),Pn.add(fr)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new ot,l[I]=new ot;let c=new ot,h=new ot,u=new ot,f=new Yt,d=new Yt,p=new Yt,v=new ot,g=new ot;function m(I,S,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),a[I].add(v),a[S].add(v),a[y].add(v),l[I].add(g),l[S].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,S=b.length;I<S;++I){let y=b[I],A=y.start,W=y.count;for(let O=A,D=A+W;O<D;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new ot,x=new ot,U=new ot,R=new ot;function T(I){U.fromBufferAttribute(s,I),R.copy(U);let S=a[I];M.copy(S),M.sub(U.multiplyScalar(U.dot(S))).normalize(),x.crossVectors(R,S);let A=x.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,A)}for(let I=0,S=b.length;I<S;++I){let y=b[I],A=y.start,W=y.count;for(let O=A,D=A+W;O<D;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new ot,r=new ot,o=new ot,a=new ot,l=new ot,c=new ot,h=new ot,u=new ot;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new en(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$u=new ze,Ns=new Fa,aa=new ns,Zu=new ot,la=new ot,ca=new ot,ha=new ot,Kl=new ot,ua=new ot,Ju=new ot,fa=new ot,Fe=class extends pn{constructor(t=new We,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Kl.fromBufferAttribute(u,t),o?ua.addScaledVector(Kl,h):ua.addScaledVector(Kl.sub(e),h))}e.add(ua)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(aa.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(aa,Zu)===null||Ns.origin.distanceToSquared(Zu)>(t.far-t.near)**2))&&($u.copy(r).invert(),Ns.copy(t.ray).applyMatrix4($u),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,U=M;x<U;x+=3){let R=a.getX(x),T=a.getX(x+1),I=a.getX(x+2);s=da(this,m,t,n,c,h,u,R,T,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=da(this,o,t,n,c,h,u,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,U=M;x<U;x+=3){let R=x,T=x+1,I=x+2;s=da(this,m,t,n,c,h,u,R,T,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=g,M=g+1,x=g+2;s=da(this,o,t,n,c,h,u,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function p0(i,t,e,n,s,r,o,a){let l;if(t.side===$n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xs,a),l===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:i}}function da(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,la),i.getVertexPosition(l,ca),i.getVertexPosition(c,ha);let h=p0(i,t,e,n,la,ca,ha,Ju);if(h){let u=new ot;ms.getBarycoord(Ju,la,ca,ha,u),s&&(h.uv=ms.getInterpolatedAttribute(s,a,l,c,u,new Yt)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,l,c,u,new Yt)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,l,c,u,new ot),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new ot,materialIndex:0};ms.getNormal(la,ca,ha,f.normal),h.face=f,h.barycoord=u}return h}var _n=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function p(v,g,m,b,M,x,U,R,T,I,S){let y=x/T,A=U/I,W=x/2,O=U/2,D=R/2,B=T+1,k=I+1,q=0,E=0,tt=new ot;for(let ht=0;ht<k;ht++){let ct=ht*A-O;for(let At=0;At<B;At++){let Rt=At*y-W;tt[v]=Rt*b,tt[g]=ct*M,tt[m]=D,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[g]=0,tt[m]=R>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(At/T),u.push(1-ht/I),q+=1}}for(let ht=0;ht<I;ht++)for(let ct=0;ct<T;ct++){let At=f+ct+B*ht,Rt=f+ct+B*(ht+1),z=f+(ct+1)+B*(ht+1),K=f+(ct+1)+B*ht;l.push(At,Rt,K),l.push(Rt,z,K),E+=6}a.addGroup(d,E,S),d+=E,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Vn(i){let t={};for(let e=0;e<i.length;e++){let n=Ur(i[e]);for(let s in n)t[s]=n[s]}return t}function m0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var ws={clone:Ur,merge:Vn},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=m0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ba=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=ji}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ds=new ot,Ku=new Yt,ju=new Yt,Gn=class extends Ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,Ku,ju),e.subVectors(ju,Ku)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},dr=-90,pr=1,jc=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(dr,pr,t,e);s.layers=this.layers,this.add(s);let r=new Gn(dr,pr,t,e);r.layers=this.layers,this.add(r);let o=new Gn(dr,pr,t,e);o.layers=this.layers,this.add(o);let a=new Gn(dr,pr,t,e);a.layers=this.layers,this.add(a);let l=new Gn(dr,pr,t,e);l.layers=this.layers,this.add(l);let c=new Gn(dr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ji)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Oa=class extends An{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Rr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qc=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ui}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:Oi});r.uniforms.tEquirect.value=e;let o=new Fe(s,r),a=e.minFilter;return e.minFilter===Ki&&(e.minFilter=ui),new jc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jl=new ot,v0=new ot,y0=new Be,wi=class{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jl.subVectors(n,e).cross(v0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||y0.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new ns,pa=new ot,Ws=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ji){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],v=s[10],g=s[11],m=s[12],b=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,g-d,x-m).normalize(),n[1].setComponents(l+r,f+c,g+d,x+m).normalize(),n[2].setComponents(l+o,f+h,g+p,x+b).normalize(),n[3].setComponents(l-o,f-h,g-p,x-b).normalize(),n[4].setComponents(l-a,f-u,g-v,x-M).normalize(),e===ji)n[5].setComponents(l+a,f+u,g+v,x+M).normalize();else if(e===La)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function id(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Wn=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let b=m*f-o;for(let M=0;M<c;M++){let x=M*u-r;p.push(x,-b,0),v.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let M=b+c*m,x=b+c*(m+1),U=b+1+c*(m+1),R=b+1+c*m;d.push(M,x,R),d.push(x,U,R)}this.setIndex(d),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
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
#endif`,ym=`struct PhysicalMaterial {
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
}`,_m=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,Og=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define TOON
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
}`,Yg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,jg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:M0,alphahash_pars_fragment:b0,alphamap_fragment:S0,alphamap_pars_fragment:w0,alphatest_fragment:E0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:I0,begin_vertex:P0,beginnormal_vertex:D0,bsdfs:L0,iridescence_fragment:U0,bumpmap_pars_fragment:N0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:k0,color_fragment:z0,color_pars_fragment:H0,color_pars_vertex:V0,color_vertex:G0,common:W0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:Y0,displacementmap_vertex:$0,emissivemap_fragment:Z0,emissivemap_pars_fragment:J0,colorspace_fragment:K0,colorspace_pars_fragment:j0,envmap_fragment:Q0,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:om,fog_pars_fragment:am,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:vm,lights_physical_pars_fragment:ym,lights_fragment_begin:_m,lights_fragment_maps:Mm,lights_fragment_end:bm,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Tm,map_fragment:Am,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Im,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Lm,morphcolor_vertex:Um,morphnormal_vertex:Nm,morphtarget_pars_vertex:Fm,morphtarget_vertex:Bm,normal_fragment_begin:Om,normal_fragment_maps:km,normal_pars_fragment:zm,normal_pars_vertex:Hm,normal_vertex:Vm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Ym,opaque_fragment:$m,packing:Zm,premultiplied_alpha_fragment:Jm,project_vertex:Km,dithering_fragment:jm,dithering_pars_fragment:Qm,roughnessmap_fragment:tg,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:rg,skinbase_vertex:og,skinning_pars_vertex:ag,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:fg,tonemapping_pars_fragment:dg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:xg,uv_vertex:vg,worldpos_vertex:yg,background_vert:_g,background_frag:Mg,backgroundCube_vert:bg,backgroundCube_frag:Sg,cube_vert:wg,cube_frag:Eg,depth_vert:Tg,depth_frag:Ag,distanceRGBA_vert:Rg,distanceRGBA_frag:Cg,equirect_vert:Ig,equirect_frag:Pg,linedashed_vert:Dg,linedashed_frag:Lg,meshbasic_vert:Ug,meshbasic_frag:Ng,meshlambert_vert:Fg,meshlambert_frag:Bg,meshmatcap_vert:Og,meshmatcap_frag:kg,meshnormal_vert:zg,meshnormal_frag:Hg,meshphong_vert:Vg,meshphong_frag:Gg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:Yg,points_vert:$g,points_frag:Zg,shadow_vert:Jg,shadow_frag:Kg,sprite_vert:jg,sprite_frag:Qg},de={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Fi={basic:{uniforms:Vn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Vn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ve(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Vn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Vn([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Vn([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new ve(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Vn([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Vn([de.points,de.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Vn([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Vn([de.common,de.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Vn([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Vn([de.sprite,de.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Vn([de.common,de.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Vn([de.lights,de.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Fi.physical={uniforms:Vn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var ma={r:0,b:0,g:0},Bs=new Hi,tx=new ze;function ex(i,t,e,n,s,r,o){let a=new ve(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function v(b){let M=!1,x=p(b);x===null?m(a,l):x&&x.isColor&&(m(x,1),M=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let x=p(M);x&&(x.isCubeTexture||x.mapping===rl)?(h===void 0&&(h=new Fe(new _n(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ur(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bs.copy(M.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tx.makeRotationFromEuler(Bs)),h.material.toneMapped=Ge.getTransfer(x.colorSpace)!==Ke,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Fe(new Wn(2,2),new rn({name:"BackgroundMaterial",uniforms:Ur(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(x.colorSpace)!==Ke,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(ma,nd(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:v,addToRenderList:g}}function nx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,A,W,O,D){let B=!1,k=u(O,W,A);r!==k&&(r=k,c(r.object)),B=d(y,O,W,D),B&&p(y,O,W,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(y,A,W,O),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,A,W){let O=W.wireframe===!0,D=n[y.id];D===void 0&&(D={},n[y.id]=D);let B=D[A.id];B===void 0&&(B={},D[A.id]=B);let k=B[O];return k===void 0&&(k=f(l()),B[O]=k),k}function f(y){let A=[],W=[],O=[];for(let D=0;D<e;D++)A[D]=0,W[D]=0,O[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:W,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,A,W,O){let D=r.attributes,B=A.attributes,k=0,q=W.getAttributes();for(let E in q)if(q[E].location>=0){let ht=D[E],ct=B[E];if(ct===void 0&&(E==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),E==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ht===void 0||ht.attribute!==ct||ct&&ht.data!==ct.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function p(y,A,W,O){let D={},B=A.attributes,k=0,q=W.getAttributes();for(let E in q)if(q[E].location>=0){let ht=B[E];ht===void 0&&(E==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),E==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));let ct={};ct.attribute=ht,ht&&ht.data&&(ct.data=ht.data),D[E]=ct,k++}r.attributes=D,r.attributesNum=k,r.index=O}function v(){let y=r.newAttributes;for(let A=0,W=y.length;A<W;A++)y[A]=0}function g(y){m(y,0)}function m(y,A){let W=r.newAttributes,O=r.enabledAttributes,D=r.attributeDivisors;W[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),D[y]!==A&&(i.vertexAttribDivisor(y,A),D[y]=A)}function b(){let y=r.newAttributes,A=r.enabledAttributes;for(let W=0,O=A.length;W<O;W++)A[W]!==y[W]&&(i.disableVertexAttribArray(W),A[W]=0)}function M(y,A,W,O,D,B,k){k===!0?i.vertexAttribIPointer(y,A,W,D,B):i.vertexAttribPointer(y,A,W,O,D,B)}function x(y,A,W,O){v();let D=O.attributes,B=W.getAttributes(),k=A.defaultAttributeValues;for(let q in B){let E=B[q];if(E.location>=0){let tt=D[q];if(tt===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){let ht=tt.normalized,ct=tt.itemSize,At=t.get(tt);if(At===void 0)continue;let Rt=At.buffer,z=At.type,K=At.bytesPerElement,Tt=z===i.INT||z===i.UNSIGNED_INT||tt.gpuType===kh;if(tt.isInterleavedBufferAttribute){let X=tt.data,N=X.stride,it=tt.offset;if(X.isInstancedInterleavedBuffer){for(let bt=0;bt<E.locationSize;bt++)m(E.location+bt,X.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let bt=0;bt<E.locationSize;bt++)g(E.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let bt=0;bt<E.locationSize;bt++)M(E.location+bt,ct/E.locationSize,z,ht,N*K,(it+ct/E.locationSize*bt)*K,Tt)}else{if(tt.isInstancedBufferAttribute){for(let X=0;X<E.locationSize;X++)m(E.location+X,tt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let X=0;X<E.locationSize;X++)g(E.location+X);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let X=0;X<E.locationSize;X++)M(E.location+X,ct/E.locationSize,z,ht,ct*K,ct/E.locationSize*X*K,Tt)}}else if(k!==void 0){let ht=k[q];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(E.location,ht);break;case 3:i.vertexAttrib3fv(E.location,ht);break;case 4:i.vertexAttrib4fv(E.location,ht);break;default:i.vertexAttrib1fv(E.location,ht)}}}}b()}function U(){I();for(let y in n){let A=n[y];for(let W in A){let O=A[W];for(let D in O)h(O[D].object),delete O[D];delete A[W]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let W in A){let O=A[W];for(let D in O)h(O[D].object),delete O[D];delete A[W]}delete n[y.id]}function T(y){for(let A in n){let W=n[A];if(W[y.id]===void 0)continue;let O=W[y.id];for(let D in O)h(O[D].object),delete O[D];delete W[y.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function ix(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Ti&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let I=T===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ts&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Bi&&!I)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=p>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:U,maxSamples:R}}function rx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wi,a=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,x=m.clippingState||null;l.value=x,x=h(p,f,M,d);for(let U=0;U!==M;++U)x[U]=e[U];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,x=d;M!==v;++M,x+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function ox(i){let t=new WeakMap;function e(o,a){return a===So?o.mapping=Rr:a===yc&&(o.mapping=Cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===So||a===yc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vi=class extends Ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mr=4,Qu=[.125,.215,.35,.446,.526,.582],Hs=20,Ql=new Vi,tf=new ve,tc=null,ec=0,nc=0,ic=!1,ks=(1+Math.sqrt(5))/2,mr=1/ks,ef=[new ot(-ks,mr,0),new ot(ks,mr,0),new ot(-mr,0,ks),new ot(mr,0,ks),new ot(0,ks,-mr),new ot(0,ks,mr),new ot(-1,1,-1),new ot(1,1,-1),new ot(-1,1,1),new ot(1,1,1)],Nr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rr||t.mapping===Cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Bn,format:Ti,colorSpace:zr,depthBuffer:!1},s=nf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ax(r)),this._blurMaterial=lx(r,t,e)}return s}_compileMaterial(t){let e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,Ql)}_sceneToCubeUV(t,e,n,s){let a=new Gn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(tf),h.toneMapping=fi,h.autoClear=!1;let d=new wn({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),p=new Fe(new _n,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(tf),v=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;ga(s,b*M,m>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Rr||t.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ga(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ql)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ef[(s-r-1)%ef.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Fe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):Hs;g>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hs}`);let m=[],b=0;for(let T=0;T<Hs;++T){let I=T/v,S=Math.exp(-I*I/2);m.push(S),T===0?b+=S:T<g&&(b+=2*S)}for(let T=0;T<m.length;T++)m[T]=m[T]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;let x=this._sizeLods[s],U=3*x*(s>M-Mr?s-M+Mr:0),R=4*(this._cubeSize-x);ga(e,U,R,3*x,2*x),l.setRenderTarget(e),l.render(u,Ql)}};function ax(i){let t=[],e=[],n=[],s=i,r=i-Mr+1+Qu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Mr?l=Qu[o-i+Mr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,b=new Float32Array(v*p*d),M=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let R=0;R<d;R++){let T=R%3*2/3-1,I=R>2?0:-1,S=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];b.set(S,v*p*R),M.set(f,g*p*R);let y=[R,R,R,R,R,R];x.set(y,m*p*R)}let U=new We;U.setAttribute("position",new en(b,v)),U.setAttribute("uv",new en(M,g)),U.setAttribute("faceIndex",new en(x,m)),t.push(U),s>Mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nf(i,t,e){let n=new dn(i,t,e);return n.texture.mapping=rl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lx(i,t,e){let n=new Float32Array(Hs),s=new ot(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$h(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function sf(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$h(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function rf(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function $h(){return`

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
	`}function cx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===So||l===yc,h=l===Rr||l===Cr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Nr(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Nr(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function hx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&go("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ux(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let v=f.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let v=d[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,p=u.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let M=0,x=b.length;M<x;M+=3){let U=b[M+0],R=b[M+1],T=b[M+2];f.push(U,R,R,T,T,U)}}else if(p!==void 0){let b=p.array;v=p.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let U=M+0,R=M+1,T=M+2;f.push(U,R,R,T,T,U)}}else return;let g=new(td(f)?Lr:Dr)(f,1);g.version=v;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function fx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let m=0;for(let b=0;b<p;b++)m+=d[b]*v[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function px(i,t,e){let n=new WeakMap,s=new hn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,U=1;x>t.maxTextureSize&&(U=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let R=new Float32Array(x*U*4*u),T=new Na(R,x,U,u);T.type=Bi,T.needsUpdate=!0;let I=M*4;for(let y=0;y<u;y++){let A=g[y],W=m[y],O=b[y],D=x*U*4*y;for(let B=0;B<A.count;B++){let k=B*I;d===!0&&(s.fromBufferAttribute(A,B),R[D+k+0]=s.x,R[D+k+1]=s.y,R[D+k+2]=s.z,R[D+k+3]=0),p===!0&&(s.fromBufferAttribute(W,B),R[D+k+4]=s.x,R[D+k+5]=s.y,R[D+k+6]=s.z,R[D+k+7]=0),v===!0&&(s.fromBufferAttribute(O,B),R[D+k+8]=s.x,R[D+k+9]=s.y,R[D+k+10]=s.z,R[D+k+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Yt(x,U)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ka=class extends An{constructor(t,e,n,s,r,o,a,l,c,h=wr){if(h!==wr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wr&&(n=Gs),n===void 0&&h===Pr&&(n=Ir),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ii,this.minFilter=l!==void 0?l:ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sd=new An,of=new ka(1,1),rd=new Na,od=new Kc,ad=new Oa,af=[],lf=[],cf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function Hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function al(i,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function _x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;uf.set(n),i.uniformMatrix2fv(this.addr,!1,uf),Cn(e,n)}}function Mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),Cn(e,n)}}function bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),Cn(e,n)}}function Sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function Ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(of.compareFunction=jf,r=of):r=sd,e.setTexture2D(t||r,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||od,s)}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ad,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rd,s)}function Nx(i){switch(i){case 5126:return gx;case 35664:return xx;case 35665:return vx;case 35666:return yx;case 35674:return _x;case 35675:return Mx;case 35676:return bx;case 5124:case 35670:return Sx;case 35667:case 35671:return wx;case 35668:case 35672:return Ex;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Rx;case 36295:return Cx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Ux}}function Fx(i,t){i.uniform1fv(this.addr,t)}function Bx(i,t){let e=Hr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ox(i,t){let e=Hr(t,this.size,3);i.uniform3fv(this.addr,e)}function kx(i,t){let e=Hr(t,this.size,4);i.uniform4fv(this.addr,e)}function zx(i,t){let e=Hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hx(i,t){let e=Hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vx(i,t){let e=Hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gx(i,t){i.uniform1iv(this.addr,t)}function Wx(i,t){i.uniform2iv(this.addr,t)}function Xx(i,t){i.uniform3iv(this.addr,t)}function qx(i,t){i.uniform4iv(this.addr,t)}function Yx(i,t){i.uniform1uiv(this.addr,t)}function $x(i,t){i.uniform2uiv(this.addr,t)}function Zx(i,t){i.uniform3uiv(this.addr,t)}function Jx(i,t){i.uniform4uiv(this.addr,t)}function Kx(i,t,e){let n=this.cache,s=t.length,r=al(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sd,r[o])}function jx(i,t,e){let n=this.cache,s=t.length,r=al(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||od,r[o])}function Qx(i,t,e){let n=this.cache,s=t.length,r=al(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ad,r[o])}function tv(i,t,e){let n=this.cache,s=t.length,r=al(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rd,r[o])}function ev(i){switch(i){case 5126:return Fx;case 35664:return Bx;case 35665:return Ox;case 35666:return kx;case 35674:return zx;case 35675:return Hx;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return $x;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return tv}}var th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nx(e.type)}},eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ev(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function ff(i,t){i.seq.push(t),i.map[t.id]=t}function nv(i,t,e){let n=i.name,s=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),o=sc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ff(e,c===void 0?new th(a,i,t):new eh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new nh(a),ff(e,u)),e=u}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);nv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function df(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var iv=37297,sv=0;function rv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pf=new Be;function ov(i){Ge._getMatrix(pf,Ge.workingColorSpace,i);let t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(i)){case ol:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+rv(i.getShaderSource(t),o)}else return s}function av(i,t){let e=ov(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lv(i,t){let e;switch(t){case Uh:e="Linear";break;case Nh:e="Reinhard";break;case Fh:e="Cineon";break;case kr:e="ACESFilmic";break;case Bh:e="AgX";break;case Oh:e="Neutral";break;case Tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xa=new ot;function cv(){Ge.getLuminanceCoefficients(xa);let i=xa.x.toFixed(4),t=xa.y.toFixed(4),e=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function uv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xo(i){return i!==""}function gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(dv,mv)}var pv=new Map;function mv(i,t){let e=Oe[t];if(e===void 0){let n=pv.get(t);if(n!==void 0)e=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ih(e)}var gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(gv,xv)}function xv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function vv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function yv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rr:case Cr:t="ENVMAP_TYPE_CUBE";break;case rl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _v(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cr&&(t="ENVMAP_MODE_REFRACTION"),t}function Mv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zf:t="ENVMAP_BLENDING_MULTIPLY";break;case wp:t="ENVMAP_BLENDING_MIX";break;case Ep:t="ENVMAP_BLENDING_ADD";break}return t}function bv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Sv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=vv(e),c=yv(e),h=_v(e),u=Mv(e),f=bv(e),d=hv(e),p=uv(r),v=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xo).join(`
`),m.length>0&&(m+=`
`)):(g=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),m=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Oe.tonemapping_pars_fragment:"",e.toneMapping!==fi?lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,av("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),o=ih(o),o=gf(o,e),o=xf(o,e),a=ih(a),a=gf(a,e),a=xf(a,e),o=vf(o),a=vf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+g+o,x=b+m+a,U=df(s,s.VERTEX_SHADER,M),R=df(s,s.FRAGMENT_SHADER,x);s.attachShader(v,U),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(A){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(U).trim(),D=s.getShaderInfoLog(R).trim(),B=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,U,R);else{let q=mf(s,U,"vertex"),E=mf(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+W+`
`+q+`
`+E)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(O===""||D==="")&&(k=!1);k&&(A.diagnostics={runnable:B,programLog:W,vertexShader:{log:O,prefix:g},fragmentShader:{log:D,prefix:m}})}s.deleteShader(U),s.deleteShader(R),I=new Tr(s,v),S=fv(s,v)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,iv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=R,this}var wv=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rh(t),e.set(t,n)),n}},rh=class{constructor(t){this.id=wv++,this.code=t,this.usedTimes=0}};function Ev(i,t,e,n,s,r,o){let a=new Ao,l=new sh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,y,A,W,O){let D=W.fog,B=O.geometry,k=S.isMeshStandardMaterial?W.environment:null,q=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),E=q&&q.mapping===rl?q.image.height:null,tt=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ht=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ct=ht!==void 0?ht.length:0,At=0;B.morphAttributes.position!==void 0&&(At=1),B.morphAttributes.normal!==void 0&&(At=2),B.morphAttributes.color!==void 0&&(At=3);let Rt,z,K,Tt;if(tt){let Ye=Fi[tt];Rt=Ye.vertexShader,z=Ye.fragmentShader}else Rt=S.vertexShader,z=S.fragmentShader,l.update(S),K=l.getVertexShaderID(S),Tt=l.getFragmentShaderID(S);let X=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),it=O.isInstancedMesh===!0,bt=O.isBatchedMesh===!0,Pt=!!S.map,lt=!!S.matcap,xt=!!q,L=!!S.aoMap,Ht=!!S.lightMap,wt=!!S.bumpMap,Gt=!!S.normalMap,Vt=!!S.displacementMap,yt=!!S.emissiveMap,Ot=!!S.metalnessMap,C=!!S.roughnessMap,w=S.anisotropy>0,ut=S.clearcoat>0,$=S.dispersion>0,mt=S.iridescence>0,et=S.sheen>0,Mt=S.transmission>0,Nt=w&&!!S.anisotropyMap,$t=ut&&!!S.clearcoatMap,qt=ut&&!!S.clearcoatNormalMap,kt=ut&&!!S.clearcoatRoughnessMap,Qt=mt&&!!S.iridescenceMap,ge=mt&&!!S.iridescenceThicknessMap,me=et&&!!S.sheenColorMap,ee=et&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,Te=!!S.specularColorMap,De=!!S.specularIntensityMap,pt=Mt&&!!S.transmissionMap,re=Mt&&!!S.thicknessMap,Bt=!!S.gradientMap,Wt=!!S.alphaMap,he=S.alphaTest>0,fe=!!S.alphaHash,Le=!!S.extensions,nn=fi;S.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(nn=i.toneMapping);let yn={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Rt,fragmentShader:z,defines:S.defines,customVertexShaderID:K,customFragmentShaderID:Tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:bt,batchingColor:bt&&O._colorsTexture!==null,instancing:it,instancingColor:it&&O.instanceColor!==null,instancingMorph:it&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:zr,alphaToCoverage:!!S.alphaToCoverage,map:Pt,matcap:lt,envMap:xt,envMapMode:xt&&q.mapping,envMapCubeUVHeight:E,aoMap:L,lightMap:Ht,bumpMap:wt,normalMap:Gt,displacementMap:f&&Vt,emissiveMap:yt,normalMapObjectSpace:Gt&&S.normalMapType===Cp,normalMapTangentSpace:Gt&&S.normalMapType===Kf,metalnessMap:Ot,roughnessMap:C,anisotropy:w,anisotropyMap:Nt,clearcoat:ut,clearcoatMap:$t,clearcoatNormalMap:qt,clearcoatRoughnessMap:kt,dispersion:$,iridescence:mt,iridescenceMap:Qt,iridescenceThicknessMap:ge,sheen:et,sheenColorMap:me,sheenRoughnessMap:ee,specularMap:Ce,specularColorMap:Te,specularIntensityMap:De,transmission:Mt,transmissionMap:pt,thicknessMap:re,gradientMap:Bt,opaque:S.transparent===!1&&S.blending===Sr&&S.alphaToCoverage===!1,alphaMap:Wt,alphaTest:he,alphaHash:fe,combine:S.combine,mapUv:Pt&&v(S.map.channel),aoMapUv:L&&v(S.aoMap.channel),lightMapUv:Ht&&v(S.lightMap.channel),bumpMapUv:wt&&v(S.bumpMap.channel),normalMapUv:Gt&&v(S.normalMap.channel),displacementMapUv:Vt&&v(S.displacementMap.channel),emissiveMapUv:yt&&v(S.emissiveMap.channel),metalnessMapUv:Ot&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:Nt&&v(S.anisotropyMap.channel),clearcoatMapUv:$t&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:me&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ee&&v(S.sheenRoughnessMap.channel),specularMapUv:Ce&&v(S.specularMap.channel),specularColorMapUv:Te&&v(S.specularColorMap.channel),specularIntensityMapUv:De&&v(S.specularIntensityMap.channel),transmissionMapUv:pt&&v(S.transmissionMap.channel),thicknessMapUv:re&&v(S.thicknessMap.channel),alphaMapUv:Wt&&v(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Gt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(Pt||Wt),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:N,skinning:O.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:At,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:nn,decodeVideoTexture:Pt&&S.map.isVideoTexture===!0&&Ge.getTransfer(S.map.colorSpace)===Ke,decodeVideoTextureEmissive:yt&&S.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(S.emissiveMap.colorSpace)===Ke,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===tn,flipSided:S.side===$n,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return yn.vertexUv1s=c.has(1),yn.vertexUv2s=c.has(2),yn.vertexUv3s=c.has(3),c.clear(),yn}function m(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)y.push(A),y.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(b(y,S),M(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function b(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let y=p[S.type],A;if(y){let W=Fi[y];A=ws.clone(W.uniforms)}else A=S.uniforms;return A}function U(S,y){let A;for(let W=0,O=h.length;W<O;W++){let D=h[W];if(D.cacheKey===y){A=D,++A.usedTimes;break}}return A===void 0&&(A=new Sv(i,y,S,r),h.push(A)),A}function R(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:U,releaseProgram:R,releaseShaderCache:T,programs:h,dispose:I}}function Tv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Av(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,p,v,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,f,d,p,v,g){let m=o(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,v,g){let m=o(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||Av),n.length>1&&n.sort(f||_f),s.length>1&&s.sort(f||_f)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Rv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mf,i.set(n,[o])):s>=r.length?(o=new Mf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ot,color:new ve};break;case"SpotLight":e={position:new ot,direction:new ot,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return i[t.id]=e,e}}}function Iv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Pv=0;function Dv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lv(i){let t=new Cv,e=Iv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ot);let s=new ot,r=new ze,o=new ze;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,b=0,M=0,x=0,U=0,R=0,T=0;c.sort(Dv);for(let S=0,y=c.length;S<y;S++){let A=c[S],W=A.color,O=A.intensity,D=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=W.r*O,u+=W.g*O,f+=W.b*O;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],O);T++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,E=e.get(A);E.shadowIntensity=q.intensity,E.shadowBias=q.bias,E.shadowNormalBias=q.normalBias,E.shadowRadius=q.radius,E.shadowMapSize=q.mapSize,n.directionalShadow[d]=E,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=A.shadow.matrix,b++}n.directional[d]=k,d++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(W).multiplyScalar(O),k.distance=D,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[v]=k;let q=A.shadow;if(A.map&&(n.spotLightMap[U]=A.map,U++,q.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[v]=q.matrix,A.castShadow){let E=e.get(A);E.shadowIntensity=q.intensity,E.shadowBias=q.bias,E.shadowNormalBias=q.normalBias,E.shadowRadius=q.radius,E.shadowMapSize=q.mapSize,n.spotShadow[v]=E,n.spotShadowMap[v]=B,x++}v++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(W).multiplyScalar(O),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=k,g++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let q=A.shadow,E=e.get(A);E.shadowIntensity=q.intensity,E.shadowBias=q.bias,E.shadowNormalBias=q.normalBias,E.shadowRadius=q.radius,E.shadowMapSize=q.mapSize,E.shadowCameraNear=q.camera.near,E.shadowCameraFar=q.camera.far,n.pointShadow[p]=E,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=A.shadow.matrix,M++}n.point[p]=k,p++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(O),k.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[m]=k,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==b||I.numPointShadows!==M||I.numSpotShadows!==x||I.numSpotMaps!==U||I.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+U-R,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,I.directionalLength=d,I.pointLength=p,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=b,I.numPointShadows=M,I.numSpotShadows=x,I.numSpotMaps=U,I.numLightProbes=T,n.version=Pv++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function bf(i){let t=new Lv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Uv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bf(i),t.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ro=class extends Ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oh=class extends Ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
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
}`;function Bv(i,t,e){let n=new Ws,s=new Yt,r=new Yt,o=new hn,a=new Ro({depthPacking:qh}),l=new oh,c={},h=e.maxTextureSize,u={[xs]:$n,[$n]:xs,[tn]:tn},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Nv,fragmentShader:Fv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Fe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kf;let m=this.type;this.render=function(R,T,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Oi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let O=m!==Ji&&this.type===Ji,D=m===Ji&&this.type!==Ji;for(let B=0,k=R.length;B<k;B++){let q=R[B],E=q.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let tt=E.getFrameExtents();if(s.multiply(tt),r.copy(E.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,E.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,E.mapSize.y=r.y)),E.map===null||O===!0||D===!0){let ct=this.type!==Ji?{minFilter:ii,magFilter:ii}:{};E.map!==null&&E.map.dispose(),E.map=new dn(s.x,s.y,ct),E.map.texture.name=q.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();let ht=E.getViewportCount();for(let ct=0;ct<ht;ct++){let At=E.getViewport(ct);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),W.viewport(o),E.updateMatrices(q,ct),n=E.getFrustum(),x(T,I,E.camera,q,this.type)}E.isPointLightShadow!==!0&&this.type===Ji&&b(E,I),E.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,y,A)};function b(R,T){let I=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new dn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(T,null,I,f,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(T,null,I,d,v,null)}function M(R,T,I,S){let y=null,A=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)y=A;else if(y=I.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let W=y.uuid,O=T.uuid,D=c[W];D===void 0&&(D={},c[W]=D);let B=D[O];B===void 0&&(B=y.clone(),D[O]=B,T.addEventListener("dispose",U)),y=B}if(y.visible=T.visible,y.wireframe=T.wireframe,S===Ji?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let W=i.properties.get(y);W.light=I}return y}function x(R,T,I,S,y){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Ji)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let O=t.update(R),D=R.material;if(Array.isArray(D)){let B=O.groups;for(let k=0,q=B.length;k<q;k++){let E=B[k],tt=D[E.materialIndex];if(tt&&tt.visible){let ht=M(R,tt,S,y);R.onBeforeShadow(i,R,T,I,O,ht,E),i.renderBufferDirect(I,null,O,ht,R,E),R.onAfterShadow(i,R,T,I,O,ht,E)}}}else if(D.visible){let B=M(R,D,S,y);R.onBeforeShadow(i,R,T,I,O,B,null),i.renderBufferDirect(I,null,O,B,R,null),R.onAfterShadow(i,R,T,I,O,B,null)}}let W=R.children;for(let O=0,D=W.length;O<D;O++)x(W[O],T,I,S,y)}function U(R){R.target.removeEventListener("dispose",U);for(let I in c){let S=c[I],y=R.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var Ov={[fc]:dc,[pc]:xc,[mc]:vc,[Ar]:gc,[dc]:fc,[xc]:pc,[vc]:mc,[gc]:Ar};function kv(i,t){function e(){let pt=!1,re=new hn,Bt=null,Wt=new hn(0,0,0,0);return{setMask:function(he){Bt!==he&&!pt&&(i.colorMask(he,he,he,he),Bt=he)},setLocked:function(he){pt=he},setClear:function(he,fe,Le,nn,yn){yn===!0&&(he*=nn,fe*=nn,Le*=nn),re.set(he,fe,Le,nn),Wt.equals(re)===!1&&(i.clearColor(he,fe,Le,nn),Wt.copy(re))},reset:function(){pt=!1,Bt=null,Wt.set(-1,0,0,0)}}}function n(){let pt=!1,re=!1,Bt=null,Wt=null,he=null;return{setReversed:function(fe){if(re!==fe){let Le=t.get("EXT_clip_control");re?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);let nn=he;he=null,this.setClear(nn)}re=fe},getReversed:function(){return re},setTest:function(fe){fe?X(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(fe){Bt!==fe&&!pt&&(i.depthMask(fe),Bt=fe)},setFunc:function(fe){if(re&&(fe=Ov[fe]),Wt!==fe){switch(fe){case fc:i.depthFunc(i.NEVER);break;case dc:i.depthFunc(i.ALWAYS);break;case pc:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=fe}},setLocked:function(fe){pt=fe},setClear:function(fe){he!==fe&&(re&&(fe=1-fe),i.clearDepth(fe),he=fe)},reset:function(){pt=!1,Bt=null,Wt=null,he=null,re=!1}}}function s(){let pt=!1,re=null,Bt=null,Wt=null,he=null,fe=null,Le=null,nn=null,yn=null;return{setTest:function(Ye){pt||(Ye?X(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(Ye){re!==Ye&&!pt&&(i.stencilMask(Ye),re=Ye)},setFunc:function(Ye,Qn,li){(Bt!==Ye||Wt!==Qn||he!==li)&&(i.stencilFunc(Ye,Qn,li),Bt=Ye,Wt=Qn,he=li)},setOp:function(Ye,Qn,li){(fe!==Ye||Le!==Qn||nn!==li)&&(i.stencilOp(Ye,Qn,li),fe=Ye,Le=Qn,nn=li)},setLocked:function(Ye){pt=Ye},setClear:function(Ye){yn!==Ye&&(i.clearStencil(Ye),yn=Ye)},reset:function(){pt=!1,re=null,Bt=null,Wt=null,he=null,fe=null,Le=null,nn=null,yn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,b=null,M=null,x=null,U=null,R=null,T=new ve(0,0,0),I=0,S=!1,y=null,A=null,W=null,O=null,D=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(E)[1]),k=q>=1):E.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),k=q>=2);let tt=null,ht={},ct=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Rt=new hn().fromArray(ct),z=new hn().fromArray(At);function K(pt,re,Bt,Wt){let he=new Uint8Array(4),fe=i.createTexture();i.bindTexture(pt,fe),i.texParameteri(pt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(pt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Bt;Le++)pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(re+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return fe}let Tt={};Tt[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(Ar),wt(!1),Gt(wu),X(i.CULL_FACE),L(Oi);function X(pt){h[pt]!==!0&&(i.enable(pt),h[pt]=!0)}function N(pt){h[pt]!==!1&&(i.disable(pt),h[pt]=!1)}function it(pt,re){return u[pt]!==re?(i.bindFramebuffer(pt,re),u[pt]=re,pt===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),pt===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function bt(pt,re){let Bt=d,Wt=!1;if(pt){Bt=f.get(re),Bt===void 0&&(Bt=[],f.set(re,Bt));let he=pt.textures;if(Bt.length!==he.length||Bt[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Le=he.length;fe<Le;fe++)Bt[fe]=i.COLOR_ATTACHMENT0+fe;Bt.length=he.length,Wt=!0}}else Bt[0]!==i.BACK&&(Bt[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(Bt)}function Pt(pt){return p!==pt?(i.useProgram(pt),p=pt,!0):!1}let lt={[zs]:i.FUNC_ADD,[ap]:i.FUNC_SUBTRACT,[lp]:i.FUNC_REVERSE_SUBTRACT};lt[cp]=i.MIN,lt[hp]=i.MAX;let xt={[up]:i.ZERO,[fp]:i.ONE,[dp]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[yp]:i.SRC_ALPHA_SATURATE,[xp]:i.DST_COLOR,[mp]:i.DST_ALPHA,[pp]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[vp]:i.ONE_MINUS_DST_COLOR,[gp]:i.ONE_MINUS_DST_ALPHA,[_p]:i.CONSTANT_COLOR,[Mp]:i.ONE_MINUS_CONSTANT_COLOR,[bp]:i.CONSTANT_ALPHA,[Sp]:i.ONE_MINUS_CONSTANT_ALPHA};function L(pt,re,Bt,Wt,he,fe,Le,nn,yn,Ye){if(pt===Oi){v===!0&&(N(i.BLEND),v=!1);return}if(v===!1&&(X(i.BLEND),v=!0),pt!==op){if(pt!==g||Ye!==S){if((m!==zs||x!==zs)&&(i.blendEquation(i.FUNC_ADD),m=zs,x=zs),Ye)switch(pt){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vs:i.blendFunc(i.ONE,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",pt);break}else switch(pt){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",pt);break}b=null,M=null,U=null,R=null,T.set(0,0,0),I=0,g=pt,S=Ye}return}he=he||re,fe=fe||Bt,Le=Le||Wt,(re!==m||he!==x)&&(i.blendEquationSeparate(lt[re],lt[he]),m=re,x=he),(Bt!==b||Wt!==M||fe!==U||Le!==R)&&(i.blendFuncSeparate(xt[Bt],xt[Wt],xt[fe],xt[Le]),b=Bt,M=Wt,U=fe,R=Le),(nn.equals(T)===!1||yn!==I)&&(i.blendColor(nn.r,nn.g,nn.b,yn),T.copy(nn),I=yn),g=pt,S=!1}function Ht(pt,re){pt.side===tn?N(i.CULL_FACE):X(i.CULL_FACE);let Bt=pt.side===$n;re&&(Bt=!Bt),wt(Bt),pt.blending===Sr&&pt.transparent===!1?L(Oi):L(pt.blending,pt.blendEquation,pt.blendSrc,pt.blendDst,pt.blendEquationAlpha,pt.blendSrcAlpha,pt.blendDstAlpha,pt.blendColor,pt.blendAlpha,pt.premultipliedAlpha),o.setFunc(pt.depthFunc),o.setTest(pt.depthTest),o.setMask(pt.depthWrite),r.setMask(pt.colorWrite);let Wt=pt.stencilWrite;a.setTest(Wt),Wt&&(a.setMask(pt.stencilWriteMask),a.setFunc(pt.stencilFunc,pt.stencilRef,pt.stencilFuncMask),a.setOp(pt.stencilFail,pt.stencilZFail,pt.stencilZPass)),yt(pt.polygonOffset,pt.polygonOffsetFactor,pt.polygonOffsetUnits),pt.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(pt){y!==pt&&(pt?i.frontFace(i.CW):i.frontFace(i.CCW),y=pt)}function Gt(pt){pt!==sp?(X(i.CULL_FACE),pt!==A&&(pt===wu?i.cullFace(i.BACK):pt===rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),A=pt}function Vt(pt){pt!==W&&(k&&i.lineWidth(pt),W=pt)}function yt(pt,re,Bt){pt?(X(i.POLYGON_OFFSET_FILL),(O!==re||D!==Bt)&&(i.polygonOffset(re,Bt),O=re,D=Bt)):N(i.POLYGON_OFFSET_FILL)}function Ot(pt){pt?X(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function C(pt){pt===void 0&&(pt=i.TEXTURE0+B-1),tt!==pt&&(i.activeTexture(pt),tt=pt)}function w(pt,re,Bt){Bt===void 0&&(tt===null?Bt=i.TEXTURE0+B-1:Bt=tt);let Wt=ht[Bt];Wt===void 0&&(Wt={type:void 0,texture:void 0},ht[Bt]=Wt),(Wt.type!==pt||Wt.texture!==re)&&(tt!==Bt&&(i.activeTexture(Bt),tt=Bt),i.bindTexture(pt,re||Tt[pt]),Wt.type=pt,Wt.texture=re)}function ut(){let pt=ht[tt];pt!==void 0&&pt.type!==void 0&&(i.bindTexture(pt.type,null),pt.type=void 0,pt.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function Nt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function $t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function kt(){try{i.texStorage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function Qt(){try{i.texImage2D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function ge(){try{i.texImage3D.apply(i,arguments)}catch(pt){console.error("THREE.WebGLState:",pt)}}function me(pt){Rt.equals(pt)===!1&&(i.scissor(pt.x,pt.y,pt.z,pt.w),Rt.copy(pt))}function ee(pt){z.equals(pt)===!1&&(i.viewport(pt.x,pt.y,pt.z,pt.w),z.copy(pt))}function Ce(pt,re){let Bt=c.get(re);Bt===void 0&&(Bt=new WeakMap,c.set(re,Bt));let Wt=Bt.get(pt);Wt===void 0&&(Wt=i.getUniformBlockIndex(re,pt.name),Bt.set(pt,Wt))}function Te(pt,re){let Wt=c.get(re).get(pt);l.get(re)!==Wt&&(i.uniformBlockBinding(re,Wt,pt.__bindingPointIndex),l.set(re,Wt))}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,ht={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,b=null,M=null,x=null,U=null,R=null,T=new ve(0,0,0),I=0,S=!1,y=null,A=null,W=null,O=null,D=null,Rt.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:N,bindFramebuffer:it,drawBuffers:bt,useProgram:Pt,setBlending:L,setMaterial:Ht,setFlipSided:wt,setCullFace:Gt,setLineWidth:Vt,setPolygonOffset:yt,setScissorTest:Ot,activeTexture:C,bindTexture:w,unbindTexture:ut,compressedTexImage2D:$,compressedTexImage3D:mt,texImage2D:Qt,texImage3D:ge,updateUBOMapping:Ce,uniformBlockBinding:Te,texStorage2D:qt,texStorage3D:kt,texSubImage2D:et,texSubImage3D:Mt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:$t,scissor:me,viewport:ee,reset:De}}function Sf(i,t,e,n){let s=zv(n);switch(e){case Xf:return i*t;case Yf:return i*t;case $f:return i*t*2;case Vh:return i*t/s.components*s.byteLength;case Gh:return i*t/s.components*s.byteLength;case Zf:return i*t*2/s.components*s.byteLength;case Wh:return i*t*2/s.components*s.byteLength;case qf:return i*t*3/s.components*s.byteLength;case Ti:return i*t*4/s.components*s.byteLength;case Xh:return i*t*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:case wc:return Math.max(i,16)*Math.max(t,8)/4;case Mc:case Sc:return Math.max(i,8)*Math.max(t,8)/2;case Ec:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pa:case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jf:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zv(i){switch(i){case ts:case Vf:return{byteLength:1,components:1};case wo:case Gf:case Bn:return{byteLength:2,components:1};case zh:case Hh:return{byteLength:2,components:4};case Gs:case kh:case Bi:return{byteLength:4,components:1};case Wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Hv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,w){return d?new OffscreenCanvas(C,w):To("canvas")}function v(C,w,ut){let $=1,mt=Ot(C);if((mt.width>ut||mt.height>ut)&&($=ut/Math.max(mt.width,mt.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let et=Math.floor($*mt.width),Mt=Math.floor($*mt.height);u===void 0&&(u=p(et,Mt));let Nt=w?p(et,Mt):u;return Nt.width=et,Nt.height=Mt,Nt.getContext("2d").drawImage(C,0,0,et,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+et+"x"+Mt+")."),Nt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,w,ut,$,mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=w;if(w===i.RED&&(ut===i.FLOAT&&(et=i.R32F),ut===i.HALF_FLOAT&&(et=i.R16F),ut===i.UNSIGNED_BYTE&&(et=i.R8)),w===i.RED_INTEGER&&(ut===i.UNSIGNED_BYTE&&(et=i.R8UI),ut===i.UNSIGNED_SHORT&&(et=i.R16UI),ut===i.UNSIGNED_INT&&(et=i.R32UI),ut===i.BYTE&&(et=i.R8I),ut===i.SHORT&&(et=i.R16I),ut===i.INT&&(et=i.R32I)),w===i.RG&&(ut===i.FLOAT&&(et=i.RG32F),ut===i.HALF_FLOAT&&(et=i.RG16F),ut===i.UNSIGNED_BYTE&&(et=i.RG8)),w===i.RG_INTEGER&&(ut===i.UNSIGNED_BYTE&&(et=i.RG8UI),ut===i.UNSIGNED_SHORT&&(et=i.RG16UI),ut===i.UNSIGNED_INT&&(et=i.RG32UI),ut===i.BYTE&&(et=i.RG8I),ut===i.SHORT&&(et=i.RG16I),ut===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&(ut===i.UNSIGNED_BYTE&&(et=i.RGB8UI),ut===i.UNSIGNED_SHORT&&(et=i.RGB16UI),ut===i.UNSIGNED_INT&&(et=i.RGB32UI),ut===i.BYTE&&(et=i.RGB8I),ut===i.SHORT&&(et=i.RGB16I),ut===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&(ut===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),ut===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),ut===i.UNSIGNED_INT&&(et=i.RGBA32UI),ut===i.BYTE&&(et=i.RGBA8I),ut===i.SHORT&&(et=i.RGBA16I),ut===i.INT&&(et=i.RGBA32I)),w===i.RGB&&ut===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),w===i.RGBA){let Mt=mt?ol:Ge.getTransfer($);ut===i.FLOAT&&(et=i.RGBA32F),ut===i.HALF_FLOAT&&(et=i.RGBA16F),ut===i.UNSIGNED_BYTE&&(et=Mt===Ke?i.SRGB8_ALPHA8:i.RGBA8),ut===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),ut===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(C,w){let ut;return C?w===null||w===Gs||w===Ir?ut=i.DEPTH24_STENCIL8:w===Bi?ut=i.DEPTH32F_STENCIL8:w===wo&&(ut=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gs||w===Ir?ut=i.DEPTH_COMPONENT24:w===Bi?ut=i.DEPTH_COMPONENT32F:w===wo&&(ut=i.DEPTH_COMPONENT16),ut}function U(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==ii&&C.minFilter!==ui?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){let w=C.target;w.removeEventListener("dispose",R),I(w),w.isVideoTexture&&h.delete(w)}function T(C){let w=C.target;w.removeEventListener("dispose",T),y(w)}function I(C){let w=n.get(C);if(w.__webglInit===void 0)return;let ut=C.source,$=f.get(ut);if($){let mt=$[w.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&S(C),Object.keys($).length===0&&f.delete(ut)}n.remove(C)}function S(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let ut=C.source,$=f.get(ut);delete $[w.__cacheKey],o.memory.textures--}function y(C){let w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let mt=0;mt<w.__webglFramebuffer[$].length;mt++)i.deleteFramebuffer(w.__webglFramebuffer[$][mt]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ut=C.textures;for(let $=0,mt=ut.length;$<mt;$++){let et=n.get(ut[$]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(ut[$])}n.remove(C)}let A=0;function W(){A=0}function O(){let C=A;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),A+=1,C}function D(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function B(C,w){let ut=n.get(C);if(C.isVideoTexture&&Vt(C),C.isRenderTargetTexture===!1&&C.version>0&&ut.__version!==C.version){let $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(ut,C,w);return}}e.bindTexture(i.TEXTURE_2D,ut.__webglTexture,i.TEXTURE0+w)}function k(C,w){let ut=n.get(C);if(C.version>0&&ut.__version!==C.version){z(ut,C,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,ut.__webglTexture,i.TEXTURE0+w)}function q(C,w){let ut=n.get(C);if(C.version>0&&ut.__version!==C.version){z(ut,C,w);return}e.bindTexture(i.TEXTURE_3D,ut.__webglTexture,i.TEXTURE0+w)}function E(C,w){let ut=n.get(C);if(C.version>0&&ut.__version!==C.version){K(ut,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture,i.TEXTURE0+w)}let tt={[ys]:i.REPEAT,[Vs]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},ht={[ii]:i.NEAREST,[Ap]:i.NEAREST_MIPMAP_NEAREST,[Ko]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},ct={[Ip]:i.NEVER,[Fp]:i.ALWAYS,[Pp]:i.LESS,[jf]:i.LEQUAL,[Dp]:i.EQUAL,[Np]:i.GEQUAL,[Lp]:i.GREATER,[Up]:i.NOTEQUAL};function At(C,w){if(w.type===Bi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ui||w.magFilter===Pl||w.magFilter===Ko||w.magFilter===Ki||w.minFilter===ui||w.minFilter===Pl||w.minFilter===Ko||w.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,tt[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,tt[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,tt[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ht[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ht[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ct[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ii||w.minFilter!==Ko&&w.minFilter!==Ki||w.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Rt(C,w){let ut=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",R));let $=w.source,mt=f.get($);mt===void 0&&(mt={},f.set($,mt));let et=D(w);if(et!==C.__cacheKey){mt[et]===void 0&&(mt[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ut=!0),mt[et].usedTimes++;let Mt=mt[C.__cacheKey];Mt!==void 0&&(mt[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(w)),C.__cacheKey=et,C.__webglTexture=mt[et].texture}return ut}function z(C,w,ut){let $=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=i.TEXTURE_3D);let mt=Rt(C,w),et=w.source;e.bindTexture($,C.__webglTexture,i.TEXTURE0+ut);let Mt=n.get(et);if(et.version!==Mt.__version||mt===!0){e.activeTexture(i.TEXTURE0+ut);let Nt=Ge.getPrimaries(Ge.workingColorSpace),$t=w.colorSpace===ps?null:Ge.getPrimaries(w.colorSpace),qt=w.colorSpace===ps||Nt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let kt=v(w.image,!1,s.maxTextureSize);kt=yt(w,kt);let Qt=r.convert(w.format,w.colorSpace),ge=r.convert(w.type),me=M(w.internalFormat,Qt,ge,w.colorSpace,w.isVideoTexture);At($,w);let ee,Ce=w.mipmaps,Te=w.isVideoTexture!==!0,De=Mt.__version===void 0||mt===!0,pt=et.dataReady,re=U(w,kt);if(w.isDepthTexture)me=x(w.format===Pr,w.type),De&&(Te?e.texStorage2D(i.TEXTURE_2D,1,me,kt.width,kt.height):e.texImage2D(i.TEXTURE_2D,0,me,kt.width,kt.height,0,Qt,ge,null));else if(w.isDataTexture)if(Ce.length>0){Te&&De&&e.texStorage2D(i.TEXTURE_2D,re,me,Ce[0].width,Ce[0].height);for(let Bt=0,Wt=Ce.length;Bt<Wt;Bt++)ee=Ce[Bt],Te?pt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,ee.width,ee.height,Qt,ge,ee.data):e.texImage2D(i.TEXTURE_2D,Bt,me,ee.width,ee.height,0,Qt,ge,ee.data);w.generateMipmaps=!1}else Te?(De&&e.texStorage2D(i.TEXTURE_2D,re,me,kt.width,kt.height),pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt.width,kt.height,Qt,ge,kt.data)):e.texImage2D(i.TEXTURE_2D,0,me,kt.width,kt.height,0,Qt,ge,kt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Te&&De&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,me,Ce[0].width,Ce[0].height,kt.depth);for(let Bt=0,Wt=Ce.length;Bt<Wt;Bt++)if(ee=Ce[Bt],w.format!==Ti)if(Qt!==null)if(Te){if(pt)if(w.layerUpdates.size>0){let he=Sf(ee.width,ee.height,w.format,w.type);for(let fe of w.layerUpdates){let Le=ee.data.subarray(fe*he/ee.data.BYTES_PER_ELEMENT,(fe+1)*he/ee.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,fe,ee.width,ee.height,1,Qt,Le)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,ee.width,ee.height,kt.depth,Qt,ee.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Bt,me,ee.width,ee.height,kt.depth,0,ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,ee.width,ee.height,kt.depth,Qt,ge,ee.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Bt,me,ee.width,ee.height,kt.depth,0,Qt,ge,ee.data)}else{Te&&De&&e.texStorage2D(i.TEXTURE_2D,re,me,Ce[0].width,Ce[0].height);for(let Bt=0,Wt=Ce.length;Bt<Wt;Bt++)ee=Ce[Bt],w.format!==Ti?Qt!==null?Te?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Bt,0,0,ee.width,ee.height,Qt,ee.data):e.compressedTexImage2D(i.TEXTURE_2D,Bt,me,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?pt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,ee.width,ee.height,Qt,ge,ee.data):e.texImage2D(i.TEXTURE_2D,Bt,me,ee.width,ee.height,0,Qt,ge,ee.data)}else if(w.isDataArrayTexture)if(Te){if(De&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,me,kt.width,kt.height,kt.depth),pt)if(w.layerUpdates.size>0){let Bt=Sf(kt.width,kt.height,w.format,w.type);for(let Wt of w.layerUpdates){let he=kt.data.subarray(Wt*Bt/kt.data.BYTES_PER_ELEMENT,(Wt+1)*Bt/kt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,kt.width,kt.height,1,Qt,ge,he)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,kt.width,kt.height,kt.depth,Qt,ge,kt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,me,kt.width,kt.height,kt.depth,0,Qt,ge,kt.data);else if(w.isData3DTexture)Te?(De&&e.texStorage3D(i.TEXTURE_3D,re,me,kt.width,kt.height,kt.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,kt.width,kt.height,kt.depth,Qt,ge,kt.data)):e.texImage3D(i.TEXTURE_3D,0,me,kt.width,kt.height,kt.depth,0,Qt,ge,kt.data);else if(w.isFramebufferTexture){if(De)if(Te)e.texStorage2D(i.TEXTURE_2D,re,me,kt.width,kt.height);else{let Bt=kt.width,Wt=kt.height;for(let he=0;he<re;he++)e.texImage2D(i.TEXTURE_2D,he,me,Bt,Wt,0,Qt,ge,null),Bt>>=1,Wt>>=1}}else if(Ce.length>0){if(Te&&De){let Bt=Ot(Ce[0]);e.texStorage2D(i.TEXTURE_2D,re,me,Bt.width,Bt.height)}for(let Bt=0,Wt=Ce.length;Bt<Wt;Bt++)ee=Ce[Bt],Te?pt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,Qt,ge,ee):e.texImage2D(i.TEXTURE_2D,Bt,me,Qt,ge,ee);w.generateMipmaps=!1}else if(Te){if(De){let Bt=Ot(kt);e.texStorage2D(i.TEXTURE_2D,re,me,Bt.width,Bt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Qt,ge,kt)}else e.texImage2D(i.TEXTURE_2D,0,me,Qt,ge,kt);g(w)&&m($),Mt.__version=et.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function K(C,w,ut){if(w.image.length!==6)return;let $=Rt(C,w),mt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+ut);let et=n.get(mt);if(mt.version!==et.__version||$===!0){e.activeTexture(i.TEXTURE0+ut);let Mt=Ge.getPrimaries(Ge.workingColorSpace),Nt=w.colorSpace===ps?null:Ge.getPrimaries(w.colorSpace),$t=w.colorSpace===ps||Mt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let qt=w.isCompressedTexture||w.image[0].isCompressedTexture,kt=w.image[0]&&w.image[0].isDataTexture,Qt=[];for(let Wt=0;Wt<6;Wt++)!qt&&!kt?Qt[Wt]=v(w.image[Wt],!0,s.maxCubemapSize):Qt[Wt]=kt?w.image[Wt].image:w.image[Wt],Qt[Wt]=yt(w,Qt[Wt]);let ge=Qt[0],me=r.convert(w.format,w.colorSpace),ee=r.convert(w.type),Ce=M(w.internalFormat,me,ee,w.colorSpace),Te=w.isVideoTexture!==!0,De=et.__version===void 0||$===!0,pt=mt.dataReady,re=U(w,ge);At(i.TEXTURE_CUBE_MAP,w);let Bt;if(qt){Te&&De&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Ce,ge.width,ge.height);for(let Wt=0;Wt<6;Wt++){Bt=Qt[Wt].mipmaps;for(let he=0;he<Bt.length;he++){let fe=Bt[he];w.format!==Ti?me!==null?Te?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,he,0,0,fe.width,fe.height,me,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,he,Ce,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,he,0,0,fe.width,fe.height,me,ee,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,he,Ce,fe.width,fe.height,0,me,ee,fe.data)}}}else{if(Bt=w.mipmaps,Te&&De){Bt.length>0&&re++;let Wt=Ot(Qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Ce,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(kt){Te?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,Qt[Wt].width,Qt[Wt].height,me,ee,Qt[Wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ce,Qt[Wt].width,Qt[Wt].height,0,me,ee,Qt[Wt].data);for(let he=0;he<Bt.length;he++){let Le=Bt[he].image[Wt].image;Te?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,he+1,0,0,Le.width,Le.height,me,ee,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,he+1,Ce,Le.width,Le.height,0,me,ee,Le.data)}}else{Te?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,me,ee,Qt[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ce,me,ee,Qt[Wt]);for(let he=0;he<Bt.length;he++){let fe=Bt[he];Te?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,he+1,0,0,me,ee,fe.image[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,he+1,Ce,me,ee,fe.image[Wt])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),et.__version=mt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Tt(C,w,ut,$,mt,et){let Mt=r.convert(ut.format,ut.colorSpace),Nt=r.convert(ut.type),$t=M(ut.internalFormat,Mt,Nt,ut.colorSpace),qt=n.get(w),kt=n.get(ut);if(kt.__renderTarget=w,!qt.__hasExternalTextures){let Qt=Math.max(1,w.width>>et),ge=Math.max(1,w.height>>et);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,et,$t,Qt,ge,w.depth,0,Mt,Nt,null):e.texImage2D(mt,et,$t,Qt,ge,0,Mt,Nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,mt,kt.__webglTexture,0,wt(w)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,mt,kt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(C,w,ut){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let $=w.depthTexture,mt=$&&$.isDepthTexture?$.type:null,et=x(w.stencilBuffer,mt),Mt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=wt(w);Gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,et,w.width,w.height):ut?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,C)}else{let $=w.textures;for(let mt=0;mt<$.length;mt++){let et=$[mt],Mt=r.convert(et.format,et.colorSpace),Nt=r.convert(et.type),$t=M(et.internalFormat,Mt,Nt,et.colorSpace),qt=wt(w);ut&&Gt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,$t,w.width,w.height):Gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,$t,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$t,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function N(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let mt=$.__webglTexture,et=wt(w);if(w.depthTexture.format===wr)Gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(w.depthTexture.format===Pr)Gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function it(C){let w=n.get(C),ut=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let mt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",mt)};$.addEventListener("dispose",mt),w.__depthDisposeCallback=mt}w.__boundDepthTexture=$}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(ut)throw new Error("target.depthTexture not supported in Cube render targets");N(w.__webglFramebuffer,C)}else if(ut){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=i.createRenderbuffer(),X(w.__webglDepthbuffer[$],C,!1);else{let mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),X(w.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(C,w,ut){let $=n.get(C);w!==void 0&&Tt($.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ut!==void 0&&it(C)}function Pt(C){let w=C.texture,ut=n.get(C),$=n.get(w);C.addEventListener("dispose",T);let mt=C.textures,et=C.isWebGLCubeRenderTarget===!0,Mt=mt.length>1;if(Mt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=w.version,o.memory.textures++),et){ut.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(w.mipmaps&&w.mipmaps.length>0){ut.__webglFramebuffer[Nt]=[];for(let $t=0;$t<w.mipmaps.length;$t++)ut.__webglFramebuffer[Nt][$t]=i.createFramebuffer()}else ut.__webglFramebuffer[Nt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ut.__webglFramebuffer=[];for(let Nt=0;Nt<w.mipmaps.length;Nt++)ut.__webglFramebuffer[Nt]=i.createFramebuffer()}else ut.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let Nt=0,$t=mt.length;Nt<$t;Nt++){let qt=n.get(mt[Nt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Gt(C)===!1){ut.__webglMultisampledFramebuffer=i.createFramebuffer(),ut.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let Nt=0;Nt<mt.length;Nt++){let $t=mt[Nt];ut.__webglColorRenderbuffer[Nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ut.__webglColorRenderbuffer[Nt]);let qt=r.convert($t.format,$t.colorSpace),kt=r.convert($t.type),Qt=M($t.internalFormat,qt,kt,$t.colorSpace,C.isXRRenderTarget===!0),ge=wt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Qt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(ut.__webglDepthRenderbuffer=i.createRenderbuffer(),X(ut.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),At(i.TEXTURE_CUBE_MAP,w);for(let Nt=0;Nt<6;Nt++)if(w.mipmaps&&w.mipmaps.length>0)for(let $t=0;$t<w.mipmaps.length;$t++)Tt(ut.__webglFramebuffer[Nt][$t],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,$t);else Tt(ut.__webglFramebuffer[Nt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let Nt=0,$t=mt.length;Nt<$t;Nt++){let qt=mt[Nt],kt=n.get(qt);e.bindTexture(i.TEXTURE_2D,kt.__webglTexture),At(i.TEXTURE_2D,qt),Tt(ut.__webglFramebuffer,C,qt,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,0),g(qt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Nt,$.__webglTexture),At(Nt,w),w.mipmaps&&w.mipmaps.length>0)for(let $t=0;$t<w.mipmaps.length;$t++)Tt(ut.__webglFramebuffer[$t],C,w,i.COLOR_ATTACHMENT0,Nt,$t);else Tt(ut.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,Nt,0);g(w)&&m(Nt),e.unbindTexture()}C.depthBuffer&&it(C)}function lt(C){let w=C.textures;for(let ut=0,$=w.length;ut<$;ut++){let mt=w[ut];if(g(mt)){let et=b(C),Mt=n.get(mt).__webglTexture;e.bindTexture(et,Mt),m(et),e.unbindTexture()}}}let xt=[],L=[];function Ht(C){if(C.samples>0){if(Gt(C)===!1){let w=C.textures,ut=C.width,$=C.height,mt=i.COLOR_BUFFER_BIT,et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(C),Nt=w.length>1;if(Nt)for(let $t=0;$t<w.length;$t++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let $t=0;$t<w.length;$t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),Nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[$t]);let qt=n.get(w[$t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,ut,$,0,0,ut,$,mt,i.NEAREST),l===!0&&(xt.length=0,L.length=0,xt.push(i.COLOR_ATTACHMENT0+$t),C.depthBuffer&&C.resolveDepthBuffer===!1&&(xt.push(et),L.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Nt)for(let $t=0;$t<w.length;$t++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[$t]);let qt=n.get(w[$t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function wt(C){return Math.min(s.maxSamples,C.samples)}function Gt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function yt(C,w){let ut=C.colorSpace,$=C.format,mt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||ut!==zr&&ut!==ps&&(Ge.getTransfer(ut)===Ke?($!==Ti||mt!==ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ut)),w}function Ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=W,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=q,this.setTextureCube=E,this.rebindTextures=bt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Gt}function Vv(i,t){function e(n,s=ps){let r,o=Ge.getTransfer(s);if(n===ts)return i.UNSIGNED_BYTE;if(n===zh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vf)return i.BYTE;if(n===Gf)return i.SHORT;if(n===wo)return i.UNSIGNED_SHORT;if(n===kh)return i.INT;if(n===Gs)return i.UNSIGNED_INT;if(n===Bi)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Xf)return i.ALPHA;if(n===qf)return i.RGB;if(n===Ti)return i.RGBA;if(n===Yf)return i.LUMINANCE;if(n===$f)return i.LUMINANCE_ALPHA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===Vh)return i.RED;if(n===Gh)return i.RED_INTEGER;if(n===Zf)return i.RG;if(n===Wh)return i.RG_INTEGER;if(n===Xh)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Ia)if(o===Ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===bc||n===Sc||n===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Tc||n===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Tc)return o===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rc||n===Cc||n===Ic||n===Pc||n===Dc||n===Lc||n===Uc||n===Nc||n===Fc||n===Bc||n===Oc||n===kc||n===zc||n===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pa||n===Vc||n===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pa)return o===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jf||n===Wc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ah=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},an=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gv={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:Wv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends _s{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=new lh,g=e.getContextAttributes(),m=null,b=null,M=[],x=[],U=new Yt,R=null,T=new Gn;T.viewport=new hn;let I=new Gn;I.viewport=new hn;let S=[T,I],y=new ah,A=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=M[z];return K===void 0&&(K=new _o,M[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=M[z];return K===void 0&&(K=new _o,M[z]=K),K.getGripSpace()},this.getHand=function(z){let K=M[z];return K===void 0&&(K=new _o,M[z]=K),K.getHandSpace()};function O(z){let K=x.indexOf(z.inputSource);if(K===-1)return;let Tt=M[K];Tt!==void 0&&(Tt.update(z.inputSource,z.frame,c||o),Tt.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let z=0;z<M.length;z++){let K=x[z];K!==null&&(x[z]=null,M[z].disconnect(K))}A=null,W=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,b=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new dn(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:ts,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,Tt=null,X=null;g.depth&&(X=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=g.stencil?Pr:wr,Tt=g.stencil?Ir:Gs);let N={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(N),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new dn(f.textureWidth,f.textureHeight,{format:Ti,type:ts,depthTexture:new ka(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(z){for(let K=0;K<z.removed.length;K++){let Tt=z.removed[K],X=x.indexOf(Tt);X>=0&&(x[X]=null,M[X].disconnect(Tt))}for(let K=0;K<z.added.length;K++){let Tt=z.added[K],X=x.indexOf(Tt);if(X===-1){for(let it=0;it<M.length;it++)if(it>=x.length){x.push(Tt),X=it;break}else if(x[it]===null){x[it]=Tt,X=it;break}if(X===-1)break}let N=M[X];N&&N.connect(Tt)}}let k=new ot,q=new ot;function E(z,K,Tt){k.setFromMatrixPosition(K.matrixWorld),q.setFromMatrixPosition(Tt.matrixWorld);let X=k.distanceTo(q),N=K.projectionMatrix.elements,it=Tt.projectionMatrix.elements,bt=N[14]/(N[10]-1),Pt=N[14]/(N[10]+1),lt=(N[9]+1)/N[5],xt=(N[9]-1)/N[5],L=(N[8]-1)/N[0],Ht=(it[8]+1)/it[0],wt=bt*L,Gt=bt*Ht,Vt=X/(-L+Ht),yt=Vt*-L;if(K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(yt),z.translateZ(Vt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),N[10]===-1)z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ot=bt+Vt,C=Pt+Vt,w=wt-yt,ut=Gt+(X-yt),$=lt*Pt/C*Ot,mt=xt*Pt/C*Ot;z.projectionMatrix.makePerspective(w,ut,$,mt,Ot,C),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function tt(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let K=z.near,Tt=z.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(Tt=v.depthFar)),y.near=I.near=T.near=K,y.far=I.far=T.far=Tt,(A!==y.near||W!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,W=y.far),T.layers.mask=z.layers.mask|2,I.layers.mask=z.layers.mask|4,y.layers.mask=T.layers.mask|I.layers.mask;let X=z.parent,N=y.cameras;tt(y,X);for(let it=0;it<N.length;it++)tt(N[it],X);N.length===2?E(y,T,I):y.projectionMatrix.copy(T.projectionMatrix),ht(z,y,X)};function ht(z,K,Tt){Tt===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(Tt.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Eo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ct=null;function At(z,K){if(h=K.getViewerPose(c||o),p=K,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let X=!1;Tt.length!==y.cameras.length&&(y.cameras.length=0,X=!0);for(let it=0;it<Tt.length;it++){let bt=Tt[it],Pt=null;if(d!==null)Pt=d.getViewport(bt);else{let xt=u.getViewSubImage(f,bt);Pt=xt.viewport,it===0&&(t.setRenderTargetTextures(b,xt.colorTexture,f.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(b))}let lt=S[it];lt===void 0&&(lt=new Gn,lt.layers.enable(it),lt.viewport=new hn,S[it]=lt),lt.matrix.fromArray(bt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(bt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),it===0&&(y.matrix.copy(lt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),X===!0&&y.cameras.push(lt)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")){let it=u.getDepthInformation(Tt[0]);it&&it.isValid&&it.texture&&v.init(t,it,s.renderState)}}for(let Tt=0;Tt<M.length;Tt++){let X=x[Tt],N=M[Tt];X!==null&&N!==void 0&&N.update(X,K,c||o)}ct&&ct(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}let Rt=new id;Rt.setAnimationLoop(At),this.setAnimationLoop=function(z){ct=z},this.dispose=function(){}}},Os=new Hi,qv=new ze;function Yv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,nd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,M,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),M=b.envMap,x=b.envMapRotation;M&&(g.envMap.value=M,Os.copy(x),Os.x*=-1,Os.y*=-1,Os.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),g.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(Os)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $v(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let x=M.program;n.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(p(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",g));let U=M.program;n.updateUBOMapping(b,U);let R=t.render.frame;r[b.id]!==R&&(f(b),r[b.id]=R)}function h(b){let M=u();b.__bindingPointIndex=M;let x=i.createBuffer(),U=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,U,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],x=b.uniforms,U=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,T=x.length;R<T;R++){let I=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,y=I.length;S<y;S++){let A=I[S];if(d(A,R,S,U)===!0){let W=A.__offset,O=Array.isArray(A.value)?A.value:[A.value],D=0;for(let B=0;B<O.length;B++){let k=O[B],q=v(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,W+D,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,D),D+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,x,U){let R=b.value,T=M+"_"+x;if(U[T]===void 0)return typeof R=="number"||typeof R=="boolean"?U[T]=R:U[T]=R.clone(),!0;{let I=U[T];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return U[T]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function p(b){let M=b.uniforms,x=0,U=16;for(let T=0,I=M.length;T<I;T++){let S=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,A=S.length;y<A;y++){let W=S[y],O=Array.isArray(W.value)?W.value:[W.value];for(let D=0,B=O.length;D<B;D++){let k=O[D],q=v(k),E=x%U,tt=E%q.boundary,ht=E+tt;x+=tt,ht!==0&&U-ht<q.storage&&(x+=U-ht),W.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=x,x+=q.storage}}}let R=x%U;return R>0&&(x+=U-R),b.__size=x,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var za=class{constructor(t={}){let{canvas:e=Qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this.toneMapping=fi,this.toneMappingExposure=1;let x=this,U=!1,R=0,T=0,I=null,S=-1,y=null,A=new hn,W=new hn,O=null,D=new ve(0),B=0,k=e.width,q=e.height,E=1,tt=null,ht=null,ct=new hn(0,0,k,q),At=new hn(0,0,k,q),Rt=!1,z=new Ws,K=!1,Tt=!1,X=new ze,N=new ze,it=new ot,bt=new hn,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function xt(){return I===null?E:1}let L=n;function Ht(P,gt){return e.getContext(P,gt)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",fe,!1),L===null){let gt="webgl2";if(L=Ht(gt,P),L===null)throw Ht(gt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let wt,Gt,Vt,yt,Ot,C,w,ut,$,mt,et,Mt,Nt,$t,qt,kt,Qt,ge,me,ee,Ce,Te,De,pt;function re(){wt=new hx(L),wt.init(),Te=new Vv(L,wt),Gt=new sx(L,wt,t,Te),Vt=new kv(L,wt),Gt.reverseDepthBuffer&&f&&Vt.buffers.depth.setReversed(!0),yt=new dx(L),Ot=new Tv,C=new Hv(L,wt,Vt,Ot,Gt,Te,yt),w=new ox(x),ut=new cx(x),$=new _0(L),De=new nx(L,$),mt=new ux(L,$,yt,De),et=new mx(L,mt,$,yt),me=new px(L,Gt,C),kt=new rx(Ot),Mt=new Ev(x,w,ut,wt,Gt,De,kt),Nt=new Yv(x,Ot),$t=new Rv,qt=new Uv(wt),ge=new ex(x,w,ut,Vt,et,d,l),Qt=new Bv(x,et,Gt),pt=new $v(L,yt,Gt,Vt),ee=new ix(L,wt,yt),Ce=new fx(L,wt,yt),yt.programs=Mt.programs,x.capabilities=Gt,x.extensions=wt,x.properties=Ot,x.renderLists=$t,x.shadowMap=Qt,x.state=Vt,x.info=yt}re();let Bt=new ch(x,L);this.xr=Bt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=wt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=wt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(P){P!==void 0&&(E=P,this.setSize(k,q,!1))},this.getSize=function(P){return P.set(k,q)},this.setSize=function(P,gt,It=!0){if(Bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,q=gt,e.width=Math.floor(P*E),e.height=Math.floor(gt*E),It===!0&&(e.style.width=P+"px",e.style.height=gt+"px"),this.setViewport(0,0,P,gt)},this.getDrawingBufferSize=function(P){return P.set(k*E,q*E).floor()},this.setDrawingBufferSize=function(P,gt,It){k=P,q=gt,E=It,e.width=Math.floor(P*It),e.height=Math.floor(gt*It),this.setViewport(0,0,P,gt)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(ct)},this.setViewport=function(P,gt,It,Ut){P.isVector4?ct.set(P.x,P.y,P.z,P.w):ct.set(P,gt,It,Ut),Vt.viewport(A.copy(ct).multiplyScalar(E).round())},this.getScissor=function(P){return P.copy(At)},this.setScissor=function(P,gt,It,Ut){P.isVector4?At.set(P.x,P.y,P.z,P.w):At.set(P,gt,It,Ut),Vt.scissor(W.copy(At).multiplyScalar(E).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(P){Vt.setScissorTest(Rt=P)},this.setOpaqueSort=function(P){tt=P},this.setTransparentSort=function(P){ht=P},this.getClearColor=function(P){return P.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor.apply(ge,arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha.apply(ge,arguments)},this.clear=function(P=!0,gt=!0,It=!0){let Ut=0;if(P){let vt=!1;if(I!==null){let se=I.texture.format;vt=se===Xh||se===Wh||se===Gh}if(vt){let se=I.texture.type,ue=se===ts||se===Gs||se===wo||se===Ir||se===zh||se===Hh,Se=ge.getClearColor(),Me=ge.getClearAlpha(),Ie=Se.r,Ue=Se.g,xe=Se.b;ue?(p[0]=Ie,p[1]=Ue,p[2]=xe,p[3]=Me,L.clearBufferuiv(L.COLOR,0,p)):(v[0]=Ie,v[1]=Ue,v[2]=xe,v[3]=Me,L.clearBufferiv(L.COLOR,0,v))}else Ut|=L.COLOR_BUFFER_BIT}gt&&(Ut|=L.DEPTH_BUFFER_BIT),It&&(Ut|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",fe,!1),$t.dispose(),qt.dispose(),Ot.dispose(),w.dispose(),ut.dispose(),et.dispose(),De.dispose(),pt.dispose(),Mt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",Rs),Bt.removeEventListener("sessionend",Yo),Li.stop()};function Wt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let P=yt.autoReset,gt=Qt.enabled,It=Qt.autoUpdate,Ut=Qt.needsUpdate,vt=Qt.type;re(),yt.autoReset=P,Qt.enabled=gt,Qt.autoUpdate=It,Qt.needsUpdate=Ut,Qt.type=vt}function fe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Le(P){let gt=P.target;gt.removeEventListener("dispose",Le),nn(gt)}function nn(P){yn(P),Ot.remove(P)}function yn(P){let gt=Ot.get(P).programs;gt!==void 0&&(gt.forEach(function(It){Mt.releaseProgram(It)}),P.isShaderMaterial&&Mt.releaseShaderCache(P))}this.renderBufferDirect=function(P,gt,It,Ut,vt,se){gt===null&&(gt=Pt);let ue=vt.isMesh&&vt.matrixWorld.determinant()<0,Se=Zo(P,gt,It,Ut,vt);Vt.setMaterial(Ut,ue);let Me=It.index,Ie=1;if(Ut.wireframe===!0){if(Me=mt.getWireframeAttribute(It),Me===void 0)return;Ie=2}let Ue=It.drawRange,xe=It.attributes.position,ke=Ue.start*Ie,Ze=(Ue.start+Ue.count)*Ie;se!==null&&(ke=Math.max(ke,se.start*Ie),Ze=Math.min(Ze,(se.start+se.count)*Ie)),Me!==null?(ke=Math.max(ke,0),Ze=Math.min(Ze,Me.count)):xe!=null&&(ke=Math.max(ke,0),Ze=Math.min(Ze,xe.count));let Xe=Ze-ke;if(Xe<0||Xe===1/0)return;De.setup(vt,Ut,Se,It,Me);let Je,qe=ee;if(Me!==null&&(Je=$.get(Me),qe=Ce,qe.setIndex(Je)),vt.isMesh)Ut.wireframe===!0?(Vt.setLineWidth(Ut.wireframeLinewidth*xt()),qe.setMode(L.LINES)):qe.setMode(L.TRIANGLES);else if(vt.isLine){let Re=Ut.linewidth;Re===void 0&&(Re=1),Vt.setLineWidth(Re*xt()),vt.isLineSegments?qe.setMode(L.LINES):vt.isLineLoop?qe.setMode(L.LINE_LOOP):qe.setMode(L.LINE_STRIP)}else vt.isPoints?qe.setMode(L.POINTS):vt.isSprite&&qe.setMode(L.TRIANGLES);if(vt.isBatchedMesh)if(vt._multiDrawInstances!==null)qe.renderMultiDrawInstances(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount,vt._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))qe.renderMultiDraw(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount);else{let Re=vt._multiDrawStarts,mn=vt._multiDrawCounts,He=vt._multiDrawCount,ti=Me?$.get(Me).bytesPerElement:1,Wi=Ot.get(Ut).currentProgram.getUniforms();for(let zn=0;zn<He;zn++)Wi.setValue(L,"_gl_DrawID",zn),qe.render(Re[zn]/ti,mn[zn])}else if(vt.isInstancedMesh)qe.renderInstances(ke,Xe,vt.count);else if(It.isInstancedBufferGeometry){let Re=It._maxInstanceCount!==void 0?It._maxInstanceCount:1/0,mn=Math.min(It.instanceCount,Re);qe.renderInstances(ke,Xe,mn)}else qe.render(ke,Xe)};function Ye(P,gt,It){P.transparent===!0&&P.side===tn&&P.forceSinglePass===!1?(P.side=$n,P.needsUpdate=!0,Cs(P,gt,It),P.side=xs,P.needsUpdate=!0,Cs(P,gt,It),P.side=tn):Cs(P,gt,It)}this.compile=function(P,gt,It=null){It===null&&(It=P),m=qt.get(It),m.init(gt),M.push(m),It.traverseVisible(function(vt){vt.isLight&&vt.layers.test(gt.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),P!==It&&P.traverseVisible(function(vt){vt.isLight&&vt.layers.test(gt.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),m.setupLights();let Ut=new Set;return P.traverse(function(vt){if(!(vt.isMesh||vt.isPoints||vt.isLine||vt.isSprite))return;let se=vt.material;if(se)if(Array.isArray(se))for(let ue=0;ue<se.length;ue++){let Se=se[ue];Ye(Se,It,vt),Ut.add(Se)}else Ye(se,It,vt),Ut.add(se)}),M.pop(),m=null,Ut},this.compileAsync=function(P,gt,It=null){let Ut=this.compile(P,gt,It);return new Promise(vt=>{function se(){if(Ut.forEach(function(ue){Ot.get(ue).currentProgram.isReady()&&Ut.delete(ue)}),Ut.size===0){vt(P);return}setTimeout(se,10)}wt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Qn=null;function li(P){Qn&&Qn(P)}function Rs(){Li.stop()}function Yo(){Li.start()}let Li=new id;Li.setAnimationLoop(li),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(P){Qn=P,Bt.setAnimationLoop(P),P===null?Li.stop():Li.start()},Bt.addEventListener("sessionstart",Rs),Bt.addEventListener("sessionend",Yo),this.render=function(P,gt){if(gt!==void 0&&gt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),gt.parent===null&&gt.matrixWorldAutoUpdate===!0&&gt.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(gt),gt=Bt.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,gt,I),m=qt.get(P,M.length),m.init(gt),M.push(m),N.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),z.setFromProjectionMatrix(N),Tt=this.localClippingEnabled,K=kt.init(this.clippingPlanes,Tt),g=$t.get(P,b.length),g.init(),b.push(g),Bt.enabled===!0&&Bt.isPresenting===!0){let se=x.xr.getDepthSensingMesh();se!==null&&kn(se,gt,-1/0,x.sortObjects)}kn(P,gt,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(tt,ht),lt=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,lt&&ge.addToRenderList(g,P),this.info.render.frame++,K===!0&&kt.beginShadows();let It=m.state.shadowsArray;Qt.render(It,P,gt),K===!0&&kt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ut=g.opaque,vt=g.transmissive;if(m.setupLights(),gt.isArrayCamera){let se=gt.cameras;if(vt.length>0)for(let ue=0,Se=se.length;ue<Se;ue++){let Me=se[ue];$o(Ut,vt,P,Me)}lt&&ge.render(P);for(let ue=0,Se=se.length;ue<Se;ue++){let Me=se[ue];eo(g,P,Me,Me.viewport)}}else vt.length>0&&$o(Ut,vt,P,gt),lt&&ge.render(P),eo(g,P,gt);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),P.isScene===!0&&P.onAfterRender(x,P,gt),De.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(m=M[M.length-1],K===!0&&kt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function kn(P,gt,It,Ut){if(P.visible===!1)return;if(P.layers.test(gt.layers)){if(P.isGroup)It=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(gt);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||z.intersectsSprite(P)){Ut&&bt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(N);let ue=et.update(P),Se=P.material;Se.visible&&g.push(P,ue,Se,It,bt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||z.intersectsObject(P))){let ue=et.update(P),Se=P.material;if(Ut&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),bt.copy(P.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),bt.copy(ue.boundingSphere.center)),bt.applyMatrix4(P.matrixWorld).applyMatrix4(N)),Array.isArray(Se)){let Me=ue.groups;for(let Ie=0,Ue=Me.length;Ie<Ue;Ie++){let xe=Me[Ie],ke=Se[xe.materialIndex];ke&&ke.visible&&g.push(P,ue,ke,It,bt.z,xe)}}else Se.visible&&g.push(P,ue,Se,It,bt.z,null)}}let se=P.children;for(let ue=0,Se=se.length;ue<Se;ue++)kn(se[ue],gt,It,Ut)}function eo(P,gt,It,Ut){let vt=P.opaque,se=P.transmissive,ue=P.transparent;m.setupLightsView(It),K===!0&&kt.setGlobalState(x.clippingPlanes,It),Ut&&Vt.viewport(A.copy(Ut)),vt.length>0&&er(vt,gt,It),se.length>0&&er(se,gt,It),ue.length>0&&er(ue,gt,It),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function $o(P,gt,It,Ut){if((It.isScene===!0?It.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Ut.id]===void 0&&(m.state.transmissionRenderTarget[Ut.id]=new dn(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?Bn:ts,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let se=m.state.transmissionRenderTarget[Ut.id],ue=Ut.viewport||A;se.setSize(ue.z,ue.w);let Se=x.getRenderTarget();x.setRenderTarget(se),x.getClearColor(D),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),lt&&ge.render(It);let Me=x.toneMapping;x.toneMapping=fi;let Ie=Ut.viewport;if(Ut.viewport!==void 0&&(Ut.viewport=void 0),m.setupLightsView(Ut),K===!0&&kt.setGlobalState(x.clippingPlanes,Ut),er(P,It,Ut),C.updateMultisampleRenderTarget(se),C.updateRenderTargetMipmap(se),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let xe=0,ke=gt.length;xe<ke;xe++){let Ze=gt[xe],Xe=Ze.object,Je=Ze.geometry,qe=Ze.material,Re=Ze.group;if(qe.side===tn&&Xe.layers.test(Ut.layers)){let mn=qe.side;qe.side=$n,qe.needsUpdate=!0,no(Xe,It,Ut,Je,qe,Re),qe.side=mn,qe.needsUpdate=!0,Ue=!0}}Ue===!0&&(C.updateMultisampleRenderTarget(se),C.updateRenderTargetMipmap(se))}x.setRenderTarget(Se),x.setClearColor(D,B),Ie!==void 0&&(Ut.viewport=Ie),x.toneMapping=Me}function er(P,gt,It){let Ut=gt.isScene===!0?gt.overrideMaterial:null;for(let vt=0,se=P.length;vt<se;vt++){let ue=P[vt],Se=ue.object,Me=ue.geometry,Ie=Ut===null?ue.material:Ut,Ue=ue.group;Se.layers.test(It.layers)&&no(Se,gt,It,Me,Ie,Ue)}}function no(P,gt,It,Ut,vt,se){P.onBeforeRender(x,gt,It,Ut,vt,se),P.modelViewMatrix.multiplyMatrices(It.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),vt.onBeforeRender(x,gt,It,Ut,P,se),vt.transparent===!0&&vt.side===tn&&vt.forceSinglePass===!1?(vt.side=$n,vt.needsUpdate=!0,x.renderBufferDirect(It,gt,Ut,vt,P,se),vt.side=xs,vt.needsUpdate=!0,x.renderBufferDirect(It,gt,Ut,vt,P,se),vt.side=tn):x.renderBufferDirect(It,gt,Ut,vt,P,se),P.onAfterRender(x,gt,It,Ut,vt,se)}function Cs(P,gt,It){gt.isScene!==!0&&(gt=Pt);let Ut=Ot.get(P),vt=m.state.lights,se=m.state.shadowsArray,ue=vt.state.version,Se=Mt.getParameters(P,vt.state,se,gt,It),Me=Mt.getProgramCacheKey(Se),Ie=Ut.programs;Ut.environment=P.isMeshStandardMaterial?gt.environment:null,Ut.fog=gt.fog,Ut.envMap=(P.isMeshStandardMaterial?ut:w).get(P.envMap||Ut.environment),Ut.envMapRotation=Ut.environment!==null&&P.envMap===null?gt.environmentRotation:P.envMapRotation,Ie===void 0&&(P.addEventListener("dispose",Le),Ie=new Map,Ut.programs=Ie);let Ue=Ie.get(Me);if(Ue!==void 0){if(Ut.currentProgram===Ue&&Ut.lightsStateVersion===ue)return so(P,Se),Ue}else Se.uniforms=Mt.getUniforms(P),P.onBeforeCompile(Se,x),Ue=Mt.acquireProgram(Se,Me),Ie.set(Me,Ue),Ut.uniforms=Se.uniforms;let xe=Ut.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(xe.clippingPlanes=kt.uniform),so(P,Se),Ut.needsLights=Cl(P),Ut.lightsStateVersion=ue,Ut.needsLights&&(xe.ambientLightColor.value=vt.state.ambient,xe.lightProbe.value=vt.state.probe,xe.directionalLights.value=vt.state.directional,xe.directionalLightShadows.value=vt.state.directionalShadow,xe.spotLights.value=vt.state.spot,xe.spotLightShadows.value=vt.state.spotShadow,xe.rectAreaLights.value=vt.state.rectArea,xe.ltc_1.value=vt.state.rectAreaLTC1,xe.ltc_2.value=vt.state.rectAreaLTC2,xe.pointLights.value=vt.state.point,xe.pointLightShadows.value=vt.state.pointShadow,xe.hemisphereLights.value=vt.state.hemi,xe.directionalShadowMap.value=vt.state.directionalShadowMap,xe.directionalShadowMatrix.value=vt.state.directionalShadowMatrix,xe.spotShadowMap.value=vt.state.spotShadowMap,xe.spotLightMatrix.value=vt.state.spotLightMatrix,xe.spotLightMap.value=vt.state.spotLightMap,xe.pointShadowMap.value=vt.state.pointShadowMap,xe.pointShadowMatrix.value=vt.state.pointShadowMatrix),Ut.currentProgram=Ue,Ut.uniformsList=null,Ue}function io(P){if(P.uniformsList===null){let gt=P.currentProgram.getUniforms();P.uniformsList=Tr.seqWithValue(gt.seq,P.uniforms)}return P.uniformsList}function so(P,gt){let It=Ot.get(P);It.outputColorSpace=gt.outputColorSpace,It.batching=gt.batching,It.batchingColor=gt.batchingColor,It.instancing=gt.instancing,It.instancingColor=gt.instancingColor,It.instancingMorph=gt.instancingMorph,It.skinning=gt.skinning,It.morphTargets=gt.morphTargets,It.morphNormals=gt.morphNormals,It.morphColors=gt.morphColors,It.morphTargetsCount=gt.morphTargetsCount,It.numClippingPlanes=gt.numClippingPlanes,It.numIntersection=gt.numClipIntersection,It.vertexAlphas=gt.vertexAlphas,It.vertexTangents=gt.vertexTangents,It.toneMapping=gt.toneMapping}function Zo(P,gt,It,Ut,vt){gt.isScene!==!0&&(gt=Pt),C.resetTextureUnits();let se=gt.fog,ue=Ut.isMeshStandardMaterial?gt.environment:null,Se=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:zr,Me=(Ut.isMeshStandardMaterial?ut:w).get(Ut.envMap||ue),Ie=Ut.vertexColors===!0&&!!It.attributes.color&&It.attributes.color.itemSize===4,Ue=!!It.attributes.tangent&&(!!Ut.normalMap||Ut.anisotropy>0),xe=!!It.morphAttributes.position,ke=!!It.morphAttributes.normal,Ze=!!It.morphAttributes.color,Xe=fi;Ut.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Xe=x.toneMapping);let Je=It.morphAttributes.position||It.morphAttributes.normal||It.morphAttributes.color,qe=Je!==void 0?Je.length:0,Re=Ot.get(Ut),mn=m.state.lights;if(K===!0&&(Tt===!0||P!==y)){let qn=P===y&&Ut.id===S;kt.setState(Ut,P,qn)}let He=!1;Ut.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==mn.state.version||Re.outputColorSpace!==Se||vt.isBatchedMesh&&Re.batching===!1||!vt.isBatchedMesh&&Re.batching===!0||vt.isBatchedMesh&&Re.batchingColor===!0&&vt.colorTexture===null||vt.isBatchedMesh&&Re.batchingColor===!1&&vt.colorTexture!==null||vt.isInstancedMesh&&Re.instancing===!1||!vt.isInstancedMesh&&Re.instancing===!0||vt.isSkinnedMesh&&Re.skinning===!1||!vt.isSkinnedMesh&&Re.skinning===!0||vt.isInstancedMesh&&Re.instancingColor===!0&&vt.instanceColor===null||vt.isInstancedMesh&&Re.instancingColor===!1&&vt.instanceColor!==null||vt.isInstancedMesh&&Re.instancingMorph===!0&&vt.morphTexture===null||vt.isInstancedMesh&&Re.instancingMorph===!1&&vt.morphTexture!==null||Re.envMap!==Me||Ut.fog===!0&&Re.fog!==se||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==kt.numPlanes||Re.numIntersection!==kt.numIntersection)||Re.vertexAlphas!==Ie||Re.vertexTangents!==Ue||Re.morphTargets!==xe||Re.morphNormals!==ke||Re.morphColors!==Ze||Re.toneMapping!==Xe||Re.morphTargetsCount!==qe)&&(He=!0):(He=!0,Re.__version=Ut.version);let ti=Re.currentProgram;He===!0&&(ti=Cs(Ut,gt,vt));let Wi=!1,zn=!1,Is=!1,sn=ti.getUniforms(),ci=Re.uniforms;if(Vt.useProgram(ti.program)&&(Wi=!0,zn=!0,Is=!0),Ut.id!==S&&(S=Ut.id,zn=!0),Wi||y!==P){Vt.buffers.depth.getReversed()?(X.copy(P.projectionMatrix),e0(X),n0(X),sn.setValue(L,"projectionMatrix",X)):sn.setValue(L,"projectionMatrix",P.projectionMatrix),sn.setValue(L,"viewMatrix",P.matrixWorldInverse);let Yn=sn.map.cameraPosition;Yn!==void 0&&Yn.setValue(L,it.setFromMatrixPosition(P.matrixWorld)),Gt.logarithmicDepthBuffer&&sn.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Ut.isMeshPhongMaterial||Ut.isMeshToonMaterial||Ut.isMeshLambertMaterial||Ut.isMeshBasicMaterial||Ut.isMeshStandardMaterial||Ut.isShaderMaterial)&&sn.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,zn=!0,Is=!0)}if(vt.isSkinnedMesh){sn.setOptional(L,vt,"bindMatrix"),sn.setOptional(L,vt,"bindMatrixInverse");let qn=vt.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),sn.setValue(L,"boneTexture",qn.boneTexture,C))}vt.isBatchedMesh&&(sn.setOptional(L,vt,"batchingTexture"),sn.setValue(L,"batchingTexture",vt._matricesTexture,C),sn.setOptional(L,vt,"batchingIdTexture"),sn.setValue(L,"batchingIdTexture",vt._indirectTexture,C),sn.setOptional(L,vt,"batchingColorTexture"),vt._colorsTexture!==null&&sn.setValue(L,"batchingColorTexture",vt._colorsTexture,C));let Ps=It.morphAttributes;if((Ps.position!==void 0||Ps.normal!==void 0||Ps.color!==void 0)&&me.update(vt,It,ti),(zn||Re.receiveShadow!==vt.receiveShadow)&&(Re.receiveShadow=vt.receiveShadow,sn.setValue(L,"receiveShadow",vt.receiveShadow)),Ut.isMeshGouraudMaterial&&Ut.envMap!==null&&(ci.envMap.value=Me,ci.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),Ut.isMeshStandardMaterial&&Ut.envMap===null&&gt.environment!==null&&(ci.envMapIntensity.value=gt.environmentIntensity),zn&&(sn.setValue(L,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&Rl(ci,Is),se&&Ut.fog===!0&&Nt.refreshFogUniforms(ci,se),Nt.refreshMaterialUniforms(ci,Ut,E,q,m.state.transmissionRenderTarget[P.id]),Tr.upload(L,io(Re),ci,C)),Ut.isShaderMaterial&&Ut.uniformsNeedUpdate===!0&&(Tr.upload(L,io(Re),ci,C),Ut.uniformsNeedUpdate=!1),Ut.isSpriteMaterial&&sn.setValue(L,"center",vt.center),sn.setValue(L,"modelViewMatrix",vt.modelViewMatrix),sn.setValue(L,"normalMatrix",vt.normalMatrix),sn.setValue(L,"modelMatrix",vt.matrixWorld),Ut.isShaderMaterial||Ut.isRawShaderMaterial){let qn=Ut.uniformsGroups;for(let Yn=0,Ui=qn.length;Yn<Ui;Yn++){let ro=qn[Yn];pt.update(ro,ti),pt.bind(ro,ti)}}return ti}function Rl(P,gt){P.ambientLightColor.needsUpdate=gt,P.lightProbe.needsUpdate=gt,P.directionalLights.needsUpdate=gt,P.directionalLightShadows.needsUpdate=gt,P.pointLights.needsUpdate=gt,P.pointLightShadows.needsUpdate=gt,P.spotLights.needsUpdate=gt,P.spotLightShadows.needsUpdate=gt,P.rectAreaLights.needsUpdate=gt,P.hemisphereLights.needsUpdate=gt}function Cl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(P,gt,It){Ot.get(P.texture).__webglTexture=gt,Ot.get(P.depthTexture).__webglTexture=It;let Ut=Ot.get(P);Ut.__hasExternalTextures=!0,Ut.__autoAllocateDepthBuffer=It===void 0,Ut.__autoAllocateDepthBuffer||wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ut.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,gt){let It=Ot.get(P);It.__webglFramebuffer=gt,It.__useDefaultFramebuffer=gt===void 0},this.setRenderTarget=function(P,gt=0,It=0){I=P,R=gt,T=It;let Ut=!0,vt=null,se=!1,ue=!1;if(P){let Me=Ot.get(P);if(Me.__useDefaultFramebuffer!==void 0)Vt.bindFramebuffer(L.FRAMEBUFFER,null),Ut=!1;else if(Me.__webglFramebuffer===void 0)C.setupRenderTarget(P);else if(Me.__hasExternalTextures)C.rebindTextures(P,Ot.get(P.texture).__webglTexture,Ot.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let xe=P.depthTexture;if(Me.__boundDepthTexture!==xe){if(xe!==null&&Ot.has(xe)&&(P.width!==xe.image.width||P.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(P)}}let Ie=P.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ue=!0);let Ue=Ot.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ue[gt])?vt=Ue[gt][It]:vt=Ue[gt],se=!0):P.samples>0&&C.useMultisampledRTT(P)===!1?vt=Ot.get(P).__webglMultisampledFramebuffer:Array.isArray(Ue)?vt=Ue[It]:vt=Ue,A.copy(P.viewport),W.copy(P.scissor),O=P.scissorTest}else A.copy(ct).multiplyScalar(E).floor(),W.copy(At).multiplyScalar(E).floor(),O=Rt;if(Vt.bindFramebuffer(L.FRAMEBUFFER,vt)&&Ut&&Vt.drawBuffers(P,vt),Vt.viewport(A),Vt.scissor(W),Vt.setScissorTest(O),se){let Me=Ot.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Me.__webglTexture,It)}else if(ue){let Me=Ot.get(P.texture),Ie=gt||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.__webglTexture,It||0,Ie)}S=-1},this.readRenderTargetPixels=function(P,gt,It,Ut,vt,se,ue){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ot.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ue!==void 0&&(Se=Se[ue]),Se){Vt.bindFramebuffer(L.FRAMEBUFFER,Se);try{let Me=P.texture,Ie=Me.format,Ue=Me.type;if(!Gt.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}gt>=0&&gt<=P.width-Ut&&It>=0&&It<=P.height-vt&&L.readPixels(gt,It,Ut,vt,Te.convert(Ie),Te.convert(Ue),se)}finally{let Me=I!==null?Ot.get(I).__webglFramebuffer:null;Vt.bindFramebuffer(L.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(P,gt,It,Ut,vt,se,ue){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ot.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ue!==void 0&&(Se=Se[ue]),Se){let Me=P.texture,Ie=Me.format,Ue=Me.type;if(!Gt.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(gt>=0&&gt<=P.width-Ut&&It>=0&&It<=P.height-vt){Vt.bindFramebuffer(L.FRAMEBUFFER,Se);let xe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.bufferData(L.PIXEL_PACK_BUFFER,se.byteLength,L.STREAM_READ),L.readPixels(gt,It,Ut,vt,Te.convert(Ie),Te.convert(Ue),0);let ke=I!==null?Ot.get(I).__webglFramebuffer:null;Vt.bindFramebuffer(L.FRAMEBUFFER,ke);let Ze=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await t0(L,Ze,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,se),L.deleteBuffer(xe),L.deleteSync(Ze),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,gt=null,It=0){P.isTexture!==!0&&(go("WebGLRenderer: copyFramebufferToTexture function signature has changed."),gt=arguments[0]||null,P=arguments[1]);let Ut=Math.pow(2,-It),vt=Math.floor(P.image.width*Ut),se=Math.floor(P.image.height*Ut),ue=gt!==null?gt.x:0,Se=gt!==null?gt.y:0;C.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,It,0,0,ue,Se,vt,se),Vt.unbindTexture()},this.copyTextureToTexture=function(P,gt,It=null,Ut=null,vt=0){P.isTexture!==!0&&(go("WebGLRenderer: copyTextureToTexture function signature has changed."),Ut=arguments[0]||null,P=arguments[1],gt=arguments[2],vt=arguments[3]||0,It=null);let se,ue,Se,Me,Ie,Ue,xe,ke,Ze,Xe=P.isCompressedTexture?P.mipmaps[vt]:P.image;It!==null?(se=It.max.x-It.min.x,ue=It.max.y-It.min.y,Se=It.isBox3?It.max.z-It.min.z:1,Me=It.min.x,Ie=It.min.y,Ue=It.isBox3?It.min.z:0):(se=Xe.width,ue=Xe.height,Se=Xe.depth||1,Me=0,Ie=0,Ue=0),Ut!==null?(xe=Ut.x,ke=Ut.y,Ze=Ut.z):(xe=0,ke=0,Ze=0);let Je=Te.convert(gt.format),qe=Te.convert(gt.type),Re;gt.isData3DTexture?(C.setTexture3D(gt,0),Re=L.TEXTURE_3D):gt.isDataArrayTexture||gt.isCompressedArrayTexture?(C.setTexture2DArray(gt,0),Re=L.TEXTURE_2D_ARRAY):(C.setTexture2D(gt,0),Re=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,gt.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,gt.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,gt.unpackAlignment);let mn=L.getParameter(L.UNPACK_ROW_LENGTH),He=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ti=L.getParameter(L.UNPACK_SKIP_PIXELS),Wi=L.getParameter(L.UNPACK_SKIP_ROWS),zn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Xe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Me),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ie),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ue);let Is=P.isDataArrayTexture||P.isData3DTexture,sn=gt.isDataArrayTexture||gt.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let ci=Ot.get(P),Ps=Ot.get(gt),qn=Ot.get(ci.__renderTarget),Yn=Ot.get(Ps.__renderTarget);Vt.bindFramebuffer(L.READ_FRAMEBUFFER,qn.__webglFramebuffer),Vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let Ui=0;Ui<Se;Ui++)Is&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.get(P).__webglTexture,vt,Ue+Ui),P.isDepthTexture?(sn&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.get(gt).__webglTexture,vt,Ze+Ui),L.blitFramebuffer(Me,Ie,se,ue,xe,ke,se,ue,L.DEPTH_BUFFER_BIT,L.NEAREST)):sn?L.copyTexSubImage3D(Re,vt,xe,ke,Ze+Ui,Me,Ie,se,ue):L.copyTexSubImage2D(Re,vt,xe,ke,Ze+Ui,Me,Ie,se,ue);Vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else sn?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(Re,vt,xe,ke,Ze,se,ue,Se,Je,qe,Xe.data):gt.isCompressedArrayTexture?L.compressedTexSubImage3D(Re,vt,xe,ke,Ze,se,ue,Se,Je,Xe.data):L.texSubImage3D(Re,vt,xe,ke,Ze,se,ue,Se,Je,qe,Xe):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,vt,xe,ke,se,ue,Je,qe,Xe.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,vt,xe,ke,Xe.width,Xe.height,Je,Xe.data):L.texSubImage2D(L.TEXTURE_2D,vt,xe,ke,se,ue,Je,qe,Xe);L.pixelStorei(L.UNPACK_ROW_LENGTH,mn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,He),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ti),L.pixelStorei(L.UNPACK_SKIP_ROWS,Wi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zn),vt===0&&gt.generateMipmaps&&L.generateMipmap(Re),Vt.unbindTexture()},this.copyTextureToTexture3D=function(P,gt,It=null,Ut=null,vt=0){return P.isTexture!==!0&&(go("WebGLRenderer: copyTextureToTexture3D function signature has changed."),It=arguments[0]||null,Ut=arguments[1]||null,P=arguments[2],gt=arguments[3],vt=arguments[4]||0),go('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,gt,It,Ut,vt)},this.initRenderTarget=function(P){Ot.get(P).__webglFramebuffer===void 0&&C.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),Vt.unbindTexture()},this.resetState=function(){R=0,T=0,I=null,Vt.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}},Fr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bs=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new ot,Co=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Io=class extends Ms{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gr,ho=new ot,xr=new ot,vr=new ot,yr=new Yt,uo=new Yt,ld=new ze,va=new ot,fo=new ot,ya=new ot,wf=new Yt,rc=new Yt,Ef=new Yt,Va=class extends pn{constructor(t=new Io){if(super(),this.isSprite=!0,this.type="Sprite",gr===void 0){gr=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ha(e,5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute("position",new Co(n,3,0,!1)),gr.setAttribute("uv",new Co(n,2,3,!1))}this.geometry=gr,this.material=t,this.center=new Yt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xr.setFromMatrixScale(this.matrixWorld),ld.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xr.multiplyScalar(-vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;_a(va.set(-.5,-.5,0),vr,o,xr,s,r),_a(fo.set(.5,-.5,0),vr,o,xr,s,r),_a(ya.set(.5,.5,0),vr,o,xr,s,r),wf.set(0,0),rc.set(1,0),Ef.set(1,1);let a=t.ray.intersectTriangle(va,fo,ya,!1,ho);if(a===null&&(_a(fo.set(-.5,.5,0),vr,o,xr,s,r),rc.set(0,1),a=t.ray.intersectTriangle(va,ya,fo,!1,ho),a===null))return;let l=t.ray.origin.distanceTo(ho);l<t.near||l>t.far||e.push({distance:l,point:ho.clone(),uv:ms.getInterpolation(ho,va,fo,ya,wf,rc,Ef,new Yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _a(i,t,e,n,s,r){yr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(uo.x=r*yr.x-s*yr.y,uo.y=s*yr.x+r*yr.y):uo.copy(yr),i.copy(t),i.x+=uo.x,i.y+=uo.y,i.applyMatrix4(ld)}var Ma=new ot,Tf=new ot,Ga=class extends pn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Ma.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Ma);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ma.setFromMatrixPosition(t.matrixWorld),Tf.setFromMatrixPosition(this.matrixWorld);let n=Ma.distanceTo(Tf)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var hh=class extends An{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ii,h=ii,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=class extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_r=new ze,Af=new ze,ba=[],Rf=new es,Zv=new ze,po=new Fe,mo=new ns,Zn=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),Rf.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(Rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),mo.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),t.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Af.multiplyMatrices(n,_r),po.matrixWorld=Af,po.raycast(t,ba);for(let o=0,a=ba.length;o<a;o++){let l=ba[o];l.instanceId=r,l.object=this,e.push(l)}ba.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(s*this.count),s,this.count,Vh,Bi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Jn=class extends An{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Yt:new ot);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new ot,s=[],r=[],o=[],a=new ot,l=new ze;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new ot)}r[0]=new ot,o[0]=new ot;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ln(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ln(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Po=class extends di{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uh=class extends Po{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Sa=new ot,oc=new Zh,ac=new Zh,lc=new Zh,fh=class extends di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ot){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),c=Sa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),oc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,g),ac.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,g),lc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ac.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),lc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(oc.calc(l),ac.calc(l),lc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Jv(i,t){let e=1-i;return e*e*t}function Kv(i,t){return 2*(1-i)*i*t}function jv(i,t){return i*i*t}function Mo(i,t,e,n){return Jv(i,t)+Kv(i,e)+jv(i,n)}function Qv(i,t){let e=1-i;return e*e*e*t}function ty(i,t){let e=1-i;return 3*e*e*i*t}function ey(i,t){return 3*(1-i)*i*i*t}function ny(i,t){return i*i*i*t}function bo(i,t,e,n,s){return Qv(i,t)+ty(i,e)+ey(i,n)+ny(i,s)}var Wa=class extends di{constructor(t=new Yt,e=new Yt,n=new Yt,s=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,s.x,r.x,o.x,a.x),bo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dh=class extends di{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,s.x,r.x,o.x,a.x),bo(t,s.y,r.y,o.y,a.y),bo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends di{constructor(t=new Yt,e=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ph=class extends di{constructor(t=new ot,e=new ot){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends di{constructor(t=new Yt,e=new Yt,n=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,s.x,r.x,o.x),Mo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mh=class extends di{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,s.x,r.x,o.x),Mo(t,s.y,r.y,o.y),Mo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Cf(a,l.x,c.x,h.x,u.x),Cf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Yt().fromArray(s))}return this}},gh=Object.freeze({__proto__:null,ArcCurve:uh,CatmullRomCurve3:fh,CubicBezierCurve:Wa,CubicBezierCurve3:dh,EllipseCurve:Po,LineCurve:Xa,LineCurve3:ph,QuadraticBezierCurve:qa,QuadraticBezierCurve3:mh,SplineCurve:Ya}),xh=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gh[s.type]().fromJSON(s))}return this}},$a=class extends xh{constructor(t){super(),this.type="Path",this.currentPoint=new Yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xa(this.currentPoint.clone(),new Yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qa(this.currentPoint.clone(),new Yt(t,e),new Yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Wa(this.currentPoint.clone(),new Yt(t,e),new Yt(n,s),new Yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Po(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Do=class i extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ot,h=new Yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},si=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],g=n/2,m=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function b(){let x=new ot,U=new ot,R=0,T=(e-t)/n;for(let I=0;I<=r;I++){let S=[],y=I/r,A=y*(e-t)+t;for(let W=0;W<=s;W++){let O=W/s,D=O*l+a,B=Math.sin(D),k=Math.cos(D);U.x=A*B,U.y=-y*n+g,U.z=A*k,u.push(U.x,U.y,U.z),x.set(B,T,k).normalize(),f.push(x.x,x.y,x.z),d.push(O,1-y),S.push(p++)}v.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let y=v[S][I],A=v[S+1][I],W=v[S+1][I+1],O=v[S][I+1];(t>0||S!==0)&&(h.push(y,A,O),R+=3),(e>0||S!==r-1)&&(h.push(A,W,O),R+=3)}c.addGroup(m,R,0),m+=R}function M(x){let U=p,R=new Yt,T=new ot,I=0,S=x===!0?t:e,y=x===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),p++;let A=p;for(let W=0;W<=s;W++){let D=W/s*l+a,B=Math.cos(D),k=Math.sin(D);T.x=S*k,T.y=g*y,T.z=S*B,u.push(T.x,T.y,T.z),f.push(0,y,0),R.x=B*.5+.5,R.y=k*.5*y+.5,d.push(R.x,R.y),p++}for(let W=0;W<s;W++){let O=U+W,D=A+W;x===!0?h.push(D,D+1,O):h.push(D+1,D,O),I+=3}c.addGroup(m,I,x===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Za=class i extends We{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new ot,x=new ot,U=new ot;for(let R=0;R<e.length;R+=3)d(e[R+0],M),d(e[R+1],x),d(e[R+2],U),l(M,x,U,b)}function l(b,M,x,U){let R=U+1,T=[];for(let I=0;I<=R;I++){T[I]=[];let S=b.clone().lerp(x,I/R),y=M.clone().lerp(x,I/R),A=R-I;for(let W=0;W<=A;W++)W===0&&I===R?T[I][W]=S:T[I][W]=S.clone().lerp(y,W/A)}for(let I=0;I<R;I++)for(let S=0;S<2*(R-I)-1;S++){let y=Math.floor(S/2);S%2===0?(f(T[I][y+1]),f(T[I+1][y]),f(T[I][y])):(f(T[I][y+1]),f(T[I+1][y+1]),f(T[I+1][y]))}}function c(b){let M=new ot;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(b),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let b=new ot;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let x=g(b)/2/Math.PI+.5,U=m(b)/Math.PI+.5;o.push(x,1-U)}p(),u()}function u(){for(let b=0;b<o.length;b+=6){let M=o[b+0],x=o[b+2],U=o[b+4],R=Math.max(M,x,U),T=Math.min(M,x,U);R>.9&&T<.1&&(M<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),U<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,M){let x=b*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function p(){let b=new ot,M=new ot,x=new ot,U=new ot,R=new Yt,T=new Yt,I=new Yt;for(let S=0,y=0;S<r.length;S+=9,y+=6){b.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),R.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),U.copy(b).add(M).add(x).divideScalar(3);let A=g(U);v(R,y+0,b,A),v(T,y+2,M,A),v(I,y+4,x,A)}}function v(b,M,x,U){U<0&&b.x===1&&(o[M]=b.x-1),x.x===0&&x.z===0&&(o[M]=U/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Ja=class i extends Za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var pi=class extends $a{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new $a().fromJSON(s))}return this}},iy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=ly(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)u=i[p],f=i[p+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Lo(r,o,e,a,l,d,0),o}};function cd(i,t,e,n,s){let r,o;if(s===yy(i,t,e,n)>0)for(r=t;r<e;r+=n)o=If(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=If(r,i[r],i[r+1],o);return o&&ll(o,o.next)&&(No(o),o=o.next),o}function Xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ll(e,e.next)||fn(e.prev,e,e.next)===0)){if(No(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Lo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&dy(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ry(i,n,s,r):sy(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),No(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=oy(Xs(i),t,e),Lo(i,t,e,n,s,r,2)):o===2&&ay(i,t,e,n,s,r):Lo(Xs(i),t,e,n,s,r,1);break}}}function sy(i){let t=i.prev,e=i,n=i.next;if(fn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&br(s,a,r,l,o,c,p.x,p.y)&&fn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ry(i,t,e,n){let s=i.prev,r=i,o=i.next;if(fn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,m=vh(d,p,t,e,n),b=vh(v,g,t,e,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=m&&x&&x.z<=b;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&br(a,h,l,u,c,f,M.x,M.y)&&fn(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&br(a,h,l,u,c,f,x.x,x.y)&&fn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&br(a,h,l,u,c,f,M.x,M.y)&&fn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&br(a,h,l,u,c,f,x.x,x.y)&&fn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function oy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ll(s,r)&&hd(s,n,n.next,r)&&Uo(s,r)&&Uo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),No(n),No(n.next),n=i=r),n=n.next}while(n!==i);return Xs(n)}function ay(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gy(o,a)){let l=ud(o,a);o=Xs(o,o.next),l=Xs(l,l.next),Lo(o,t,e,n,s,r,0),Lo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ly(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=cd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(my(c));for(s.sort(cy),r=0;r<s.length;r++)e=hy(s[r],e);return e}function cy(i,t){return i.x-t.x}function hy(i,t){let e=uy(i,t);if(!e)return t;let n=ud(e,i);return Xs(n,n.next),Xs(e,e.next)}function uy(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&br(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Uo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&fy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function fy(i,t){return fn(i.prev,i,t.prev)<0&&fn(t.next,i,i.next)<0}function dy(i,t,e,n){let s=i;do s.z===0&&(s.z=vh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,py(s)}function py(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function vh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function my(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function br(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function gy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xy(i,t)&&(Uo(i,t)&&Uo(t,i)&&vy(i,t)&&(fn(i.prev,i,t.prev)||fn(i,t.prev,t))||ll(i,t)&&fn(i.prev,i,i.next)>0&&fn(t.prev,t,t.next)>0)}function fn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ll(i,t){return i.x===t.x&&i.y===t.y}function hd(i,t,e,n){let s=Ea(fn(i,t,e)),r=Ea(fn(i,t,n)),o=Ea(fn(e,n,i)),a=Ea(fn(e,n,t));return!!(s!==r&&o!==a||s===0&&wa(i,e,t)||r===0&&wa(i,n,t)||o===0&&wa(e,i,n)||a===0&&wa(e,t,n))}function wa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ea(i){return i>0?1:i<0?-1:0}function xy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Uo(i,t){return fn(i.prev,i,i.next)<0?fn(i,t,i.next)>=0&&fn(i,i.prev,t)>=0:fn(i,t,i.prev)<0||fn(i,i.next,t)<0}function vy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ud(i,t){let e=new yh(i.i,i.x,i.y),n=new yh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function If(i,t,e,n){let s=new yh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pf(t),Df(n,t);let o=t.length;e.forEach(Pf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Df(n,e[l]);let a=iy.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Df(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ka=class i extends We{constructor(t=new pi([new Yt(.5,.5),new Yt(-.5,.5),new Yt(-.5,-.5),new Yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:_y,M,x=!1,U,R,T,I;m&&(M=m.getSpacedPoints(h),x=!0,f=!1,U=m.computeFrenetFrames(h,!1),R=new ot,T=new ot,I=new ot),f||(g=0,d=0,p=0,v=0);let S=a.extractPoints(c),y=S.shape,A=S.holes;if(!gs.isClockWise(y)){y=y.reverse();for(let lt=0,xt=A.length;lt<xt;lt++){let L=A[lt];gs.isClockWise(L)&&(A[lt]=L.reverse())}}let O=gs.triangulateShape(y,A),D=y;for(let lt=0,xt=A.length;lt<xt;lt++){let L=A[lt];y=y.concat(L)}function B(lt,xt,L){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(xt,L)}let k=y.length,q=O.length;function E(lt,xt,L){let Ht,wt,Gt,Vt=lt.x-xt.x,yt=lt.y-xt.y,Ot=L.x-lt.x,C=L.y-lt.y,w=Vt*Vt+yt*yt,ut=Vt*C-yt*Ot;if(Math.abs(ut)>Number.EPSILON){let $=Math.sqrt(w),mt=Math.sqrt(Ot*Ot+C*C),et=xt.x-yt/$,Mt=xt.y+Vt/$,Nt=L.x-C/mt,$t=L.y+Ot/mt,qt=((Nt-et)*C-($t-Mt)*Ot)/(Vt*C-yt*Ot);Ht=et+Vt*qt-lt.x,wt=Mt+yt*qt-lt.y;let kt=Ht*Ht+wt*wt;if(kt<=2)return new Yt(Ht,wt);Gt=Math.sqrt(kt/2)}else{let $=!1;Vt>Number.EPSILON?Ot>Number.EPSILON&&($=!0):Vt<-Number.EPSILON?Ot<-Number.EPSILON&&($=!0):Math.sign(yt)===Math.sign(C)&&($=!0),$?(Ht=-yt,wt=Vt,Gt=Math.sqrt(w)):(Ht=Vt,wt=yt,Gt=Math.sqrt(w/2))}return new Yt(Ht/Gt,wt/Gt)}let tt=[];for(let lt=0,xt=D.length,L=xt-1,Ht=lt+1;lt<xt;lt++,L++,Ht++)L===xt&&(L=0),Ht===xt&&(Ht=0),tt[lt]=E(D[lt],D[L],D[Ht]);let ht=[],ct,At=tt.concat();for(let lt=0,xt=A.length;lt<xt;lt++){let L=A[lt];ct=[];for(let Ht=0,wt=L.length,Gt=wt-1,Vt=Ht+1;Ht<wt;Ht++,Gt++,Vt++)Gt===wt&&(Gt=0),Vt===wt&&(Vt=0),ct[Ht]=E(L[Ht],L[Gt],L[Vt]);ht.push(ct),At=At.concat(ct)}for(let lt=0;lt<g;lt++){let xt=lt/g,L=d*Math.cos(xt*Math.PI/2),Ht=p*Math.sin(xt*Math.PI/2)+v;for(let wt=0,Gt=D.length;wt<Gt;wt++){let Vt=B(D[wt],tt[wt],Ht);X(Vt.x,Vt.y,-L)}for(let wt=0,Gt=A.length;wt<Gt;wt++){let Vt=A[wt];ct=ht[wt];for(let yt=0,Ot=Vt.length;yt<Ot;yt++){let C=B(Vt[yt],ct[yt],Ht);X(C.x,C.y,-L)}}}let Rt=p+v;for(let lt=0;lt<k;lt++){let xt=f?B(y[lt],At[lt],Rt):y[lt];x?(T.copy(U.normals[0]).multiplyScalar(xt.x),R.copy(U.binormals[0]).multiplyScalar(xt.y),I.copy(M[0]).add(T).add(R),X(I.x,I.y,I.z)):X(xt.x,xt.y,0)}for(let lt=1;lt<=h;lt++)for(let xt=0;xt<k;xt++){let L=f?B(y[xt],At[xt],Rt):y[xt];x?(T.copy(U.normals[lt]).multiplyScalar(L.x),R.copy(U.binormals[lt]).multiplyScalar(L.y),I.copy(M[lt]).add(T).add(R),X(I.x,I.y,I.z)):X(L.x,L.y,u/h*lt)}for(let lt=g-1;lt>=0;lt--){let xt=lt/g,L=d*Math.cos(xt*Math.PI/2),Ht=p*Math.sin(xt*Math.PI/2)+v;for(let wt=0,Gt=D.length;wt<Gt;wt++){let Vt=B(D[wt],tt[wt],Ht);X(Vt.x,Vt.y,u+L)}for(let wt=0,Gt=A.length;wt<Gt;wt++){let Vt=A[wt];ct=ht[wt];for(let yt=0,Ot=Vt.length;yt<Ot;yt++){let C=B(Vt[yt],ct[yt],Ht);x?X(C.x,C.y+M[h-1].y,M[h-1].x+L):X(C.x,C.y,u+L)}}}z(),K();function z(){let lt=s.length/3;if(f){let xt=0,L=k*xt;for(let Ht=0;Ht<q;Ht++){let wt=O[Ht];N(wt[2]+L,wt[1]+L,wt[0]+L)}xt=h+g*2,L=k*xt;for(let Ht=0;Ht<q;Ht++){let wt=O[Ht];N(wt[0]+L,wt[1]+L,wt[2]+L)}}else{for(let xt=0;xt<q;xt++){let L=O[xt];N(L[2],L[1],L[0])}for(let xt=0;xt<q;xt++){let L=O[xt];N(L[0]+k*h,L[1]+k*h,L[2]+k*h)}}n.addGroup(lt,s.length/3-lt,0)}function K(){let lt=s.length/3,xt=0;Tt(D,xt),xt+=D.length;for(let L=0,Ht=A.length;L<Ht;L++){let wt=A[L];Tt(wt,xt),xt+=wt.length}n.addGroup(lt,s.length/3-lt,1)}function Tt(lt,xt){let L=lt.length;for(;--L>=0;){let Ht=L,wt=L-1;wt<0&&(wt=lt.length-1);for(let Gt=0,Vt=h+g*2;Gt<Vt;Gt++){let yt=k*Gt,Ot=k*(Gt+1),C=xt+Ht+yt,w=xt+wt+yt,ut=xt+wt+Ot,$=xt+Ht+Ot;it(C,w,ut,$)}}}function X(lt,xt,L){l.push(lt),l.push(xt),l.push(L)}function N(lt,xt,L){bt(lt),bt(xt),bt(L);let Ht=s.length/3,wt=b.generateTopUV(n,s,Ht-3,Ht-2,Ht-1);Pt(wt[0]),Pt(wt[1]),Pt(wt[2])}function it(lt,xt,L,Ht){bt(lt),bt(xt),bt(Ht),bt(xt),bt(L),bt(Ht);let wt=s.length/3,Gt=b.generateSideWallUV(n,s,wt-6,wt-3,wt-2,wt-1);Pt(Gt[0]),Pt(Gt[1]),Pt(Gt[3]),Pt(Gt[1]),Pt(Gt[2]),Pt(Gt[3])}function bt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function Pt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return My(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gh[s.type]().fromJSON(s)),new i(n,t.options)}},_y={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Yt(r,o),new Yt(a,l),new Yt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Yt(o,1-l),new Yt(c,1-u),new Yt(f,1-p),new Yt(v,1-m)]:[new Yt(a,1-l),new Yt(h,1-u),new Yt(d,1-p),new Yt(g,1-m)]}};function My(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qs=class i extends Za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ys=class i extends We{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new ot,p=new Yt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let b=m+g,M=b,x=b+n+1,U=b+n+2,R=b+1;a.push(M,x,R),a.push(x,U,R)}}this.setIndex(a),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ss=class i extends We{constructor(t=new pi([new Yt(0,.5),new Yt(-.5,-.5),new Yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;gs.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];gs.isClockWise(b)===!0&&(p[g]=b.reverse())}let v=gs.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];d=d.concat(b)}for(let g=0,m=d.length;g<m;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,m=v.length;g<m;g++){let b=v[g],M=b[0]+u,x=b[1]+u,U=b[2]+u;n.push(M,x,U),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return by(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function by(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ss=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new ot,f=new ot,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let U=0;U<=e;U++){let R=U/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+M*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(R+x,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let M=h[m][b+1],x=h[m][b],U=h[m+1][b],R=h[m+1][b+1];(m!==0||o>0)&&d.push(M,x,R),(m!==n-1||l<Math.PI)&&d.push(x,U,R)}this.setIndex(d),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ja=class extends rn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},je=class extends Ms{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kf,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ta(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Br=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_h=class extends Br{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=t,a=2*e-n;break;case Cu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ru:o=t,l=2*n-e;break;case Cu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,b=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let U=0;U!==a;++U)r[U]=m*o[h+U]+b*o[c+U]+M*o[l+U]+x*o[u+U];return r}},Mh=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},bh=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ta(e,this.TimeBufferType),this.values=Ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ta(t.times,Array),values:Ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _h(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case Yc:e=this.InterpolantFactoryMethodLinear;break;case Dl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Sy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=Yc;var $s=class extends Ai{constructor(t,e,n){super(t,e,n)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Da;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends Ai{};Sh.prototype.ValueTypeName="color";var wh=class extends Ai{};wh.prototype.ValueTypeName="number";var Eh=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)zi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qa=class extends Ai{InterpolantFactoryMethodLinear(t){return new Eh(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends Ai{constructor(t,e,n){super(t,e,n)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Da;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends Ai{};Th.prototype.ValueTypeName="vector";var Lf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ah=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},wy=new Ah,Fo=class{constructor(t){this.manager=t!==void 0?t:wy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rh=class extends Fo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Lf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=To("img");function l(){h(),Lf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var tl=class extends Fo{constructor(t){super(t)}load(t,e,n,s){let r=new An,o=new Rh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},el=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},nl=class extends el{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cc=new ze,Uf=new ot,Nf=new ot,Ch=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uf),Nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nf),e.updateMatrixWorld(),cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ih=class extends Ch{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends el{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var il=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ff(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ff();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Ff(){return performance.now()}var Jh="\\[\\]\\.:\\/",Ey=new RegExp("["+Jh+"]","g"),Kh="[^"+Jh+"]",Ty="[^"+Jh.replace("\\.","")+"]",Ay=/((?:WC+[\/:])*)/.source.replace("WC",Kh),Ry=/(WCOD+)?/.source.replace("WCOD",Ty),Cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),Iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),Py=new RegExp("^"+Ay+Ry+Cy+Iy+"$"),Dy=["material","materials","bones","map"],Ph=class{constructor(t,e,n){let s=n||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ln=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ey,"")}static parseTrackName(t){let e=Py.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=Ph;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l_=new Float32Array(1);var Bf=new ze,sl=class{constructor(t,e,n=0,s=1/0){this.ray=new Fa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(t,e=!0,n=[]){return Dh(t,this,n,e),n.sort(Of),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Dh(t[s],this,n,e);return n.sort(Of),n}};function Of(i,t){return i.distance-t.distance}function Dh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Dh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var cl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ly=new Vi(-1,1,1,-1,0,1),jh=class extends We{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}},Uy=new jh,Es=class{constructor(t){this._mesh=new Fe(Uy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ly)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Gr=class extends ri{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof rn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ws.clone(t.uniforms),this.material=new rn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Es(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Bo=class extends ri{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},hl=class extends ri{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ul=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Yt);this._width=n.width,this._height=n.height,e=new dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gr(cl),this.copyPass.material.blending=Oi,this.clock=new il}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Bo!==void 0&&(o instanceof Bo?n=!0:o instanceof hl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fl=class extends ri{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ve}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var fd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Wr=class i extends ri{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Yt(t.x,t.y):new Yt(256,256),this.clearColor=new ve(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new dn(r,o,{type:Bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new dn(r,o,{type:Bn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new dn(r,o,{type:Bn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=fd;this.highPassUniforms=ws.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Yt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ot(1,1,1),new ot(1,1,1),new ot(1,1,1),new ot(1,1,1),new ot(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=cl;this.copyUniforms=ws.clone(h.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:vs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ve,this.oldClearAlpha=1,this.basic=new wn,this.fsQuad=new Es(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Yt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new rn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Yt(.5,.5)},direction:{value:new Yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}};Wr.BlurDirectionX=new Yt(1,0);Wr.BlurDirectionY=new Yt(0,1);var dd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var dl=class extends ri{constructor(){super();let t=dd;this.uniforms=ws.clone(t.uniforms),this.material=new ja({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Es(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ge.getTransfer(this._outputColorSpace)===Ke&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===kr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Xn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new We,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=pd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let p=pd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function pd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new en(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Oo(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let b=0,M=a.length;b<M;b++){let x=a[b],U=i.attributes[x];l[x]=new U.constructor(new U.array.constructor(U.count*U.itemSize),U.itemSize,U.normalized);let R=i.morphAttributes[x];R&&(c[x]||(c[x]=[]),R.forEach((T,I)=>{let S=new T.array.constructor(T.count*T.itemSize);c[x][I]=new T.constructor(S,T.itemSize,T.normalized)}))}let d=t*.5,p=Math.log10(1/t),v=Math.pow(10,p),g=d*v;for(let b=0;b<r;b++){let M=n?n.getX(b):b,x="";for(let U=0,R=a.length;U<R;U++){let T=a[U],I=i.getAttribute(T),S=I.itemSize;for(let y=0;y<S;y++)x+=`${~~(I[u[y]](M)*v+g)},`}if(x in e)h.push(e[x]);else{for(let U=0,R=a.length;U<R;U++){let T=a[U],I=i.getAttribute(T),S=i.morphAttributes[T],y=I.itemSize,A=l[T],W=c[T];for(let O=0;O<y;O++){let D=u[O],B=f[O];if(A[B](o,I[D](M)),S)for(let k=0,q=S.length;k<q;k++)W[k][B](o,S[k][D](M))}}e[x]=o,h.push(o),o++}}let m=i.clone();for(let b in i.attributes){let M=l[b];if(m.setAttribute(b,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),b in c)for(let x=0;x<c[b].length;x++){let U=c[b][x];m.morphAttributes[b][x]=new U.constructor(U.array.slice(0,o*U.itemSize),U.itemSize,U.normalized)}}return m.setIndex(h),m}function $e(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Xr=(i,t=2)=>Math.round(i*10**t)/10**t;function In(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l?Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)):0;return Math.hypot(i-e-o*c,t-n-a*c)}function rs(i,t){let e=[...i].sort((x,U)=>x[0]-U[0]||x[1]-U[1]),n=(x,U,R)=>(U[0]-x[0])*(R[1]-x[1])-(U[1]-x[1])*(R[0]-x[0]),s=[],r=[];for(let x of e){for(;s.length>=2&&n(s[s.length-2],s[s.length-1],x)<=0;)s.pop();s.push(x)}for(let x of e.reverse()){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],x)<=0;)r.pop();r.push(x)}let o=s.slice(0,-1).concat(r.slice(0,-1)),a=null;for(let x=0;x<o.length;x++){let U=o[x],R=o[(x+1)%o.length],T=Math.hypot(R[0]-U[0],R[1]-U[1]);if(T<1e-6)continue;let I=(R[0]-U[0])/T,S=(R[1]-U[1])/T,y=1e9,A=-1e9,W=1e9,O=-1e9;for(let[B,k]of o){let q=B*I+k*S,E=-B*S+k*I;q<y&&(y=q),q>A&&(A=q),E<W&&(W=E),E>O&&(O=E)}let D=(A-y)*(O-W);(!a||D<a.A)&&(a={A:D,ux:I,uy:S,s0:y,s1:A,t0:W,t1:O})}if(!a)return null;let{ux:l,uy:c,s0:h,s1:u,t0:f,t1:d}=a,p=u-h,v=d-f,g=(h+u)/2,m=(f+d)/2,b=g*l-m*c,M=g*c+m*l;return p<v&&([l,c]=[-c,l],[p,v]=[v,p]),p<.5||v<.5?null:{c:[Xr(b),Xr(M)],u:[Xr(l,4),Xr(c,4)],a:Xr(p/2),b:Xr(v/2),fill:t/Math.max(1,p*v)}}var On=class{constructor(t){this.half=t,this.n=Math.ceil(2*t),this.d=new Uint8Array(this.n*this.n)}at(t,e){let n=Math.floor(t+this.half),s=Math.floor(e+this.half);return n>=0&&s>=0&&n<this.n&&s<this.n?this.d[s*this.n+n]:0}fill(t){let{n:e,half:n,d:s}=this,r=1e9,o=-1e9;for(let a of t)for(let l of a)l[1]<r&&(r=l[1]),l[1]>o&&(o=l[1]);for(let a=Math.max(0,Math.floor(r+n));a<=Math.min(e-1,Math.floor(o+n));a++){let l=a-n+.5,c=[];for(let h of t)for(let u=0;u<h.length;u++){let f=h[u],d=h[(u+1)%h.length];f[1]>l!=d[1]>l&&c.push(f[0]+(l-f[1])/(d[1]-f[1])*(d[0]-f[0]))}c.sort((h,u)=>h-u);for(let h=0;h+1<c.length;h+=2)for(let u=Math.max(0,Math.round(c[h]+n));u<Math.min(e,Math.round(c[h+1]+n));u++)s[a*e+u]=1}}stroke(t,e,n=!1){let{n:s,half:r,d:o}=this,a=n?t.length:t.length-1;for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%t.length],u=Math.max(1,Math.ceil(Math.hypot(h[0]-c[0],h[1]-c[1])/8));for(let f=0;f<u;f++){let d=c[0]+(h[0]-c[0])*f/u,p=c[1]+(h[1]-c[1])*f/u,v=c[0]+(h[0]-c[0])*(f+1)/u,g=c[1]+(h[1]-c[1])*(f+1)/u,m=Math.max(0,Math.floor(Math.min(d,v)-e+r)),b=Math.min(s-1,Math.floor(Math.max(d,v)+e+r)),M=Math.max(0,Math.floor(Math.min(p,g)-e+r)),x=Math.min(s-1,Math.floor(Math.max(p,g)+e+r));for(let U=M;U<=x;U++)for(let R=m;R<=b;R++)!o[U*s+R]&&In(R-r+.5,U-r+.5,d,p,v,g)<=e&&(o[U*s+R]=1)}}}};var qr=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Ri=(i,t,e)=>i+(t-i)*e,gd=i=>[i>>16&255,i>>8&255,i&255],En=(i,t=1)=>`rgba(${gd(i).join(",")},${t})`;function md(i){let t=$e(i),e=256,n=new Float32Array(e*e);for(let o=0;o<n.length;o++)n[o]=t();let s=(o,a)=>n[(a&255)<<8|o&255],r=(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,f=h*h*(3-2*h),d=u*u*(3-2*u);return Ri(Ri(s(l,c),s(l+1,c),f),Ri(s(l,c+1),s(l+1,c+1),f),d)};return(o,a,l=4)=>{let c=0,h=.5,u=0;for(let f=0;f<l;f++)c+=r(o,a)*h,u+=h,o*=2.03,a*=2.03,h*=.5;return c/u}}var Ny={apocalypse:{sun:15786672,sunPower:3.6,sunDir:[-.45,.66,.42],skyLight:11186320,groundLight:3814698,ambient:2.1,fog:9277807,fogDensity:.0012,exposure:1.25,ground:[6051655,8024665,9537636,2762274],woodFloor:3815215,pitch:6772794,play:6112822,trail:5524797,trailEdge:2499357,road:3355442,roadEdge:1776152,main:3815992,mainEdge:1907738,water:4155938,waterRim:10935356,waterGlow:5213978,wall:[9407616,8025964,10130564,7104348,8747626],roof:[3815734,5913900,4473404,3026219,5064248],trunk:2827810,leaf:[5065260,5919282,4144424],accent:[6965802],accentShare:.1,glow:16742954,bloom:.45,detail:{grass:["ash",11],wood:["mud",10],trail:["cracked",7],road:["asphalt",13]}}};function Fy(i,t,e,n,s={}){let r=n,o=i.half,a=r/(2*o),l=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=E=>(E+o)*a,u=E=>(o-E)*a,f=md(11),d=md(29),p=$e(5),v=e==="apocalypse";{let tt=c.createImageData(1024,1024),ht=t.ground.map(gd);for(let At=0;At<1024;At++)for(let Rt=0;Rt<1024;Rt++){let z=f(Rt/90,At/90,5),K=d(Rt/28,At/28,4),Tt=d(Rt/260+9,At/260+3,3),X=Math.min(1,Math.max(0,(z-.3)*2.2)),N=X<.5?ht[0].map((lt,xt)=>Ri(lt,ht[1][xt],X*2)):ht[1].map((lt,xt)=>Ri(lt,ht[2][xt],(X-.5)*2)),it=Math.min(1,Math.max(0,(Tt-(v?.5:.58))*6));N=N.map((lt,xt)=>Ri(lt,ht[3][xt],it*(v?.85:.55)));let bt=.86+K*.28,Pt=(At*1024+Rt)*4;tt.data[Pt]=N[0]*bt,tt.data[Pt+1]=N[1]*bt,tt.data[Pt+2]=N[2]*bt,tt.data[Pt+3]=255}let ct=document.createElement("canvas");ct.width=ct.height=1024,ct.getContext("2d").putImageData(tt,0,0),c.imageSmoothingQuality="high",c.drawImage(ct,0,0,r,r)}let g=E=>{c.beginPath();for(let tt of E)for(let ht of tt)ht.forEach(([ct,At],Rt)=>Rt?c.lineTo(h(ct),u(At)):c.moveTo(h(ct),u(At))),c.closePath()},m=(E,tt)=>{let ht=Math.max(2,E),ct=Math.ceil(r/ht),At=document.createElement("canvas");At.width=At.height=ct;let Rt=At.getContext("2d");Rt.scale(1/ht,1/ht);let z=[c.beginPath,c.moveTo,c.lineTo,c.closePath];tt(Rt),c.imageSmoothingEnabled=!0,c.drawImage(At,0,0,r,r)},b=(E,tt)=>{E.beginPath();for(let ht of tt)for(let ct of ht)ct.forEach(([At,Rt],z)=>z?E.lineTo(h(At),u(Rt)):E.moveTo(h(At),u(Rt))),E.closePath()};{let E=v?[1841686,8024400,2762272,9077864]:[8824906,3103274,11124060,4091440];for(let ht=0;ht<9e4;ht++){let ct=p()*r,At=p()*r,Rt=(.25+p()*.5)*a;c.strokeStyle=En(E[Math.floor(p()*E.length)],.28+p()*.3),c.lineWidth=.09*a,c.beginPath(),c.moveTo(ct,At),c.lineTo(ct+(p()-.5)*Rt,At-Rt),c.stroke()}let tt=v?[]:[15919824,15254090,11832024,14711402];for(let ht=0;ht<(v?0:420);ht++){let ct=p()*r,At=p()*r,Rt=tt[Math.floor(p()*tt.length)];if(!(f(ct/300,At/300,2)<.5))for(let z=0;z<26;z++)c.fillStyle=En(Rt,.5+p()*.4),c.beginPath(),c.arc(ct+(p()-.5)*7*a,At+(p()-.5)*7*a,(.09+p()*.1)*a,0,7),c.fill()}}m(10,E=>{b(E,i.wood),E.fillStyle=En(t.woodFloor,.78),E.fill("evenodd")});for(let E of i.lawns){let tt=E.k==="pitch"?t.pitch:E.k==="play"?t.play:t.ground[2];if(m(4,ht=>{b(ht,[E.p]),ht.fillStyle=En(tt,E.k==="lawn"?.45:.95),ht.fill("evenodd")}),E.k==="pitch"){c.save(),g([E.p]),c.clip("evenodd"),c.fillStyle=En(v?0:16777215,.05);for(let ht=-r;ht<r*2;ht+=14*a)c.save(),c.translate(ht,0),c.rotate(.5),c.fillRect(0,-r,7*a,r*3),c.restore();c.restore(),c.strokeStyle=En(v?9077350:15787720,v?.35:.6),c.lineWidth=.5*a,g([E.p]),c.stroke()}}m(8,E=>{E.fillStyle="rgba(0,0,0,0.55)",E.strokeStyle="rgba(0,0,0,0.5)",E.lineWidth=5*a,b(E,i.walls.map(tt=>[tt.p])),E.fill(),E.stroke()});let M=document.createElement("canvas");M.width=M.height=r;let x=M.getContext("2d");x.lineCap=x.lineJoin=c.lineCap=c.lineJoin="round";let U=(E,tt)=>{E.beginPath(),tt.p.forEach(([ht,ct],At)=>At?E.lineTo(h(ht),u(ct)):E.moveTo(h(ht),u(ct)))},R=(E,tt,ht=0)=>{for(let ct of tt)E.lineWidth=Math.max(.2,ct.w+ht)*a,U(E,ct),E.stroke()},T=(E,tt)=>{x.globalCompositeOperation="source-over",x.clearRect(0,0,r,r),x.fillStyle=x.strokeStyle="#fff",E(x),x.globalCompositeOperation="source-atop",tt(x),x.globalCompositeOperation="source-over",c.drawImage(M,0,0)},I=(E,tt,ht,ct,At,Rt)=>{for(let z=0;z<tt;z++)E.fillStyle=En(ht[Math.floor(p()*ht.length)],Rt*(.4+p()*.6)),E.beginPath(),E.ellipse(p()*r,p()*r,ct+p()*(At-ct),ct+p()*(At-ct),p()*3,0,7),E.fill()},S=E=>i.lines.filter(tt=>tt.k===E),y=S("trail");m(3,E=>{E.lineCap=E.lineJoin="round",E.strokeStyle=En(t.trailEdge,.6),R(E,y,1.6)}),T(E=>R(E,y),E=>{E.fillStyle=En(t.trail,.95),E.fillRect(0,0,r,r),I(E,9e3,[t.trailEdge,t.ground[2]],.15*a,.5*a,.5)});let A=()=>{let E=.85*a,tt=Math.max(8,Math.round(60/.85)),ht=Math.round(tt*E),ct=document.createElement("canvas");ct.width=ct.height=ht;let At=ct.getContext("2d"),Rt=$e(17);for(let z=0;z<tt;z++)for(let K=0;K<tt;K++){let Tt=Rt(),X=(K+z%2*.5)*(ht/tt),N=(z+.5)*(ht/tt);At.fillStyle=Tt<.5?`rgba(255,244,220,${.05+Tt*.16})`:`rgba(30,22,12,${(Tt-.5)*.3})`;for(let it of[0,-ht])At.beginPath(),At.ellipse(X+it+(Rt()-.5)*2,N+(Rt()-.5)*2,E*.36,E*.3,0,0,7),At.fill()}return c.createPattern(ct,"repeat")},W=S("main"),O=[];for(let[E,tt,ht]of[[S("road"),t.road,t.roadEdge],[W,t.main,t.mainEdge]])E.length&&(m(6,ct=>{ct.lineCap=ct.lineJoin="round",ct.strokeStyle=En(ht,.75),R(ct,E,4.5)}),c.strokeStyle=En(ht,.9),R(c,E,.45),T(ct=>R(ct,E),ct=>{if(ct.fillStyle=En(tt),ct.fillRect(0,0,r,r),v){I(ct,26e3,[1710617,4473664,3814699],.2*a,1.6*a,.55),ct.strokeStyle="rgba(8,8,8,0.75)",ct.lineWidth=.16*a;for(let At=0;At<5200;At++){let Rt=p()*r,z=p()*r,K=p()*7;ct.beginPath(),ct.moveTo(Rt,z);for(let Tt=0;Tt<6;Tt++)K+=(p()-.5)*1.6,Rt+=Math.cos(K)*a*1.6,z+=Math.sin(K)*a*1.6,ct.lineTo(Rt,z);ct.stroke()}I(ct,5e3,[4868650,5920306],.3*a,1.1*a,.5)}else s.cobbles||(ct.fillStyle=A(),ct.fillRect(0,0,r,r))}));if(v){c.strokeStyle=En(10130034,.42),c.lineWidth=.18*a,c.lineCap="butt";for(let E of i.lines)E.k==="trail"||E.w<6||(c.setLineDash([3*a,4.5*a+p()*8*a]),c.lineDashOffset=p()*40,U(c,E),c.stroke());c.setLineDash([]),c.lineCap="round"}let D=[...i.waterLines||[],...O],B=(E,tt=0)=>{i.water.length&&(b(E,i.water),E.fill("evenodd"),tt&&(E.globalCompositeOperation="destination-out",E.lineWidth=2*tt*a,E.stroke(),E.globalCompositeOperation="source-over")),R(E,D,-2*tt)};m(5,E=>{E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle=En(v?1842962:2306076,.8),b(E,i.water),E.lineWidth=4*a,E.stroke(),R(E,D,4)}),T(E=>B(E),E=>{E.fillStyle=En(t.waterRim),E.fillRect(0,0,r,r)}),T(E=>B(E,.55),E=>{E.fillStyle=En(t.water),E.fillRect(0,0,r,r)}),g(i.pools),c.fillStyle=En(v?2832924:4165530),c.fill("evenodd");let k=document.createElement("canvas");k.width=k.height=Math.min(r,2048);{let E=k.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,k.width,k.height),E.scale(k.width/r,k.width/r),E.lineCap=E.lineJoin="round",E.fillStyle=E.strokeStyle="#fff",B(E,.2)}let q=document.createElement("canvas");q.width=q.height=1024;{let E=q.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,1024,1024),E.scale(1024/r,1024/r),E.lineCap=E.lineJoin="round",E.fillStyle="#00f",b(E,i.wood),E.fill("evenodd"),E.strokeStyle="#0f0",R(E,y),E.strokeStyle="#f00",R(E,S("road")),R(E,W),E.fillStyle=E.strokeStyle="#fff",B(E)}M.width=M.height=1;for(let[E,tt,ht,ct]of i.trees){let At=ht*(v?.22:.42)*a,Rt=c.createRadialGradient(h(E),u(tt),0,h(E),u(tt),At);Rt.addColorStop(0,`rgba(0,0,0,${ct?.42:.3})`),Rt.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=Rt,c.fillRect(h(E)-At,u(tt)-At,At*2,At*2)}return{canvas:l,X:h,Y:u,k:a,ctx:c,wetMask:k,kinds:q,wet:i.water.length+D.length>0}}function By(i,t={}){let s=document.createElement("canvas"),r=document.createElement("canvas");s.width=r.width=512,s.height=r.height=256;let o=s.getContext("2d"),a=r.getContext("2d"),l=$e(3);a.fillStyle="#000",a.fillRect(0,0,512,256);{o.fillStyle="#e8e6de",o.fillRect(0,0,512,256),t.stained&&(o.drawImage(t.stained,0,0,256,256),o.drawImage(t.stained,256,0,256,256),o.fillStyle="rgba(232,230,222,0.3)",o.fillRect(0,0,512,256));for(let h=0;h<256;h+=16)o.fillStyle=`rgba(0,0,0,${.06+l()*.08})`,o.fillRect(0,h,512,2);for(let h=0;h<90;h++){let u=l()*512,f=3+l()*22,d=o.createLinearGradient(0,0,0,120+l()*136);d.addColorStop(0,`rgba(${30+l()*50},${22+l()*25},10,${.25+l()*.3})`),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(u,0,f,256)}for(let h=0;h<1800;h++)o.fillStyle=`rgba(0,0,0,${l()*.16})`,o.fillRect(l()*512,l()*256,1+l()*9,1+l()*9);let c=o.createLinearGradient(0,166,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(18,16,12,0.75)"),o.fillStyle=c,o.fillRect(0,166,512,90);for(let[h,u]of[[90,!1],[346,!0]]){if(o.fillStyle="#1b1a18",o.fillRect(h-5,96,86,96),o.fillStyle="#050505",o.fillRect(h,101,76,86),u){o.fillStyle="#5a4a36";for(let d=0;d<4;d++)o.save(),o.translate(h+38,112+d*22),o.rotate((l()-.5)*.25),o.fillRect(-46,-7,92,13),o.restore()}else o.strokeStyle="rgba(190,200,200,0.35)",o.lineWidth=2,o.beginPath(),o.moveTo(h,187),o.lineTo(h+22,150),o.lineTo(h+40,176),o.lineTo(h+60,140),o.lineTo(h+76,187),o.stroke();let f=o.createLinearGradient(0,30,0,100);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=f,o.fillRect(h-12,30,100,70)}}return[s,r]}function Oy(i,t={}){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=$e(8);{s.fillStyle="#b8b4aa",s.fillRect(0,0,256,256),t.rust&&(s.drawImage(t.rust,0,0,256,256),s.fillStyle="rgba(210,200,185,0.45)",s.fillRect(0,0,256,256));for(let o=0;o<256;o+=32)s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(o,0,3,256),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+3,0,3,256);for(let o=0;o<500;o++)s.fillStyle=`rgba(${90+r()*70},${40+r()*30},${15+r()*15},${r()*.4})`,s.beginPath(),s.ellipse(r()*256,r()*256,2+r()*22,2+r()*12,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";for(let o=0;o<7;o++){let a=r()*256,l=r()*256;s.beginPath();for(let c=0;c<7;c+=.5){let h=10+r()*26;s.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h*.8)}s.closePath(),s.fill()}s.globalCompositeOperation="source-over"}return n}function pl(i,t=!0){let e=new Jn(i);return e.colorSpace=cn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=ys),e}var ko=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(t,e,n,s,r,o,a,l,c=l,h=l){let u=e[0]-t[0],f=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2];(f*g-d*v)*s[0]+(d*p-u*g)*s[1]+(u*v-f*p)*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,u=h,f=h,d=h){this.tri(t,e,n,r,o,a,l,h,u,f),this.tri(t,n,s,r,o,l,c,h,f,d)}mesh(t){let e=new We;e.setAttribute("position",new Ee(this.pos,3)),e.setAttribute("normal",new Ee(this.nor,3)),e.setAttribute("uv",new Ee(this.uv,2)),e.setAttribute("color",new Ee(this.col,3));let n=new Fe(e,t);return n.castShadow=n.receiveShadow=!0,n}},Yr=(i,t=1)=>{let e=new ve(i);return[e.r*t,e.g*t,e.b*t]},$r=(i,t,e)=>[i,e,-t];function xd(i,t,e={}){let n=Ny.apocalypse,s=!0,r=new an,o=$e(21),a=i.half,l=e.art||{},c=Fy(i,n,t,e.groundSize||4096,l),h=[],u=3.2,f=3,[d,p]=By(t,l),v=new je({map:pl(d),vertexColors:!0,roughness:.92,side:tn});s||(v.emissiveMap=pl(p),v.emissive=new ve(16757338),v.emissiveIntensity=2.6);let g=new je({map:pl(Oy(t,l)),vertexColors:!0,roughness:s?.8:.72,metalness:s?.25:0,side:tn,alphaTest:s?.5:0}),m=new ko,b=new ko,M=new ko,x=[],U=X=>s&&qr(X*3.7+1)<.32;for(let X of i.walls){let N=X.p,it=N.length-1,bt=0;for(let wt=0;wt<it;wt++)bt+=N[wt][0]*N[wt+1][1]-N[wt+1][0]*N[wt][1];let Pt=bt>0?1:-1,lt=Yr(n.wall[Math.floor(X.t*n.wall.length)%n.wall.length],X.s?.75:1),xt=lt.map(wt=>wt*(s?.5:.62)),L=U(X.g),Ht=Math.floor(qr(X.g+.5)*2)*u;for(let wt=0;wt<it;wt++){let[Gt,Vt]=N[wt],[yt,Ot]=N[wt+1],C=Math.hypot(yt-Gt,Ot-Vt);if(C<.15)continue;let w=(Ot-Vt)/C*Pt,ut=-(yt-Gt)/C*Pt,$=[w,0,-ut];for(let Mt=1+o()*3;Mt<C-.5;Mt+=2.2+o()*5)o()<(L?.9:.42)&&x.push([Gt+(yt-Gt)*Mt/C+w*(.9+o()*1.4),Vt+(Ot-Vt)*Mt/C+ut*(.9+o()*1.4),L]);let mt=L?Math.max(1,Math.round(C/1.3)):1,et=L?X.h*(.3+.7*qr(Gt*13.1+Vt*7.3)):X.h;for(let Mt=0;Mt<mt;Mt++){let Nt=Mt/mt,$t=(Mt+1)/mt,qt=Ri(Gt,yt,Nt),kt=Ri(Vt,Ot,Nt),Qt=Ri(Gt,yt,$t),ge=Ri(Vt,Ot,$t),me=L?Mt===mt-1?X.h*(.3+.7*qr(yt*13.1+Ot*7.3)):X.h*(.25+.75*o()):X.h,ee=(Ht+C*Nt)/u,Ce=(Ht+C*$t)/u,Te=De=>lt.map((pt,re)=>Ri(xt[re],pt,Math.min(1,De/2.2)));m.quad($r(qt,kt,0),$r(Qt,ge,0),$r(Qt,ge,me),$r(qt,kt,et),$,[ee,0],[Ce,0],[Ce,me/f],[ee,et/f],xt,xt,Te(me),Te(et)),et=me}Ht+=C}}for(let X of i.roofs){if(U(X.g))continue;let[N,it]=X.c,[bt,Pt]=X.u,lt=-Pt,xt=bt,L=.45,Ht=(et,Mt,Nt)=>$r(N+bt*et+lt*Mt,it+Pt*et+xt*Mt,Nt),wt=s?.82:1,Gt=X.h+X.r*wt,Vt=X.a+(X.row?.1:L),yt=X.b+L,Ot=X.h-.22,C=Yr(n.roof[Math.floor(X.t*n.roof.length)%n.roof.length]),w=C.map(et=>et*.8),ut=Math.hypot(yt,Gt-Ot),$=!s&&l.tiles?4.6:2.4;for(let et of[1,-1]){let Mt=Math.hypot(Gt-Ot,yt),Nt=[lt*et*(Gt-Ot)/Mt,yt/Mt,-xt*et*(Gt-Ot)/Mt];b.quad(Ht(-Vt,et*yt,Ot),Ht(Vt,et*yt,Ot),Ht(Vt,0,Gt),Ht(-Vt,0,Gt),Nt,[0,0],[2*Vt/$,0],[2*Vt/$,ut/$],[0,ut/$],w,w,C,C)}let mt=Yr(n.wall[Math.floor(X.t*7.3*n.wall.length)%n.wall.length],.9);for(let et of[1,-1]){let Mt=[bt*et,0,-Pt*et];m.tri(Ht(et*X.a,-X.b,X.h),Ht(et*X.a,X.b,X.h),Ht(et*X.a,0,X.h+X.r*wt),Mt,[.5-X.b/u+.5,.02],[.5+X.b/u+.5,.02],[1,.02+X.r*wt/f],mt)}if(!s&&X.a>3&&qr(X.g*9.1)<.7){let et=(qr(X.g*2.3)-.5)*X.a*1.2,Mt=X.b*.35,Nt=X.h+X.r*.4,$t=Gt+.9,qt=.42,kt=Yr(8222316),Qt=Yr(5920078),ge=[[-qt,-qt],[qt,-qt],[qt,qt],[-qt,qt]];for(let me=0;me<4;me++){let[ee,Ce]=ge[me],[Te,De]=ge[(me+1)%4],pt=(ee+Te)/2,re=(Ce+De)/2,Bt=Math.hypot(pt,re),Wt=[(bt*pt+lt*re)/Bt,0,-(Pt*pt+xt*re)/Bt];b.quad(Ht(et+ee,Mt+Ce,Nt),Ht(et+Te,Mt+De,Nt),Ht(et+Te,Mt+De,$t),Ht(et+ee,Mt+Ce,$t),Wt,[.5,.5],[.5,.5],[.5,.5],[.5,.5],kt,kt,Qt,Qt)}}}for(let X of i.flats){let N=new pi(X.p.map(([xt,L])=>new Yt(xt,L))),it=new ss(N),bt=it.getAttribute("position"),Pt=it.getIndex(),lt=Yr(s?3486510:7038556);for(let xt=0;xt<Pt.count;xt+=3){let L=[0,1,2].map(Ht=>{let wt=Pt.getX(xt+Ht);return $r(bt.getX(wt),bt.getY(wt),X.h-(s?.4:.15))});M.tri(L[0],L[1],L[2],[0,1,0],[.5,.5],[.5,.5],[.5,.5],lt)}}r.add(m.mesh(v),b.mesh(g)),r.add(M.mesh(new je({vertexColors:!0,roughness:1,side:tn})));let R=(X,N,it=e.treeDetail===1?1:2)=>{let bt=$e(X),Pt=[];for(let Ht=0;Ht<N;Ht++){let wt=new qs(1,it),Gt=wt.getAttribute("position");for(let C=0;C<Gt.count;C++){let w=Gt.getX(C),ut=Gt.getY(C),$=Gt.getZ(C),mt=1+.16*Math.sin(w*5.1+X+Ht)*Math.sin(ut*4.3+Ht*2)+.1*Math.sin($*7.3+X*3);Gt.setXYZ(C,w*mt,ut*mt*.85,$*mt)}let Vt=Ht===0?.5:.28+bt()*.16,yt=bt()*6.3,Ot=Ht===0?0:.2+bt()*.22;wt.scale(Vt,Vt,Vt),wt.translate(Math.cos(yt)*Ot,.62+(Ht===0?0:(bt()-.35)*.3),Math.sin(yt)*Ot),Pt.push(wt)}let lt=Oo(Qh(Pt),.001);lt.computeVertexNormals();let xt=lt.getAttribute("position"),L=new Float32Array(xt.count*3);for(let Ht=0;Ht<xt.count;Ht++){let wt=.5+Math.min(1,Math.max(0,(xt.getY(Ht)-.25)/.7))*.62;L[Ht*3]=L[Ht*3+1]=L[Ht*3+2]=wt}return lt.setAttribute("color",new en(L,3)),lt},T=new si(.035,.06,.5,6);T.translate(0,.25,0);let I=X=>{let N=$e(X),it=[],bt=new si(.018,.06,.8,5);bt.translate(0,.4,0),it.push(bt);for(let lt=0;lt<6;lt++){let xt=.2+N()*.26,L=new si(.006,.02,xt,4);L.translate(0,xt/2,0),L.rotateZ(.5+N()*.7),L.rotateY(N()*6.3),L.translate(0,.32+N()*.4,0),it.push(L)}let Pt=Qh(it);return Pt.computeVertexNormals(),Pt},S=new je({vertexColors:!0,roughness:.95,flatShading:!1}),y=new je({color:n.trunk,roughness:1}),A=(X,N,it,bt={})=>({geo:R(X,N),far:e.treeDetail==="near"?R(X,N,1):null,mat:S,share:it,leafy:!0,...bt}),W=s?[{geo:I(1),mat:y,share:.4},{geo:I(2),mat:y,share:.35},A(4,2,.25,{thin:!0})]:[A(1,4,.4),A(2,5,.35),A(3,3,.25)],O=e.chunk||1e6,D=new Map;for(let X of i.trees){if(s&&o()<.42)continue;let N=o(),it=0;for(;it<W.length-1&&N>W[it].share;)N-=W[it].share,it++;let bt=`${it}:${Math.floor(X[0]/O)}:${Math.floor(X[1]/O)}`;D.has(bt)||D.set(bt,{kind:W[it],list:[],mid:e.chunk?[(Math.floor(X[0]/O)+.5)*O,(Math.floor(X[1]/O)+.5)*O]:[0,0]}),D.get(bt).list.push(X)}let B=new pn,k=new ve;for(let{kind:X,list:N,mid:it}of D.values()){let bt=new Zn(X.geo,X.mat,N.length),Pt=X.leafy?new Zn(T,y,N.length):null;N.forEach(([xt,L,Ht],wt)=>{let Gt=s&&!X.leafy?(o()-.5)*.5:(o()-.5)*.08;B.position.set(xt-it[0],0,-(L-it[1])),B.rotation.set(Gt,o()*6.3,Gt*.6);let Vt=Ht*(X.thin?.6:1);if(B.scale.set(Vt*(.85+o()*.3),Vt,Vt*(.85+o()*.3)),B.updateMatrix(),bt.setMatrixAt(wt,B.matrix),X.leafy){let yt=o()<n.accentShare,Ot=yt?n.accent:n.leaf;k.setHex(Ot[Math.floor(o()*Ot.length)]).multiplyScalar(.8+o()*.4),bt.setColorAt(wt,k),Pt.setMatrixAt(wt,B.matrix)}}),bt.castShadow=bt.receiveShadow=!0;let lt=new an;if(lt.position.set(it[0],0,-it[1]),X.far){let xt=new Zn(X.far,X.mat,N.length);xt.instanceMatrix=bt.instanceMatrix,xt.instanceColor=bt.instanceColor,xt.castShadow=xt.receiveShadow=!0;let L=new Ga;L.addLevel(bt,0),L.addLevel(xt,e.nearTrees||300),lt.add(L)}else lt.add(bt);Pt&&(Pt.castShadow=!0,lt.add(Pt)),r.add(lt)}{let X=s?new Ja(.5,0):Oo(new qs(.5,1),.001);X.computeVertexNormals();let N=new Zn(X,new je({roughness:1,flatShading:s}),x.length),it=s?[4867904,6051660,3749167,6971474]:[2906666,4027444,2377770,5933628,8014442];x.forEach(([bt,Pt,lt],xt)=>{let L=s?lt?.8+o()*1.8:.4+o()*.7:1.1+o()*1.5;B.position.set(bt,s?L*.12:L*.3,-Pt),B.rotation.set(o()*6,o()*6,o()*6),B.scale.set(L*(.8+o()*.6),L*(s?.5+o()*.5:.75),L*(.8+o()*.6)),B.updateMatrix(),N.setMatrixAt(xt,B.matrix),N.setColorAt(xt,k.setHex(it[Math.floor(o()*it.length)]).multiplyScalar(.8+o()*.4))}),N.castShadow=N.receiveShadow=!0,r.add(N)}let q=[];for(let X of i.lines){if(X.k==="trail")continue;let N=o()*20;for(let it=0;it<X.p.length-1;it++){let[bt,Pt]=X.p[it],[lt,xt]=X.p[it+1],L=Math.hypot(lt-bt,xt-Pt),Ht=(lt-bt)/L,wt=(xt-Pt)/L,Gt=30;for(let Vt=N;Vt<L;Vt+=Gt){let yt=o()<.5?1:-1;o()<.55&&q.push([bt+Ht*Vt-wt*yt*X.w*.22,Pt+wt*Vt+Ht*yt*X.w*.22,Math.atan2(wt,Ht)+(o()-.5)*.9])}N=(N-L)%Gt,N<0&&(N+=Gt)}}let E=([X,N])=>Math.abs(X)<a-4&&Math.abs(N)<a-4;{let X=q.filter(E),N=new _n(4.6,.85,1.95);N.translate(0,.68,0);let it=new _n(2.4,.7,1.75);it.translate(-.25,1.42,0);let bt=Qh([N,it]);bt.computeVertexNormals();let Pt=new Zn(bt,new je({roughness:.75,metalness:.35}),X.length),lt=[9062956,5591628,10117688,3815477,6715500,10239786,11569738];X.forEach(([Ht,wt,Gt],Vt)=>{B.position.set(Ht,-.12,-wt),B.rotation.set((o()-.5)*.12,Gt,(o()-.5)*.16),B.scale.set(1,1,1),B.updateMatrix(),Pt.setMatrixAt(Vt,B.matrix),Pt.setColorAt(Vt,k.setHex(lt[Math.floor(o()*lt.length)])),o()<.1&&h.push([Ht,wt,7,.75,!0])}),Pt.castShadow=Pt.receiveShadow=!0,r.add(Pt);let xt=h.filter(Ht=>Ht[4]),L=new Zn(new Ss(.55,8,6),new wn({color:new ve(n.glow).multiplyScalar(5),toneMapped:!1}),xt.length);xt.forEach(([Ht,wt],Gt)=>{B.rotation.set(0,0,0),B.scale.set(1,1.5,1),B.position.set(Ht,1.5,-wt),B.updateMatrix(),L.setMatrixAt(Gt,B.matrix)}),r.add(L)}{let X=c.ctx,{X:N,Y:it,k:bt}=c;for(let[Pt,lt,xt,L,Ht]of h){if(Ht){let Gt=X.createRadialGradient(N(Pt),it(lt),0,N(Pt),it(lt),6*bt);Gt.addColorStop(0,"rgba(0,0,0,0.8)"),Gt.addColorStop(1,"rgba(0,0,0,0)"),X.fillStyle=Gt,X.fillRect(N(Pt)-6*bt,it(lt)-6*bt,12*bt,12*bt)}X.globalCompositeOperation="lighter";let wt=X.createRadialGradient(N(Pt),it(lt),0,N(Pt),it(lt),xt*bt);wt.addColorStop(0,En(n.glow,L)),wt.addColorStop(.4,En(n.glow,L*.3)),wt.addColorStop(1,En(n.glow,0)),X.fillStyle=wt,X.fillRect(N(Pt)-xt*bt,it(lt)-xt*bt,2*xt*bt,2*xt*bt),X.globalCompositeOperation="source-over"}}let tt=pl(c.canvas,!1),ht=new je({map:tt,roughness:1});ky(ht,n,l,c.kinds,2*a);let ct=new Fe(new Wn(2*a,2*a),ht);ct.rotation.x=-Math.PI/2,ct.receiveShadow=!0,r.add(ct);let At=new Fe(new Wn(9e3,9e3),new je({color:n.ground[1],roughness:1}));if(At.rotation.x=-Math.PI/2,At.position.y=-.05,At.receiveShadow=!0,r.add(At),c.wet){let X=new Jn(c.wetMask),N=new Fe(new Wn(2*a,2*a),new je({color:n.water,roughness:.12,metalness:.1,transparent:!0,opacity:.7,alphaMap:X,depthWrite:!1,emissive:n.waterGlow,emissiveIntensity:s?1.6:0}));N.rotation.x=-Math.PI/2,N.position.y=.06,N.receiveShadow=!0,r.add(N)}let Rt=new Or(n.sun,n.sunPower),z=new ot(...n.sunDir).normalize();Rt.position.copy(z.multiplyScalar(900)),Rt.castShadow=!0,Rt.shadow.mapSize.set(e.shadowSize||4096,e.shadowSize||4096);let K=Rt.shadow.camera,Tt=e.shadowReach||a*1.05;return K.left=-Tt,K.right=Tt,K.top=Tt,K.bottom=-Tt,K.near=100,K.far=2e3,Rt.shadow.bias=-4e-4,Rt.shadow.normalBias=.35,Rt.shadow.radius=s?6:2.5,r.add(Rt,Rt.target,new nl(n.skyLight,n.groundLight,n.ambient)),{root:r,theme:n,fog:new Fr(n.fog,n.fogDensity)}}function ky(i,t,e,n,s){let r=Object.entries(t.detail||{}).map(([a,[l,c]])=>[a,e[l],c]);if(r.some(([,a])=>!a))return;let o={dKinds:{value:new Jn(n)},dSize:{value:s}};for(let[a,l,c]of r){let h=new An(l);h.colorSpace=cn,h.wrapS=h.wrapT=ys,h.anisotropy=4,h.needsUpdate=!0;let u=document.createElement("canvas");u.width=u.height=16;let f=u.getContext("2d");f.drawImage(l,0,0,16,16);let d=f.getImageData(0,0,16,16).data,p=g=>Math.pow(g/255,2.2),v=[0,0,0];for(let g=0;g<d.length;g+=4)for(let m=0;m<3;m++)v[m]+=p(d[g+m])/256;o[`d_${a}`]={value:h},o[`m_${a}`]={value:new ot(...v)},o[`s_${a}`]={value:c}}i.userData.detail=o,i.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)}}function zo(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n of Object.values(e))n&&n.isTexture&&n.dispose();e.dispose()}t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}function Qh(i){let t=[],e=[],n=0;for(let r of i){let o=r.getAttribute("position"),a=r.getIndex();for(let l=0;l<o.count;l++)t.push(o.getX(l),o.getY(l),o.getZ(l));if(a)for(let l=0;l<a.count;l++)e.push(n+a.getX(l));else for(let l=0;l<o.count;l++)e.push(n+l);n+=o.count}let s=new We;return s.setAttribute("position",new Ee(t,3)),s.setIndex(e),s}var Zr=(i,t,e)=>Math.max(t,Math.min(e,i)),vd=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function zy(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=$e(17),r=(a,l,c,h,u,f)=>{e.save(),e.translate(a,l),e.rotate(u),e.fillStyle=`hsl(${86+s()*30}, ${22+s()*18}%, ${f*.82}%)`,e.beginPath(),e.moveTo(-c/2,0),e.quadraticCurveTo(0,-h,c/2,0),e.quadraticCurveTo(0,h,-c/2,0),e.fill(),e.strokeStyle="rgba(30,40,10,0.35)",e.lineWidth=Math.max(1,h*.12),e.beginPath(),e.moveTo(-c/2,0),e.lineTo(c/2,0),e.stroke(),e.restore()},o=(a,l,c,h,u)=>{let f=a+n/2,d=l+n/2;e.save(),e.beginPath(),e.rect(a+2,l+2,n-4,n-4),e.clip(),e.strokeStyle="#3a2a1c",e.lineWidth=i/300;for(let p=0;p<7;p++){let v=s()*6.28;e.beginPath(),e.moveTo(f,d+n*.25),e.lineTo(f+Math.cos(v)*n*.38,d+Math.sin(v)*n*.38),e.stroke()}for(let p=0;p<c;p++){let v=s()*6.28,g=Math.sqrt(s())*n*.43,m=f+Math.cos(v)*g,b=d+Math.sin(v)*g*.9,M=30+g/(n*.43)*26-(b-d)/n*22+s()*12;r(m,b,h*(.7+s()*.6),u*(.7+s()*.5),v+(s()-.5)*1.4,Zr(M,18,64))}e.restore()};e.clearRect(0,0,i,i),o(0,0,650,i*.034,i*.015),o(n,0,1e3,i*.021,i*.01);{let l=n,c=0+n/2,h=l+n/2;e.save(),e.beginPath(),e.rect(2,l+2,n-4,n-4),e.clip();for(let u=0;u<40;u++){let f=s()*6.28,d=n*(.2+s()*.22),p=c+Math.cos(f)*d,v=h+Math.sin(f)*d*.7;e.strokeStyle="#2a2016",e.lineWidth=i/400,e.beginPath(),e.moveTo(c,h),e.lineTo(p,v),e.stroke();for(let g=0;g<40;g++){let m=s(),b=c+(p-c)*m,M=h+(v-h)*m,x=f+(s()<.5?1:-1)*(.5+s()*.6),U=n*.05*(1-m*.5);e.strokeStyle=`hsl(${120+s()*30}, ${22+s()*15}%, ${16+s()*22}%)`,e.lineWidth=i/500,e.beginPath(),e.moveTo(b,M),e.lineTo(b+Math.cos(x)*U,M+Math.sin(x)*U),e.stroke()}}e.restore()}{let a=n,l=n;e.fillStyle="#6e6458",e.fillRect(a,l,n,n);for(let c=0;c<900;c++){let h=a+s()*n,u=l+s()*n,f=8+s()*60,d=50+s()*80;e.fillStyle=`rgba(${d},${d*.9},${d*.78},${.25+s()*.4})`,e.fillRect(h,u,1+s()*4,f)}for(let c=0;c<160;c++)e.fillStyle=`rgba(20,16,12,${.3+s()*.4})`,e.fillRect(a+s()*n,l+s()*n,1+s()*2,20+s()*90)}return t}var yd={broad:[0,.5],small:[.5,.5],needle:[0,0],bark:[.5,0]},tu={oak:{cell:"broad",cards:120,far:16,bark:[.24,.2,.17],tint:[.29,.33,.14],spread:.62,base:.34,top:.98,lumps:6},beech:{cell:"broad",cards:100,far:14,bark:[.4,.39,.37],tint:[.34,.37,.14],spread:.42,base:.3,top:1,lumps:5},birch:{cell:"small",cards:44,far:10,bark:[.85,.83,.78],tint:[.42,.45,.2],spread:.3,base:.42,top:1,lumps:4},pine:{cell:"needle",cards:54,far:12,bark:[.3,.21,.16],tint:[.15,.2,.14],spread:.3,base:.22,top:1,lumps:0},willow:{cell:"small",cards:100,far:14,bark:[.26,.23,.19],tint:[.37,.41,.21],spread:.6,base:.3,top:.85,lumps:6},dead:{cell:"broad",cards:8,far:4,bark:[.36,.33,.29],tint:[.42,.4,.22],spread:.55,base:.3,top:.95,lumps:5},bush:{cell:"broad",cards:26,far:8,bark:[.3,.26,.22],tint:[.25,.29,.12],spread:1,base:0,top:1,lumps:3}},$_=Object.keys(tu);function _d(i,t,e,n){let s=tu[i],r=$e(t*7+(e?1:0)*0+3),o=[],a=[],l=[],c=[],h=[],u=[],f=(S,y,A,W,O,D)=>{o.push(...S),a.push(...y),l.push(...A),c.push(...W),h.push(O),u.push(D)},d=(S,y,A,W,O,D,B,k,q,E,tt,ht,ct,At,Rt,z)=>{f(S,W,B,E,ct,z),f(y,O,k,tt,At,z),f(A,D,q,ht,Rt,z)},[p,v]=yd.bark,g=(S,y,A,W,O,D,B)=>{let k=[y[0]-S[0],y[1]-S[1],y[2]-S[2]],q=Math.hypot(...k)||1,E=k.map(K=>K/q),tt=Math.abs(E[1])<.9?[0,1,0]:[1,0,0],ht=[E[1]*tt[2]-E[2]*tt[1],E[2]*tt[0]-E[0]*tt[2],E[0]*tt[1]-E[1]*tt[0]],ct=Math.hypot(...ht);for(let K=0;K<3;K++)ht[K]/=ct;let At=[E[1]*ht[2]-E[2]*ht[1],E[2]*ht[0]-E[0]*ht[2],E[0]*ht[1]-E[1]*ht[0]],Rt=(K,Tt,X)=>{let N=X/O*Math.PI*2,it=Math.cos(N),bt=Math.sin(N),Pt=[ht[0]*it+At[0]*bt,ht[1]*it+At[1]*bt,ht[2]*it+At[2]*bt];return[[K[0]+Pt[0]*Tt,K[1]+Pt[1]*Tt,K[2]+Pt[2]*Tt],Pt]},z=s.bark;for(let K=0;K<O;K++){let[Tt,X]=Rt(S,A,K),[N,it]=Rt(S,A,K+1),[bt,Pt]=Rt(y,W,K+1),[lt,xt]=Rt(y,W,K),L=p+.02+K/O*.46,Ht=p+.02+(K+1)/O*.46,wt=z.map(Vt=>Vt*.55),Gt=z;d(Tt,N,bt,X,it,Pt,[L,v+.02],[Ht,v+.02],[Ht,v+.48],wt,wt,Gt,D,D,B,0),d(Tt,bt,lt,X,Pt,xt,[L,v+.02],[Ht,v+.48],[L,v+.48],wt,Gt,Gt,D,B,B,0)}},[m,b]=yd[s.cell],M=[0,(s.base+s.top)/2+.02,0],x=(S,y,A,W=1,O=0)=>{let D=Math.abs(y[1])<.85?[0,1,0]:[1,0,0],B=[y[1]*D[2]-y[2]*D[1],y[2]*D[0]-y[0]*D[2],y[0]*D[1]-y[1]*D[0]],k=Math.hypot(...B);B=B.map(Pt=>Pt/k);let q=[y[1]*B[2]-y[2]*B[1],y[2]*B[0]-y[0]*B[2],y[0]*B[1]-y[1]*B[0]],E=r()*6.28,tt=Math.cos(E),ht=Math.sin(E),ct=[B[0]*tt+q[0]*ht,B[1]*tt+q[1]*ht,B[2]*tt+q[2]*ht],At=[q[0]*tt-B[0]*ht,q[1]*tt-B[1]*ht,q[2]*tt-B[2]*ht];if(O){q=[0,-1,0],B=[y[2],0,-y[0]];let Pt=Math.hypot(...B)||1;B=B.map(lt=>lt/Pt),ct.splice(0,3,...B),At.splice(0,3,...q)}let Rt=A/2,z=A*W/2,K=(Pt,lt)=>[S[0]+ct[0]*Rt*Pt+At[0]*z*lt,S[1]+ct[1]*Rt*Pt+At[1]*z*lt,S[2]+ct[2]*Rt*Pt+At[2]*z*lt],Tt=[K(-1,-1),K(1,-1),K(1,1),K(-1,1)],X=Tt.map(Pt=>{let lt=[Pt[0]-M[0],(Pt[1]-M[1])*1.3,Pt[2]-M[2]],xt=Math.hypot(...lt)||1,L=[lt[0]/xt*.75+y[0]*.25,lt[1]/xt*.75+y[1]*.25,lt[2]/xt*.75+y[2]*.25],Ht=Math.hypot(...L);return L.map(wt=>wt/Ht)}),N=Tt.map(Pt=>{let lt=Math.hypot(Pt[0]-M[0],(Pt[1]-M[1])*1.2,Pt[2]-M[2])/(s.spread+.05),xt=Zr((Pt[1]-s.base)/(s.top-s.base),0,1),L=Zr(.14+.86*Math.pow(.55*Zr(lt,0,1)+.45*xt,1.35),.12,1)*(.62+.38*(y[1]*.5+.5));return[L,L*.98,L*.94]}),it=[[m+.01,b+.01],[m+.49,b+.01],[m+.49,b+.49],[m+.01,b+.49]],bt=Tt.map(Pt=>Zr(Pt[1],.2,1));d(Tt[0],Tt[1],Tt[2],X[0],X[1],X[2],it[0],it[1],it[2],N[0],N[1],N[2],bt[0],bt[1],bt[2],1),d(Tt[0],Tt[2],Tt[3],X[0],X[2],X[3],it[0],it[2],it[3],N[0],N[2],N[3],bt[0],bt[2],bt[3],1)},U=Math.max(4,Math.round((e?s.far:s.cards)*(n&&!e?.62:1))),R=e?4:6,T=[(r()-.5)*.06,0,(r()-.5)*.06];if(i==="pine"){g([0,0,0],[T[0],1,T[2]],.016,.003,R,0,.6);for(let S=0;S<U;S++){let y=S/U,A=s.base+(s.top-s.base)*(1-Math.pow(1-y,1.2))*.95,W=(1-(A-s.base)/(s.top-s.base))*.27+.03,O=S*2.4+r()*.6,D=W*(.5+r()*.5),B=[Math.cos(O)*D+T[0]*A,A,Math.sin(O)*D+T[2]*A];x(B,[Math.cos(O)*.5,.85,Math.sin(O)*.5],(e?.3:.17)*(.8+W*2),1)}}else if(i==="bush")for(let S=0;S<U;S++){let y=r()*6.28,A=r()*1.3,W=.35+r()*.2,O=[Math.cos(y)*Math.cos(A),Math.sin(A),Math.sin(y)*Math.cos(A)];x([O[0]*W,.35+O[1]*W*.7,O[2]*W],O,e?.75:.5,1)}else{let S=s.base+.04+r()*.06,y=[T[0],S,T[2]],A=i==="birch"?.011:i==="dead"?.026:.02;g([0,-.05,0],y,A*1.35,A,R,0,.15);let W=[],O=s.lumps+Math.floor(r()*2);for(let D=0;D<O;D++){let B=D/O*6.28+r()*.8,k=r(),q=s.spread*(.45+r()*.4)*(i==="beech"||i==="birch"?.75:1),E=s.base+.12+(s.top-s.base-.2)*(i==="beech"?k:.25+k*.6);W.push([Math.cos(B)*q*.7+T[0],E,Math.sin(B)*q*.7+T[2],s.spread*(.3+r()*.16)])}W.push([T[0],s.top-s.spread*.3,T[2],s.spread*.38]);for(let[D,B,k]of W){let q=[y[0]+(D-y[0])*.5+(r()-.5)*.05,y[1]+(B-y[1])*.55,y[2]+(k-y[2])*.5+(r()-.5)*.05];g(y,q,A*.75,A*.5,Math.max(4,R-2),.15,.4),e||g(q,[D*.92,B-.02,k*.92],A*.5,A*.22,4,.4,.7),i==="dead"&&g([D*.92,B-.02,k*.92],[D*1.25+(r()-.5)*.1,B+.1,k*1.25],A*.22,.003,4,.7,.9)}for(let D=0;D<U;D++){let B=W[D%W.length],k=r()*6.28,q=(r()-.3)*1.6,E=B[3]*(.45+.55*Math.sqrt(r())),tt=[Math.cos(k)*Math.cos(q),Math.sin(q),Math.sin(k)*Math.cos(q)],ht=[B[0]+tt[0]*E,B[1]+tt[1]*E*.8,B[2]+tt[2]*E],ct=(e?.42:.19)*(i==="birch"?.8:1)*(.85+r()*.3);i==="willow"?x([ht[0]*1.08,ht[1]-.06,ht[2]*1.08],tt,ct*.7,2.4,1):x(ht,tt,ct,1)}}let I=new We;return I.setAttribute("position",new Ee(o,3)),I.setAttribute("normal",new Ee(a,3)),I.setAttribute("uv",new Ee(l,2)),I.setAttribute("color",new Ee(c,3)),I.setAttribute("wind",new Ee(h,1)),I.setAttribute("leaf",new Ee(u,1)),I.computeBoundingSphere(),I}function Hy(i,t,e){let n=new je({map:i,vertexColors:!0,roughness:.62,side:tn,alphaTest:.42,envMapIntensity:.5});return n.alphaToCoverage=!0,n.customProgramCacheKey=()=>"forest",n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{uSunView:e,uSun:{value:new ve(16767144)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}var eu=["oak","beech","birch","pine","willow","dead","bush"],Jr=4,bd=2,Vy=(i,t)=>{let e=i*2-1,n=t*2-1,s=(e+n)/2,r=(e-n)/2;return new ot(s,Math.max(0,1-Math.abs(s)-Math.abs(r)),r).normalize()},Gy=`
  vec2 hemiEnc(vec3 d) {
    d.y = max(d.y, 0.0);
    d /= abs(d.x) + abs(d.y) + abs(d.z);
    return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
  }
  vec3 impRight(vec3 v) { vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;function Md(i,t,e,n,s,r){let o={tImpA:{value:i},tImpN:{value:t},uBox:{value:n},uN:{value:e},uTime:s.uTime,uWind:s.uWind},a=r?new Ro({depthPacking:qh}):new je({roughness:.8,envMapIntensity:.45,alphaTest:.5,side:tn});return r||(a.alphaToCoverage=!0),a.customProgramCacheKey=()=>r?"imp-depth":"imp",a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 tint; attribute float fam; attribute float fade;
      uniform vec4 uBox[${eu.length}]; uniform float uN, uTime, uWind;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      ${Gy}`).replace("#include <begin_vertex>",`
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
      vCell = vec2(mod(float(fi), ${Jr}.0), floor(float(fi) / ${Jr}.0));
      vTint = tint; vFade = fade;
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uN;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      vec2 impUV(vec2 f) { return (vCell * uN + f + clamp(vQ, 0.01, 0.99)) / vec2(${Jr}.0 * uN, ${bd}.0 * uN); }
      vec4 impA, impN;`);let c=`
      impA = texture2D(tImpA, impUV(vF01.xy)) * vWt.x + texture2D(tImpA, impUV(vF01.zw)) * vWt.y + texture2D(tImpA, impUV(vF2)) * vWt.z;
      if (fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) > vFade) discard;`;r?l.fragmentShader=l.fragmentShader.replace("#include <alphatest_fragment>",`${c}
        if (impA.a < 0.5) discard;`):l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`${c}
          impN = texture2D(tImpN, impUV(vF01.xy)) * vWt.x + texture2D(tImpN, impUV(vF01.zw)) * vWt.y + texture2D(tImpN, impUV(vF2)) * vWt.z;
          diffuseColor.rgb = impA.rgb / max(impA.a, 1e-3) * mix(vec3(1.0), vTint * 1.4, impN.a);
          diffuseColor.a = impA.a;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
          { vec3 nl = normalize(impN.xyz * 2.0 - 1.0);
            normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>")},a}function Wy(i,t,{N:e,F:n}){let s=Jr*e*n,r=bd*e*n,o={generateMipmaps:!0,minFilter:Ki,magFilter:ui,depthBuffer:!0},a=new dn(s,r,{...o,colorSpace:cn}),l=new dn(s,r,o),c=`attribute float leaf; varying vec2 vUv; varying vec3 vCol; varying vec3 vN; varying float vLeaf;
    void main() { vUv = uv; vCol = color; vN = normal; vLeaf = leaf; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,h=(M,x)=>new rn({uniforms:{map:{value:x}},vertexColors:!0,side:tn,vertexShader:c,fragmentShader:M}),u=t[0].map,f=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vCol; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(t.rgb * vCol * mix(1.0, 0.85, vLeaf), 1.0); }`,u),d=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vLeaf); }`,u),p=new bs,v=new Vi(-1,1,1,-1,.01,10),g=[],m={rt:i.getRenderTarget(),color:i.getClearColor(new ve),alpha:i.getClearAlpha(),auto:i.autoClear,tone:i.toneMapping};i.autoClear=!1,i.toneMapping=fi;let b=performance.now();for(let[M,x,U]of[[a,f,[0,0,0]],[l,d,[.5,1,.5]]])i.setRenderTarget(M),i.setClearColor(new ve(...U),0),i.clear(),eu.forEach((R,T)=>{let S=t.find(k=>k.fam===R).hi;S.computeBoundingSphere();let y=S.boundingSphere,A=y.radius*1.02,W=y.center;g[T]=new hn(W.x,W.y,W.z,A);let O=new Fe(S,x);p.add(O),v.left=-A,v.right=A,v.top=A,v.bottom=-A,v.near=.01,v.far=A*6,v.updateProjectionMatrix();let D=T%Jr,B=Math.floor(T/Jr);for(let k=0;k<e;k++)for(let q=0;q<e;q++){let E=Vy(q/(e-1),k/(e-1)),tt=new ot(E.z,0,-E.x);tt.length()<1e-4&&tt.set(1,0,0),tt.normalize(),v.up.copy(new ot().crossVectors(E,tt)),v.position.copy(W).addScaledVector(E,A*3),v.lookAt(W),M.viewport.set((D*e+q)*n,(B*e+k)*n,n,n),M.scissor.copy(M.viewport),M.scissorTest=!0,i.setRenderTarget(M),i.render(p,v)}p.remove(O)}),M.scissorTest=!1,M.viewport.set(0,0,s,r),M.scissor.set(0,0,s,r);return i.setRenderTarget(m.rt),i.setClearColor(m.color,m.alpha),i.autoClear=m.auto,i.toneMapping=m.tone,f.dispose(),d.dispose(),{atlasA:a.texture,atlasN:l.texture,boxes:g,ms:performance.now()-b,bytes:s*r*4*2*4/3,size:[s,r]}}function Sd(i,{phone:t,sunDir:e,bushes:n=[],hAt:s,U:r,nearWater:o,wild:a=null,impostors:l=!0}){let c=new Jn(zy(t?512:1024));c.colorSpace=cn,c.anisotropy=4;let h={value:new ot},u=Hy(c,r,h),f=new an,d=[],p=["oak","beech","birch","pine","willow","dead","bush"];for(let z of p)for(let K=0;K<(z==="dead"||z==="bush"?2:3);K++){let Tt=p.indexOf(z)*10+K;d.push({fam:z,map:c,hi:_d(z,Tt,!1,t),lo:_d(z,Tt,!0,t)})}let v=z=>d.map((K,Tt)=>K.fam===z?Tt:-1).filter(K=>K>=0),g=[],m=new pn,b=$e(29),M=z=>{let K=tu[z].tint,Tt=.78+b()*.42,X=(b()-.5)*.18,N=b()<.06?1:0;return[K[0]*Tt*(1+X+N*.6),K[1]*Tt*(1-N*.15),K[2]*Tt*(1-X)]};function x(z,K,Tt,X,N,it=s){let bt=v(z),Pt=bt[Math.floor(b()*bt.length)],lt=z==="bush"?X:Zr(X*1.55+2.5,5,19)*(z==="pine"?1.25:z==="birch"?1.1:1)*(.85+b()*.3),xt=it(K,Tt);m.position.set(K,xt-.05,-Tt),m.rotation.set((b()-.5)*.08,b()*6.3,(b()-.5)*.08);let L=z==="bush"?1.6+b()*.8:.9+b()*.3;return m.scale.set(lt*L,lt*(z==="bush"?.8:1),lt*L*(.9+b()*.2)),m.updateMatrix(),{id:N,type:"tree",fam:z,kind:Pt,x:K,y:Tt,size:X,H:lt,z:xt,matrix:m.matrix.clone(),tint:M(z),r:lt*.35,blot:0}}i.forEach(([z,K,Tt,X],N)=>{let it=vd(z*.37+K*1.13),bt;o(z,K)&&it<.55?bt="willow":it<.03?bt="dead":X?bt=it<.42?"oak":it<.64?"beech":it<.84?"birch":"pine":bt=it<.45?"oak":it<.75?"beech":it<.9?"pine":"birch",g.push(x(bt,z,K,Tt,`t${N}`))}),n.forEach(([z,K,Tt],X)=>g.push(x("bush",z,K,Tt*1.6,`b${X}`)));let U=[];a&&a.list.forEach(([z,K,Tt],X)=>{let N=vd(z*.11+K*.7);U.push(x(N<.4?"pine":N<.75?"oak":"beech",z,K,Tt,`w${X}`,a.at))});let R=(z,K)=>(z.geometry.setAttribute("tint",new is(new Float32Array(K*3),3)),z.geometry.setAttribute("fade",new is(new Float32Array(K).fill(1),1)),z.count=0,z.frustumCulled=!1,z.userData.items=[],f.add(z),z),T=z=>g.filter(K=>K.kind===z).length+64,I=d.map((z,K)=>{let Tt=X=>{let N=T(K),it=R(new Zn(X,u,N),N);return it.castShadow=!0,it.receiveShadow=!0,it};return{hi:Tt(z.hi.clone()),lo:Tt(z.lo.clone())}}),S=null,y=null,A=t?150:230,W=t?260:420,O=30,D=new Ws,B=new ze,k=new ns,q={p:new ot(1e9,0,0),q:new zi},E=!0,tt=l,ht=(z,K,Tt)=>{let X=z.count++;z.instanceMatrix.array.set(K.matrix.elements,X*16),z.geometry.attributes.tint.array.set(K.tint,X*3),z.geometry.attributes.fade.array[X]=Tt,z.geometry.attributes.fam&&(z.geometry.attributes.fam.array[X]=eu.indexOf(K.fam)),z.userData.items.push(K)};function ct(z){B.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),D.setFromProjectionMatrix(B);let K=[...I.flatMap(it=>[it.hi,it.lo]),...S?[S]:[]];for(let it of K)it.count=0,it.userData.items.length=0;let Tt=z.position,X=S&&tt,N=(it,bt)=>{if(it.edit?.del)return;let Pt=it.matrix.elements;if(k.center.set(Pt[12],Pt[13]+it.H*.5,Pt[14]),k.radius=it.H*.7+10,!D.intersectsSphere(k))return;let lt=Tt.distanceTo(k.center);if(bt){X&&ht(S,it,1);return}lt<A?ht(I[it.kind].hi,it,1):(!X||lt<W)&&ht(I[it.kind].lo,it,X&&lt>W-O?(W-lt)/O:1),X&&lt>W-O&&ht(S,it,lt<W?1-(W-lt)/O:1)};for(let it of g)N(it,!1);for(let it of U)N(it,!0);for(let it of K){it.instanceMatrix.needsUpdate=!0;for(let bt of["tint","fade","fam"])it.geometry.attributes[bt]&&(it.geometry.attributes[bt].needsUpdate=!0);it.visible=it.count>0}q.p.copy(Tt),q.q.copy(z.quaternion),E=!1}let At=0,Rt={impostorMs:0,impostorBytes:0,atlas:null};return{group:f,count:g.length,items:g,material:u,stats:Rt,lod(z){h.value.copy(e).transformDirection(z.matrixWorldInverse);let K=z.position.distanceTo(q.p)>Math.max(4,z.position.y*.04)||1-Math.abs(z.quaternion.dot(q.q))>4e-4;(E||K)&&ct(z)},bake(z){if(y||!l)return;y=Wy(z,d,t?{N:8,F:64}:{N:8,F:96});let K=g.length+U.length+64;S=R(new Zn(new Wn(1,1),Md(y.atlasA,y.atlasN,8,y.boxes,r,!1),K),K),S.geometry.setAttribute("fam",new is(new Float32Array(K),1)),S.customDepthMaterial=Md(y.atlasA,y.atlasN,8,y.boxes,r,!0),S.castShadow=!0,S.receiveShadow=!0,Rt.impostorMs=Math.round(y.ms),Rt.impostorBytes=Math.round(y.bytes),Rt.atlas=y.size,E=!0},setImpostors(z){tt=z,E=!0},get baked(){return!!y},dirty(){E=!0},pickables(){return I.flatMap(z=>[z.hi,z.lo]).filter(z=>z.count>0)},add(z,K,Tt,X){let N=X?X.fam:z.startsWith("tree:")?z.slice(5):z==="bush"?"bush":["oak","beech","birch","pine"][Math.floor(b()*4)],it=x(N,K,Tt,X?X.size:N==="bush"?2:6,`ta${At++}`);return X&&(it.kind=X.kind,it.tint=X.tint.slice()),g.filter(bt=>bt.kind===it.kind).length+1>=I[it.kind].hi.instanceMatrix.count?null:(g.push(it),E=!0,it)}}}var nu=i=>i*i*(3-2*i),Xy=(i,t,e)=>nu(Math.min(1,Math.max(0,(e-i)/(t-i))));function qy(i,t,e=0){let n=(l,c)=>{let h=Math.sin(l*127.1+c*311.7+e*74.7)*43758.5453;return h-Math.floor(h)},s=Math.floor(i),r=Math.floor(t),o=nu(i-s),a=nu(t-r);return(n(s,r)*(1-o)+n(s+1,r)*o)*(1-a)+(n(s,r+1)*(1-o)+n(s+1,r+1)*o)*a}var ml=(i,t,e=5)=>{let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*qy(i*r,t*r,o),r*=2.03,s*=.5;return n};function wd({half:i,phone:t,noiseTex:e,U:n,floor:s=-150}){let r=new an,o=i*.92,a=9e3,l=t?56:96,c=t?112:192,h=T=>o*2.1+Math.sin(T*3)*160+Math.sin(T*7+1.3)*70,u=(T,I)=>{let S=Math.hypot(T,I),y=ml(T/900,I/900)*150+ml(T/230+7,I/230)*40,A=Math.max(0,(S-1500)/6e3)*380,W=Math.abs(S-h(Math.atan2(I,T))),O=Math.exp(-((W/260)**2))*70,D=Math.min(1,Math.max(0,(S-o)/300));return s-30+(y-60-O)*(.35+.65*D)+A},f=(T,I)=>{let S=Math.hypot(T,I),y=Math.abs(S-h(Math.atan2(I,T))),A=6,W=Math.hypot(u(T+A,I)-u(T-A,I),u(T,I+A)-u(T,I-A))/(2*A),O=ml(T/1300+3.1,I/1300-1.7,4)*.9+ml(T/330,I/330,3)*.35+W*1.6;return O+=(u(T,I)-s)/900,O-=Math.exp(-((y/650)**2))*.32,O+=Math.exp(-(((S-o)/220)**2))*.5,Xy(.55,.63,O)},d=[],p=[],v=[];for(let T=0;T<=l;T++){let I=T/l,S=o*.35,y=S*Math.pow(a/S,I*I*.4+I*.6);for(let A=0;A<=c;A++){let W=A/c*Math.PI*2,O=Math.cos(W)*y,D=Math.sin(W)*y;d.push(O,u(O,D),-D),v.push(y<o?1:f(O,D))}}for(let T=0;T<l;T++)for(let I=0;I<c;I++){let S=T*(c+1)+I,y=S+c+1;p.push(S,y,S+1,S+1,y,y+1)}let g=new We;g.setAttribute("position",new Ee(d,3)),g.setAttribute("wood",new Ee(v,1)),g.setIndex(p),g.computeVertexNormals();let m={tNoise:{value:e},uR0:{value:o},...n},b=new je({roughness:1,color:16777215});b.customProgramCacheKey=()=>"wild2",b.onBeforeCompile=T=>{Object.assign(T.uniforms,m),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
attribute float wood; varying vec3 vW; varying vec3 vN; varying float vWood;`).replace("#include <project_vertex>",`#include <project_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = normal; vWood = wood;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vW; varying vec3 vN; varying float vWood; uniform sampler2D tNoise; uniform float uR0;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`).replace("#include <map_fragment>",`#include <map_fragment>
      {
        vec2 w = vW.xz;
        float px = length(fwidth(w));                         // metres a pixel covers here
        float a = texture2D(tNoise, w / 61.0).r, b = texture2D(tNoise, w / 17.0 + 0.3).g, c = texture2D(tNoise, w / 420.0).b;
        float big = texture2D(tNoise, w / 2900.0 + 0.41).r;
        // Wood: dark olive masses, crowns catching the light, darker hollows.
        float crowns = smoothstep(0.35, 0.7, b * 0.75 + texture2D(tNoise, w / 6.3).r * 0.45 * (1.0 - smoothstep(0.6, 3.0, px)));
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
        vec3 col = mix(crop, forest, wk);
        // Bare earth and scree where the ground is steep.
        col = mix(col, vec3(0.24, 0.22, 0.19) * (0.8 + 0.4 * a), smoothstep(0.78, 0.6, normalize(vN).y) * 0.7);
        diffuseColor.rgb = col;
      }`)};let M=new Fe(g,b);M.receiveShadow=!1,r.add(M);let x=[];{let T=$e(55),I=t?3e3:9e3;for(let S=0;S<I*4&&x.length<I;S++){let y=T()*Math.PI*2,A=o+20+Math.pow(T(),1.8)*1400,W=Math.cos(y)*A,O=Math.sin(y)*A;f(W,O)<.55+T()*.3||x.push([W,O,7+T()*7])}for(let S=0;S<(t?120:360);S++){let y=T()*Math.PI*2,A=o+200+T()*1200,W=Math.cos(y)*A,O=Math.sin(y)*A;f(W,O)>.3||x.push([W,O,8+T()*6])}}{let T=[];for(let O=0;O<=360;O++){let D=O/360*Math.PI*2,B=h(D);T.push([Math.cos(D)*B,Math.sin(D)*B])}let S=[];for(let O=0;O<T.length-1;O++){let[D,B]=T[O],[k,q]=T[O+1],E=Math.hypot(k-D,q-B),tt=-(q-B)/E,ht=(k-D)/E,ct=14*(.8+.4*Math.sin(O*.37)),At=14*(.8+.4*Math.sin((O+1)*.37)),Rt=u(D,B)+3,z=u(k,q)+3,K=[[D-tt*ct,B-ht*ct,Rt],[D+tt*ct,B+ht*ct,Rt],[k+tt*At,q+ht*At,z],[k-tt*At,q-ht*At,z]];for(let Tt of[0,2,1,0,3,2])S.push(K[Tt][0],K[Tt][2],-K[Tt][1])}let y=new We;y.setAttribute("position",new Ee(S,3));let A=new Float32Array(S.length);for(let O=1;O<A.length;O+=3)A[O]=1;y.setAttribute("normal",new en(A,3));let W=new je({color:1713190,roughness:.06,metalness:0,envMapIntensity:2.2,side:tn});r.add(new Fe(y,W))}let U={tNoise:{value:e},uTime:n.uTime,uColor:{value:new ve(14208962)},uFog:{value:1},uR0:{value:o}},R=new rn({uniforms:U,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1900.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 700.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w), ang = atan(-w.y, w.x);
        float riv = uR0 * 2.1 + sin(ang * 3.0) * 160.0 + sin(ang * 7.0 + 1.3) * 70.0;
        float valley = exp(-pow((r - riv) / 520.0, 2.0));
        float a = smoothstep(0.32, 0.8, n) * (0.25 + 0.75 * valley) * smoothstep(uR0 * 1.02, uR0 * 1.4, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.18 * uFog);
      }`});for(let T of[s-55,s-25]){let I=new Fe(new Ys(o,a*.95,96,1),R);I.rotation.x=-Math.PI/2,I.position.y=T,I.renderOrder=2,r.add(I)}return{group:r,height:u,trees:x,mist:U}}var Kt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},mi=(i,t,e)=>Math.max(t,Math.min(e,i)),Ks=(i,t,e)=>i+(t-i)*e,Ci=i=>i*Math.PI/180,oi=0,Zt=(i,t,e)=>[i,e+oi,-t],ne=(i,t=1)=>{let e=new ve(i);return[e.r*t,e.g*t,e.b*t]},Yy=(i,t,e)=>[Ks(i[0],t[0],e),Ks(i[1],t[1],e),Ks(i[2],t[2],e)],be=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],ai=i=>{let t=0;for(let e=0;e<i.length-1;e++)t+=i[e][0]*i[e+1][1]-i[e+1][0]*i[e][1];return t/2},Kr=i=>{let t=0,e=0,n=i.length-1;for(let s=0;s<n;s++)t+=i[s][0],e+=i[s][1];return[t/n,e/n]},$y={clay:"town-clay.jpg",clayN:"town-clay-n.jpg",slate:"town-slate.jpg",slateN:"town-slate-n.jpg",road:"town-road.jpg",yard:"town-yard.jpg",grass:"town-grass.jpg",meadow:"town-meadow.jpg",stone:"town-stone.jpg",wood:"town-wood.jpg",plaster:"plaster.jpg"};function Cd(i=""){let t={};return Promise.all(Object.entries($y).map(([e,n])=>new Promise(s=>{let r=new Image;r.onload=()=>{t[e]=r,s()},r.onerror=()=>s(),r.src=i+n}))).then(()=>t)}var gi={sun:16765858,sunPower:3.6,elevation:22,sky:11056320,horizon:15912856,below:6114102,envPower:.62,fog:13217416,fogDensity:.0011};function Zy(i,t=[0,0]){if(Number.isInteger(i.landmark)&&i.walls[i.landmark])return Math.floor(i.walls[i.landmark].g/64);let e=new Map,n=new Set;for(let o of i.walls){let a=Math.floor(o.g/64);e.has(a)||e.set(a,{pts:[],A:0});let l=e.get(a);l.pts.push(...o.p.slice(0,-1)),l.A+=Math.abs(ai(o.p));for(let c=0;c<o.p.length-1;c++)In(t[0],t[1],...o.p[c],...o.p[c+1])<10&&n.add(a)}let s=-1,r=-1;for(let[o,a]of e){if(a.A<180||n.has(o))continue;let l=rs(a.pts,a.A);if(!l||l.fill<.6||l.a>32||l.b<4)continue;let c=Math.hypot(l.c[0]-t[0],l.c[1]-t[1]),h=Math.min(a.A,600)*Math.exp(-c/70)*(.8+.4*Kt(o*1.37+.2));h>r&&(r=h,s=o)}return s}function Ed(i,t){let e=[],n=0;for(let s of i.walls)Math.floor(s.g/64)===t&&(e.push(...s.p.slice(0,-1)),n+=Math.abs(ai(s.p)));return e.length?rs(e,n):null}function Jy(i,{exaggerate:t=1,area:e=null}={}){let n=i.height,s=i.half,r=2,o=Math.ceil(2*s/r)+1,a=new Float32Array(o*o),l=(p,v,g,m)=>{g=mi(g,0,v-1.001),m=mi(m,0,v-1.001);let b=Math.floor(g),M=Math.floor(m),x=g-b,U=m-M,R=M*v+b;return(p[R]*(1-x)+p[R+1]*x)*(1-U)+(p[R+v]*(1-x)+p[R+v+1]*x)*U},c=()=>0;if(n){let p=n.n,v=n.step,g=new Float32Array(p*p),m=new Float32Array(p*p);for(let M=0;M<p*p;M++)g[M]=n.min+n.d[M]*n.q;for(let M=0;M<2;M++){for(let x=0;x<p;x++)for(let U=0;U<p;U++){let R=0,T=0;for(let I=-1;I<=1;I++)for(let S=-1;S<=1;S++){let y=U+S,A=x+I;y>=0&&A>=0&&y<p&&A<p&&(R+=g[A*p+y],T++)}m[x*p+U]=R/T}[g,m]=[m,g]}let b=l(g,p,(p-1)/2,(p-1)/2);c=(M,x)=>(l(g,p,(M+s)/v,(x+s)/v)-b)*t}let h=(p,v,g,m)=>{for(let b=0;b<p.length-1;b++){let[M,x]=p[b],[U,R]=p[b+1],T=v/2+m,I=Math.max(0,Math.floor((Math.min(M,U)-T+s)/r)),S=Math.min(o-1,Math.ceil((Math.max(M,U)+T+s)/r)),y=Math.max(0,Math.floor((Math.min(x,R)-T+s)/r)),A=Math.min(o-1,Math.ceil((Math.max(x,R)+T+s)/r));for(let W=y;W<=A;W++)for(let O=I;O<=S;O++){let D=In(-s+O*r,-s+W*r,M,x,U,R);if(D>=T)continue;let B=D<v/2?1:1-(D-v/2)/m,k=B*B*(3-2*B),q=W*o+O;g*k>a[q]&&(a[q]=g*k)}}};for(let p of i.waterLines||[])h(p.p,p.w+1,1.5,6);for(let p of[...i.water||[],...i.pools||[]])for(let v of p){h(v,1,.9,3);let g=1e9,m=1e9,b=-1e9,M=-1e9;for(let[x,U]of v)g=Math.min(g,x),b=Math.max(b,x),m=Math.min(m,U),M=Math.max(M,U);for(let x=m;x<=M;x+=r)for(let U=g;U<=b;U+=r)if(Ho(v,U,x)){let R=Math.round((x+s)/r)*o+Math.round((U+s)/r);R>=0&&R<a.length&&(a[R]=Math.max(a[R],1.2))}}for(let p of i.lines)p.k!=="trail"&&h(p.p,p.w,.12,1.5);let u=(p,v)=>c(p,v)-l(a,o,(p+s)/r,(v+s)/r);if(!e)return{at:u,flat:!n};let f=1e9;for(let p=0;p<e.length;p++)f=Math.min(f,In(0,0,...e[p],...e[(p+1)%e.length]));return{at:(p,v)=>{let g=u(p,v);if(Math.hypot(p,v)<f-8)return g;let m=su(e,p,v);if(m>-5)return g;let b=Math.sin(p*.031+v*.017)*Math.sin(v*.027-p*.013),M=Math.sin(p*.09+1)*Math.sin(v*.083+2),x=Math.max(0,-m-5+b*10+M*4),U=Math.min(1,x/60),R=Math.sin(p*.0041+v*.0027)*.9+Math.sin(v*.011-p*.007)*.35,T=gl(.55,.85,Math.sin(p*.057+v*.021+b*2)*Math.sin(v*.049-p*.033)*.5+.5),I=U*5+R+M*.3,S=I-Math.floor(I),y=(Math.floor(I)-R+Ks(gl(.5,1,S),S,T))/5,A=mi(y*.7+U*.3,0,1),W=gl(0,.08,U)*A,O=(Math.sin(p*.13+v*.05)*Math.sin(v*.11-p*.04)+.5*Math.sin(p*.41)*Math.sin(v*.37))*5;return g-W*(150+O*2)-Math.min(x,4)*.6+O*W-Math.min(140,Math.max(0,x-58)*1.5)},flat:!n,floor:-150}}var gl=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function os(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Gi(i,{repeat:t=!0,srgb:e=!0,aniso:n=8}={}){let s=i instanceof HTMLCanvasElement?new Jn(i):new An(i);return e&&(s.colorSpace=cn),t&&(s.wrapS=s.wrapT=ys),s.anisotropy=n,s.needsUpdate=!0,s}function Ky(i=256,t=9){let e=os(i),n=e.getContext("2d"),s=n.createImageData(i,i),r=$e(t),o=l=>{let c=new Float32Array(l*l);for(let h=0;h<c.length;h++)c[h]=r();return(h,u)=>{let f=h/i*l,d=u/i*l,p=Math.floor(f),v=Math.floor(d),g=f-p,m=d-v,b=(U,R)=>c[(R%l+l)%l*l+(U%l+l)%l],M=g*g*(3-2*g),x=m*m*(3-2*m);return Ks(Ks(b(p,v),b(p+1,v),M),Ks(b(p,v+1),b(p+1,v+1),M),x)}},a=[[o(4),o(8),o(16)],[o(8),o(16),o(32)],[o(16),o(32),o(64)]];for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(l*i+c)*4;for(let u=0;u<3;u++){let[f,d,p]=a[u];s.data[h+u]=mi((f(c,l)*.55+d(c,l)*.3+p(c,l)*.15)*255,0,255)}s.data[h+3]=255}return n.putImageData(s,0,0),e}function jy(i,t){let s=os(512,512),r=s.getContext("2d"),o=$e(i.length*7+3),a=(f,d,p,v=1)=>{if(f){r.globalAlpha=v;for(let g=0;g<512;g+=p)for(let m=0;m<512;m+=d)r.drawImage(f,m,g,d,p);r.globalAlpha=1}},l=[],c=(f,d,p,v,g=!1)=>{if(r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(f-p/2-4,d-v/2-4,p+8,v+8),r.fillStyle="#0e0c0b",r.beginPath(),g?(r.moveTo(f-p/2,d+v/2),r.lineTo(f-p/2,d-v/2+p/2),r.arc(f,d-v/2+p/2,p/2,Math.PI,0),r.lineTo(f+p/2,d+v/2)):r.rect(f-p/2,d-v/2,p,v),r.fill(),r.fillStyle="rgba(70,52,36,0.9)",r.fillRect(f-1.5,d-v/2,3,v),r.fillRect(f-p/2,d-1.5,p,3),r.fillStyle="rgba(150,140,120,0.55)",r.fillRect(f-p/2-6,d+v/2+2,p+12,5),!g&&o()<.7){let m=["#3f5a4a","#5a3f30","#44505e","#6a5a3a","#4a3a2a"][Math.floor(o()*5)];r.fillStyle=m,r.fillRect(f-p/2-4-p*.48,d-v/2-2,p*.46,v+4),r.fillRect(f+p/2+4,d-v/2-2,p*.46,v+4),r.fillStyle="rgba(0,0,0,0.25)";for(let b of[f-p/2-4-p*.48,f+p/2+4])for(let M=1;M<4;M++)r.fillRect(b,d-v/2+M*v/4,p*.46,2)}l.push([f,d,p,v,g])},h=(f,d,p)=>{r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(f-d/2-4,512-p-4,d+8,p+4),r.fillStyle="#4a3424",r.fillRect(f-d/2,512-p,d,p),r.fillStyle="rgba(0,0,0,0.3)";for(let v=1;v<4;v++)r.fillRect(f-d/2+v*d/4,512-p,2,p);r.fillStyle="#1c1814",r.fillRect(f+d/4,512-p/2,4,4)};if(i==="timber"){r.fillStyle="#e9e2d2",r.fillRect(0,0,512,512),a(t.plaster,256,256,.75);for(let d=0;d<1800;d++)r.fillStyle=`rgba(${80+o()*50},${62+o()*40},${40+o()*30},${o()*.08})`,r.fillRect(o()*512,o()*512,3+o()*30,2+o()*12);let f=(d,p,v,g,m)=>{r.strokeStyle="#2e2219",r.lineWidth=m,r.beginPath(),r.moveTo(d,p),r.lineTo(v,g),r.stroke()};for(let d of[0,256]){for(let v of[5,128,256,384,507])f(v,d,v,d+256,10);f(0,d+5,512,d+5,11),f(0,d+168,512,d+168,9),f(0,d+251,512,d+251,11);let p=d?1:-1;for(let[v,g]of[[5,128],[256,384]])f(p>0?v:g,d+168,p>0?g:v,d+8,7);for(let[v,g]of[[128,256],[507,384]])f(v,d+168,g,d+8,7)}t.wood&&(r.save(),r.globalCompositeOperation="multiply",r.globalAlpha=.35,a(t.wood,128,128),r.restore()),c(66,88,48,56),c(320,88,48,56),c(192,214,44,46),c(448,214,44,46),c(66,344,48,56),c(448,344,48,56),h(260,46,150)}else if(i==="stone")r.fillStyle="#b8ab98",r.fillRect(0,0,512,512),a(t.stone,256,256),c(128,110,34,64,!0),c(384,110,34,64,!0),c(100,370,34,64,!0),h(330,52,150);else{if(r.fillStyle="#7a6650",r.fillRect(0,0,512,512),t.wood){r.save(),r.translate(512,0),r.rotate(Math.PI/2);for(let f=0;f<512;f+=256)for(let d=0;d<768;d+=256)r.drawImage(t.wood,d-128,f,256,256);r.restore()}r.fillStyle="rgba(255,235,200,0.16)",r.fillRect(0,0,512,512),c(150,100,40,40),c(400,110,40,40),c(120,360,40,40),h(330,60,160)}for(let f=0;f<120;f++){let d=o()*512,p=4+o()*26,v=o()<.5?0:256,g=r.createLinearGradient(0,v,0,v+60+o()*120);g.addColorStop(0,`rgba(40,30,20,${.08+o()*.15})`),g.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=g,r.fillRect(d,v,p,200)}let u=r.createLinearGradient(0,422,0,512);u.addColorStop(0,"rgba(40,32,22,0)"),u.addColorStop(1,"rgba(40,32,22,0.35)"),r.fillStyle=u,r.fillRect(0,422,512,90),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="rgba(0,0,0,0.55)";for(let[f,d,p,v,g]of l)r.beginPath(),g?(r.moveTo(f-p/2,d+v/2),r.lineTo(f-p/2,d-v/2+p/2),r.arc(f,d-v/2+p/2,p/2,Math.PI,0),r.lineTo(f+p/2,d+v/2)):r.rect(f-p/2+2,d-v/2+2,p-4,v-4),r.fill();return r.restore(),s}function Qy(i){let t=os(256),e=t.getContext("2d");return e.fillStyle="#6a5440",e.fillRect(0,0,256,256),i.wood&&e.drawImage(i.wood,0,0,256,256),t}function t1(i,t){let s=os(256,128),r=s.getContext("2d"),o=h=>`#${new ve(h).getHexString()}`,a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,o(gi.sky)),a.addColorStop(.42,o(14206632)),a.addColorStop(.5,o(gi.horizon)),a.addColorStop(.52,o(9074008)),a.addColorStop(1,o(gi.below)),r.fillStyle=a,r.fillRect(0,0,256,128);let l=((-i+90)/360%1+1)%1,c=.5-t/180;for(let h of[-256,0,256]){let u=r.createRadialGradient(l*256+h,c*128,0,l*256+h,c*128,56.32);u.addColorStop(0,"rgba(255,236,190,1)"),u.addColorStop(.08,"rgba(255,214,150,0.85)"),u.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=u,r.fillRect(0,0,256,128)}return s}var xl=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}get count(){return this.pos.length/9}tri(t,e,n,s,r,o,a,l,c=l,h=l){let u=e[0]-t[0],f=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],g=n[2]-t[2],m=f*g-d*v,b=d*p-u*g,M=u*v-f*p;if(!s){let x=Math.hypot(m,b,M)||1;s=[m/x,b/x,M/x],s[1]<-.01&&(s=s.map(U=>-U))}m*s[0]+b*s[1]+M*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,u=h,f=h,d=h){this.tri(t,e,n,r,o,a,l,h,u,f),this.tri(t,n,s,r,o,l,c,h,f,d)}box(t,e,n,s,r,o,a,l,c=l,h=1){let u=Math.cos(a),f=Math.sin(a),d=-f,p=u,v=(m,b,M)=>Zt(t+u*m+d*b,e+f*m+p*b,M),g=[[-r,-o],[r,-o],[r,o],[-r,o]];for(let m=0;m<4;m++){let[b,M]=g[m],[x,U]=g[(m+1)%4],R=(b+x)/2,T=(M+U)/2,I=Math.hypot(R,T),S=[(u*R+d*T)/I,0,-(f*R+p*T)/I],y=Math.hypot(x-b,U-M)/h,A=(s-n)/h;this.quad(v(b,M,n),v(x,U,n),v(x,U,s),v(b,M,s),S,[0,0],[y,0],[y,A],[0,A],be(l,.8),be(l,.8),l,l)}this.quad(v(-r,-o,s),v(r,-o,s),v(r,o,s),v(-r,o,s),[0,1,0],[0,0],[2*r/h,0],[2*r/h,2*o/h],[0,2*o/h],c)}geometry(){let t=new We;return t.setAttribute("position",new Ee(this.pos,3)),t.setAttribute("normal",new Ee(this.nor,3)),t.setAttribute("uv",new Ee(this.uv,2)),t.setAttribute("color",new Ee(this.col,3)),t}mesh(t){let e=new Fe(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},e1=["#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;`],iu=["#include <project_vertex>",`#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
    vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
    vWorld = (modelMatrix * wp).xyz; vWorldN = normalize(mat3(modelMatrix) * wn); }`];function Vo(i,t,e,n){return i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace(...e1).replace(iu[0],i.isMeshBasicMaterial?iu[1].replace("objectNormal","vec3(0.0, 1.0, 0.0)"):iu[1]),e.vhead&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+e.vhead)),e.vertex&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.vertex)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;
`+(e.head||""));for(let[r,o]of Object.entries(e))r==="head"||r==="vhead"||r==="vertex"||(r[0]==="="?s.fragmentShader=s.fragmentShader.replace(`#include <${r.slice(1)}>`,o):s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,`#include <${r}>
${o}`))},i}var Id=`
  vec4 noTile(sampler2D t, vec2 uv, vec2 w, float scale) {
    float k = texture2D(tNoise, w / scale).r * 8.0;
    float i = floor(k), f = fract(k);
    vec2 oa = sin(vec2(3.0, 7.0) * i), ob = sin(vec2(3.0, 7.0) * (i + 1.0));
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec4 a = textureGrad(t, uv + oa, dx, dy), b = textureGrad(t, uv + ob, dx, dy);
    return mix(a, b, smoothstep(0.2, 0.8, f - 0.1 * dot(a.rgb - b.rgb, vec3(1.0))));
  }`;function Js(i,t,{roof:e=!1,tiles:n=8,key:s,windows:r=!1,U:o={},noTile:a=!1}){return Vo(i,{tNoise:{value:t},...o},{head:"uniform sampler2D tNoise; uniform float uNight, uWet; float gWin; float gThatch = 0.0;"+Id,[a?"=map_fragment":"map_fragment"]:(a?`
      #ifdef USE_MAP
        vec4 sampledDiffuseColor = noTile(map, vMapUv, vWorld.xz + vWorld.y, 41.0);
        diffuseColor *= sampledDiffuseColor;
      #endif
      `:"")+`{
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
      // Patches of relaid roof: newer, cleaner tiles in blocks.
      float relaid = smoothstep(0.7, 0.74, texture2D(tNoise, floor(vWorld.xz / 1.6) / 37.0 + vec2(vWorld.y * 0.01, 0.0)).r);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, 1.0, 0.94), relaid * 0.8);
      // Moss gathers on the shaded north slopes and low on the roof.
      float moss = smoothstep(0.56, 0.82, n2 * 0.7 + n3 * 0.35 + n1 * 0.2 + smoothstep(0.0, 0.6, -vWorldN.z) * 0.18);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.052, 0.022) * (0.7 + n3 * 0.6), moss * 0.6);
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
    }`:""},s+(a?"-nt":"")+(r?"-w":""))}function n1(i,t){let e=t||i.boundary;if(e&&e.length>2)return ai([...e,e[0]])<0?[...e].reverse():e.slice();let n=i.half-58,s=4.2,r=[];for(let o=0;o<112;o++){let a=o/112*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=n/Math.pow(Math.abs(l)**s+Math.abs(c)**s,1/s);r.push([Math.round(l*h*10)/10,Math.round(c*h*10)/10])}return r}function su(i,t,e){let n=1e9,s=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[r],[c,h]=i[o];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s),n=Math.min(n,In(t,e,a,l,c,h))}return s?n:-n}function i1(i,t={},e=[]){let n=[],s=(i.waterLines||[]).map(h=>({...h})),r=[...i.water||[]],o=(h,u)=>{let f=t[u];if(!f?.del){if(f?.k==="water"){s.push({p:h.p,w:Math.max(2.5,(f.w??h.w)*.7),i:u});return}n.push({...h,w:f?.w??h.w,i:u})}};i.lines.forEach(o),e.forEach((h,u)=>{!h?.p||h.p.length<2||(h.k==="road"?o({k:"road",w:h.w||5,p:h.p,drawn:u},`d${u}`):h.k==="river"?s.push({p:h.p,w:h.w||6,i:`d${u}`,drawn:u}):h.k==="lake"&&h.p.length>2&&r.push([[...h.p,h.p[0]]]))});let a=n.filter(h=>h.k!=="trail").map(h=>{let u=1e9,f=1e9,d=-1e9,p=-1e9;for(let[v,g]of h.p)u=Math.min(u,v),d=Math.max(d,v),f=Math.min(f,g),p=Math.max(p,g);return{l:h,x0:u,y0:f,x1:d,y1:p,m:h.w/2+8}}),l=h=>{let u=0,f=0;for(let d=1;d<h.p.length;d++){let[p,v]=h.p[d-1],[g,m]=h.p[d],b=Math.max(1,Math.ceil(Math.hypot(g-p,m-v)/3));for(let M=0;M<b;M++){let x=p+(g-p)*M/b,U=v+(m-v)*M/b;u++,a.some(R=>x>R.x0-R.m&&x<R.x1+R.m&&U>R.y0-R.m&&U<R.y1+R.m&&R.l.p.some((T,I)=>I>0&&In(x,U,...R.l.p[I-1],...T)<R.m))&&f++}}return u>0&&f/u>.7},c=n.filter(h=>h.k!=="trail"||h.drawn!==void 0||!l(h));return{...i,lines:c,waterLines:s,water:r}}function Pd(i,t={}){let e=t.art||{},n=t.tier==="phone",s=!n,r=t.edits||{},o=i1(i,r.roads,r.drawn),a=o.half,l=new an,c=$e(21),h=n1(o,t.boundary),u=Jy(o,{exaggerate:t.exaggerate??1,area:h}),f=u.at,d=(_,F,G=0)=>su(h,_,F)>G,p=t.landmark??Zy(o,t.centre||[0,0]),v=t.sunAzimuth??235,g=t.sunElevation??gi.elevation,m=new ot(Math.sin(Ci(v))*Math.cos(Ci(g)),Math.sin(Ci(g)),-Math.cos(Ci(v))*Math.cos(Ci(g))).normalize(),b={buildings:0,trees:0,clutter:0,infill:0,types:{}},M=Gi(Ky(),{srgb:!1,aniso:1}),x=new On(a),U=new On(a),R=[],T=[],I=[],S=[],y=[],A=new On(a);for(let _ of o.wood)A.fill(_);{let _=new On(a);_.fill([h]);for(let F=0;F<x.d.length;F++)_.d[F]||(x.d[F]=1);x.stroke(h,11,!0)}let W=(_,F=!0)=>e[_]?Gi(e[_],{repeat:F}):null,O=_=>e[_]?Gi(e[_],{srgb:!1}):null,D={uNight:{value:0},uWet:{value:0},uRain:{value:0},uTime:{value:0},uWind:{value:1}},B={};for(let _ of["timber","stone","plank"])B[_]=Js(new je({map:Gi(jy(_,e)),vertexColors:!0,roughness:.93}),M,{key:"wall",windows:!0,U:D});let k={clay:Js(new je({map:W("clay"),normalMap:O("clayN"),normalScale:new Yt(2.4,2.4),vertexColors:!0,roughness:.78}),M,{roof:!0,tiles:8,key:"clay",U:D,noTile:!0}),slate:Js(new je({map:W("slate"),normalMap:O("slateN"),normalScale:new Yt(1.3,1.3),vertexColors:!0,roughness:.7}),M,{roof:!0,tiles:24,key:"slate",U:D,noTile:!0})},q=Js(new je({map:Gi(Qy(e)),vertexColors:!0,roughness:.9}),M,{key:"trim",U:D}),E=Js(new je({map:W("stone"),vertexColors:!0,roughness:.95}),M,{key:"stone",U:D,noTile:!0}),tt=Vo(new wn({vertexColors:!0,toneMapped:!1}),D,{head:"uniform float uNight;",color_fragment:"diffuseColor.rgb = mix(vec3(0.03, 0.026, 0.022), diffuseColor.rgb * 2.2, uNight) + diffuseColor.rgb * 0.06;"},"glow"),ht=["timber","stone","plank","clay","slate","trim","masonry","glow"],ct=_=>_ in B?B[_]:_ in k?k[_]:_==="trim"?q:_==="glow"?tt:E,At=128,Rt=new Map,z=[],K=new Map,Tt=()=>Object.fromEntries(ht.map(_=>[_,new xl])),X=(_,F)=>{let G=`${Math.floor(_/At)}:${Math.floor(F/At)}`;return Rt.has(G)||Rt.set(G,Tt()),Rt.get(G)},N=null,it=null;function bt(_,F,G,H,ft,st,at){N=at||X(G,H);let J=f(G,H),St=J;for(let[V,j]of st||[]){let Q=f(V,j);J=Math.max(J,Q),St=Math.min(St,Q)}return oi=J,it={id:_,type:F,x:G,y:H,r:ft,z:J,drop:St-J,T:N,start:ht.map(V=>N[V].pos.length/3)},b.types[F]=(b.types[F]||0)+1,it}function Pt(_={}){let F=Object.assign(it,_);return F.end=ht.map(G=>F.T[G].pos.length/3),z.push(F),K.set(F.id,F),it=null,oi=0,F}let lt=6.4,xt=6.4,L=[15853263,15259316,15722972,14468768,15127232,14077368,13615784].map(_=>ne(_,1)),Ht=[16777215,15260875,13682876,15786184,13156532].map(_=>ne(_)),wt=[16777215,14206124,12101780,10128508].map(_=>ne(_)),Gt=[[1.35,1,.82],[1.2,1.02,.9],[1.05,.86,.74],[1.4,1,.74],[.9,.8,.7],[1.25,.92,.78],[.8,.72,.64],[1.15,.78,.6]],Vt=[[.56,.6,.68],[.46,.5,.57],[.52,.52,.55],[.62,.58,.56],[.4,.44,.5]],yt=(_,F)=>_[Math.floor(F*_.length)%_.length],Ot=ne(13486271),C=ne(1183500),w=ne(13616046);function ut(_,F,G,H,ft=0,st={}){let at=_.length-1,J=ai(_)>0?1:-1,St=N[G],V=st.jetty?Math.min(3,F-1.4):0,j=V?Td(_,.42):_,Q=_t=>_t/Math.max(xt,F+.1),Y=Math.min(0,st.drop??it?.drop??0)-.25,rt=(_t,Ct,Xt,Ft,Dt,Et)=>{let Lt=ft;for(let te=0;te<at;te++){let[ye,Jt]=_t[te],[zt,_e]=_t[te+1],pe=Math.hypot(zt-ye,_e-Jt);if(pe<.1)continue;let le=(_e-Jt)/pe*J,jt=-(zt-ye)/pe*J,oe=Lt/lt,Ae=(Lt+pe)/lt;if(St.quad(Zt(ye,Jt,Ct),Zt(zt,_e,Ct),Zt(zt,_e,Xt),Zt(ye,Jt,Xt),[le,0,-jt],[oe,Q(Ct)],[Ae,Q(Ct)],[Ae,Q(Xt)],[oe,Q(Xt)],Ft,Ft,Dt,Dt),Et){let we=G==="stone"?.02:.07,ae=G==="stone"?.25:.6;N.masonry.quad(Zt(ye+le*we,Jt+jt*we,Y),Zt(zt+le*we,_e+jt*we,Y),Zt(zt+le*we,_e+jt*we,ae),Zt(ye+le*we,Jt+jt*we,ae),[le,0,-jt],[Lt/2,Y/2],[(Lt+pe)/2,Y/2],[(Lt+pe)/2,ae/2],[Lt/2,ae/2],ne(6971476),ne(6971476),ne(10523780),ne(10523780))}Lt+=pe}},nt=be(H,.5),Z=be(H,.97),dt=be(H,.78);if(V){rt(_,0,1,nt,Z,!0),rt(_,1,V,Z,be(H,.8)),rt(j,V,F,be(H,.95),dt);for(let _t=0;_t<at;_t++){let Ct=_[_t],Xt=_[_t+1],Ft=j[_t],Dt=j[_t+1],Et=Math.hypot(Xt[0]-Ct[0],Xt[1]-Ct[1]);if(Et<.1)continue;let Lt=(Xt[1]-Ct[1])/Et*J,te=-(Xt[0]-Ct[0])/Et*J;N.trim.quad(Zt(Ct[0],Ct[1],V),Zt(Xt[0],Xt[1],V),Zt(Dt[0],Dt[1],V),Zt(Ft[0],Ft[1],V),[0,-1,0],[0,0],[Et/1.5,0],[Et/1.5,.2],[0,.2],ne(2760728)),N.trim.quad(Zt(Ft[0]+Lt*.03,Ft[1]+te*.03,V-.02),Zt(Dt[0]+Lt*.03,Dt[1]+te*.03,V-.02),Zt(Dt[0]+Lt*.03,Dt[1]+te*.03,V+.3),Zt(Ft[0]+Lt*.03,Ft[1]+te*.03,V+.3),[Lt,0,-te],[0,0],[Et/1.5,0],[Et/1.5,.15],[0,.15],ne(4864040))}}else rt(_,0,1,nt,Z,!0),rt(_,1,F,Z,dt);st.quoins&&$(_,F,J)}function $(_,F,G){let H=_.length-1;for(let ft=0;ft<H;ft++){let st=_[ft],at=_[(ft-1+H)%H],J=_[ft+1],St=[at[0]-st[0],at[1]-st[1]],V=[J[0]-st[0],J[1]-st[1]],j=Math.hypot(...St),Q=Math.hypot(...V);if(!(j<1.5||Q<1.5||Math.abs((St[0]*V[0]+St[1]*V[1])/(j*Q))>.5))for(let[Y,rt,nt,Z]of[[St,j,at,st],[V,Q,st,J]]){let dt=(Z[1]-nt[1])/rt*G,_t=-(Z[0]-nt[0])/rt*G,Ct=Y[0]/rt,Xt=Y[1]/rt,Ft=0;for(let Dt=.6;Dt<F-.3;Dt+=.34,Ft++){let Et=(Ft%2?.32:.6)*(.9+Kt(ft+Dt)*.2),Lt=st[0]+dt*.035,te=st[1]+_t*.035,ye=be(ne(14866112),.85+Kt(Dt*7+ft)*.25);N.masonry.quad(Zt(Lt,te,Dt),Zt(Lt+Ct*Et,te+Xt*Et,Dt),Zt(Lt+Ct*Et,te+Xt*Et,Dt+.3),Zt(Lt,te,Dt+.3),[dt,0,-_t],[0,Dt/2],[Et/2,Dt/2],[Et/2,(Dt+.3)/2],[0,(Dt+.3)/2],ye)}}}}function mt(_){let[F,G]=_.c,[H,ft]=_.u,st=-ft,at=H,J=(Jt,zt,_e)=>Zt(F+H*Jt+st*zt,G+ft*Jt+at*zt,_e),St=N[_.mat],V=_.mat==="clay"?2.6:2.2,j=_.seed??0,Q=_.eave+_.rise,Y=_.oe??.5,rt=_.og??.3,nt=_.eave-_.rise*Y/_.b,Z=_.b+Y,dt=_.a+rt,_t=Math.hypot(Z,Q-nt),Ct=be(_.tint,.8),Xt=_.tint,Ft=_.hip?Math.max(0,dt-Z):dt,Dt=Math.max(1,Math.min(6,Math.round(dt/2.2))),Et=_.sag??0,Lt=Jt=>Q-Et*Math.sin(Math.PI*Jt),te=Jt=>nt-Et*.35*Math.sin(Math.PI*Jt);for(let Jt of[1,-1]){for(let zt=0;zt<Dt;zt++){let _e=zt/Dt,pe=(zt+1)/Dt,le=-dt+2*dt*_e,jt=-dt+2*dt*pe,oe=le*Ft/dt,Ae=jt*Ft/dt,we=.86+.28*Kt(j*3.7+zt*5.1+Jt),ae=.94+.12*Kt(j+zt*1.9-Jt),ie=[Ct[0]*we*ae,Ct[1]*we,Ct[2]*we/ae],Ne=[Xt[0]*we*ae,Xt[1]*we,Xt[2]*we/ae];St.quad(J(le,Jt*Z,te(_e)),J(jt,Jt*Z,te(pe)),J(Ae,0,Lt(pe)),J(oe,0,Lt(_e)),null,[le/V,0],[jt/V,0],[Ae/V,_t/V],[oe/V,_t/V],ie,ie,Ne,Ne)}N.trim.quad(J(-dt,Jt*Z,nt),J(dt,Jt*Z,nt),J(dt,Jt*Z,nt-.22),J(-dt,Jt*Z,nt-.22),[st*Jt,0,-at*Jt],[0,0],[2*dt/1.5,0],[2*dt/1.5,.15],[0,.15],ne(4864556))}if(_.hip){let Jt=Math.hypot(dt-Ft,Q-nt);for(let _e of[1,-1])St.tri(J(_e*dt,-Z,nt),J(_e*dt,Z,nt),J(_e*Ft,0,Q),null,[-Z/V,0],[Z/V,0],[0,Jt/V],Ct,Ct,Xt);let zt=be(_.tint,.62);for(let _e of[1,-1])for(let pe of[1,-1]){let le=J(_e*Ft,0,Q+.08),jt=J(_e*dt,pe*Z,nt+.06),oe=[st*.12,0,-at*.12];St.quad([le[0]-oe[0],le[1],le[2]-oe[2]],[le[0]+oe[0],le[1],le[2]+oe[2]],[jt[0]+oe[0],jt[1],jt[2]+oe[2]],[jt[0]-oe[0],jt[1],jt[2]-oe[2]],null,[0,.1],[.1,.1],[.1,.2],[0,.2],zt)}}else for(let Jt of[1,-1]){let zt=N[_.wall],_e=Jt*_.a,pe=.56;zt.tri(J(_e,-_.b,_.eave),J(_e,_.b,_.eave),J(_e,0,Q-.05),[H*Jt,0,-ft*Jt],[0,pe],[2*_.b/lt,pe],[_.b/lt,Math.min(.98,pe+(Q-_.eave)/xt)],_.gable,_.gable,be(_.gable,1.05));for(let le of[1,-1])N.trim.quad(J(Jt*dt,le*Z,nt),J(Jt*dt,0,Q),J(Jt*dt,0,Q-.25),J(Jt*dt,le*Z,nt-.25),[H*Jt,0,-ft*Jt],[0,0],[1,0],[1,.1],[0,.1],ne(4075556))}if(Ft>.3){let Jt=be(_.tint,.62);for(let zt=0;zt<Dt;zt++){let _e=zt/Dt,pe=(zt+1)/Dt,le=(-dt+2*dt*_e)*Ft/dt,jt=(-dt+2*dt*pe)*Ft/dt;for(let oe of[1,-1])St.quad(J(le,0,Lt(_e)+.12),J(jt,0,Lt(pe)+.12),J(jt,oe*.22,Lt(pe)-.06),J(le,oe*.22,Lt(_e)-.06),null,[0,.1],[(jt-le)/V,.1],[(jt-le)/V,.18],[0,.18],Jt)}}let ye=Jt=>Q-(Q-_.eave)*Jt/_.b;for(let Jt of _.dormers||[]){let{s:zt,side:_e}=Jt,pe=.75,le=_.b*.72,jt=ye(le)-.1,oe=jt+1.15,Ae=oe+.62;if(Ae>Q-.3)continue;let we=(Q-Ae)*_.b/(Q-_.eave),ae=(Q-oe)*_.b/(Q-_.eave),ie=(ce,Pe,bn)=>J(zt+ce,_e*Pe,bn),Ne=Yy(_.gable,[.3,.25,.2],.25);N.trim.quad(ie(-pe,le,jt),ie(pe,le,jt),ie(pe,le,oe),ie(-pe,le,oe),[st*_e,0,-at*_e],[0,0],[1,0],[1,.7],[0,.7],Ne),N.trim.tri(ie(-pe,le,oe),ie(pe,le,oe),ie(0,le,Ae),[st*_e,0,-at*_e],[0,0],[1,0],[.5,.4],Ne),N.glow.quad(ie(-pe*.55,le+.02,jt+.2),ie(pe*.55,le+.02,jt+.2),ie(pe*.55,le+.02,oe-.15),ie(-pe*.55,le+.02,oe-.15),[st*_e,0,-at*_e],[0,0],[.1,0],[.1,.1],[0,.1],[.9,.55,.22]);for(let ce of[1,-1])N.trim.tri(ie(ce*pe,le,jt),ie(ce*pe,le,oe),ie(ce*pe,ae,oe),[H*ce,0,-ft*ce],[0,0],[0,.5],[.8,.5],be(Ne,.8));for(let ce of[1,-1])St.quad(ie(ce*(pe+.18),le+.18,oe-.1),ie(0,le+.18,Ae+.04),ie(0,we,Ae+.04),ie(ce*(pe+.18),we,oe-.1),null,[0,0],[.4,0],[.4,.6],[0,.6],be(_.tint,.92))}for(let Jt of _.chimneys||[]){let zt=Jt.t,_e=ye(Math.abs(zt))-.6,pe=Q+.9+Jt.up,le=Jt.big?.7:.42,jt=F+H*Jt.s+st*zt,oe=G+ft*Jt.s+at*zt;N.masonry.box(jt,oe,_e,pe,le,le*.8,Math.atan2(ft,H),ne(11839638),ne(3814448),1.6),N.masonry.box(jt,oe,pe,pe+.14,le+.08,le*.8+.08,Math.atan2(ft,H),ne(9076848),ne(2499102),1.6),S.push({x:jt,y:oe,z:pe+.2+oi,owner:it?.id,dark:!!Jt.big})}}function et(_,F,G,H,ft={}){let st=ft.sides||14,at=N.masonry,J=Math.min(0,it?.drop??0)-.5,St=ft.tint||Ot;for(let V=0;V<st;V++){let j=V/st*Math.PI*2,Q=(V+1)/st*Math.PI*2,Y=(j+Q)/2,rt=(Z,dt,_t=1)=>Zt(_+Math.cos(Z)*G*_t,F+Math.sin(Z)*G*_t,dt),nt=G*2*Math.PI/st/3;if(at.quad(rt(j,J),rt(Q,J),rt(Q,H),rt(j,H),[Math.cos(Y),0,-Math.sin(Y)],[V*nt,J/3],[(V+1)*nt,J/3],[(V+1)*nt,H/3],[V*nt,H/3],be(St,.55),be(St,.55),St,St),ft.slits&&V%3===0)for(let Z of ft.slits)N.glow.quad(rt(Y-.04,Z,1.01),rt(Y+.04,Z,1.01),rt(Y+.04,Z+1.1,1.01),rt(Y-.04,Z+1.1,1.01),[Math.cos(Y),0,-Math.sin(Y)],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}if(ft.cone){let V=ft.cone,j=1.18,Q=ft.coneMat||"slate",Y=ft.coneTint||[.6,.6,.66];for(let rt=0;rt<st;rt++){let nt=rt/st*Math.PI*2,Z=(rt+1)/st*Math.PI*2;N[Q].tri(Zt(_+Math.cos(nt)*G*j,F+Math.sin(nt)*G*j,H-.3),Zt(_+Math.cos(Z)*G*j,F+Math.sin(Z)*G*j,H-.3),Zt(_,F,H+V),null,[rt*.6,0],[(rt+1)*.6,0],[(rt+.5)*.6,V/2],be(Y,.8),be(Y,.8),Y)}N.trim.box(_,F,H+V,H+V+1.2,.05,.05,0,ne(2762274))}else{at.box(_,F,H,H+.3,G+.35,G+.35,0,ne(11576464),ne(9076848),1.6);let V=Math.max(8,Math.round(G*2*Math.PI/1.9));for(let j=0;j<V;j+=2){let Q=j/V*Math.PI*2;at.box(_+Math.cos(Q)*(G+.05),F+Math.sin(Q)*(G+.05),H+.3,H+1.5,.45,.35,Q+Math.PI/2,be(St,.95),be(St,.8),1.6)}}}let Mt=(_,F,G,H,ft,st="lamp")=>y.push({x:_,y:F,z:G+oi,c:H,s:ft,kind:st,owner:it?.id});function Nt(_,F,G,H){let[ft,st]=F.u,at=-st,J=ft,St=(j,Q)=>[F.c[0]+ft*j+at*Q,F.c[1]+st*j+J*Q],V=Kt(H*2.2)<.5?1:-1;if(_==="tavern"){let[j,Q]=St(F.a*.6,V*(F.b+.1)),[Y,rt]=St(F.a*.6,V*(F.b+1.4));N.trim.quad(Zt(j,Q,3.25),Zt(Y,rt,3.25),Zt(Y,rt,3.33),Zt(j,Q,3.33),[ft,0,-st],[0,0],[.5,0],[.5,.05],[0,.05],ne(1709844));let[nt,Z]=St(F.a*.6,V*(F.b+1));N.trim.box(nt,Z,2.25,3.2,.04,.45,Math.atan2(st,ft),ne(6965802),ne(6965802),.5),N.glow.box(nt,Z,2.4,2.75,.06,.2,Math.atan2(st,ft),[.8,.6,.15]);let[dt,_t]=St(-F.a*.3,V*(F.b+.35));N.glow.box(dt,_t,2.4,2.75,.13,.13,0,[1.4,.9,.4]),Mt(dt,_t,2.6,[1,.62,.3],4.5);let[Ct,Xt]=St(-F.a*.1,V*(F.b+.8));N.trim.box(Ct,Xt,0,.45,1.2,.2,Math.atan2(st,ft),ne(5914672),ne(8018496),.6)}else if(_==="smithy"){let[j,Q]=St(F.a*.2,V*(F.b+.05)),Y=(Z,dt,_t)=>{let[Ct,Xt]=St(F.a*.2+Z,V*(F.b+dt));return Zt(Ct,Xt,_t)};N.glow.quad(Y(-1.1,.06,.2),Y(1.1,.06,.2),Y(1.1,.06,1.9),Y(-1.1,.06,1.9),[at*V,0,-J*V],[0,0],[0,0],[0,0],[0,0],[1.6,.55,.12],[1.6,.55,.12],[.5,.15,.03],[.5,.15,.03]),N.clay.quad(Y(-2,-.1,2.9),Y(2,-.1,2.9),Y(2,2.2,2.2),Y(-2,2.2,2.2),null,[0,1],[1.5,1],[1.5,0],[0,0],[.9,.75,.62]);for(let Z of[-1.9,1.9]){let[dt,_t]=St(F.a*.2+Z,V*(F.b+2.1));N.trim.box(dt,_t,0,2.25,.09,.09,0,ne(4864040))}let[rt,nt]=St(F.a*.2+1.2,V*(F.b+1.4));N.masonry.box(rt,nt,0,.55,.3,.2,.3,ne(3814964)),Mt(j,Q,1,[1,.45,.12],6,"forge")}else if(_==="mill"){let j=null,Q=1e9;for(let Ct of o.waterLines||[])for(let Xt=0;Xt<Ct.p.length-1;Xt++){let Ft=In(F.c[0],F.c[1],...Ct.p[Xt],...Ct.p[Xt+1]);Ft<Q&&(Q=Ft,j=[...Ct.p[Xt],...Ct.p[Xt+1]])}let Y=j&&Math.sign(((j[0]+j[2])/2-F.c[0])*at+((j[1]+j[3])/2-F.c[1])*J)||1,[rt,nt]=St(0,Y*(F.b+.7)),Z=2.6,dt=Math.atan2(st,ft),_t=Math.max(1.2,Z-.6+Math.min(0,it.drop));for(let Ct=0;Ct<12;Ct++){let Xt=Ct/12*Math.PI*2,Ft=Math.cos(Xt),Dt=Math.sin(Xt);N.trim.box(rt+ft*Ft*Z,nt+st*Ft*Z,_t+Dt*Z-.08,_t+Dt*Z+.5,.55,.06,dt+Math.PI/2,ne(5915696)),N.trim.box(rt+ft*Ft*Z*.5,nt+st*Ft*Z*.5,_t+Dt*Z*.5-.05,_t+Dt*Z*.5+.05,Z*.5,.05,dt,ne(4864040))}N.trim.box(rt,nt,_t-.3,_t+.3,.3,.6,dt,ne(3812384))}else if(_==="manor"){let[j,Q]=St(F.a,V*F.b);et(j,Q,2.2,G+3.5,{cone:5.5,sides:12,coneTint:[.55,.56,.62],slits:[3,6]})}else if(_==="hall"||_==="barn"){let j=(Q,Y,rt)=>{let[nt,Z]=St(Q,V*(F.b+Y));return Zt(nt,Z,rt)};N.trim.quad(j(-1.4,.05,0),j(1.4,.05,0),j(1.4,.05,Math.min(3.2,G-.4)),j(-1.4,.05,Math.min(3.2,G-.4)),[at*V,0,-J*V],[0,0],[1.5,0],[1.5,1.5],[0,1.5],ne(3812384))}}let $t=(_,F)=>_==="timber"?yt(L,Kt(F*2.2)):_==="stone"?yt(Ht,Kt(F)):yt(wt,Kt(F*3.1)),qt=_=>F=>Kt(F*_),kt={cottage:{kind:_=>qt(1)(_)<.62?"timber":qt(1.9)(_)<.6?"stone":"plank",mat:_=>qt(4.4)(_)<.3?"slate":"clay",eave:_=>3.4+qt(5.1)(_)*1.6,pitch:50,hip:_=>qt(7.3)(_)<.2,dormers:!0,chimney:!0},townhouse:{kind:_=>qt(1)(_)<.8?"timber":"stone",mat:_=>qt(4.4)(_)<.35?"slate":"clay",eave:_=>6.2+qt(5.1)(_)*1.2,pitch:56,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},hall:{kind:_=>qt(1)(_)<.5?"plank":"stone",mat:_=>qt(4.4)(_)<.4?"slate":"clay",eave:_=>3.8+qt(5.1)(_)*.8,pitch:54,hip:_=>qt(7.3)(_)<.5},barn:{kind:()=>"plank",mat:_=>qt(4.4)(_)<.3?"slate":"clay",eave:_=>3.2+qt(5.1)(_)*.8,pitch:52,hip:_=>qt(7.3)(_)<.6},manor:{kind:()=>"stone",mat:_=>qt(4.4)(_)<.6?"slate":"clay",eave:_=>6.4+qt(5.1)(_),pitch:52,hip:_=>qt(7.3)(_)<.6,dormers:!0,chimney:!0},tavern:{kind:()=>"timber",mat:()=>"clay",eave:_=>5.8+qt(5.1)(_)*.8,pitch:54,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},smithy:{kind:()=>"stone",mat:_=>qt(4.4)(_)<.5?"slate":"clay",eave:()=>3,pitch:44,hip:()=>!1},mill:{kind:_=>qt(1)(_)<.6?"stone":"timber",mat:()=>"clay",eave:_=>5+qt(5.1)(_),pitch:52,hip:()=>!1},shed:{kind:_=>qt(1)(_)<.6?"plank":qt(1.9)(_)<.6?"timber":"stone",mat:_=>qt(4.4)(_)<.25?"slate":"clay",eave:_=>2.3+qt(5.1)(_),pitch:42,hip:()=>!1}},Qt={market(_,F){let[G,H]=_.u,ft=-H,st=G,at=(V,j)=>[_.c[0]+G*V+ft*j,_.c[1]+H*V+st*j];N.masonry.box(_.c[0],_.c[1],-.3,.35,_.a+.4,_.b+.4,Math.atan2(H,G),ne(11576464),ne(12629152),2);let J=2*_.a/Math.max(2,Math.round(_.a/2));for(let V=-_.a;V<=_.a+.01;V+=J)for(let j of[-_.b,_.b]){let[Q,Y]=at(V,j);N.trim.box(Q,Y,.35,3.6,.17,.17,Math.atan2(H,G),ne(4864040))}mt({c:_.c,u:_.u,a:_.a,b:_.b,eave:3.6,rise:Math.min(_.b*1.3,6),hip:!0,mat:"clay",tint:yt(Gt,Kt(F)),wall:"timber",gable:Ot,oe:.7,og:.6,seed:F,sag:.1});let St=[[1.2,.5,.35],[.4,.5,.75],[.9,.8,.45],[.4,.6,.4]];for(let V=0;V<4;V++){let[j,Q]=at((V-1.5)*_.a*.45,(Kt(F+V)-.5)*_.b);N.trim.box(j,Q,.35,1.2,.8,.45,Math.atan2(H,G),ne(6966324),be(St[V],.6))}},windmill(_,F){let[G,H]=_.c,ft=3.2,st=11;et(G,H,ft,st,{cone:3.2,sides:10,coneTint:[.62,.5,.42],coneMat:"clay",slits:[3,7]});let at=Kt(F)*6.28,J=Math.cos(at),St=Math.sin(at),V=G+J*(ft+.6),j=H+St*(ft+.6),Q=st+.9;N.trim.box(V,j,Q-.35,Q+.35,.4,.35,at,ne(3812384));for(let Y=0;Y<4;Y++){let rt=Y*Math.PI/2+.4,nt=Math.cos(rt),Z=Math.sin(rt);for(let dt=.6;dt<8.5;dt+=.5)N.trim.box(V-St*nt*dt,j+J*nt*dt,Q+Z*dt-.06,Q+Z*dt+.06,.06,dt>2?.8:.08,at,ne(5916726))}},watchtower(_){let[F,G]=_.c,H=Math.atan2(_.u[1],_.u[0]),ft=15;N.masonry.box(F,G,Math.min(0,it.drop)-.5,ft,2.4,2.4,H,Ot,ne(9076848),3),N.masonry.box(F,G,ft,ft+.4,2.8,2.8,H,ne(11576464),ne(9076848),3);for(let[st,at]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]])N.masonry.box(F+Math.cos(H)*st*2.5-Math.sin(H)*at*2.5,G+Math.sin(H)*st*2.5+Math.cos(H)*at*2.5,ft+.4,ft+1.6,.4,.4,H,be(Ot,.95),be(Ot,.8),3);Mt(F,G,ft+1,[1,.6,.3],5)},wizard(_){let[F,G]=_.c;et(F,G,3.4,20,{cone:11,sides:16,coneTint:[.42,.42,.55],slits:[4,9,14,18],tint:ne(13616824)}),et(F+3.2,G+1.2,1.4,14,{cone:5,sides:10,coneTint:[.42,.42,.55]}),Mt(F,G,18.5,[.55,.7,1.4],6,"magic")},well(_){let[F,G]=_.c;for(let H=0;H<10;H++){let ft=H/10*Math.PI*2;N.masonry.box(F+Math.cos(ft)*.95,G+Math.sin(ft)*.95,-.2,.85,.32,.2,ft+Math.PI/2,be(Ot,.8+Kt(H)*.3),ne(10129020),1)}for(let H of[-1,1])N.trim.box(F+H*1,G,0,2.3,.08,.08,0,ne(4864040));N.trim.box(F,G,2,2.1,1.1,.05,0,ne(3812384));for(let H of[-1,1])N.clay.quad(Zt(F-1.3,G+H*.9,2.1),Zt(F+1.3,G+H*.9,2.1),Zt(F+1.3,G,2.7),Zt(F-1.3,G,2.7),null,[0,0],[1,0],[1,.5],[0,.5],[1.1,.85,.7]);N.trim.quad(Zt(F-.75,G-.75,.6),Zt(F+.75,G-.75,.6),Zt(F+.75,G+.75,.6),Zt(F-.75,G+.75,.6),[0,1,0],[0,0],[0,0],[0,0],[0,0],ne(658444))},stones(_,F){let[G,H]=_.c,ft=9,st=6.5;for(let at=0;at<ft;at++){let J=at/ft*Math.PI*2+Kt(F+at)*.2,St=2.2+Kt(F*3+at)*1.6,V=G+Math.cos(J)*st,j=H+Math.sin(J)*st;N.masonry.box(V,j,-.4,St,.55,.32,J+Math.PI/2+(Kt(at)-.5)*.3,be(ne(10131084),.8+Kt(at*7)*.3),ne(6973022),1.5),N.glow.box(V-Math.cos(J)*.34,j-Math.sin(J)*.34,St*.4,St*.7,.12,.02,J+Math.PI/2,[.15,.3,.6])}N.masonry.box(G,H,-.3,.9,1.4,.7,Kt(F)*3,ne(9078396),ne(6973022),1.5),Mt(G,H,1.2,[.45,.65,1.3],7,"magic")},lantern(_){let[F,G]=_.c;N.trim.box(F,G,0,3.1,.07,.07,0,ne(1973274)),N.trim.box(F+.35,G,3,3.06,.38,.03,0,ne(1973274)),N.glow.box(F+.62,G,2.55,2.9,.11,.11,0,[1.5,1,.45]),Mt(F+.62,G,2.7,[1,.66,.32],5)}},ge={shed:[1.6,2.6,1.4,1.3],cottage:[2.8,2.4,2.4,1.2],townhouse:[3.2,1.4,3,1],barn:[5.5,3,4,1.5],hall:[7,4,3.6,1],manor:[7,3,5,1.5],tavern:[5,2,3.4,.8],smithy:[3,1,2.6,.6],mill:[4,1.5,3.2,.8],market:[6,2,3.5,1],windmill:[3.4,0,3.4,0],watchtower:[2.8,0,2.8,0],wizard:[4.5,0,4.5,0],well:[1.3,0,1.3,0],stones:[7.5,0,7.5,0],lantern:[.8,0,.8,0]},me=(_,F,G)=>{let[H,ft,st,at]=ge[_];return[H+F*ft,st+G*at]};function ee(_,F,G,H,ft,st,at,J){let St=Math.cos(ft),V=Math.sin(ft),j=Math.abs(G*3.7+H*1.3)+1,Q=[[-st,-at],[st,-at],[st,at],[-st,at],[-st,-at]].map(([ye,Jt])=>[G+St*ye-V*Jt,H+V*ye+St*Jt]),Y={c:[G,H],u:[St,V],a:st,b:at};if(bt(_,F,G,H,Math.hypot(st,at)+(F==="windmill"?7:0),Q,J),Qt[F])return Qt[F](Y,j),Pt({rings:[Q]});let rt=kt[F]||kt.cottage,nt=rt.kind(j),Z=$t(nt,j),dt=rt.mat(j),_t=rt.eave(j),Ct=li(F,G,H,j,dt,yt(dt==="clay"?Gt:Vt,Kt(j*6.6))),Xt=Ct.mat,Ft=Ct.rtint;ut(Q,_t,nt,Z,Kt(j)*lt,{jetty:rt.jetty&&nt==="timber"&&_t>5,quoins:s&&nt==="stone"&&F!=="shed"});let Dt=Ci(rt.pitch+Kt(j*6.2)*8+(Ct.thatch?6:0)),Et=Math.min(at*Math.tan(Dt),7.5),Lt=rt.dormers&&st>3&&Kt(j*2.1)<.5?[{s:(Kt(j*4.4)-.5)*st*.6,side:Kt(j*3.3)<.5?1:-1}]:[],te=F==="smithy"?[{s:-st+.8,t:0,up:1.2,big:!0}]:rt.chimney&&Kt(j*8.1)<.8?[{s:(Kt(j*9.1)<.5?1:-1)*(st-.4),t:0,up:Kt(j)*.5}]:[];return mt({c:[G,H],u:[St,V],a:st,b:at,eave:_t,rise:Et,hip:rt.hip(j)||Ct.thatch&&Kt(j*4.1)<.4,mat:Xt,tint:Ft,wall:nt,gable:Z,oe:Ct.thatch?.7:F==="shed"?.3:.45,og:.28,seed:j,sag:s?.05+Kt(j*8.8)*.15:.05,dormers:Lt,chimneys:te}),Nt(F,Y,_t,j),Pt({rings:[Q]})}function Ce(_,F,G,H,ft,st,at,J,St){let V=Kt(St*6.3)<.5?1:-1,j=mi(_.a*.3,1.5,2.6),Q=mi((Kt(St*7.9)-.5)*2*(_.a-j),-(_.a-j-.3),_.a-j-.3),[Y,rt]=_.u,nt=-rt,Z=Y,dt=(Dt,Et)=>[_.c[0]+Y*Dt+nt*Et,_.c[1]+rt*Dt+Z*Et],_t=1.3+Kt(St*8.3)*1.9;for(let Dt=Q-j-.5;Dt<=Q+j+.5&&_t;Dt+=1)for(let Et=_.b+.6;Et<=_.b+_t+.8;Et+=1){let[Lt,te]=dt(Dt,V*Et);if(x.at(Lt,te)){_t=0;break}}let Ct=null;_t&&(Ct=[dt(Q-j,V*(_.b-.3)),dt(Q+j,V*(_.b-.3)),dt(Q+j,V*(_.b+_t)),dt(Q-j,V*(_.b+_t)),dt(Q-j,V*(_.b-.3))],ut(Ct,F,ft,st,0,{quoins:s&&ft==="stone"}),x.fill([Ct.slice(0,-1)]),U.fill([Ct.slice(0,-1)]));let Xt=Math.min(j*Math.tan(H),G*.82),Ft=(_.b+_t)/2;return mt({c:dt(Q,V*Ft),u:[nt*V,Z*V],a:Ft,b:j,eave:F,rise:Xt,hip:!1,mat:at,tint:be(J,.96),wall:ft,gable:be(st,.95),oe:.35,og:_t?.3:.12,seed:St+5,sag:0}),Ct}function Te(_,F,G,H,ft,st,at){let J=Kt(at*2.7)<.5?1:-1,St=1.9+Kt(at*3.9)*.9,V=_.a*(.4+Kt(at*4.7)*.4),[j,Q]=_.u,Y=-Q,rt=j,nt=(Kt(at*5.3)-.5)*(_.a-V),Z=(Et,Lt)=>[_.c[0]+j*Et+Y*Lt,_.c[1]+Q*Et+rt*Lt];for(let Et=nt-V;Et<=nt+V;Et+=1)for(let Lt=_.b+.6;Lt<=_.b+St+.6;Lt+=1){let[te,ye]=Z(Et,J*Lt);if(x.at(te,ye))return null}let dt=Math.min(F-.35,3.3),_t=Math.max(1.9,dt-St*.6),Ct=[Z(nt-V,J*_.b),Z(nt+V,J*_.b),Z(nt+V,J*(_.b+St)),Z(nt-V,J*(_.b+St)),Z(nt-V,J*_.b)];ut(Ct,_t,G,H,0);for(let Et of[-1,1]){let[Lt,te]=Z(nt+Et*V,J*_.b),[ye,Jt]=Z(nt+Et*V,J*(_.b+St));N[G].tri(Zt(Lt,te,_t),Zt(ye,Jt,_t),Zt(Lt,te,dt),[j*Et,0,-Q*Et],[0,.3],[St/lt,.3],[0,.3+(dt-_t)/xt],be(H,.8))}let Xt=ft==="clay"?2.6:2.2,Ft=Math.hypot(St+.4,dt-_t),Dt=(Et,Lt,te)=>{let[ye,Jt]=Z(Et,J*Lt);return Zt(ye,Jt,te)};return N[ft].quad(Dt(nt-V-.2,_.b-.05,dt+.12),Dt(nt+V+.2,_.b-.05,dt+.12),Dt(nt+V+.2,_.b+St+.35,_t-.12),Dt(nt-V-.2,_.b+St+.35,_t-.12),null,[0,Ft/Xt],[2*V/Xt,Ft/Xt],[2*V/Xt,0],[0,0],be(st,.95),be(st,.95),be(st,.78),be(st,.78)),x.fill([Ct.slice(0,-1)]),U.fill([Ct.slice(0,-1)]),Ct}function De(_,F,G){let H=new pi(_.slice(0,-1).map(([J,St])=>new Yt(J,St))),ft=new ss(H),st=ft.getAttribute("position"),at=ft.getIndex();for(let J=0;J<at.count;J+=3){let St=[0,1,2].map(V=>{let j=at.getX(J+V);return Zt(st.getX(j),st.getY(j),F)});N.trim.tri(St[0],St[1],St[2],[0,1,0],[0,0],[.3,0],[0,.3],G)}ft.dispose()}for(let _ of o.lines)x.stroke(_.p,_.k==="trail"?_.w/2+.3:_.w/2+.8);for(let _ of o.waterLines||[])x.stroke(_.p,_.w/2+1.2);let pt=(r.drawn||[]).filter(_=>_?.k==="wall"&&_.p?.length>1);for(let _ of pt)x.stroke(_.p,2.6);let re=(r.drawn||[]).filter(_=>_?.p?.length>1),Bt=_=>re.some(F=>{let G=F.k==="wall"?2.2:F.k==="lake"?0:(F.w||5)/2+.6;return F.k==="lake"?_.some(([H,ft])=>Ho([...F.p,F.p[0]],H,ft)):_.some(([H,ft])=>F.p.some((st,at)=>at&&In(H,ft,...F.p[at-1],...st)<G))||F.p.some(([H,ft])=>Ho(_,H,ft))});for(let _ of[...o.water,...o.pools])x.fill(_);let Wt=null;{let _=p>=0?Ed(o,p):null;if(_&&d(_.c[0],_.c[1],25)){let F=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([G,H])=>[_.c[0]+_.u[0]*G*_.a-_.u[1]*H*_.b,_.c[1]+_.u[1]*G*_.a+_.u[0]*H*_.b]);bt("church","church",_.c[0],_.c[1],Math.hypot(_.a,_.b)+4,F),Wt=vt(_),Pt({rings:[Wt.yard.concat([Wt.yard[0]])]}),x.fill([Wt.yard])}}let he=_=>_.s?2.7:mi(.5+(_.h>=9?2.4:_.h>=6.4?1.9:1.5)*2.75+(Kt(_.g*3.1)-.5)*.7+_.h%1*.3,3.4,7.6),fe=new Map;for(let _ of o.roofs)fe.has(_.g)||fe.set(_.g,[]),fe.get(_.g).push(_);let Le=(_,F)=>Ci((F==="slate"?54:50)+Kt(_*5.3)*8),nn=(()=>{let _=p>=0?Ed(o,p):null;return _?_.c:[0,0]})(),yn=0;for(let[_,F]of h)yn=Math.max(yn,Math.hypot(_-nn[0],F-nn[1]));let Ye=(_,F)=>1-gl(yn*.12,yn*.8,Math.hypot(_-nn[0],F-nn[1])),Qn={cottage:1,shed:1,barn:1,smithy:.8,mill:.7,hall:.4,townhouse:.3};function li(_,F,G,H,ft,st){let at=Qn[_]||0,J=at*Math.pow(1-Ye(F,G),1.4)*.95;if(Kt(H*13.7+.21)<J){b.thatch=(b.thatch||0)+1;let St=.8+Kt(H*3.1)*.35;return{mat:"slate",rtint:[10,St,St],thatch:!0}}return ft==="clay"&&Kt(H*5.9)<Ye(F,G)*.35?{mat:"slate",rtint:yt(Vt,Kt(H*2.2))}:{mat:ft,rtint:st}}let Rs=o.walls.map(_=>{let[F,G]=Kr(_.p);return d(F,G,14)});o.walls.forEach((_,F)=>{Rs[F]&&(x.fill([_.p.slice(0,-1)]),U.fill([_.p.slice(0,-1)]))});let Yo=(_,F,G,H)=>o.lines.some(ft=>G(ft)&&ft.p.some((st,at)=>at&&In(_,F,...ft.p[at-1],...st)<H+ft.w/2)),Li=(_,F,G)=>(o.waterLines||[]).some(H=>H.p.some((ft,st)=>st&&In(_,F,...H.p[st-1],...ft)<G)),kn=0,eo=-1,$o=["timber","stone","plank"],er=420,no=1700,Cs=new Set;{let _=o.walls.map((H,ft)=>[ft,Math.abs(ai(H.p)),Kr(H.p)]).filter(([,H])=>H>=no).sort((H,ft)=>ft[1]-H[1]),F=[],G=Math.max(1,Math.round(a*a/8e4));for(let[H,,ft]of _)F.length<G&&F.every(st=>Math.hypot(st[0]-ft[0],st[1]-ft[1])>320)&&(F.push(ft),Cs.add(H))}let io=[ne(10103328),ne(2768778),ne(11569712),ne(2779706)];function so(_,F,G,H,ft=!0){let st=_.length,at=Ot;for(let J=0;J<(ft?st:st-1);J++){let[St,V]=_[J],[j,Q]=_[(J+1)%st],Y=Math.hypot(j-St,Q-V);if(Y<.5)continue;let rt=(St+j)/2,nt=(V+Q)/2,Z=Math.atan2(Q-V,j-St),dt=(Q-V)/Y*H,_t=-(j-St)/Y*H;N.masonry.box(rt,nt,Math.min(0,it.drop)-.5,F,Y/2+.05,G/2,Z,at,ne(10129020),3);for(let Ct=-Y/2+.6;Ct<Y/2-.3;Ct+=1.9)N.masonry.box(rt+Math.cos(Z)*Ct+dt*(G/2-.3),nt+Math.sin(Z)*Ct+_t*(G/2-.3),F,F+1.1,.5,.3,Z,be(at,.92+Kt(Ct+rt)*.12),be(at,.75),1.6)}}function Zo(_,F){let G=[];for(let H=0;H<_.length-1;H++){let ft=_[H];(!G.length||Math.hypot(ft[0]-G[G.length-1][0],ft[1]-G[G.length-1][1])>F)&&G.push(ft)}return G}function Rl(_,F,G,H,ft,st,at){bt(_,"castle",G,H,ft,F);let J=ai(F)>0?1:-1,St=Td(F,-1.6),V=Zo(St,2.5),j=9+Kt(at)*3;so(V,j,2.6,J);let Q=[];for(let Ft=0;Ft<V.length;Ft++){let Dt=V[(Ft-1+V.length)%V.length],Et=V[Ft],Lt=V[(Ft+1)%V.length],te=Math.atan2(Et[1]-Dt[1],Et[0]-Dt[0]),ye=Math.atan2(Lt[1]-Et[1],Lt[0]-Et[0]),Jt=Math.abs(ye-te);Jt>Math.PI&&(Jt=2*Math.PI-Jt),Jt>.5&&Q.every(zt=>Math.hypot(zt[0]-Et[0],zt[1]-Et[1])>14)&&Q.push(Et)}for(let Ft=0;Ft<V.length&&Q.length<16;Ft++){let Dt=V[Ft];Q.every(Et=>Math.hypot(Et[0]-Dt[0],Et[1]-Dt[1])>34)&&Q.push(Dt)}Q.slice(0,16).forEach(([Ft,Dt],Et)=>{let Lt=Kt(at+Et*1.7)<.5;if(et(Ft,Dt,3.4,j+4.5,Lt?{cone:6,coneTint:[.5,.52,.58],slits:[4,8,11]}:{slits:[4,8,11]}),Et%2===0){let te=io[Math.floor(Kt(at)*4)];N.trim.box(Ft,Dt,j+5.5,j+(Lt?12.5:9),.04,.04,0,ne(2762274)),N.trim.quad(Zt(Ft,Dt,j+(Lt?12:8.5)),Zt(Ft+1.6,Dt,j+(Lt?12:8.5)),Zt(Ft+1.6,Dt,j+(Lt?11:7.5)),Zt(Ft,Dt,j+(Lt?11:7.5)),[0,0,1],[0,0],[0,0],[0,0],[0,0],te)}});let Y=0,rt=1e9;for(let Ft=0;Ft<V.length;Ft++){let Dt=V[Ft],Et=V[(Ft+1)%V.length],Lt=(Dt[0]+Et[0])/2,te=(Dt[1]+Et[1])/2;for(let ye of o.lines)for(let Jt=1;Jt<ye.p.length;Jt++){let zt=In(Lt,te,...ye.p[Jt-1],...ye.p[Jt]);zt<rt&&(rt=zt,Y=Ft)}}{let Ft=V[Y],Dt=V[(Y+1)%V.length],Et=(Ft[0]+Dt[0])/2,Lt=(Ft[1]+Dt[1])/2,te=Math.hypot(Dt[0]-Ft[0],Dt[1]-Ft[1])||1,ye=(Dt[0]-Ft[0])/te,Jt=(Dt[1]-Ft[1])/te,zt=Math.atan2(Jt,ye);for(let le of[-1,1])et(Et+ye*le*4.6,Lt+Jt*le*4.6,2.9,j+6,{slits:[5,9,12],sides:12});N.masonry.box(Et,Lt,j-3,j+3,4.2,2.2,zt,Ot,ne(10129020),3);let _e=Jt*J,pe=-ye*J;N.trim.quad(Zt(Et-ye*1.9+_e*2.25,Lt-Jt*1.9+pe*2.25,0),Zt(Et+ye*1.9+_e*2.25,Lt+Jt*1.9+pe*2.25,0),Zt(Et+ye*1.9+_e*2.25,Lt+Jt*1.9+pe*2.25,5),Zt(Et-ye*1.9+_e*2.25,Lt-Jt*1.9+pe*2.25,5),[_e,0,-pe],[0,0],[0,0],[0,0],[0,0],ne(920586));for(let le of[-1,1])Mt(Et+ye*le*2.4+_e*2.6,Lt+Jt*le*2.4+pe*2.6,4.5,[1,.6,.28],5,"torch")}let nt=G,Z=H;Ho(F,nt,Z)||(nt=(F[0][0]+F[Math.floor(F.length/2)][0])/2,Z=(F[0][1]+F[Math.floor(F.length/2)][1])/2);let dt=1e9;for(let Ft=0;Ft<V.length;Ft++)dt=Math.min(dt,In(nt,Z,...V[Ft],...V[(Ft+1)%V.length]));let _t=mi(Math.min(dt-6,Math.sqrt(st)*.18),5,11),Ct=j+12+Kt(at*3)*6,Xt=Math.atan2(V[1][1]-V[0][1],V[1][0]-V[0][0]);if(dt>9){N.masonry.box(nt,Z,Math.min(0,it.drop)-.5,Ct,_t,_t,Xt,Ot,ne(10129020),3);for(let Dt=0;Dt<4;Dt++){let Et=Xt+Dt*Math.PI/2;for(let Lt=-_t+.6;Lt<_t-.3;Lt+=1.9)N.masonry.box(nt+Math.cos(Et)*Lt-Math.sin(Et)*(_t-.3),Z+Math.sin(Et)*Lt+Math.cos(Et)*(_t-.3),Ct,Ct+1.2,.5,.3,Et,Ot,be(Ot,.8),1.6)}for(let[Dt,Et]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Lt=nt+Math.cos(Xt)*Dt*_t-Math.sin(Xt)*Et*_t,te=Z+Math.sin(Xt)*Dt*_t+Math.cos(Xt)*Et*_t;oi+=Ct-3,et(Lt,te,1.8,6,{cone:4,coneTint:[.5,.52,.58],sides:10}),oi-=Ct-3}for(let Dt=0;Dt<4;Dt++){let Et=Xt+Dt*Math.PI/2,Lt=Math.cos(Et),te=Math.sin(Et);for(let ye of[Ct*.45,Ct*.7]){let Jt=nt+Lt*(_t+.02),zt=Z+te*(_t+.02);N.glow.quad(Zt(Jt-te*.35,zt+Lt*.35,ye),Zt(Jt+te*.35,zt-Lt*.35,ye),Zt(Jt+te*.35,zt-Lt*.35,ye+1.6),Zt(Jt-te*.35,zt+Lt*.35,ye+1.6),[Lt,0,-te],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}}let Ft=io[Math.floor(Kt(at*7)*4)];N.trim.box(nt,Z,Ct,Ct+7,.06,.06,0,ne(2762274)),N.trim.quad(Zt(nt,Z,Ct+6.8),Zt(nt+2.6,Z,Ct+6.5),Zt(nt+2.6,Z,Ct+5),Zt(nt,Z,Ct+5.2),[0,0,1],[0,0],[0,0],[0,0],[0,0],Ft),S.push({x:nt+_t*.5,y:Z,z:Ct+1+oi,owner:_})}return b.castles=(b.castles||0)+1,Pt({rings:[F]})}function Cl(_,F,G,H,ft,st,at,J){let St=at.a/Math.max(at.b,.5),V=Kt(J*1.91),Q=St>1.7?V<.4?"chapel":V<.7?"greathall":"tithebarn":V<.45?"courtyard":V<.72?"covered":"guildhall";if(bt(_,Q,G,H,ft,F),Q==="chapel"){let dt=vt({...at,a:Math.min(at.a,17),b:mi(at.b,5.5,7)},!0);return b.big=(b.big||0)+1,Pt({rings:[F,dt.yard.concat([dt.yard[0]])]})}if(Q==="covered")return Qt.market({c:at.c,u:at.u,a:at.a*.92,b:at.b*.92},J),b.big=(b.big||0)+1,Pt({rings:[F]});let Y=Q==="guildhall"||Q==="courtyard"?"stone":"timber",rt=$t(Y,J),nt=Q==="tithebarn"?"clay":Kt(J*2.2)<.5?"slate":"clay",Z=yt(nt==="clay"?Gt:Vt,Kt(J*3.3));if(Q==="courtyard"){let dt=Zo(F,4),_t=ai(F)>0?1:-1,Ct=3.6,Xt=6+Kt(J)*1.5;for(let Ft=0;Ft<dt.length;Ft++){let[Dt,Et]=dt[Ft],[Lt,te]=dt[(Ft+1)%dt.length],ye=Math.hypot(Lt-Dt,te-Et);if(ye<6)continue;let Jt=(Lt-Dt)/ye,zt=(te-Et)/ye,_e=-zt*_t,pe=Jt*_t,le=[(Dt+Lt)/2+_e*Ct,(Et+te)/2+pe*Ct],jt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([oe,Ae])=>[le[0]+Jt*oe*ye/2-zt*Ae*Ct,le[1]+zt*oe*ye/2+Jt*Ae*Ct]);ut(jt,Xt,Ft%3?Y:"timber",rt,Ft*2.1,{quoins:s}),mt({c:le,u:[Jt,zt],a:ye/2+.3,b:Ct,eave:Xt,rise:Ct*1.1,hip:!1,mat:nt,tint:Z,wall:Y,gable:rt,oe:.4,og:.25,seed:J+Ft,sag:.08,dormers:ye>14?[{s:0,side:1}]:[],chimneys:Kt(J+Ft)<.5?[{s:ye/2-1,t:0,up:.6}]:[]})}Qt.well({c:at.c,u:at.u,a:1.3,b:1.3},J)}else{let dt=Q==="guildhall"?8.5:Q==="greathall"?7.5:5.5;ut(F,dt,Y,rt,Kt(J)*lt,{quoins:s&&Y==="stone"});for(let _t of Ad(F))mt({c:_t.c,u:_t.u,a:_t.a,b:_t.b,eave:dt,rise:Math.min(_t.b*1.25,11),hip:Q!=="tithebarn"&&Kt(J+_t.a)<.5,mat:nt,tint:Z,wall:Y,gable:rt,oe:.5,og:.3,seed:J+_t.a,sag:Q==="tithebarn"?.25:.1,dormers:[],chimneys:Q==="tithebarn"?[]:[{s:_t.a*.6,t:0,up:1}]});if(Q==="guildhall"){let[_t,Ct]=at.u,Xt=at.c[0]+_t*(at.a+.5)-Ct*(at.b*.5),Ft=at.c[1]+Ct*(at.a+.5)+_t*(at.b*.5);et(Xt,Ft,2.6,dt+9,{cone:6,coneTint:[.5,.52,.58],slits:[4,8,12]})}if(Q==="tithebarn"){let[_t,Ct]=at.u;for(let Xt of[-1,1]){let Ft=at.c[0]-Ct*Xt*(at.b+.05),Dt=at.c[1]+_t*Xt*(at.b+.05);N.trim.quad(Zt(Ft-_t*2,Dt-Ct*2,0),Zt(Ft+_t*2,Dt+Ct*2,0),Zt(Ft+_t*2,Dt+Ct*2,4.5),Zt(Ft-_t*2,Dt-Ct*2,4.5),[-Ct*Xt,0,-_t*Xt],[0,0],[0,0],[0,0],[0,0],ne(2760728))}}}return b.big=(b.big||0)+1,Pt({rings:[F]})}o.walls.forEach((_,F)=>{let G=_.p,H=Math.floor(_.g/64);if(H===p||!Rs[F]||re.length&&Bt(G))return;{let zt=Math.abs(ai(G)),_e=t.home&&Math.hypot(G[0][0]-t.home[0],G[0][1]-t.home[1])<70;if(zt>=er&&!_.s&&!_e){let[pe,le]=Kr(G),jt=0;for(let[Ae,we]of G)jt=Math.max(jt,Math.hypot(Ae-pe,we-le));let oe=rs(G.slice(0,-1),zt);if(zt>=no&&Cs.has(F)){Rl(`w${F}`,G,pe,le,jt,zt,_.g*1.37+3);return}if(oe){Cl(`w${F}`,G,pe,le,jt,zt,oe,_.g*1.37+3);return}}}H!==eo?(kn=0,eo=H):kn++,b.buildings++;let[ft,st]=Kr(G),at=Math.abs(ai(G)),J=rs(G.slice(0,-1),at),St=0;for(let[zt,_e]of G)St=Math.max(St,Math.hypot(zt-ft,_e-st));let V=fe.get(_.g),j=!!(V&&V.some(zt=>zt.row)),Q=J?J.a/Math.max(J.b,.5):1,Y=Kt(_.g*2.71+.13),rt="house";_.s||at<32?rt="shed":!j&&at<320&&Li(ft,st,18)?rt="mill":!j&&at>230&&Q<2.2&&Y<.55?rt="manor":!j&&Q>2.5&&at>100?rt=Y<.5?"hall":"barn":at>60&&at<260&&Y<.14&&Yo(ft,st,zt=>zt.k!=="trail"&&zt.w>=5,9)?rt="tavern":!j&&at<110&&Y>.93&&(rt="smithy"),bt(`w${F}`,rt==="house"?j?"townhouse":"cottage":rt,ft,st,St,G);let nt=rt==="house"?null:kt[rt],Z=rt==="shed"?2.7:nt?Math.min(nt.eave(_.g),he(_)+1.5):he(_),dt=nt&&rt!=="shed"?nt.kind(_.g):_.s?"plank":j?$o[(Math.floor(Kt(H*1.7)*3)+kn)%3]:Kt(H*1.7+.3)<.62?"timber":Kt(H*2.9)<.6?"stone":"plank",_t=$t(dt,_.g*.37+H+kn),Ct=nt?nt.mat(_.g):Kt(H*4.1+.7)<.3!=(kn%3===2)?"slate":"clay",Xt=li(rt==="house"?j?"townhouse":"cottage":rt,ft,st,_.g*1.7+kn,Ct,Ct==="clay"?yt(Gt,Kt(_.g*2.3+.1)+kn*.37):yt(Vt,Kt(_.g*2.3+.1)+kn*.41)),Ft=Xt.mat,Dt=Xt.rtint,Et=[],Lt=[],te=0;if(V&&V.length)for(let zt of V)zt.row&&zt.a>1.8&&zt.a<4.6&&Kt(_.g*6.1+.4)<.38?(Et.push({c:zt.c,u:[-zt.u[1],zt.u[0]],a:zt.b,b:zt.a,row:!0,front:!0}),te=.9):Et.push({c:zt.c,u:zt.u,a:zt.a,b:zt.b,row:!!zt.row});else for(let zt of Ad(G))Et.push(zt);Z+=te+(j?(Kt(_.g*1.3+kn)-.5)*1.2:0);let ye=(rt==="house"||rt==="tavern")&&dt==="timber"&&Z>5&&Kt(H*3.3+kn*.7)<.75;ut(G,Z,dt,_t,Kt(_.g)*lt,{jetty:ye,quoins:s&&dt==="stone"});let Jt=0;for(let zt of Et){Jt+=4*zt.a*zt.b;let _e=zt.b>10?Math.min(3,Math.ceil(zt.b/7)):1;for(let pe=0;pe<_e;pe++){let le=zt.b/_e,jt=-zt.b+le*(2*pe+1),oe=[zt.c[0]-zt.u[1]*jt,zt.c[1]+zt.u[0]*jt],Ae=(nt?Ci(nt.pitch+Kt(_.g+pe)*6):Le(_.g+pe+kn,Ft))+(Xt.thatch?Ci(5):0),we=Math.min(le*Math.tan(Ae),7.5),ae=_.g*7.7+pe,ie=zt.a*le>120,Ne=nt?nt.hip(ae):!zt.row&&_e===1&&(ie||Kt(ae*1.3)<.32&&zt.a<le*2.4),ce=[];if((!nt||nt.dormers||zt.a>12)&&zt.a>3.2&&le>2.6&&(zt.a>12||Kt(ae*2.1)<(zt.row?.42:.55))){let on=zt.a>12?Math.min(6,Math.floor(zt.a/4.5)):zt.a>7?2:1,Dn=Kt(ae*3.3)<.5?1:-1;for(let Tn=0;Tn<on;Tn++)ce.push({s:on===1?(Kt(ae*4.4)-.5)*zt.a*.6:on===2?(Tn?1:-1)*zt.a*.45:-zt.a*.75+1.5*zt.a*Tn/(on-1)+(Kt(ae+Tn)-.5)*1.2,side:on>2&&Kt(ae*7.7+Tn)<.35?-Dn:Dn});Kt(ae*5.5)<.3&&ce.push({s:(Kt(ae*6.6)-.5)*zt.a*.5,side:-Dn})}let Pe=[];rt==="smithy"?Pe.push({s:-zt.a+.8,t:0,up:1.2,big:!0}):nt&&!nt.chimney||(zt.row?Kt(ae*8.8)<.65&&Pe.push({s:(Kt(ae*9.1)<.5?1:-1)*(zt.a-.35),t:0,up:Kt(ae)*.6}):Kt(ae*8.8)<.7&&zt.a>2.5&&Pe.push({s:(Kt(ae*9.1)-.5)*zt.a*1.2,t:(Kt(ae*9.9)-.5)*le*.7,up:Kt(ae)*.8}));let bn=s?(.04+Kt(ae*7.1)*.2)*Math.min(2.2,zt.a/6):.06;if(mt({c:oe,u:zt.u,a:zt.a,b:le,eave:Z,rise:we,hip:Ne,mat:Ft,tint:Dt,wall:dt,gable:be(_t,.95),oe:zt.front?.05:ye?.8:Xt.thatch?.7:.5,og:zt.front?.45:zt.row?.04:.32,dormers:zt.front?[]:ce,chimneys:Pe,seed:ae,sag:bn}),rt==="house"&&!zt.row&&_e===1&&!ie&&Et.length===1){if(zt.a>3.8&&le>2.4&&Kt(ae*4.9)<.5){let on=Ce({...zt,b:le},Z,we,Ae,dt,_t,Ft,Dt,ae);on&&Lt.push(on)}else if(zt.a>2.8&&Kt(ae*5.9)<.45){let on=Te({...zt,b:le},Z,dt,_t,Ft,Dt,ae);on&&Lt.push(on)}}}}rt!=="house"&&rt!=="shed"&&Et[0]&&Nt(rt,Et[0],Z,_.g),(!V||Jt<at*.98)&&De(G,Z+.05,ne(Ft==="clay"?6964784:4868684)),Pt({rings:[G,...Lt]})});let P=(_,F,G,H,ft,st,at)=>{for(let J=-ft-at;J<=ft+at;J+=1)for(let St=-st-at;St<=st+at;St+=1){let V=_+G*J-H*St,j=F+H*J+G*St;if(x.at(V,j)||A.at(V,j))return!1}return!0},gt=_=>{for(let F of _.rings)x.fill([F.slice(0,-1)]),U.fill([F.slice(0,-1)])},It=new On(a);o.walls.forEach((_,F)=>{Rs[F]&&It.stroke(_.p,40,!0)});{let _=$e(303),F=(Q,Y)=>{for(let rt=0;rt<Q;rt++){let nt=(_()-.5)*2*a,Z=(_()-.5)*2*a;if(Y(nt,Z))return[nt,Z]}return null},G=(Q,Y,rt=_()*Math.PI)=>{if(!Y)return;let[nt,Z]=me(Q,.5,.5),dt=Math.cos(rt),_t=Math.sin(rt);P(Y[0],Y[1],dt,_t,nt,Z,1)&&gt(ee(`k${Q}${z.length}`,Q,Y[0],Y[1],rt,nt,Z))},H=null,ft=-1e9;for(let Q=0;Q<1500;Q++){let Y=(_()-.5)*2*a,rt=(_()-.5)*2*a;if(!d(Y,rt,30)||x.at(Y,rt)||A.at(Y,rt))continue;let nt=f(Y,rt);nt>ft&&P(Y,rt,1,0,4,4,2)&&(ft=nt,H=[Y,rt])}G("windmill",H);let st=new On(a);for(let Q of o.wood)st.stroke(Q[0],12,!0);G("wizard",F(4e3,(Q,Y)=>d(Q,Y,40)&&st.at(Q,Y)&&!A.at(Q,Y)&&P(Q,Y,1,0,5,5,2))),G("stones",F(4e3,(Q,Y)=>d(Q,Y,40)&&!It.at(Q,Y)&&P(Q,Y,1,0,8,8,1))||F(4e3,(Q,Y)=>d(Q,Y,40)&&P(Q,Y,1,0,8,8,1)));let at=null,J=0;for(let Q of o.lawns){if(Q.k==="play")continue;let[Y,rt]=Kr(Q.p[0]),nt=Math.abs(ai(Q.p[0])),Z=nt*Math.exp(-Math.hypot(Y,rt)/250);nt>150&&Z>J&&d(Y,rt,30)&&(J=Z,at=[Y,rt])}G("market",at||F(4e3,(Q,Y)=>d(Q,Y,30)&&It.at(Q,Y)&&P(Q,Y,1,0,7,4.5,1.5)),.3);for(let Q=0;Q<2;Q++)G("watchtower",F(4e3,(Y,rt)=>d(Y,rt,20)&&su(h,Y,rt)<90&&It.at(Y,rt)&&P(Y,rt,1,0,3,3,1)));let St=new Map;for(let Q of o.lines)for(let Y of[Q.p[0],Q.p[Q.p.length-1]]){let rt=`${Math.round(Y[0]/4)}:${Math.round(Y[1]/4)}`;St.set(rt,(St.get(rt)||[]).concat([Y]))}let V=0;for(let Q of St.values()){if(Q.length<3||V>=(n?5:9))continue;let[Y,rt]=Q[0];for(let nt of[.8,2.4,4,5.5]){let Z=Y+Math.cos(nt)*7,dt=rt+Math.sin(nt)*7;if(It.at(Z,dt)&&P(Z,dt,1,0,1.4,1.4,.5)){gt(ee(`well${V++}`,"well",Z,dt,0,1.3,1.3));break}}}let j=0;for(let Q of o.lines){if(Q.k==="trail"||Q.w<5)continue;let Y=_()*20;for(let rt=0;rt<Q.p.length-1;rt++){let[nt,Z]=Q.p[rt],[dt,_t]=Q.p[rt+1],Ct=Math.hypot(dt-nt,_t-Z),Xt=(dt-nt)/Ct,Ft=(_t-Z)/Ct;for(let Dt=Y;Dt<Ct&&j<(n?50:120);Dt+=32){let Et=j%2*2-1,Lt=nt+Xt*Dt-Ft*Et*(Q.w/2+1.2),te=Z+Ft*Dt+Xt*Et*(Q.w/2+1.2);It.at(Lt,te)&&!x.at(Lt,te)&&(ee(`lamp${j++}`,"lantern",Lt,te,Math.atan2(Ft,Xt)+(Et>0?Math.PI/2:-Math.PI/2),.4,.4),x.stroke([[Lt,te],[Lt,te]],1))}Y=0}}}{let _=$e(77),F=n?420:900,G=0,H=["cottage","cottage","townhouse","cottage","smithy","cottage","townhouse","tavern","cottage","hall"];for(let ft of o.lines)if(!(ft.k==="trail"||G>=F))for(let st of[1,-1]){let at=_()*6;for(let J=0;J<ft.p.length-1&&G<F;J++){let[St,V]=ft.p[J],[j,Q]=ft.p[J+1],Y=Math.hypot(j-St,Q-V);if(Y<4)continue;let rt=(j-St)/Y,nt=(Q-V)/Y,Z=Math.atan2(nt,rt),dt=at;for(;dt<Y-2;){let _t=_()<.9?H[Math.floor(_()*7)]:H[7+Math.floor(_()*3)],[Ct,Xt]=me(_t,_(),_()),Ft=ft.w/2+1.8+Xt+_()*1.2,Dt=St+rt*(dt+Ct)-nt*st*Ft,Et=V+nt*(dt+Ct)+rt*st*Ft;It.at(Dt,Et)&&P(Dt,Et,rt,nt,Ct,Xt,.6)?(gt(ee(`f${G}`,_t,Dt,Et,Z+(st<0?Math.PI:0),Ct,Xt)),G++,dt+=2*Ct+.15+(_()<.25?2+_()*7:0)):dt+=2.5}at=Math.max(0,dt-Y)}}b.infill=G}{let _=new Map,F=12;for(let V of o.roofs)_.set(`${Math.floor(V.c[0]/F)}:${Math.floor(V.c[1]/F)}`,Math.atan2(V.u[1],V.u[0]));let G=(V,j)=>{let Q=Math.floor(V/F),Y=Math.floor(j/F);for(let rt=0;rt<3;rt++)for(let nt=-rt;nt<=rt;nt++)for(let Z=-rt;Z<=rt;Z++){let dt=_.get(`${Q+nt}:${Y+Z}`);if(dt!==void 0)return dt}return null},H=new On(a);o.walls.forEach((V,j)=>{Rs[j]&&H.stroke(V.p,20,!0)});let ft=n?420:1e3,st=5,at=$e(55),J=[];for(let V=-a+8;V<a-8;V+=st)for(let j=-a+8;j<a-8;j+=st)J.push([V+(at()-.5)*3,j+(at()-.5)*3,at()]);J.sort((V,j)=>V[2]-j[2]);let St=0;for(let[V,j]of J){if(St>=ft)break;let Q=at();if(!H.at(V,j)||A.at(V,j)||x.at(V,j))continue;let Y=G(V,j)??at()*Math.PI,rt=Math.cos(Y),nt=Math.sin(Y);if(Q>.55){Q>.86&&!x.at(V+2,j)&&!x.at(V-2,j)?R.push([V,j,4.5+at()*3.5,1]):Q>.7&&T.push([V,j,.9+at()*1.4]);continue}if(Q<.08){let Ct=3+at()*3,Xt=2.4+at()*1.8;if(P(V,j,rt,nt,Ct,Xt,.8)){I.push({c:[V,j],u:[rt,nt],a:Ct,b:Xt});let Ft=[[-Ct,-Xt],[Ct,-Xt],[Ct,Xt],[-Ct,Xt]].map(([Dt,Et])=>[V+rt*Dt-nt*Et,j+nt*Dt+rt*Et]);x.fill([Ft])}continue}let Z=Q<.11?"barn":Q<.14?"hall":Q<.2?"cottage":"shed",[dt,_t]=me(Z,at(),at());P(V,j,rt,nt,dt,_t,Z==="shed"?.7:1)&&(gt(ee(`s${St}`,Z,V,j,Y,dt,_t)),St++)}b.sheds=St}{let _=(H,ft,st,at)=>{let J=[ft[0]-H[0],ft[1]-H[1]],St=[at[0]-st[0],at[1]-st[1]],V=J[0]*St[1]-J[1]*St[0];if(Math.abs(V)<1e-9)return null;let j=((st[0]-H[0])*St[1]-(st[1]-H[1])*St[0])/V,Q=((st[0]-H[0])*J[1]-(st[1]-H[1])*J[0])/V;return j>=0&&j<=1&&Q>=0&&Q<=1?[H[0]+J[0]*j,H[1]+J[1]*j]:null},F=0,G=[];for(let H of o.lines)for(let ft=1;ft<H.p.length;ft++)for(let st of o.waterLines||[])for(let at=1;at<st.p.length;at++){let J=_(H.p[ft-1],H.p[ft],st.p[at-1],st.p[at]);if(!J||!d(J[0],J[1],4)||G.some(Lt=>Math.hypot(Lt[0]-J[0],Lt[1]-J[1])<8))continue;G.push(J);let St=H.p[ft][0]-H.p[ft-1][0],V=H.p[ft][1]-H.p[ft-1][1],j=Math.hypot(St,V)||1,Q=St/j,Y=V/j,rt=st.w+5,nt=H.w/2+.4,Z=Math.atan2(Y,Q),dt=H.k==="main",_t=f(J[0]-Q*rt/2,J[1]-Y*rt/2),Ct=f(J[0]+Q*rt/2,J[1]+Y*rt/2),Xt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([Lt,te])=>[J[0]+Q*Lt*rt/2-Y*te*nt,J[1]+Y*Lt*rt/2+Q*te*nt]);bt(`br${F++}`,"bridge",J[0],J[1],rt/2+2,Xt);let Ft=Math.max(_t,Ct)-it.z+.45,Dt=dt?N.masonry:N.trim,Et=dt?Ot:ne(9071178);Dt.box(J[0],J[1],Ft-(dt?1.4:.35),Ft,rt/2,nt,Z,Et,be(Et,.9),dt?3:1.2);for(let Lt of[-1,1]){let te=J[0]-Y*Lt*(nt-.15),ye=J[1]+Q*Lt*(nt-.15);if(dt)Dt.box(te,ye,Ft,Ft+.9,rt/2,.22,Z,Et,be(Et,.85),3);else{N.trim.box(te,ye,Ft+.85,Ft+.95,rt/2,.06,Z,ne(5915696));for(let Jt=-rt/2;Jt<=rt/2+.01;Jt+=1.6)N.trim.box(te+Q*Jt,ye+Y*Jt,Ft-.3,Ft+.95,.07,.07,Z,ne(4864040))}}if(dt)for(let Lt of[-rt/4,rt/4])N.masonry.box(J[0]+Q*Lt,J[1]+Y*Lt,Math.min(0,it.drop)-1.5,Ft-1.4,.7,nt-.2,Z,be(Ot,.8),Ot,3);else for(let Lt of[-rt/3,0,rt/3])for(let te of[-1,1])N.trim.box(J[0]+Q*Lt-Y*te*(nt-.5),J[1]+Y*Lt+Q*te*(nt-.5),Math.min(0,it.drop)-1.5,Ft-.3,.12,.12,Z,ne(3812384));Pt({rings:[Xt]})}b.bridges=F}(r.drawn||[]).forEach((_,F)=>{if(_?.k!=="wall"||!_.p||_.p.length<2)return;let G=[],H=[];for(let Z=1;Z<_.p.length;Z++){let[dt,_t]=_.p[Z-1],[Ct,Xt]=_.p[Z],Ft=Math.hypot(Ct-dt,Xt-_t),Dt=Math.max(1,Math.ceil(Ft/2));for(let Et=Z===1?0:1;Et<=Dt;Et++)G.push([dt+(Ct-dt)*Et/Dt,_t+(Xt-_t)*Et/Dt])}let ft=(Z,dt)=>o.lines.some(_t=>_t.p.some((Ct,Xt)=>Xt&&In(Z,dt,..._t.p[Xt-1],...Ct)<_t.w/2+1.2)),st=0,at=0;for(let[Z,dt]of G)st+=Z,at+=dt;st/=G.length,at/=G.length;let J=0;for(let[Z,dt]of G)J=Math.max(J,Math.hypot(Z-st,dt-at));bt(`dw${F}`,"wall",st,at,J+4,G);let St=_.h||8,V=2.2,j=[],Q=()=>{j.length>1&&so(j,St,V,1,!1),j=[]},Y=!1;for(let Z of G){let dt=ft(...Z);dt&&!Y&&(j.length&&H.push(j[j.length-1]),Q(),Y=!0),!dt&&Y&&(H.push(Z),Y=!1),dt||j.push(Z)}Q();let rt=[G[0],G[G.length-1],...H],nt=0;for(let Z=1;Z<G.length-1;Z++){nt+=Math.hypot(G[Z][0]-G[Z-1][0],G[Z][1]-G[Z-1][1]);let dt=Math.atan2(G[Z][1]-G[Z-1][1],G[Z][0]-G[Z-1][0]),_t=Math.atan2(G[Z+1][1]-G[Z][1],G[Z+1][0]-G[Z][0]),Ct=Math.abs(_t-dt);Ct>Math.PI&&(Ct=2*Math.PI-Ct),(Ct>.6||nt>34)&&rt.every(Xt=>Math.hypot(Xt[0]-G[Z][0],Xt[1]-G[Z][1])>10)&&(rt.push(G[Z]),nt=0)}rt.forEach(([Z,dt],_t)=>et(Z,dt,2.8,St+4,Kt(Z+dt+_t)<.4?{cone:5,coneTint:[.5,.52,.58],slits:[3,7]}:{slits:[3,7]}));for(let Z of H)Mt(Z[0],Z[1],4.5,[1,.6,.28],5,"torch");Pt({rings:[]})});let Ut=(()=>{let _=Tt();N=_,oi=0;let F=h.length,G=12,H=4.4,ft=N.masonry,st=Ot,at=[];for(let Y of o.lines)if(Y.k!=="trail")for(let rt=0;rt<Y.p.length-1;rt++){let[nt,Z]=Y.p[rt],[dt,_t]=Y.p[rt+1];if(d(nt,Z)===d(dt,_t))continue;let Ct=0,Xt=1;for(let Et=0;Et<20;Et++){let Lt=(Ct+Xt)/2;d(nt+(dt-nt)*Lt,Z+(_t-Z)*Lt)===d(nt,Z)?Ct=Lt:Xt=Lt}let Ft=nt+(dt-nt)*Ct,Dt=Z+(_t-Z)*Ct;at.every(Et=>Math.hypot(Et.x-Ft,Et.y-Dt)>140)&&at.push({x:Ft,y:Dt,w:Y.w,score:Y.w+(Y.k==="main"?10:0)})}at.sort((Y,rt)=>rt.score-Y.score),at.length=Math.min(at.length,4);let J=[];for(let Y=0;Y<F;Y++){let rt=h[Y],nt=h[(Y+1)%F],Z=Math.hypot(nt[0]-rt[0],nt[1]-rt[1]),dt=Math.max(1,Math.round(Z/6));for(let _t=0;_t<dt;_t++)J.push([rt[0]+(nt[0]-rt[0])*_t/dt,rt[1]+(nt[1]-rt[1])*_t/dt])}let St=(Y,rt)=>at.find(nt=>Math.hypot(nt.x-Y,nt.y-rt)<nt.w/2+4.5),V=0,j=30,Q=[];for(let Y=0;Y<J.length;Y++){let[rt,nt]=J[Y],[Z,dt]=J[(Y+1)%J.length],_t=Math.hypot(Z-rt,dt-nt),Ct=(dt-nt)/_t,Xt=-(Z-rt)/_t,Ft=(rt+Z)/2,Dt=(nt+dt)/2;if(V+=_t,j+=_t,St(Ft,Dt))continue;let Et=Math.min(f(rt,nt),f(Z,dt)),Lt=Math.max(f(rt,nt),f(Z,dt))+G,te=(ie,Ne,ce)=>[ie+Ct*ce,Ne+Xt*ce],[ye,Jt]=te(rt,nt,H/2),[zt,_e]=te(Z,dt,H/2),[pe,le]=te(rt,nt,-H/2),[jt,oe]=te(Z,dt,-H/2),Ae=V/4.5,we=(V+_t)/4.5,ae=Et-7;ft.quad(Zt(ye,Jt,ae),Zt(zt,_e,ae),Zt(zt,_e,Lt+1.5),Zt(ye,Jt,Lt+1.5),[Ct,0,-Xt],[Ae,ae/4.5],[we,ae/4.5],[we,(Lt+1.5)/4.5],[Ae,(Lt+1.5)/4.5],be(st,.4),be(st,.4),st,st),ft.quad(Zt(jt,oe,Et-1),Zt(pe,le,Et-1),Zt(pe,le,Lt),Zt(jt,oe,Lt),[-Ct,0,Xt],[we,0],[Ae,0],[Ae,G/3.1],[we,G/3.1],be(st,.5),be(st,.5),be(st,.92),be(st,.92)),ft.quad(Zt(pe,le,Lt),Zt(ye,Jt,Lt),Zt(zt,_e,Lt),Zt(jt,oe,Lt),[0,1,0],[Ae,0],[Ae,1.4],[we,1.4],[we,0],ne(10129020)),ft.box(...te(Ft,Dt,-H/2+.2),Lt,Lt+.7,_t/2,.2,Math.atan2(dt-nt,Z-rt),be(st,.85),be(st,.7),1.6);for(let ie=-_t/2+.7;ie<_t/2-.4;ie+=2.2){let Ne=Ft+(Z-rt)/_t*ie,ce=Dt+(dt-nt)/_t*ie,[Pe,bn]=te(Ne,ce,H/2-.35);ft.box(Pe,bn,Lt+1.5,Lt+2.7,.6,.35,Math.atan2(dt-nt,Z-rt),be(st,.9+Kt(Ne)*.15),be(st,.75),1.6)}j>72&&(Q.push([Ft,Dt,Ct,Xt]),j=0)}for(let[Y,rt,nt,Z]of Q)oi=f(Y,rt),it={drop:-8},et(Y+nt*2,rt+Z*2,5.4,18+Kt(Y)*4,Kt(rt)<.35?{cone:9,coneTint:[.5,.52,.58],slits:[5,10,15]}:{slits:[5,10,15]}),it=null;for(let Y of at){oi=f(Y.x,Y.y);let rt=1e9,nt=[1,0];for(let _t=0;_t<F;_t++){let Ct=h[_t],Xt=h[(_t+1)%F],Ft=In(Y.x,Y.y,...Ct,...Xt);if(Ft<rt){rt=Ft;let Dt=Math.hypot(Xt[0]-Ct[0],Xt[1]-Ct[1]);nt=[(Xt[0]-Ct[0])/Dt,(Xt[1]-Ct[1])/Dt]}}let Z=Y.w/2+4.5,dt=Math.atan2(nt[1],nt[0]);it={drop:-8};for(let _t of[-1,1])et(Y.x+nt[0]*_t*(Z+2),Y.y+nt[1]*_t*(Z+2),4.6,20,{sides:12,slits:[6,12,16]});N.masonry.box(Y.x,Y.y,6.5,17,Z+1,H/2+1,dt,st,ne(10129020),3);for(let _t=-Z;_t<=Z;_t+=2.2)N.masonry.box(Y.x+nt[0]*_t-nt[1]*(H/2+.7),Y.y+nt[1]*_t+nt[0]*(H/2+.7),17,18.2,.6,.35,dt,be(st,.9),be(st,.75),1.6);for(let _t of[-1,1]){let Ct=-nt[1]*_t,Xt=nt[0]*_t,Ft=(Dt,Et)=>Zt(Y.x+nt[0]*Dt+Ct*(H/2+1.02),Y.y+nt[1]*Dt+Xt*(H/2+1.02),Et);N.trim.quad(Ft(-Y.w/2-.6,0),Ft(Y.w/2+.6,0),Ft(Y.w/2+.6,6.5),Ft(-Y.w/2-.6,6.5),[Ct,0,-Xt],[0,0],[0,0],[0,0],[0,0],ne(920586));for(let Dt=-Y.w/2;Dt<=Y.w/2;Dt+=.5)N.trim.box(Y.x+nt[0]*Dt+Ct*(H/2+1.1),Y.y+nt[1]*Dt+Xt*(H/2+1.1),5,6.4,.04,.04,dt,ne(1841688))}for(let _t of[-1,1])Mt(Y.x-nt[1]*_t*(H/2+2),Y.y+nt[0]*_t*(H/2+2),5.5,[1,.6,.28],6,"torch");it=null}oi=0;for(let Y of ht)if(_[Y].count){let rt=_[Y].mesh(ct(Y));Y==="glow"&&(rt.castShadow=!1),l.add(rt)}return{gates:at,towers:Q}})();function vt(_,F=!1){let[G,H]=_.u,ft=-H,st=G,at=Math.min(_.a,F?17:24),J=mi(_.b,5.5,8),St=mi(J*1.45,7.5,10.5),V=at-St/2,j=(2*at-St)/2-.5,Q=-at+j,Y=(jt,oe)=>[_.c[0]+G*jt+ft*oe,_.c[1]+H*jt+st*oe],rt=Math.min(0,it?.drop??0)-.3,nt=(jt,oe,Ae,we,ae,ie,Ne=N.masonry,ce=ne(14208960))=>{let Pe=[Y(jt,Ae),Y(oe,Ae),Y(oe,we),Y(jt,we),Y(jt,Ae)],bn=ai(Pe)>0?1:-1,on=ae===0?rt:ae;for(let Dn=0;Dn<4;Dn++){let[Tn,Ni]=Pe[Dn],[as,Ds]=Pe[Dn+1],Jo=Math.hypot(as-Tn,Ds-Ni),np=(Ds-Ni)/Jo*bn,ip=-(as-Tn)/Jo*bn;Ne.quad(Zt(Tn,Ni,on),Zt(as,Ds,on),Zt(as,Ds,ie),Zt(Tn,Ni,ie),[np,0,-ip],[0,on/4.5],[Jo/4.5,on/4.5],[Jo/4.5,ie/4.5],[0,ie/4.5],be(ce,.55),be(ce,.55),ce,ce)}Ne.quad(Zt(...Pe[0],ie),Zt(...Pe[1],ie),Zt(...Pe[2],ie),Zt(...Pe[3],ie),[0,1,0],[0,0],[1,0],[1,1],[0,1],be(ce,.7))},Z=ne(15789284),dt=(jt,oe,Ae,we,ae,ie,Ne=!0)=>{let ce=(bn,on,Dn)=>{let[Tn,Ni]=Ne?Y(jt+bn,oe+Ae*Dn):Y(jt+Ae*Dn,oe+bn);return Zt(Tn,Ni,on)},Pe=Ne?[ft*Ae,0,-st*Ae]:[G*Ae,0,-H*Ae];N.masonry.quad(ce(-ie-.22,we-.25,.06),ce(ie+.22,we-.25,.06),ce(ie+.22,ae,.06),ce(-ie-.22,ae,.06),Pe,[0,0],[.3,0],[.3,1],[0,1],w),N.masonry.tri(ce(-ie-.22,ae,.06),ce(ie+.22,ae,.06),ce(0,ae+ie*1.6+.3,.06),Pe,[0,0],[.3,0],[.15,.4],w),N.masonry.quad(ce(-ie-.3,we-.3,.2),ce(ie+.3,we-.3,.2),ce(ie+.3,we-.15,.2),ce(-ie-.3,we-.15,.2),Pe,[0,0],[.3,0],[.3,.05],[0,.05],be(w,1.1)),N.glow.quad(ce(-ie,we,.1),ce(ie,we,.1),ce(ie,ae,.1),ce(-ie,ae,.1),Pe,[0,0],[0,0],[0,0],[0,0],[.8,.5,.25]),N.glow.tri(ce(-ie,ae,.1),ce(ie,ae,.1),ce(0,ae+ie*1.5,.1),Pe,[0,0],[0,0],[0,0],[.8,.5,.25])},_t=10.5;nt(Q-j,Q+j,-J,J,0,_t,N.masonry,Z),nt(Q-j-.12,Q+j+.12,-J-.12,J+.12,_t-.7,_t-.4,N.masonry,ne(12102808));for(let jt=Q-j+4.8;jt<Q+j-2;jt+=4.6)for(let oe of[-1,1])dt(jt,oe*J,oe,3,7.6,.62);mt({c:Y(Q,0),u:_.u,a:j,b:J,eave:_t,rise:Math.min(J*Math.tan(Ci(56)),11),hip:!1,mat:"slate",tint:[.5,.52,.56],wall:"stone",gable:Z,oe:.4,og:.3,seed:3,sag:.08,dormers:[{s:-j*.45,side:1},{s:j*.3,side:1},{s:-j*.1,side:-1}]});for(let jt=Q-j+2.5;jt<Q+j-1.5;jt+=4.6)for(let oe of[-J-.45,J+.45]){let Ae=Math.sign(oe);nt(jt-.42,jt+.42,oe-.45,oe+.45,0,4.2,N.masonry,be(Z,.92)),nt(jt-.36,jt+.36,oe-.3*Ae-.3,oe-.3*Ae+.3,4.2,7.8+Kt(jt)*.6,N.masonry,be(Z,.9))}let Ct=3.2,Xt=J*.72,Ft=Q-j-Ct+.2;nt(Ft-Ct,Ft+Ct,-Xt,Xt,0,7.5,N.masonry,Z),dt(Ft-Ct,0,-1,2.6,5.6,.75,!1),mt({c:Y(Ft,0),u:_.u,a:Ct,b:Xt,eave:7.5,rise:Xt*Math.tan(Ci(54)),hip:!0,mat:"slate",tint:[.48,.5,.53],wall:"stone",gable:Z,oe:.35,og:.2,seed:4});let Dt=Q+j*.2;nt(Dt-1.8,Dt+1.8,J,J+3.6,0,3.6,N.masonry,Z),mt({c:Y(Dt,J+1.9),u:[ft,st],a:1.9,b:1.8,eave:3.6,rise:2.4,hip:!1,mat:"slate",tint:[.52,.54,.58],wall:"stone",gable:Z,oe:.3,og:.3,seed:5});{let jt=(Ae,we,ae)=>{let[ie,Ne]=Y(Dt+Ae,we);return Zt(ie,Ne,ae)},oe=[ft,0,-st];N.trim.quad(jt(-.7,J+3.62,0),jt(.7,J+3.62,0),jt(.7,J+3.62,2.6),jt(-.7,J+3.62,2.6),oe,[0,0],[.1,0],[.1,.1],[0,.1],C),nt(Dt-1.4,Dt+1.4,J+3.6,J+4.4,0,.18,N.masonry,ne(11576464)),nt(Dt-1.2,Dt+1.2,J+3.6,J+4,.18,.36,N.masonry,ne(12102808))}let Et=St/2,Lt=F?12:21,te=F?17:31;nt(V-Et,V+Et,-Et,Et,0,Lt,N.masonry,Z),nt(V-Et*.92,V+Et*.92,-Et*.92,Et*.92,Lt,te,N.masonry,be(Z,.95));for(let jt of[7,14])nt(V-Et-.12,V+Et+.12,-Et-.12,Et+.12,jt,jt+.3,N.masonry,ne(12102808));nt(V-Et-.25,V+Et+.25,-Et-.25,Et+.25,Lt-.6,Lt,N.masonry,ne(11576464)),nt(V-Et*.92-.3,V+Et*.92+.3,-Et*.92-.3,Et*.92+.3,te,te+.7,N.masonry,ne(11576464));for(let jt of[-1,1])for(let oe of[-1,1])nt(V+jt*Et-.65,V+jt*Et+.65,oe*Et-.65,oe*Et+.65,0,9,N.masonry,be(Z,.9)),nt(V+jt*Et-.5,V+jt*Et+.5,oe*Et-.5,oe*Et+.5,9,Lt-2,N.masonry,be(Z,.88));let ye=Et*.92;for(let jt=0;jt<4;jt++){let oe=jt*Math.PI/2,Ae=Math.cos(oe),we=Math.sin(oe),ae=[G*Ae-ft*we,0,-(H*Ae-st*we)];for(let Ne of[-.42,.42]){let ce=(Pe,bn,on)=>{let Dn=V+Ae*(ye+on)-we*(Ne*ye+Pe),Tn=we*(ye+on)+Ae*(Ne*ye+Pe),[Ni,as]=Y(Dn,Tn);return Zt(Ni,as,bn)};N.masonry.quad(ce(-.8,Lt+2.7,.04),ce(.8,Lt+2.7,.04),ce(.8,Lt+7.6,.04),ce(-.8,Lt+7.6,.04),ae,[0,0],[.4,0],[.4,1],[0,1],w),N.masonry.tri(ce(-.8,Lt+7.6,.04),ce(.8,Lt+7.6,.04),ce(0,Lt+8.6,.04),ae,[0,0],[.4,0],[.2,.3],w),N.trim.quad(ce(-.55,Lt+3,.08),ce(.55,Lt+3,.08),ce(.55,Lt+7.4,.08),ce(-.55,Lt+7.4,.08),ae,[0,0],[.1,0],[.1,.1],[0,.1],C),N.trim.tri(ce(-.55,Lt+7.4,.08),ce(.55,Lt+7.4,.08),ce(0,Lt+8.1,.08),ae,[0,0],[.1,0],[0,.1],C);for(let Pe=Lt+3.4;Pe<Lt+7.2;Pe+=.55)N.trim.quad(ce(-.5,Pe,.14),ce(.5,Pe,.14),ce(.5,Pe+.12,.1),ce(-.5,Pe+.12,.1),[ae[0],.5,ae[2]],[0,0],[.2,0],[.2,.05],[0,.05],ne(3812900))}let ie=(Ne,ce,Pe)=>{let bn=V+Ae*(Et+Pe)-we*Ne,on=we*(Et+Pe)+Ae*Ne,[Dn,Tn]=Y(bn,on);return Zt(Dn,Tn,ce)};N.masonry.quad(ie(-.7,8.7,.04),ie(.7,8.7,.04),ie(.7,13.2,.04),ie(-.7,13.2,.04),ae,[0,0],[.3,0],[.3,1],[0,1],w),N.trim.quad(ie(-.45,9,.08),ie(.45,9,.08),ie(.45,13,.08),ie(-.45,13,.08),ae,[0,0],[.1,0],[.1,.1],[0,.1],C);for(let Ne=0;Ne<12;Ne++){let ce=Ne/12*Math.PI*2,Pe=(Ne+1)/12*Math.PI*2;N.masonry.tri(ie(0,17,.05),ie(Math.cos(ce),17+Math.sin(ce),.05),ie(Math.cos(Pe),17+Math.sin(Pe),.05),ae,[0,0],[.1,0],[0,.1],ne(15722192))}}let Jt=(jt,oe,Ae,we,ae,ie,Ne,ce)=>{for(let Pe=0;Pe<ie;Pe++){let bn=Pe/ie*Math.PI*2+Math.PI/ie,on=(Pe+1)/ie*Math.PI*2+Math.PI/ie,Dn=Zt(jt+Math.cos(bn)*ae,oe+Math.sin(bn)*ae,Ae),Tn=Zt(jt+Math.cos(on)*ae,oe+Math.sin(on)*ae,Ae),Ni=Zt(jt,oe,we),as=Math.hypot(ae,we-Ae),Ds=2*ae*Math.sin(Math.PI/ie);N[Ne].tri(Dn,Tn,Ni,null,[0,0],[Ds/2.4,0],[Ds/4.8,as/2.4],be(ce,.85),be(ce,.85),ce)}};for(let jt of[-1,1])for(let oe of[-1,1]){let[Ae,we]=Y(V+jt*(Et*.92+.05),oe*(Et*.92+.05));N.masonry.box(Ae,we,te,te+1.6,.45,.45,Math.atan2(H,G),ne(13155238),ne(13155238),1.6),Jt(Ae,we,te+1.6,te+5.2,.5,4,"masonry",ne(12628636))}let[zt,_e]=Y(V,0),pe=St*(F?1:2.35);Jt(zt,_e,te+.6,te+.6+pe,Et,8,"slate",[.5,.52,.56]);for(let jt=0;jt<4;jt++){let oe=jt*Math.PI/2+Math.atan2(H,G),Ae=Math.cos(oe),we=Math.sin(oe),ae=Et*.62,ie=te+.6+pe*.28,Ne=(ce,Pe,bn)=>Zt(zt+Ae*ce-we*Pe,_e+we*ce+Ae*Pe,bn);N.trim.quad(Ne(ae,-.5,ie),Ne(ae,.5,ie),Ne(ae,.5,ie+1.3),Ne(ae,-.5,ie+1.3),[Ae,0,-we],[0,0],[.1,0],[.1,.1],[0,.1],ne(1380622));for(let ce of[1,-1])N.slate.quad(Ne(ae+.3,ce*.7,ie+1.2),Ne(ae+.3,0,ie+1.9),Ne(ae-.9,0,ie+1.9),Ne(ae-.9,ce*.7,ie+1.2),null,[0,0],[.3,0],[.3,.4],[0,.4],[.55,.56,.6])}N.trim.box(zt,_e,te+.6+pe,te+2.4+pe,.06,.06,0,ne(2762274)),N.trim.box(zt,_e,te+1.6+pe,te+1.75+pe,.5,.05,Math.atan2(H,G),ne(2762274));let le=[Y(-at-6,-J-6),Y(at+4,-J-6),Y(at+4,J+6),Y(-at-6,J+6)];return{centre:Y(V,0),top:te+.6+pe+oi,yard:le,ring:[Y(-at-7,-J-2),Y(at,-J-2),Y(at,J+4),Y(-at-7,J+4)]}}let se=new an,ue=[];l.add(se);function Se(_,F){let G={};for(let H of ht){let ft=_[H];if(!ft.count)continue;let st=ft.mesh(ct(H));H==="glow"&&(st.castShadow=!1),st.userData.ranges=[],F.add(st),ue.push(st),G[H]=st}for(let H of z)H.T===_&&(H.ranges=[],ht.forEach((ft,st)=>{let at=H.end[st]-H.start[st];if(at>0){let J={mesh:G[ft],start:H.start[st],count:at};H.ranges.push(J),G[ft].userData.ranges.push([J.start,J.start+at,H])}}),delete H.T,delete H.start,delete H.end);for(let H of ht)_[H]=null;return G}for(let _ of Rt.values())Se(_,se);b.buildings+=b.infill+(b.sheds||0);let Me=wd({half:a,phone:n,noiseTex:M,U:D,floor:u.floor??-150});l.add(Me.group);let Ie=z.filter(_=>_.rings).flatMap(_=>_.rings),Ue=o.trees.filter(([_,F])=>!U.at(_,F)&&d(_,F,8)).concat(R),xe=Sd(Ue,{phone:n,sunDir:m,bushes:T.filter(([_,F])=>d(_,F,8)),hAt:f,U:D,nearWater:(_,F)=>Li(_,F,14),wild:{list:Me.trees,at:Me.height},impostors:t.impostors!==!1});l.add(xe.group),b.trees=xe.count;let ke=S1(o,{occ:x,houses:U,r:c,art:e,noiseTex:M,church:Wt,phone:n,plots:I,hAt:f,U:D,inside:d,rings:Ie});l.add(ke.group),b.clutter=ke.count;for(let _ of[...xe.items,...ke.items])z.push(_),K.set(_.id,_);ue.push(...ke.pickables);let Ze=()=>({rings:z.filter(_=>_.rings&&!_.edit?.del).flatMap(_=>_.edit?_.rings.map(F=>F.map(G=>Yn(_,G))):_.rings),trees:z.filter(_=>_.type==="tree"&&!_.edit?.del).map(_=>{let[F,G]=_.edit?Yn(_,[_.x,_.y]):[_.x,_.y];return[F,G,_.H*.6*(_.edit?.s??1)]}),blots:z.filter(_=>_.blot&&!_.edit?.del).map(_=>{let[F,G]=_.edit?Yn(_,[_.x,_.y]):[_.x,_.y];return[F,G,_.blot*(_.edit?.s??1)]})}),Xe=w1(o,{art:e,size:t.groundSize||(n?2048:4096),noiseTex:M,church:Wt,half:a,plots:I,hAt:f,phone:n,U:D,...Ze()});l.add(Xe.mesh),Xe.water&&l.add(Xe.water);let Je=new Or(gi.sun,gi.sunPower);Je.castShadow=!0;let qe=t.shadowSize||(n?2048:4096);Je.shadow.mapSize.set(qe,qe),Je.shadow.bias=-3e-4,Je.shadow.normalBias=.25,Je.shadow.camera.near=1,Je.shadow.camera.far=1800,l.add(Je,Je.target);let Re=Gi(t1(v,g),{repeat:!1,aniso:1});Re.mapping=So;let mn=null,He=new sl,ti=new wi(new ot(0,1,0),0),Wi=new ot;function zn(_,F){_.updateMatrixWorld();let G=1e9,H=1e9,ft=-1e9,st=-1e9;for(let[Y,rt]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){He.setFromCamera(new Yt(Y,rt),_);let nt=He.ray.direction,Z;nt.y<-.05&&He.ray.intersectPlane(ti,Wi)?Z=Wi.clone():Z=He.ray.origin.clone().addScaledVector(new ot(nt.x,0,nt.z).normalize(),900);let dt=He.ray.origin;Z.distanceTo(dt)>1100&&(Z=dt.clone().add(Z.sub(dt).setLength(1100))),G=Math.min(G,Z.x),ft=Math.max(ft,Z.x),H=Math.min(H,Z.z),st=Math.max(st,Z.z)}let at=(G+ft)/2,J=(H+st)/2,St=Math.max(40,Math.hypot(ft-G,st-H)/2)*1.1+30;if(St=Math.min(St,n?380:520),!F&&mn&&Math.hypot(mn.x-at,mn.z-J)<mn.R*.22&&St<mn.R*1&&St>mn.R*.6)return!1;St=Math.ceil(St/20)*20;let V=2*St/qe,j=Y=>Math.round(Y/V)*V;mn={x:j(at),z:j(J),R:St};let Q=Je.shadow.camera;return Q.left=-St,Q.right=St,Q.top=St,Q.bottom=-St,Q.updateProjectionMatrix(),Je.target.position.set(mn.x,f(mn.x,-mn.z),mn.z),Je.position.copy(Je.target.position).addScaledVector(m,800),Je.target.updateMatrixWorld(),Je.updateMatrixWorld(),!0}let Is=new ze,sn=new ze,ci=new ze,Ps=new ze,qn=new ze;function Yn(_,[F,G]){let H=_.edit||{},ft=Math.cos(H.rot||0),st=Math.sin(H.rot||0),at=H.s??1,J=F-_.x,St=G-_.y;return[_.x+(H.dx||0)+at*(ft*J-st*St),_.y+(H.dy||0)+at*(st*J+ft*St)]}function Ui(_,F,G){let H=F.del?1e-4:F.s??1,ft=_.x+(F.dx||0),st=_.y+(F.dy||0),at=f(ft,st)-f(_.x,_.y)+(F.lift||0);return G.makeTranslation(ft,_.z0+at,-st),G.multiply(sn.makeRotationY(F.rot||0)).multiply(ci.makeScale(H,H,H)).multiply(Ps.makeTranslation(-_.x,-_.z0,_.y)),G}function ro(_){_.z0===void 0&&(_.z0=_.z??f(_.x,_.y));let F=_.edit||{},G=Ui(_,F,Is),H=G.elements,ft=Math.cos(F.rot||0),st=Math.sin(F.rot||0);for(let at of _.ranges||[]){let J=at.mesh.geometry,St=J.attributes.position,V=J.attributes.normal,j=at.start*3,Q=(at.start+at.count)*3;at.base||(at.base={p:St.array.slice(j,Q),n:V.array.slice(j,Q)});let Y=at.base.p,rt=at.base.n,nt=St.array,Z=V.array;for(let dt=0;dt<Y.length;dt+=3){let _t=Y[dt],Ct=Y[dt+1],Xt=Y[dt+2];nt[j+dt]=H[0]*_t+H[4]*Ct+H[8]*Xt+H[12],nt[j+dt+1]=H[1]*_t+H[5]*Ct+H[9]*Xt+H[13],nt[j+dt+2]=H[2]*_t+H[6]*Ct+H[10]*Xt+H[14];let Ft=rt[dt],Dt=rt[dt+2];Z[j+dt]=ft*Ft+st*Dt,Z[j+dt+1]=rt[dt+1],Z[j+dt+2]=-st*Ft+ft*Dt}St.addUpdateRange(j,Q-j),St.needsUpdate=!0,V.addUpdateRange(j,Q-j),V.needsUpdate=!0,at.mesh.userData.dirty=!0}if(_.inst){let[at,J]=_.inst;_.baseM||(_.baseM=new ze,at.getMatrixAt(J,_.baseM)),at.setMatrixAt(J,qn.multiplyMatrices(G,_.baseM)),at.instanceMatrix.needsUpdate=!0,at.userData.dirty=!0}_.matrix&&(_.baseM||(_.baseM=_.matrix.clone()),_.matrix.multiplyMatrices(G,_.baseM),xe.dirty())}let Il=new an;l.add(Il);function bu(_){let{id:F,x:G,y:H}=_;if(K.has(F))return K.get(F);let ft=null;if(_.from){let st=K.get(_.from);if(!st)return null;if(st.ranges){ft={id:F,type:st.type,x:G,y:H,r:st.r,z:f(G,H),ranges:[],rings:st.rings&&st.rings.map(V=>V.map(([j,Q])=>[j+G-st.x,Q+H-st.y]))};let at=ft.z-(st.z0??st.z),J=G-st.x,St=H-st.y;for(let V of st.ranges){let j=V.mesh.geometry,Q=V.start*3,Y=(V.start+V.count)*3,rt=new We,nt=(V.base?V.base.p:j.attributes.position.array.slice(Q,Y)).slice();for(let dt=0;dt<nt.length;dt+=3)nt[dt]+=J,nt[dt+1]+=at,nt[dt+2]-=St;rt.setAttribute("position",new en(nt,3)),rt.setAttribute("normal",new en((V.base?V.base.n:j.attributes.normal.array.slice(Q,Y)).slice(),3)),rt.setAttribute("uv",new en(j.attributes.uv.array.slice(V.start*2,(V.start+V.count)*2),2)),rt.setAttribute("color",new en(j.attributes.color.array.slice(Q,Y),3));let Z=new Fe(rt,V.mesh.material);Z.castShadow=V.mesh.castShadow,Z.receiveShadow=!0,Z.userData.ranges=[[0,V.count,ft]],Il.add(Z),ue.push(Z),ft.ranges.push({mesh:Z,start:0,count:V.count})}}else st.type==="tree"?ft=xe.add(st.kind,G,H,st):st.inst&&(ft=ke.add(st.kind,G,H,st))}else if(ge[_.type]||_.type==="church"){let st=Tt(),at=_.rot0??0;if(_.type==="church"){let St={c:[G,H],u:[Math.cos(at),Math.sin(at)],a:17,b:6.5,fill:1},V=[[-17,-6.5],[17,-6.5],[17,6.5],[-17,6.5]].map(([Q,Y])=>[G+St.u[0]*Q-St.u[1]*Y,H+St.u[1]*Q+St.u[0]*Y]);bt(F,"church",G,H,22,V,st);let j=vt(St);ft=Pt({rings:[j.yard.concat([j.yard[0]])]})}else{let[St,V]=me(_.type,.5,.5);ft=ee(F,_.type,G,H,at,St,V,st)}z.pop(),K.delete(F),ft.T=st;let J=z.length;z.push(ft),Se(st,Il),z.length=J}else _.type==="tree"||_.type==="bush"||_.type.startsWith("tree:")?ft=xe.add(_.type,G,H,null):ft=ke.add(_.type,G,H,null);return ft?(ft.id=F,ft.added=!0,z.push(ft),K.set(F,ft),ft):null}for(let _ of r.added||[])bu(_);for(let[_,F]of Object.entries(r.objects||{})){let G=K.get(_);G&&(G.edit=F,ro(G))}let Su=()=>{for(let _ of ue)_.userData.dirty&&(_.geometry.computeBoundingSphere(),_.isInstancedMesh&&_.computeBoundingSphere(),_.userData.dirty=!1)};(Object.keys(r.objects||{}).length||(r.added||[]).length)&&(Su(),Xe.repaint(Ze()));let ep=(_,F)=>{let G=_.userData.ranges,H=0,ft=G.length-1;for(;H<=ft;){let st=H+ft>>1;if(F<G[st][0])ft=st-1;else if(F>=G[st][1])H=st+1;else return G[st][2]}return null};return{root:l,sun:Je,sunDir:m,sky:Re,stats:b,church:Wt,scene:o,objects:z,byId:K,hAt:f,ground:Xe,U:D,smoke:S,glows:y,area:h,wall:Ut,inside:d,trees:xe,wild:Me,land:u,fog:new Fr(gi.fog,gi.fogDensity),background:new ve(gi.fog),update(_,F=!1){return xe.lod(_),zn(_,F)},setSun(_){m.copy(_),mn=null},materials:[xe.material],pick(_){let F=_.intersectObjects([...ue,...xe.pickables()],!1);for(let J of F){let St=J.object.userData.ranges?ep(J.object,J.faceIndex*3):J.object.userData.items?.[J.instanceId];if(St&&!St.edit?.del)return{object:St,point:J.point}}let G=_.intersectObject(Xe.mesh,!1)[0];if(!G)return null;let H=G.point.x,ft=-G.point.z,st=null,at=1e9;for(let J of[...o.lines,...o.waterLines||[]])if(J.i!==void 0)for(let St=0;St<J.p.length-1;St++){let V=In(H,ft,...J.p[St],...J.p[St+1])-J.w/2;V<at&&(at=V,st=J)}return{point:G.point,line:at<1.5?st:null}},groundAt(_){let F=_.intersectObject(Xe.mesh,!1)[0];return F?F.point:null},onBuilding(_,F){return U.at(_,F)===1},edit(_,F){_.edit=F,ro(_)},add:bu,commit({ground:_=!0}={}){Su(),_&&Xe.repaint(Ze())},smokeNow(){return S.map(_=>{let F=_.owner&&K.get(_.owner);if(!F||!F.edit)return _;if(F.edit.del)return null;let[G,H]=Yn(F,[_.x,_.y]);return{..._,x:G,y:H,z:_.z+f(G,H)-f(_.x,_.y)}}).filter(Boolean)},glowsNow(){return y.map(_=>{let F=_.owner&&K.get(_.owner);if(!F||!F.edit)return _;if(F.edit.del)return null;let[G,H]=Yn(F,[_.x,_.y]);return{..._,x:G,y:H,z:_.z+f(G,H)-f(_.x,_.y)}}).filter(Boolean)}}}function Td(i,t){let e=i.length-1,n=ai(i)>0?1:-1,s=[],r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[1]-o[1])/l*n,-(a[0]-o[0])/l*n]};for(let o=0;o<e;o++){let a=i[(o-1+e)%e],l=i[o],c=i[o+1],h=r(a,l),u=r(l,c),f=1+h[0]*u[0]+h[1]*u[1],d=t/Math.max(f,.3);s.push([l[0]+(h[0]+u[0])*d,l[1]+(h[1]+u[1])*d])}return s.push(s[0]),s}function Ho(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function Ad(i){let t=i.slice(0,-1),e=Math.abs(ai(i)),n=rs(t,e);if(!n)return[];if(n.fill>.9||e<40)return[{c:n.c,u:n.u,a:n.a,b:n.b}];let[s,r]=n.u,o=-r,a=s,l=.5,c=Math.ceil(2*n.a/l),h=Math.ceil(2*n.b/l),u=t.map(([v,g])=>[(v-n.c[0])*s+(g-n.c[1])*r,(v-n.c[0])*o+(g-n.c[1])*a]),f=new Uint8Array(c*h);for(let v=0;v<h;v++){let g=-n.b+(v+.5)*l,m=[];for(let b=0;b<u.length;b++){let M=u[b],x=u[(b+1)%u.length];M[1]>g!=x[1]>g&&m.push(M[0]+(g-M[1])/(x[1]-M[1])*(x[0]-M[0]))}m.sort((b,M)=>b-M);for(let b=0;b+1<m.length;b+=2)for(let M=Math.max(0,Math.ceil((m[b]+n.a)/l-.5));M<Math.min(c,Math.floor((m[b+1]+n.a)/l+.5));M++)f[v*c+M]=1}let d=[],p=new Int32Array(c);for(let v=0;v<5;v++){let g=null;p.fill(0);for(let R=0;R<h;R++){for(let I=0;I<c;I++)p[I]=f[R*c+I]?p[I]+1:0;let T=[];for(let I=0;I<=c;I++){let S=I<c?p[I]:0,y=I;for(;T.length&&T[T.length-1][1]>=S;){let[A,W]=T.pop(),O=W*(I-A);W>0&&(!g||O>g.area)&&(g={area:O,i0:A,i1:I,j0:R-W+1,j1:R+1}),y=A}T.push([y,S])}}if(!g)break;let m=(g.i1-g.i0)*l,b=(g.j1-g.j0)*l;if(Math.min(m,b)<2.6||m*b<14)break;for(let R=g.j0;R<g.j1;R++)for(let T=g.i0;T<g.i1;T++)f[R*c+T]=0;let M=-n.a+(g.i0+g.i1)/2*l,x=-n.b+(g.j0+g.j1)/2*l,U=[n.c[0]+s*M+o*x,n.c[1]+r*M+a*x];d.push(m>=b?{c:U,u:[s,r],a:m/2,b:b/2}:{c:U,u:[o,a],a:b/2,b:m/2})}return d}function Mn(i,t){let e=i.getAttribute("position").count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t[0],n[s*3+1]=t[1],n[s*3+2]=t[2];return i.setAttribute("color",new en(n,3)),i.index?i.toNonIndexed():i}function s1(){let i=new si(.32,.32,.92,12,4),t=i.getAttribute("position"),e=t.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){let r=t.getY(s),o=1+.12*Math.cos(r/.46*Math.PI*.5);t.setX(s,t.getX(s)*o),t.setZ(s,t.getZ(s)*o);let a=Math.abs(Math.abs(r)-.3)<.05||Math.abs(r)>.44?.45:1;n[s*3]=n[s*3+1]=n[s*3+2]=a}return i.translate(0,.46,0),i.computeVertexNormals(),i.setAttribute("color",new en(n,3)),i.toNonIndexed()}function r1(){let i=[],t=new _n(2.3,.18,1.25);t.translate(0,.72,0),i.push(Mn(t,[1,1,1]));for(let s of[-.6,.6]){let r=new _n(2.3,.4,.07);r.translate(0,.98,s),i.push(Mn(r,[.9,.9,.9]))}for(let s of[-1.12,1.12]){let r=new _n(.07,.4,1.25);r.translate(s,.98,0),i.push(Mn(r,[.9,.9,.9]))}for(let s of[-.72,.72]){let r=new si(.55,.55,.09,14);r.rotateX(Math.PI/2),r.translate(.15,.55,s),i.push(Mn(r,[.5,.45,.4]))}for(let s of[-.35,.35]){let r=new _n(1.9,.08,.08);r.rotateZ(.28),r.translate(2,.42,s),i.push(Mn(r,[.8,.8,.8]))}let e=new _n(1.4,.4,.9);e.translate(-.2,1,0),i.push(Mn(e,[1.3,1.15,.8]));let n=Xn(i);return n.computeVertexNormals(),n}function o1(){let i=[],t=[[4,0],[3,1],[2,2]];for(let[e,n]of t)for(let s=0;s<e;s++){let r=new si(.13,.13,1.6,7);r.rotateX(Math.PI/2),r.translate((s-(e-1)/2)*.27,.13+n*.23,0),i.push(Mn(r,[.85+s%2*.15,.8,.72]))}return Xn(i)}function Rd(i){let t=new qs(.5,0),e=t.getAttribute("position"),n=$e(i);for(let r=0;r<e.count;r++){let o=.75+n()*.4;e.setXYZ(r,e.getX(r)*o,e.getY(r)*o*.6,e.getZ(r)*o)}let s=Oo(t,.001);return s.computeVertexNormals(),Mn(s.toNonIndexed(),[1,1,1])}function a1(){return Mn(new _n(.8,.7,.8).translate(0,.35,0),[1,1,1])}function l1(){let i=new Ss(.32,8,6);return i.scale(1,.75,.8),i.translate(0,.22,0),Mn(i,[1.5,1.35,1.05])}function c1(i){let t=$e(i),e=[],n=[];for(let o=0;o<9;o++){let a=t()*6.28,l=t()*.12,c=Math.cos(a)*l,h=Math.sin(a)*l,u=.25+t()*.35,f=.025+t()*.02,d=.1+t()*.18,p=a+(t()-.5),v=c+Math.cos(p)*d,g=h+Math.sin(p)*d,m=-Math.sin(a)*f,b=Math.cos(a)*f;e.push(c-m,0,h-b,c+m,0,h+b,v,u,g);let M=.75+t()*.5;n.push(.35,.35,.3,.35,.35,.3,M,M,M*.9)}let s=new We;s.setAttribute("position",new Ee(e,3)),s.setAttribute("color",new Ee(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function h1(){let i=[],t=new _n(.11,1.05,.11);t.translate(-1.25,.52,0),i.push(Mn(t,[.8,.8,.8]));for(let[e,n]of[[.42,.02],[.82,-.03]]){let s=new _n(2.55,.07,.05);s.rotateZ(n),s.translate(0,e,0),i.push(Mn(s,[1,1,1]))}return Xn(i)}function u1(){let i=[];for(let t=0;t<5;t++){let e=new si(.03,.035,.9,4);e.translate(-1+t*.5,.45,0),i.push(Mn(e.toNonIndexed(),[.7,.7,.7]))}for(let t=0;t<6;t++){let e=new _n(2,.09,.07);e.translate(0,.12+t*.13,t%2?.02:-.02),i.push(Mn(e,[.95-t%2*.12,.92,.85]))}return Xn(i)}function f1(){let i=new Ss(1.3,10,7,0,Math.PI*2,0,Math.PI*.62);i.scale(1,1.25,1);let t=i.attributes.position;for(let e=0;e<t.count;e++){let n=1+Math.sin(t.getX(e)*7+t.getY(e)*5)*.04;t.setXYZ(e,t.getX(e)*n,t.getY(e),t.getZ(e)*n)}return i.translate(0,-.35,0),i.computeVertexNormals(),Mn(i,[1.6,1.35,.8])}function d1(){let i=[],t=new _n(2,.5,.7);t.translate(0,.35,0),i.push(Mn(t,[.9,.9,.9]));let e=new _n(1.85,.05,.55);return e.translate(0,.58,0),i.push(Mn(e,[.18,.2,.2])),Xn(i)}function gn(i,t,e,n,s,r,o,a=0,l=0){let c=new _n(i,t,e);return a&&c.rotateX(a),l&&c.rotateZ(l),c.translate(n,s,r),Mn(c,o)}function p1(){let i=[],t=Math.atan2(.9,3.8);for(let e of[-.22,.22])i.push(gn(.06,3.9,.06,e,1.95,.5,[.9,.85,.75],t));for(let e=0;e<11;e++){let n=.3+e*.33;i.push(gn(.5,.04,.04,0,n,.95-n/3.9*.9,[.8,.75,.66]))}return Xn(i)}function m1(){return Xn([gn(1.6,.07,.34,0,.45,.35,[1,.95,.85]),gn(.08,.45,.3,-.65,.22,.35,[.8,.75,.68]),gn(.08,.45,.3,.65,.22,.35,[.8,.75,.68])])}function g1(i){let t=$e(i),e=[];for(let n=0;n<26;n++){let s=Math.pow(t(),.7)*4.2,r=(t()-.5)*(2.2-s*.3),o=.35+t()*.4,a=new Wn(o,o);a.rotateZ(t()*3),a.translate(r,s+.2,.06+t()*.06);let l=.6+t()*.5;e.push(Mn(a,[.32*l,.42*l,.16*l]))}return Xn(e)}function x1(){let i=[gn(1.3,.8,1,0,.75,0,[1,.92,.8]),gn(1.5,.06,1.25,0,1.25,0,[.7,.6,.5],.25),gn(.3,.04,1,.55,.2,.75,[.85,.8,.7],-.45)];for(let[t,e]of[[-.55,-.4],[.55,-.4],[-.55,.4],[.55,.4]])i.push(gn(.07,.4,.07,t,.18,e,[.7,.65,.58]));return Xn(i)}function v1(){let i=[];for(let t=0;t<5;t++){i.push(gn(3.4,.12,.42,0,.06,-1.1+t*.55,[.42,.3,.2]));for(let e=0;e<8;e++){let n=new Ss(.17,5,3);n.scale(1,.7,1),n.translate(-1.5+e*.43,.2,-1.1+t*.55),i.push(Mn(n,t%2?[.38,.55,.2]:[.3,.46,.22]))}}return Xn(i)}function y1(){let i=[gn(.08,2.2,.08,-2.4,1.1,0,[.7,.62,.52]),gn(.08,2.2,.08,2.4,1.1,0,[.7,.62,.52]),gn(4.8,.015,.015,0,2.05,0,[.5,.48,.45])],t=[[1.6,1.55,1.45],[1.5,1.4,1.2],[1.2,.5,.4],[1.45,1.45,1.5],[.6,.7,1.1]];for(let e=0;e<5;e++){let n=.5+e%3*.2,s=.6+e%2*.35,r=new Wn(n,s);r.translate(-1.8+e*.9,2.04-s/2,0),i.push(Mn(r,t[e]))}return Xn(i)}function _1(){return Xn([gn(.06,.06,1,0,3.3,.5,[.35,.3,.26]),gn(.04,.5,.04,0,3.05,.95,[.35,.3,.26]),gn(.05,.55,.75,0,2.6,.75,[1.1,.9,.6])])}function M1(){return Xn([gn(.12,1.1,.12,-.9,.55,0,[.8,.72,.62]),gn(.12,1.1,.12,.9,.55,0,[.8,.72,.62]),gn(2,.09,.09,0,1,0,[.9,.82,.7])])}function b1(){let i=[];for(let t=0;t<3;t++)i.push(gn(3.2,.06,.28,(t-1)*.05,.05,(t-1)*.31,[.95-t*.07,.85,.72]));return i.push(gn(.2,.08,1,-1.3,.02,0,[.6,.55,.48]),gn(.2,.08,1,1.3,.02,0,[.6,.55,.48])),Xn(i)}function S1(i,{occ:t,houses:e,r:n,art:s,noiseTex:r,church:o,phone:a,plots:l=[],hAt:c,U:h,inside:u,rings:f}){let d=s.wood?Gi(s.wood):null,p=Js(new je({map:d,vertexColors:!0,roughness:.9}),r,{key:"prop",U:h}),v=Js(new je({vertexColors:!0,roughness:.95}),r,{key:"rock",U:h}),g=Vo(new je({vertexColors:!0,roughness:1,side:tn,color:9083472}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); transformed.xz += vec2(sin(uTime * 1.7 + ip.x * 0.3), cos(uTime * 1.3 + ip.z * 0.3)) * 0.05 * uWind * position.y; }"},"tuft"),m={barrel:{geo:s1(),mat:p,list:[],pal:[10516560,9071176,11569760],blot:.7},crate:{geo:a1(),mat:p,list:[],pal:[13149304,11045476,14203018],blot:.7},cart:{geo:r1(),mat:p,list:[],pal:[10123864,8808522],blot:1.8},woodpile:{geo:o1(),mat:p,list:[],pal:[12095592,10517076],blot:1.1},fence:{geo:h1(),mat:p,list:[],pal:[9075300,10126440,8022614],blot:.8},wattle:{geo:u1(),mat:p,list:[],pal:[10126432,9074262],blot:.6},sack:{geo:l1(),mat:v,list:[],pal:[12101768,11049080,13154456],blot:.5},rock:{geo:Rd(3),mat:v,list:[],pal:[9077880,10261640,7104094,11577496],blot:.6},haystack:{geo:f1(),mat:v,list:[],pal:[13150312,12097624,11045456],blot:1.6},trough:{geo:d1(),mat:p,list:[],pal:[9075300,8022614],blot:1},pebble:{geo:Rd(7),mat:v,list:[],pal:[9077364,8024678,10130050,6972506],small:!0},ladder:{geo:p1(),mat:p,list:[],pal:[10123864,9071176],blot:.5},bench:{geo:m1(),mat:p,list:[],pal:[10123864,9071176,10518624],blot:.6},coop:{geo:x1(),mat:p,list:[],pal:[10520680,9073752],blot:.9},veg:{geo:v1(),mat:v,list:[],pal:[16777215,15790304],blot:0},washing:{geo:y1(),mat:v,list:[],pal:[16777215,16052198],blot:.3},hitch:{geo:M1(),mat:p,list:[],pal:[9075300,8022614],blot:.5},walkway:{geo:b1(),mat:p,list:[],pal:[10126440,9073752,10521712],blot:0},ivy:{geo:g1(3),mat:v,list:[],pal:[16777215,15266016,14213320],small:!0,noShadow:!0},sign:{geo:_1(),mat:p,list:[],pal:[11567168,9067066,6978186,10107434],small:!0},tuft:{geo:c1(5),mat:g,list:[],pal:[10135640,9083464,11579488,8030784,10525272],small:!0,noShadow:!0}},b=(D,B,k=.6)=>u(D,B,6)&&!t.at(D,B)&&!t.at(D+k,B)&&!t.at(D-k,B)&&!t.at(D,B+k)&&!t.at(D,B-k),M=new On(i.half);for(let D of f)M.stroke(D,9,!0);let x=(D,B,k,q,E=1,tt=0)=>{m[D].list.push([B,k,q,E,tt])},U=a?.65:1;for(let D of i.lines){if(D.k==="trail"&&n()<.5)continue;let B=n()*8;for(let k=0;k<D.p.length-1;k++){let[q,E]=D.p[k],[tt,ht]=D.p[k+1],ct=Math.hypot(tt-q,ht-E),At=(tt-q)/ct,Rt=(ht-E)/ct,z=Math.atan2(Rt,At);for(let K=B;K<ct;K+=5+n()*9){if(n()>U)continue;let Tt=n()<.5?1:-1,X=D.w/2+1.2+n()*2.2,N=q+At*K-Rt*Tt*X,it=E+Rt*K+At*Tt*X;if(!b(N,it,.9))continue;let bt=M.at(N,it),Pt=n();if(!bt){Pt<.25?x("rock",N,it,n()*6.3,.5+n()*.7):Pt<.36?x("fence",N,it,z+(n()-.5)*.2):Pt<.42&&x("haystack",N,it,n()*6.3,.8+n()*.4);continue}if(Pt<.06&&D.k!=="trail")x("cart",N,it,z+(n()<.5?0:Math.PI)+(n()-.5)*.4);else if(Pt<.3){let lt=1+Math.floor(n()*4);for(let xt=0;xt<lt;xt++)x("barrel",N+(n()-.5)*1.6,it+(n()-.5)*1.6,n()*6.3,.9+n()*.25)}else if(Pt<.5){let lt=1+Math.floor(n()*3);for(let xt=0;xt<lt;xt++){let L=N+(n()-.5)*1.8,Ht=it+(n()-.5)*1.8,wt=z+(n()-.5)*.6;x("crate",L,Ht,wt,.85+n()*.35),n()<.35&&x("crate",L,Ht,wt+(n()-.5)*.5,.75,.7)}}else if(Pt<.62)x("woodpile",N,it,z+(n()-.5)*.3,.9+n()*.3);else if(Pt<.72){let lt=2+Math.floor(n()*4);for(let xt=0;xt<lt;xt++)x("sack",N+(n()-.5)*1.4,it+(n()-.5)*1.4,n()*6.3,.9+n()*.3)}else Pt<.78?x("trough",N,it,z+(n()-.5)*.2):Pt<.92?x("fence",N,it,z+(n()-.5)*.15):x("rock",N,it,n()*6.3,.6+n()*.6)}B=0}}for(let{c:[D,B],u:[k,q],a:E,b:tt}of l){let ht=Math.atan2(q,k),ct=Math.floor(n()*4);[[E,tt,0],[tt,E,Math.PI/2],[E,tt,Math.PI],[tt,E,-Math.PI/2]].forEach(([At,Rt,z],K)=>{let Tt=Math.cos(ht+z),X=Math.sin(ht+z),N=-X,it=Tt;for(let bt=-At+1;bt<=At-1+.001;bt+=2)K===ct&&Math.abs(bt)<1.1||x("wattle",D+Tt*bt-N*Rt,B+X*bt-it*Rt,ht+z+(n()-.5)*.05)})}{let D=$e(77),B=new On(i.half);for(let k of i.lines)(k.k==="main"||k.k==="road")&&B.stroke(k.p,k.w/2+6);for(let k of f){let q=k.length-1;if(q<3)continue;let E=0;for(let ct=0;ct<q;ct++)E+=k[ct][0]*k[ct+1][1]-k[ct+1][0]*k[ct][1];if(Math.abs(E/2)>700||Math.abs(E/2)<25)continue;let tt=E>0?1:-1,ht=D()<.3;for(let ct=0;ct<q;ct++){let[At,Rt]=k[ct],[z,K]=k[ct+1],Tt=Math.hypot(z-At,K-Rt);if(Tt<3)continue;let X=(z-At)/Tt,N=(K-Rt)/Tt,it=N*tt,bt=-X*tt,Pt=Math.atan2(bt,it)+Math.PI/2;for(let lt=.9+D()*1.5;lt<Tt-.8;lt+=2.2+D()*2.5){let xt=At+X*lt+it*.05,L=Rt+N*lt+bt*.05,Ht=xt+it*.8,wt=L+bt*.8;if(e.at(Ht,wt)||!u(Ht,wt,4))continue;let Gt=D();ht&&Gt<.4?x("ivy",xt,L,Pt,.8+D()*.6):Gt<.07?x("ladder",xt,L,Pt,1):Gt<.17?x("bench",xt,L,Pt,1):Gt<.27?x("barrel",xt+it*.4,L+bt*.4,D()*6.3,.95):Gt<.36&&B.at(Ht,wt)&&x("sign",xt,L,Pt,1)}}}for(let k=0;k<(a?900:2200);k++){let q=(D()-.5)*2*i.half,E=(D()-.5)*2*i.half;if(!M.at(q,E)||!b(q,E,2.2))continue;let tt=D(),ht=D()*6.3;tt<.25?x("coop",q,E,ht,.9+D()*.2):tt<.6?x("veg",q,E,ht,.8+D()*.4):tt<.85?x("washing",q,E,ht,.9+D()*.2):x("hitch",q,E,ht,1)}for(let k of i.lines)if(k.k!=="trail")for(let q=1;q<k.p.length;q++){let[E,tt]=k.p[q-1],[ht,ct]=k.p[q],At=Math.hypot(ht-E,ct-tt),Rt=(ht-E)/At,z=(ct-tt)/At;for(let K=D()*20;K<At;K+=18+D()*30){let Tt=D()<.5?1:-1,X=k.w/2-.6,N=E+Rt*K-z*Tt*X,it=tt+z*K+Rt*Tt*X;M.at(N,it)&&!e.at(N,it)&&x("walkway",N,it,Math.atan2(z,Rt)+(D()-.5)*.15,1)}}}for(let D of i.lines)for(let B=0;B<D.p.length-1;B++){let[k,q]=D.p[B],[E,tt]=D.p[B+1],ht=Math.hypot(E-k,tt-q),ct=(E-k)/ht,At=(tt-q)/ht;for(let Rt=n()*2;Rt<ht;Rt+=(a?2.6:1.5)+n()*2){let z=(n()-.5)*(D.w+4),K=k+ct*Rt-At*z,Tt=q+At*Rt+ct*z;e.at(K,Tt)||!u(K,Tt,6)||o&&Ho(o.yard,K,Tt)||x("pebble",K,Tt,n()*6.3,.22+n()*.4)}for(let Rt=n()*3;Rt<ht;Rt+=(a?2.2:1.1)+n()*1.5){let z=n()<.5?1:-1,K=D.w/2+.2+n()*1.8,Tt=k+ct*Rt-At*z*K,X=q+At*Rt+ct*z*K;if(t.at(Tt,X)||!u(Tt,X,6))continue;let N=1+Math.floor(n()*3);for(let it=0;it<N;it++)x("tuft",Tt+(n()-.5)*.8,X+(n()-.5)*.8,n()*6.3,.7+n()*.8)}}{let D=$e(91),B=a?3500:9e3;for(let k=0;k<B;k++){let q=(D()-.5)*2*i.half,E=(D()-.5)*2*i.half;if(!M.at(q,E)||t.at(q,E)||!u(q,E,6))continue;let tt=D();tt<.4?x("pebble",q,E,D()*6.3,.25+D()*.45):tt<.75?x("tuft",q,E,D()*6.3,.7+D()*.9):tt<.84?x("rock",q,E,D()*6.3,.4+D()*.5):tt<.9?x("barrel",q,E,D()*6.3,.9+D()*.2):tt<.95?x("crate",q,E,D()*6.3,.8+D()*.3):tt<.98?x("sack",q,E,D()*6.3,1):x("haystack",q,E,D()*6.3,.7+D()*.3)}}let R=new an,T=new pn,I=new ve,S=[],y=[],A=0,W={};for(let[D,B]of Object.entries(m)){let k=B.small?0:48;if(!B.list.length&&!k)continue;let q=new Zn(B.geo,B.mat,B.list.length+k);q.userData.items=[],B.list.forEach(([E,tt,ht,ct,At],Rt)=>{let z=c(E,tt);if(T.position.set(E,z+At-.03,-tt),T.rotation.set(D==="rock"||D==="pebble"?n()*.5:0,ht,0),T.scale.setScalar(ct),T.updateMatrix(),q.setMatrixAt(Rt,T.matrix),q.setColorAt(Rt,I.setHex(B.pal[Math.floor(n()*B.pal.length)]).multiplyScalar(.85+n()*.3)),!B.small){let K={id:`p${D}${Rt}`,type:"prop",kind:D,x:E,y:tt,z,r:(B.blot||.6)*ct*1.3,blot:At?0:B.blot*ct,inst:[q,Rt]};S.push(K),q.userData.items[Rt]=K}}),q.count=B.list.length,q.instanceColor||q.setColorAt(0,I.set(1,1,1)),q.castShadow=!B.noShadow&&D!=="pebble",q.receiveShadow=!0,q.computeBoundingSphere(),R.add(q),W[D]=q,B.small||y.push(q),A+=B.list.length}let O=0;return{group:R,count:A,items:S,pickables:y,add(D,B,k,q){let E=q?q.kind:D,tt=W[E];if(!tt||tt.count>=tt.instanceMatrix.count)return null;let ht=tt.count++,ct=c(B,k);if(q){let Rt=new ze;q.inst[0].getMatrixAt(q.inst[1],Rt),Rt.elements[12]=B,Rt.elements[13]=ct-.03,Rt.elements[14]=-k,tt.setMatrixAt(ht,Rt),q.inst[0].getColorAt(q.inst[1],I)}else T.position.set(B,ct-.03,-k),T.rotation.set(0,n()*6.3,0),T.scale.setScalar(1),T.updateMatrix(),tt.setMatrixAt(ht,T.matrix),I.setHex(m[E].pal[0]);tt.setColorAt(ht,I),tt.instanceMatrix.needsUpdate=!0,tt.instanceColor.needsUpdate=!0,tt.userData.dirty=!0;let At={id:`pa${O++}`,type:"prop",kind:E,x:B,y:k,z:ct,r:m[E].blot*1.3,blot:m[E].blot,inst:[tt,ht]};return tt.userData.items[ht]=At,S.push(At),At}}}function w1(i,{art:t,size:e,noiseTex:n,church:s,half:r,plots:o=[],hAt:a,phone:l,U:c,rings:h,trees:u,blots:f}){let d=e,p=d/(2*r),v=yt=>(yt+r)*p,g=yt=>(r-yt)*p,m=os(d),b=m.getContext("2d"),M=os(d),x=M.getContext("2d"),U=Math.min(d,2048),R=U/(2*r),T=os(U),I=T.getContext("2d"),S=yt=>(yt+r)*R,y=yt=>(r-yt)*R,A=(yt,Ot,C=v,w=g)=>{yt.beginPath();for(let ut of Ot)for(let $ of ut)$.forEach(([mt,et],Mt)=>Mt?yt.lineTo(C(mt),w(et)):yt.moveTo(C(mt),w(et))),yt.closePath()},W=(yt,Ot)=>{yt.beginPath(),Ot.forEach(([C,w],ut)=>ut?yt.lineTo(v(C),g(w)):yt.moveTo(v(C),g(w)))},O=(yt,Ot)=>{let C=Math.ceil(d/yt),w=os(C),ut=w.getContext("2d");ut.lineCap=ut.lineJoin="round",ut.scale(1/yt,1/yt),Ot(ut),x.imageSmoothingEnabled=!0,x.drawImage(w,0,0,d,d)},D=yt=>{x.globalCompositeOperation="multiply",x.fillStyle=yt,x.fillRect(0,0,d,d),x.globalCompositeOperation="source-over",b.globalCompositeOperation="lighter",b.drawImage(M,0,0),b.globalCompositeOperation="source-over",x.fillStyle="#000",x.fillRect(0,0,d,d)},B=i.lines.filter(yt=>yt.k!=="trail"),k=i.lines.filter(yt=>yt.k==="trail"),q=i.waterLines||[],E=(yt,Ot,C,w)=>{let ut=$e(w),$=[],mt=0;for(let et=0;et<yt.length;et++){let Mt=yt[Math.max(0,et-1)],Nt=yt[Math.min(yt.length-1,et+1)],$t=Math.hypot(Nt[0]-Mt[0],Nt[1]-Mt[1])||1,qt=-(Nt[1]-Mt[1])/$t,kt=(Nt[0]-Mt[0])/$t;et&&(mt+=Math.hypot(yt[et][0]-yt[et-1][0],yt[et][1]-yt[et-1][1]));let Qt=Ot+Math.sin(mt/9+w)*C+(ut()-.5)*C*.5;$.push([yt[et][0]+qt*Qt,yt[et][1]+kt*Qt])}return $},tt=(yt,Ot=2.5)=>{let C=[yt[0]];for(let w=1;w<yt.length;w++){let[ut,$]=yt[w-1],[mt,et]=yt[w],Mt=Math.max(1,Math.ceil(Math.hypot(mt-ut,et-$)/Ot));for(let Nt=1;Nt<=Mt;Nt++)C.push([ut+(mt-ut)*Nt/Mt,$+(et-$)*Nt/Mt])}return C},ht=(yt,Ot,C,w,ut)=>{let $=tt(Ot.p,3),mt=$e(w);yt.strokeStyle=`rgba(255,255,255,${ut})`;for(let et=0;et<$.length-1;et++){let Mt=(Ot.w+C)*(.8+.5*mt())*(1+.3*Math.sin(et*.7+w));yt.lineWidth=Math.max(1,Mt*p),yt.beginPath(),yt.moveTo(v($[et][0]),g($[et][1])),yt.lineTo(v($[et+1][0]),g($[et+1][1])),yt.stroke()}},ct=(yt,Ot=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,w])=>[yt.c[0]+yt.u[0]*C*(yt.a-Ot)-yt.u[1]*w*(yt.b-Ot),yt.c[1]+yt.u[1]*C*(yt.a-Ot)+yt.u[0]*w*(yt.b-Ot)]),At=null,Rt=null;function z({rings:yt,trees:Ot,blots:C}){let w=$e(77);b.globalCompositeOperation="source-over",b.fillStyle="#000",b.fillRect(0,0,d,d),x.lineCap=x.lineJoin="round",x.fillStyle="rgb(165,165,165)",x.fillRect(0,0,d,d),x.fillStyle="#fff",A(x,i.wood),x.fill("evenodd");for(let $ of i.lawns)x.fillStyle=$.k==="play"?"#000":"rgb(175,175,175)",A(x,[$.p]),x.fill("evenodd");O(6,$=>{$.strokeStyle="rgba(0,0,0,0.9)";for(let mt of B)$.lineWidth=(mt.w+4)*p,W($,mt.p),$.stroke();for(let mt of k)$.lineWidth=(mt.w+1.5)*p,W($,mt.p),$.stroke();$.lineWidth=3*p,$.fillStyle="rgba(0,0,0,0.85)",A($,yt.map(mt=>[mt])),$.stroke(),$.fill();for(let mt of o)A($,[[ct(mt)]]),$.fill();s&&($.fillStyle="#000",A($,[[s.yard]]),$.fill())}),D("#00ff00"),O(4,$=>{$.strokeStyle="rgba(255,255,255,0.35)";for(let mt of B)$.lineWidth=(mt.w+6)*p,W($,mt.p),$.stroke();$.strokeStyle="rgba(255,255,255,0.4)",$.lineWidth=5*p,A($,yt.map(mt=>[mt])),$.stroke(),s&&($.fillStyle="rgba(255,255,255,0.55)",A($,[[s.yard]]),$.fill());for(let mt of B)for(let et of[mt.p[0],mt.p[mt.p.length-1]]){let Mt=(mt.w+4)*p,Nt=$.createRadialGradient(v(et[0]),g(et[1]),0,v(et[0]),g(et[1]),Mt);Nt.addColorStop(0,"rgba(255,255,255,0.7)"),Nt.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=Nt,$.fillRect(v(et[0])-Mt,g(et[1])-Mt,2*Mt,2*Mt)}}),B.forEach(($,mt)=>ht(x,$,.8,mt*13+1,1)),O(2,$=>{$.strokeStyle="rgba(255,255,255,0.55)",$.lineWidth=1.5*p;for(let mt of yt){let[et,Mt]=Kr(mt),Nt=null;for(let kt of B)for(let Qt=1;Qt<kt.p.length;Qt++){let[ge,me]=kt.p[Qt-1],[ee,Ce]=kt.p[Qt],Te=ee-ge,De=Ce-me,pt=Te*Te+De*De||1,re=mi(((et-ge)*Te+(Mt-me)*De)/pt,0,1),Bt=ge+Te*re,Wt=me+De*re,he=Math.hypot(Bt-et,Wt-Mt);he<30&&(!Nt||he<Nt.d)&&(Nt={d:he,px:Bt,py:Wt})}if(!Nt)continue;let $t=(et+Nt.px)/2+(Kt(et)-.5)*2,qt=(Mt+Nt.py)/2+(Kt(Mt)-.5)*2;$.beginPath(),$.moveTo(v(et),g(Mt)),$.quadraticCurveTo(v($t),g(qt),v(Nt.px),g(Nt.py)),$.stroke()}}),k.forEach(($,mt)=>ht(x,$,.2,mt*7+3,.75)),x.fillStyle="rgba(255,255,255,0.9)";for(let $ of o)A(x,[[ct($,.3)]]),x.fill();D("#ff0000");let ut=[];i.lines.forEach(($,mt)=>{let et=tt($.p),Mt=$.k==="trail"?.45:Math.min($.w/2-.3,.9);if(($.k==="trail"?[-Mt,Mt]:[-Mt,Mt,(w()-.5)*2.4,(w()-.5)*1.6]).forEach(($t,qt)=>{x.strokeStyle=`rgba(255,255,255,${($.k==="trail"?.3:.5)*(qt<2?1:.6)})`,x.lineWidth=(qt<2?.45:.32)*p,qt>=2&&(x.setLineDash([(6+w()*14)*p,(1+w()*6)*p]),x.lineDashOffset=w()*50*p),W(x,E(et,$t,qt<2?.22:.8,mt*7+qt)),x.stroke(),x.setLineDash([])}),$.k!=="trail")for(let $t=0;$t<et.length;$t++){if(w()>.14)continue;let qt=et[Math.max(0,$t-1)],kt=et[Math.min(et.length-1,$t+1)],Qt=Math.hypot(kt[0]-qt[0],kt[1]-qt[1])||1;if(a(et[$t][0],et[$t][1])-(a(qt[0],qt[1])+a(kt[0],kt[1]))/2>.05&&w()<.6)continue;let me=Math.atan2(kt[1]-qt[1],kt[0]-qt[0]),ee=-(kt[1]-qt[1])/Qt,Ce=(kt[0]-qt[0])/Qt,Te=w()<.6?w()<.5?-Mt:Mt:(w()-.5)*$.w*.8;ut.push([et[$t][0]+ee*Te,et[$t][1]+Ce*Te,.8+w()*2.8,.4+w()*.8,me])}});for(let[$,mt,et,Mt,Nt]of ut){x.save(),x.translate(v($),g(mt)),x.rotate(-Nt);let $t=2+Math.floor(w()*4);for(let qt=0;qt<$t;qt++){let kt=(w()-.5)*et*1.6*p,Qt=(w()-.5)*Mt*.9*p,ge=et*(.35+w()*.5)*p,me=Mt*(.6+w()*.6)*p,ee=x.createRadialGradient(kt,Qt,0,kt,Qt,ge);ee.addColorStop(0,"rgba(255,255,255,1)"),ee.addColorStop(.7,"rgba(255,255,255,0.9)"),ee.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=ee,x.save(),x.translate(kt,Qt),x.scale(1,me/ge),x.translate(-kt,-Qt),x.beginPath(),x.arc(kt,Qt,ge,0,7),x.fill(),x.restore()}x.restore()}x.strokeStyle="rgba(255,255,255,0.35)",x.lineWidth=.25*p;for(let $ of o)for(let mt=-$.b+.6;mt<$.b-.4;mt+=.7){let et=$.a-.5;W(x,[[$.c[0]-$.u[0]*et-$.u[1]*mt,$.c[1]-$.u[1]*et+$.u[0]*mt],[$.c[0]+$.u[0]*et-$.u[1]*mt,$.c[1]+$.u[1]*et+$.u[0]*mt]]),x.stroke()}O(4,$=>{$.strokeStyle="rgba(255,255,255,0.5)";for(let mt of q)$.lineWidth=(mt.w+6)*p,W($,mt.p),$.stroke()}),x.strokeStyle="#fff";for(let $ of q)x.lineWidth=($.w+.6)*p,W(x,$.p),x.stroke();x.fillStyle="#fff",A(x,i.water),x.fill("evenodd"),A(x,i.pools),x.fill("evenodd"),D("#0000ff"),I.fillStyle="#fff",I.fillRect(0,0,U,U);{let mt=Math.ceil(U/3),et=os(mt),Mt=et.getContext("2d");Mt.fillStyle="#fff",Mt.fillRect(0,0,mt,mt),Mt.scale(1/3,1/3),Mt.strokeStyle="rgba(40,30,20,0.6)",Mt.fillStyle="rgba(40,30,20,0.85)",Mt.lineWidth=2.4*R,Mt.lineJoin="round",A(Mt,yt.map(Nt=>[Nt]),S,y),Mt.stroke(),Mt.fill(),I.drawImage(et,0,0,U,U)}for(let[$,mt,et]of Ot){let Mt=Math.max(2,et*.55*R),Nt=I.createRadialGradient(S($),y(mt),0,S($),y(mt),Mt);Nt.addColorStop(0,"rgba(30,26,16,0.5)"),Nt.addColorStop(1,"rgba(30,26,16,0)"),I.fillStyle=Nt,I.fillRect(S($)-Mt,y(mt)-Mt,2*Mt,2*Mt)}for(let[$,mt,et]of C){let Mt=Math.max(1.2,et*1.7*R),Nt=I.createRadialGradient(S($),y(mt),0,S($),y(mt),Mt);Nt.addColorStop(0,"rgba(30,22,14,0.6)"),Nt.addColorStop(1,"rgba(30,22,14,0)"),I.fillStyle=Nt,I.fillRect(S($)-Mt,y(mt)-Mt,2*Mt,2*Mt)}At&&(At.needsUpdate=!0,Rt.needsUpdate=!0)}z({rings:h,trees:u,blots:f}),At=Gi(m,{repeat:!1,srgb:!1,aniso:4}),Rt=Gi(T,{repeat:!1,srgb:!1,aniso:4});let K=yt=>t[yt]?Gi(t[yt]):null,Tt={tMask:{value:At},tAO:{value:Rt},tNoise:{value:n},uHalf:{value:r},tRoad:{value:K("road")},tYard:{value:K("yard")},tGrass:{value:K("grass")},tMeadow:{value:K("meadow")},tRock:{value:K("stone")},uRoad:{value:new ve(11573888)},uYard:{value:new ve(8745056)},uSky:{value:new ve(13157564)},...c},X=Vo(new je({roughness:.95,color:16777215}),Tt,{head:"uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow, tRock; uniform float uHalf, uWet, uRain, uTime; uniform vec3 uRoad, uYard, uSky; float gWet, gPud;"+Id,map_fragment:`{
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
    }`},"ground"),N=l?4:2.5,it=Math.round(2*r/N),bt=140,Pt=10,lt=[];for(let yt=0;yt<Pt;yt++)lt.push(-r-bt+bt*yt/Pt);for(let yt=0;yt<=it;yt++)lt.push(-r+2*r*yt/it);for(let yt=1;yt<=Pt;yt++)lt.push(r+bt*yt/Pt);let xt=lt.length,L=new Float32Array(xt*xt*3),Ht=[];for(let yt=0;yt<xt;yt++)for(let Ot=0;Ot<xt;Ot++){let C=(yt*xt+Ot)*3,w=lt[Ot],ut=-lt[yt];L[C]=w,L[C+1]=a(w,ut),L[C+2]=-ut}for(let yt=0;yt<xt-1;yt++)for(let Ot=0;Ot<xt-1;Ot++){let C=yt*xt+Ot,w=C+xt;Ht.push(C,w,C+1,C+1,w,w+1)}let wt=new We;wt.setAttribute("position",new en(L,3)),wt.setIndex(xt*xt>65535?new Lr(Ht,1):new Dr(Ht,1)),wt.computeVertexNormals(),wt.computeBoundingSphere(),wt.computeBoundingBox();let Gt=new Fe(wt,X);Gt.receiveShadow=!0;let Vt=null;if(q.length||i.water.length||i.pools.length){let yt=new xl,Ot=[1,1,1];for(let w of q){let ut=tt(w.p,3),$=w.w*.45,mt=ut.map(([Mt,Nt])=>a(Mt,Nt)),et=mt.map((Mt,Nt)=>{let $t=1e9;for(let qt=Math.max(0,Nt-4);qt<=Math.min(mt.length-1,Nt+4);qt++)$t=Math.min($t,mt[qt]);return $t+.35});for(let Mt=0;Mt<ut.length-1;Mt++){let[Nt,$t]=ut[Mt],[qt,kt]=ut[Mt+1],Qt=Math.hypot(qt-Nt,kt-$t)||1,ge=-(kt-$t)/Qt,me=(qt-Nt)/Qt;if(mt[Mt]<-40||mt[Mt+1]<-40)continue;let ee=$*(.85+.3*Kt(Mt+Nt)),Ce=$*(.85+.3*Kt(Mt+1+qt)),Te=et[Mt],De=et[Mt+1];yt.quad(Zt(Nt-ge*ee,$t-me*ee,Te),Zt(Nt+ge*ee,$t+me*ee,Te),Zt(qt+ge*Ce,kt+me*Ce,De),Zt(qt-ge*Ce,kt-me*Ce,De),[0,1,0],[0,0],[1,0],[1,1],[0,1],Ot);for(let pt=0;pt<6;pt++){let re=pt/6*Math.PI*2,Bt=(pt+1)/6*Math.PI*2;yt.tri(Zt(qt,kt,De),Zt(qt+Math.cos(re)*Ce,kt+Math.sin(re)*Ce,De),Zt(qt+Math.cos(Bt)*Ce,kt+Math.sin(Bt)*Ce,De),[0,1,0],[0,0],[0,0],[0,0],Ot)}}}for(let w of[...i.water,...i.pools]){let ut=1e9;for(let[Nt,$t]of w[0]){let qt=a(Nt,$t);qt>-40&&(ut=Math.min(ut,qt))}if(ut>1e8)continue;let $=new pi(w[0].map(([Nt,$t])=>new Yt(Nt,$t))),mt=new ss($),et=mt.getAttribute("position"),Mt=mt.getIndex();for(let Nt=0;Nt<Mt.count;Nt+=3){let $t=[0,1,2].map(qt=>{let kt=Mt.getX(Nt+qt);return Zt(et.getX(kt),et.getY(kt),ut-.15)});yt.tri($t[0],$t[1],$t[2],[0,1,0],[0,0],[0,0],[0,0],Ot)}}let C=Vo(new je({color:1844768,roughness:.04,metalness:0,envMapIntensity:1.7}),c,{head:"uniform float uTime, uRain;",normal_fragment_maps:"{ vec2 w = vWorld.xz; vec2 rip = vec2(sin(w.x * 1.7 + w.y * 0.6 + uTime * 1.9) + sin(w.x * 4.1 - uTime * 2.7), cos(w.y * 1.9 - w.x * 0.4 + uTime * 1.6) + cos(w.y * 4.7 + uTime * 3.1)) * (0.03 + uRain * 0.06); normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz); }"},"water");Vt=new Fe(yt.geometry(),C),Vt.receiveShadow=!0}return{mesh:Gt,water:Vt,repaint:z,material:X}}var ru="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",vl=class{constructor(t,{samples:e=4,rays:n=!0}={}){this.renderer=t,this.rays=n,this.target=new dn(4,4,{type:Bn,samples:e,depthBuffer:!0}),this.small=[0,1].map(()=>new dn(4,4,{type:Bn,depthBuffer:!1})),this.quad=new Fe(new Wn(2,2)),this.quad.frustumCulled=!1,this.flat=new bs,this.flat.add(this.quad),this.cam=new Vi(-1,1,1,-1,0,1),this.sunUV=new Yt(.2,1.4),this.bright=new rn({uniforms:{tScene:{value:null}},vertexShader:ru,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.3, 1.2, l) * (0.35 + 0.65 * vUv.y) + c * smoothstep(1.6, 4.0, l), 1.0); }`}),this.smear=new rn({uniforms:{tSrc:{value:null},uSun:{value:this.sunUV},uAspect:{value:1}},vertexShader:ru,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = (uSun - vUv); float L = length(d * vec2(uAspect, 1.0)); d *= min(1.0, 0.55 / max(L, 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 24; i++) { s += texture2D(tSrc, p).rgb * w; tot += w; w *= 0.93; p += d / 24.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`}),this.final=new rn({uniforms:{tScene:{value:null},tRays:{value:null},uRays:{value:n?1:0},uSun:{value:this.sunUV},uAspect:{value:1},uExposure:{value:1.45},uTop:{value:1},uGrain:{value:.012},uHaze:{value:new ve(1,.78,.5)},uRaysK:{value:1},uRain:{value:0},uTime:{value:0},uNight:{value:0},uDim:{value:0},tBright:{value:null},uPx:{value:new Yt(1,1)}},vertexShader:ru,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene, tRays, tBright; uniform float uRays, uAspect, uExposure, uTop, uGrain, uRaysK, uRain, uTime, uNight, uDim; uniform vec2 uSun, uPx; uniform vec3 uHaze; varying vec2 vUv;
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
        }`})}setSize(t,e){this.target.setSize(t,e);for(let n of this.small)n.setSize(Math.max(4,Math.round(t/4)),Math.max(4,Math.round(e/4)));this.final.uniforms.uAspect.value=this.smear.uniforms.uAspect.value=t/e,this.final.uniforms.uPx.value.set(4/t,4/e)}aim(t,e){let n=t.position.clone().addScaledVector(e,5e3).project(t),s=t.getWorldDirection(new ot).dot(e)<-.2;this.sunUV.set(n.x*.5+.5,n.y*.5+.5),(s||!isFinite(n.x))&&this.sunUV.set(.5,3),this.final.uniforms.uTop.value=Qf.clamp((t.getWorldDirection(new ot).y+.98)*6,0,1)}mood({exposure:t,haze:e,rays:n,rain:s,night:r}){let o=this.final.uniforms;o.uExposure.value=t,o.uHaze.value.copy(e),o.uRaysK.value=n,o.uRain.value=s,o.uNight.value=r}render(t,e,n=0){let s=this.renderer;this.final.uniforms.uTime.value=n,s.setRenderTarget(this.target),s.render(t,e),this.quad.material=this.bright,this.bright.uniforms.tScene.value=this.target.texture,s.setRenderTarget(this.small[0]),s.render(this.flat,this.cam),this.rays&&(this.quad.material=this.smear,this.smear.uniforms.tSrc.value=this.small[0].texture,s.setRenderTarget(this.small[1]),s.render(this.flat,this.cam)),this.quad.material=this.final,this.final.uniforms.tScene.value=this.target.texture,this.final.uniforms.tRays.value=this.small[1].texture,this.final.uniforms.tBright.value=this.small[0].texture,s.setRenderTarget(null),s.render(this.flat,this.cam)}dispose(){this.target.dispose();for(let t of this.small)t.dispose();this.quad.geometry.dispose();for(let t of[this.bright,this.smear,this.final])t.dispose()}};var E1=12,T1=32,Ld=new TextDecoder,A1=0,R1=1,Dd=2,C1=5,yl=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,I1(s,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?E1:T1)?Ld.decode(this.buf.subarray(e,t)):P1(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd(),s=this.buf,r=this.pos;for(;r<n;){let o=s[r];if(o<128){t.push(o),r++;continue}let a=s[r+1];if(a<128){t.push(o&127|a<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Dd?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===A1)for(;this.buf[this.pos++]>127;);else if(e===Dd)this.pos=this.readVarint()+this.pos;else if(e===C1)this.pos+=4;else if(e===R1)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function I1(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return jr(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function jr(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function P1(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){let o=i[s+1]^128,a=i[s+2]^128;if(r>=194&&r<224&&o<64&&s+1<e)r=(r&31)<<6|o,s++;else if((r&240)===224&&o<64&&a<64&&s+2<e&&(r=(r&15)<<12|o<<6|a)>=2048&&(r<55296||r>57343))s+=2;else return Ld.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}function Ii(i,t){this.x=i,this.y=t}Ii.prototype={clone(){return new Ii(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Ii};Ii.convert=function(i){if(i instanceof Ii)return i;if(Array.isArray(i))return new Ii(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Ii(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var _l=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Ii(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Ii(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let u=t.readVarint();if(n=u&7,s=u>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(f){return[(f.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(f.y+o)*2/s)*Math.PI))-90]}function c(f){return f.map(l)}let h;if(this.type===1){let f=[];for(let p of a)f.push(p[0]);let d=c(f);h=f.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let f=a.map(c);h=f.length===1?{type:"LineString",coordinates:f[0]}:{type:"MultiLineString",coordinates:f}}else if(this.type===3){let f=D1(a),d=[];for(let p of f)d.push(p.map(c));h=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};_l.types=["Unknown","Point","LineString","Polygon"];function D1(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=L1(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function L1(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var ou=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(U1(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new _l(this._pbf,e,this.extent,this._keys,this._values)}};function U1(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var Ml=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new ou(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var N1="https://tiles.openfreemap.org/planet",Fd="\xA9 OpenStreetMap contributors \xB7 OpenMapTiles \xB7 OpenFreeMap",bl=14,Qr=6371e3,xi=Math.PI/180,au=["building","transportation","water","waterway","landcover","landuse","park"],Ud=i=>(i+180)/360*2**bl,Nd=i=>(1-Math.log(Math.tan(i*xi)+1/Math.cos(i*xi))/Math.PI)/2*2**bl;function F1(i,t,e){let n=e/Qr/xi,s=e/(Qr*Math.cos(t*xi))/xi,r=Math.floor(Ud(i-s)),o=Math.floor(Ud(i+s)),a=Math.floor(Nd(t+n)),l=Math.floor(Nd(t-n)),c=[];for(let h=r;h<=o;h++)for(let u=a;u<=l;u++)c.push({z:bl,x:h,y:u});return c}function B1(i,t,e){let n=i;for(let[s,r,o]of[[0,t,!1],[0,e,!0],[1,t,!1],[1,e,!0]]){let a=[],l=c=>o?c[s]<=r:c[s]>=r;for(let c=0;c<n.length;c++){let h=n[c],u=n[(c+1)%n.length],f=l(h),d=l(u);if(f&&a.push(h),f!==d){let p=(r-h[s])/(u[s]-h[s]);a.push([h[0]+(u[0]-h[0])*p,h[1]+(u[1]-h[1])*p])}}if(n=a,n.length<3)return[]}return n}function Sl(i,t,e,n,s){let r=[],o=null;for(let a=0;a<i.length-1;a++){let l=i[a],c=i[a+1],h=c[0]-l[0],u=c[1]-l[1],f=0,d=1,p=!0;for(let[m,b]of[[-h,l[0]-t],[h,n-l[0]],[-u,l[1]-e],[u,s-l[1]]])if(m===0)b<0&&(p=!1);else{let M=b/m;m<0?M>d?p=!1:M>f&&(f=M):M<f?p=!1:M<d&&(d=M)}if(!p||f>=d){o=null;continue}let v=[l[0]+h*f,l[1]+u*f],g=[l[0]+h*d,l[1]+u*d];o&&f===0?o.push(g):(o=[v,g],r.push(o)),d<1&&(o=null)}return r}var O1=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2};function k1(i,{x:t,y:e},n,s=[0,0]){let r=new Ml(new yl(new Uint8Array(i))),o=Qr*xi*Math.cos(n.lat*xi),a=Qr*xi,l=2**bl,c={};for(let h of au){let u=r.layers[h],f=c[h]=[];if(!u)continue;let d=u.extent,p=([v,g])=>{let m=(t+v/d)/l*360-180,b=Math.atan(Math.sinh(Math.PI*(1-2*(e+g/d)/l)))/xi;return[(m-n.lng)*o-s[0],(b-n.lat)*a-s[1]]};for(let v=0;v<u.length;v++){let g=u.feature(v),m=g.loadGeometry().map(b=>b.map(M=>[M.x,M.y]));if(g.type===2)for(let b of m)for(let M of Sl(b,0,0,d,d))f.push({line:M.map(p),props:g.properties});else if(g.type===3){let b=0,M=null;for(let x of m){x.length>1&&x[0][0]===x[x.length-1][0]&&x[0][1]===x[x.length-1][1]&&x.pop();let U=O1(x);b||(b=Math.sign(U));let R=B1(x,0,d).map(p);Math.sign(U)===b?(M=R.length?[R]:null,M&&f.push({poly:M,props:g.properties})):M&&R.length&&M.push(R)}}}}return c}async function lu(i,t,e=fetch,n=[0,0]){let s={lat:i.lat+n[1]/Qr/xi,lng:i.lng+n[0]/(Qr*Math.cos(i.lat*xi))/xi},o=(await(await e(N1)).json()).tiles[0],a=F1(s.lng,s.lat,t),l=await Promise.all(a.map(async h=>{let u=await e(o.replace("{z}",h.z).replace("{x}",h.x).replace("{y}",h.y));if(u.status===204||u.status===404)return null;if(!u.ok)throw new Error(`map data: ${u.status}`);return k1(await u.arrayBuffer(),h,i,n)})),c=Object.fromEntries(au.map(h=>[h,[]]));for(let h of l)if(h)for(let u of au)c[u].push(...h[u]);return c}var un=(i,t=2)=>Math.round(i*10**t)/10**t,z1=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},Go=i=>{let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i)r<t&&(t=r),r>n&&(n=r),o<e&&(e=o),o>s&&(s=o);return[t,e,n,s]};function H1(i){let t=[];for(let e=0;e<i.length;e++){let n=t.length?t[t.length-1]:i[(e+i.length-1)%i.length],s=i[e],r=i[(e+1)%i.length];Math.hypot(s[0]-n[0],s[1]-n[1])<.12||In(s[0],s[1],n[0],n[1],r[0],r[1])<.12&&(s[0]-n[0])*(r[0]-s[0])+(s[1]-n[1])*(r[1]-s[1])>0||t.push(s)}return t}var V1={motorway:["main",16],trunk:["main",14],primary:["main",13],secondary:["main",10],tertiary:["main",8.5],minor:["road",6.5],busway:["road",6.5],raceway:["road",6.5],service:["road",3.8],track:["trail",2.6],path:["trail",1.7]};function cu(i,t=400,{canopy:e=null}={}){let n=$e(7),s=(y,A=0)=>y[2]>-t-A&&y[0]<t+A&&y[3]>-t-A&&y[1]<t+A,r=y=>y.map(([A,W])=>[un(A),un(W)]),o=[];for(let y of i.transportation){if(!y.line||y.props.brunnel==="tunnel")continue;let A=V1[y.props.class];if(!A)continue;let[W,O]=A;y.props.class==="path"&&y.props.subclass==="pedestrian"&&(O=3),y.props.class==="path"&&y.props.subclass==="cycleway"&&(O=2.2);for(let D of Sl(y.line,-t,-t,t,t)){let B=0;for(let k=1;k<D.length;k++)B+=Math.hypot(D[k][0]-D[k-1][0],D[k][1]-D[k-1][1]);B>4&&o.push({k:W,w:O,p:r(D)})}}let a=[],l=[],c=[];for(let y of i.water)!y.poly||y.props.brunnel==="tunnel"||!s(Go(y.poly[0]))||(y.props.class==="swimming_pool"?l:a).push(y.poly.map(r));for(let y of i.waterway)if(!(!y.line||y.props.brunnel==="tunnel"))for(let A of Sl(y.line,-t,-t,t,t))c.push({w:y.props.class==="river"?6.4:4.4,p:r(A)});let h=[];for(let y of i.building){if(!y.poly||y.props.hide_3d)continue;let A=H1(y.poly[0]),W=Math.abs(z1(A));if(A.length<3||W<6)continue;let O=Go(A);if(!s([(O[0]+O[2])/2,(O[1]+O[3])/2,(O[0]+O[2])/2,(O[1]+O[3])/2]))continue;let D=+y.props.render_height;h.push({ring:A,A:W,b:O,h:D&&D!==5?D:0})}let u=h.map((y,A)=>A),f=y=>{for(;u[y]!==y;)u[y]=u[u[y]],y=u[y];return y};{let A=new Map;h.forEach((O,D)=>{for(let B=Math.floor((O.b[0]-1)/40);B<=Math.floor((O.b[2]+1)/40);B++)for(let k=Math.floor((O.b[1]-1)/40);k<=Math.floor((O.b[3]+1)/40);k++){let q=B*100003+k;A.has(q)||A.set(q,[]),A.get(q).push(D)}});let W=(O,D)=>{if(O.b[0]>D.b[2]+.45||D.b[0]>O.b[2]+.45||O.b[1]>D.b[3]+.45||D.b[1]>O.b[3]+.45)return!1;for(let[B,k]of[[O.ring,D.ring],[D.ring,O.ring]])for(let[q,E]of B)for(let tt=0;tt<k.length;tt++){let ht=k[tt],ct=k[(tt+1)%k.length];if(In(q,E,ht[0],ht[1],ct[0],ct[1])<.45)return!0}return!1};for(let O of A.values())for(let D=0;D<O.length;D++)for(let B=D+1;B<O.length;B++){let k=f(O[D]),q=f(O[B]);k!==q&&W(h[O[D]],h[O[B]])&&(u[Math.max(k,q)]=Math.min(k,q))}}let d=new Map;h.forEach((y,A)=>{let W=f(A);d.has(W)||d.set(W,[]),d.get(W).push(y)});let p=[],v=[],g=[],m=0;for(let y of d.values()){let A=y.map(ct=>ct.h).filter(Boolean).sort((ct,At)=>ct-At),W=y.reduce((ct,At)=>ct+At.A,0),O=y.every(ct=>ct.A<28),D=W>900||A.length&&A[A.length>>1]>13,B=Math.max(2.4,A.length?A[A.length>>1]:O?2.6:D?9.5:6.4+n()*1.6),k=n(),q=D?null:rs(y.flatMap(ct=>ct.ring),W),E=!!q&&q.fill>.72&&q.b<9,tt=0,ht=0;E&&(tt=Math.min(4.2,Math.max(1.2,q.b*.62)),ht=Math.max(2.2,B-tt*.55)),y.forEach((ct,At)=>{let Rt=E||D?null:rs(ct.ring,ct.A),z=!!Rt&&Rt.fill>.7&&Rt.b<9,K=E?ht:B,Tt=m*64+At%64;if(E){let N=1e9,it=-1e9;for(let[bt,Pt]of ct.ring){let lt=(bt-q.c[0])*q.u[0]+(Pt-q.c[1])*q.u[1];lt<N&&(N=lt),lt>it&&(it=lt)}if(N=Math.max(-q.a,N),it=Math.min(q.a,it),it-N>1){let bt=(N+it)/2;K=ht+(n()-.5)*1.1;let Pt=n()<.8?k:n();v.push({c:[un(q.c[0]+q.u[0]*bt),un(q.c[1]+q.u[1]*bt)],u:q.u,a:un((it-N)/2),b:q.b,h:un(K),r:un(tt*(.9+n()*.25)),t:un(Pt,3),g:Tt,row:1})}}if(z){let N=Math.min(4.2,Math.max(1,Rt.b*.62));K=Math.max(2.2,B-N*.55),v.push({c:Rt.c,u:Rt.u,a:Rt.a,b:Rt.b,h:un(K),r:un(N),t:un(k,3),g:Tt})}let X=r([...ct.ring,ct.ring[0]]);p.push({p:X,h:un(K),t:un((k+n()*.25)%1,3),s:O?1:0,g:Tt}),!E&&!z&&g.push({p:X,h:un(K),t:un(k,3),g:m})}),m++}let b=[],M=[];for(let y of i.landcover)!y.poly||!s(Go(y.poly[0]))||(y.props.class==="wood"?b.push(y.poly.map(r)):y.props.class==="grass"&&M.push({k:"lawn",p:y.poly.map(r)}));for(let y of i.landuse){if(!y.poly||!s(Go(y.poly[0])))continue;let A=y.props.class==="pitch"||y.props.class==="stadium"?"pitch":y.props.class==="playground"?"play":y.props.class==="cemetery"?"lawn":null;A&&M.push({k:A,p:y.poly.map(r)})}for(let y of i.park)y.poly&&s(Go(y.poly[0]))&&M.push({k:"lawn",p:y.poly.map(r)});let x=new On(t),U=new On(t),R=new On(t);for(let y of o)x.stroke(y.p,y.w/2+(y.k==="trail"?.6:2));for(let y of p)x.fill([y.p]),x.stroke(y.p,3.2),R.stroke(y.p,18);for(let y of a)x.fill(y),x.stroke(y[0],.8,!0);for(let y of c)x.stroke(y.p,y.w/2+.8);for(let y of l)x.fill(y);for(let y of M)y.k!=="lawn"&&x.fill(y.p);for(let y of b)U.fill(y);let T=[],I=6.5,S=Math.floor(2*t/I);for(let y=0;y<S;y++)for(let A=0;A<S;A++){let W=-t+(y+.5+(n()-.5)*.9)*I,O=-t+(A+.5+(n()-.5)*.9)*I,D=n(),B=n();if(x.at(W,O))continue;let k=U.at(W,O);e?e(W,O)&&D<.9&&T.push([un(W,1),un(O,1),un((k?5.5:4.5)+B*4.5,1),k?0:1]):k?D<.86&&T.push([un(W,1),un(O,1),un(5.5+B*4.5,1),0]):D<(R.at(W,O)?.17:.06)&&T.push([un(W,1),un(O,1),un(4+B*3.5,1),1])}return{half:t,walls:p,roofs:v,flats:g,lines:o,water:a,waterLines:c,pools:l,wood:b,lawns:M,trees:T}}var G1="https://nominatim.openstreetmap.org/search",kd="Search \xA9 OpenStreetMap contributors (Nominatim)",W1="https://s3.amazonaws.com/elevation-tiles-prod/terrarium",Bd=6371e3,Wo=Math.PI/180;function X1(i){let t=String(i).trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(!t)return null;let e=+t[1],n=+t[2];return Math.abs(e)<=85&&Math.abs(n)<=180?{lat:e,lng:n,name:`${e.toFixed(4)}, ${n.toFixed(4)}`}:null}var Od=0;async function zd(i,t=fetch){let e=X1(i);if(e)return e;let n=Od+1100-Date.now();n>0&&await new Promise(l=>setTimeout(l,n)),Od=Date.now();let s=`${G1}?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,r=await t(s,{headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`search: ${r.status}`);let o=await r.json();if(!o.length)return null;let a=o.find(l=>l.category==="place")||o.find(l=>l.category!=="boundary")||o[0];return{lat:+a.lat,lng:+a.lon,name:q1(a.display_name||i)}}var q1=i=>i.split(",").slice(0,3).map(t=>t.trim()).join(", ");async function Hd(i,t,e=fetch,n=8){let o=Bd*Wo*Math.cos(i.lat*Wo),a=Bd*Wo,l=B=>(B+180)/360*8388608,c=B=>(1-Math.log(Math.tan(B*Wo)+1/Math.cos(B*Wo))/Math.PI)/2*8388608,h=l(i.lng-t/o),u=l(i.lng+t/o),f=c(i.lat+t/a),d=c(i.lat-t/a),p=Math.floor(h/256),v=Math.floor(u/256),g=Math.floor(f/256),m=Math.floor(d/256),b=(v-p+1)*256,M=(m-g+1)*256,U=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(b,M):Object.assign(document.createElement("canvas"),{width:b,height:M})).getContext("2d",{willReadFrequently:!0}),R=[];for(let B=p;B<=v;B++)for(let k=g;k<=m;k++)R.push((async()=>{let q=await e(`${W1}/15/${B}/${k}.png`,{mode:"cors"});if(!q.ok)throw new Error(`heights: ${q.status}`);let E=await createImageBitmap(await q.blob());U.drawImage(E,(B-p)*256,(k-g)*256)})());try{await Promise.all(R)}catch{return null}let T;try{T=U.getImageData(0,0,b,M).data}catch{return null}let I=(B,k)=>{let q=(Math.min(M-1,Math.max(0,k))*b+Math.min(b-1,Math.max(0,B)))*4;return T[q]*256+T[q+1]+T[q+2]/256-32768},S=Math.floor(2*t/n)+1,y=new Array(S*S);for(let B=0;B<S;B++)for(let k=0;k<S;k++){let q=-t+k*n,E=-t+B*n,tt=l(i.lng+q/o)-p*256,ht=c(i.lat+E/a)-g*256,ct=Math.floor(tt),At=Math.floor(ht),Rt=tt-ct,z=ht-At;y[B*S+k]=(I(ct,At)*(1-Rt)+I(ct+1,At)*Rt)*(1-z)+(I(ct,At+1)*(1-Rt)+I(ct+1,At+1)*Rt)*z}let A=y.filter(B=>B>-100);if(!A.length)return null;let W=Math.min(...A);for(let B=0;B<y.length;B++)y[B]<W&&(y[B]=W);let O=W,D=.1;return{n:S,step:n,min:Math.round(O*10)/10,q:D,d:y.map(B=>Math.round((B-O)/D))}}var pu=400,Y1=230,mu=i=>i!=="waste",qo={high:{ground:4096,shadow:4096,ratio:2,bloom:!0,trees:"near",rays:!0},mid:{ground:2048,shadow:2048,ratio:1.5,bloom:!0,trees:1,rays:!0},low:{ground:2048,shadow:2048,ratio:1.25,bloom:!1,trees:1,rays:!1}},$1=[{dist:150,pitch:62,ahead:16},{dist:330,pitch:52,ahead:40}],gu=38,Al=i=>{try{window.webkit.messageHandlers.layr.postMessage(i)}catch{(window.__said||=[]).push(i)}},Xo=i=>i*Math.PI/180,As=(i,t=1)=>new ve(i).multiplyScalar(t),vn,Di,Tl,Kn,yi,Qs,wl,Ts=null,Un=null,xn=null,xu=[0,0],vu=!1,yu=!1,js=null,Vd="",tr=0,_u=!1,Ve={x:0,y:0,h:0,dist:150,pitch:62,ahead:16,top:0,set:!1},jn={pins:new Map,rings:new Map,lines:new Map},to=new Map,_i,vi,Pi;function Yd(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,wl.ratio);if(vn.setPixelRatio(e),vn.setSize(i,t),Di&&(Di.setPixelRatio(e),Di.setSize(i,t)),Ts){let n=vn.getDrawingBufferSize(new Yt);Ts.setSize(n.x,n.y)}yi.aspect=i/t,yi.updateProjectionMatrix(),tr=performance.now()+500}function Mu(i){Qs=i,wl=qo[i],Di=null,Ts&&(Ts.dispose(),Ts=null),Un&&mu(Un.theme)?Ts=new vl(vn,{samples:i==="low"?0:2,rays:wl.rays}):wl.bloom&&(Di=new ul(vn,new dn(4,4,{type:Bn,samples:4})),Di.addPass(new fl(Kn,yi)),Tl=new Wr(new Yt(256,256),xn?xn.theme.bloom:.5,.7,.9),Di.addPass(Tl),Di.addPass(new dl),Di.addPass(new Gr({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.9, 0.3, length(d * vec2(0.9, 1.0)));
          c.rgb *= mix(0.8, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.02; gl_FragColor = c; }`}))),Yd(),Al({t:"tier",tier:i})}function Z1(){vn||(vn=new za({canvas:document.getElementById("world"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__keep}),vn.info.autoReset=!1,vn.shadowMap.enabled=!0,vn.shadowMap.type=Lh,vn.shadowMap.autoUpdate=!1,vn.toneMapping=kr,Kn=new bs,yi=new Gn(gu,1,2,6e3),_i=new an,Kn.add(_i),vn.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),$d("The graphics were taken away.")}),addEventListener("resize",Yd),requestAnimationFrame(tp))}function $d(i){yu||(yu=!0,Al({t:"failed",why:String(i)}))}var J1=["ash","mud","cracked","asphalt","stained","rust"],Gd=null,Wd=null,Zd=!1;function K1(){let i={};return Promise.all(J1.map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{i[t]=n,e()},n.onerror=()=>e(),n.src=`${t}.jpg`}))).then(()=>i)}function j1(i,t){let n=Math.PI/180,s={lat:i.lat+t[1]/6371e3/n,lng:i.lng+t[0]/(6371e3*Math.cos(i.lat*n))/n};return Hd(s,pu).catch(()=>null)}async function hu(i){vu=!0;let t=performance.now();try{let e=Un.scene;if(!e){let[o,a]=await Promise.all([lu(Un.origin,pu,fetch,i),mu(Un.theme)?j1(Un.origin,i):null]);e=cu(o,pu),a&&(e.height=a)}let n=mu(Un.theme);n?Wd||=await Cd():Gd||=await K1();let s=performance.now(),r=null;for(let o of Object.keys(qo).slice(Object.keys(qo).indexOf(Qs)))try{let a=qo[o];if(n){let l=Pd(e,{art:Wd,tier:"phone",groundSize:a.ground,shadowSize:a.shadow,sunAzimuth:235,centre:[0,0]});r={root:l.root,fog:l.fog,town:l,theme:{fog:gi.fog,exposure:1,bloom:0}}}else r=xd(e,"apocalypse",{groundSize:a.ground,shadowSize:a.shadow,treeDetail:a.trees,chunk:130,art:Gd});o!==Qs&&Mu(o);break}catch(a){if(o==="low")throw a}if(xn&&(Kn.remove(xn.root),zo(xn.root)),xn=r,xu=i,xn.root.position.set(i[0],0,-i[1]),Kn.add(xn.root),Kn.fog=xn.fog,Kn.background=new ve(xn.theme.fog),vn.toneMappingExposure=xn.theme.exposure,vn.toneMapping=n?fi:kr,n){let o=new Nr(vn);Kn.environment&&Kn.environment.dispose(),Kn.environment=o.fromEquirectangular(xn.town.sky).texture,Kn.environmentIntensity=gi.envPower,o.dispose(),xn.town.trees.bake(vn)}else Kn.environment=null;Tl&&(Tl.strength=xn.theme.bloom),vn.shadowMap.needsUpdate=!0,tr=performance.now()+1500,Al({t:"ready",fetch:Math.round(s-t),build:Math.round(performance.now()-s),houses:e.walls.length,trees:e.trees.length,tier:Qs,credit:`${Fd} \xB7 Heights: Mapzen / USGS${Zd?` \xB7 ${kd}`:""}`})}catch(e){xn||$d(e&&e.message?e.message:e)}vu=!1}function Jd(){let i=document.createElement("canvas");i.width=4,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,128,0,0);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.12,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,4,128);let n=new Jn(i);return n.colorSpace=cn,n}var Kd;function jd(i,t,e,n,s=1){let r=[],o=[],a=[],l=n?i.length:i.length-1;for(let h=0;h<l;h++){let u=i[h],f=i[(h+1)%i.length],d=r.length/3;r.push(u[0],0,-u[1],f[0],0,-f[1],f[0],t,-f[1],u[0],t,-u[1]),o.push(0,0,1,0,1,1,0,1),a.push(d,d+1,d+2,d,d+2,d+3)}let c=new We;return c.setAttribute("position",new Ee(r,3)),c.setAttribute("uv",new Ee(o,2)),c.setIndex(a),new Fe(c,new wn({map:Kd||=Jd(),color:As(e,1.6*s),transparent:!0,blending:vs,side:tn,depthWrite:!1,toneMapped:!1,fog:!1}))}function El(i,t,e,n,s=1){let r=[],o=[],a=n?i.length:i.length-1;for(let h=0;h<a;h++){let u=i[h],f=i[(h+1)%i.length],d=Math.hypot(f[0]-u[0],f[1]-u[1])||1,p=-(f[1]-u[1])/d*t/2,v=(f[0]-u[0])/d*t/2,g=r.length/3;r.push(u[0]-p,0,-(u[1]-v),u[0]+p,0,-(u[1]+v),f[0]+p,0,-(f[1]+v),f[0]-p,0,-(f[1]-v)),o.push(g,g+1,g+2,g,g+2,g+3)}let l=new We;l.setAttribute("position",new Ee(r,3)),l.setIndex(o);let c=new Fe(l,new wn({color:As(e,1.5),transparent:!0,opacity:s,side:tn,depthWrite:!1,toneMapped:!1}));return c.position.y=.3,c}function Q1(){Pi&&(_i.remove(Pi),zo(Pi)),Pi=new an;let i=Un.field;if(i&&i.boundary&&i.boundary.length>2){(i.lands||[]).forEach((e,n)=>{let s=new pi(e.map(([a,l])=>new Yt(a,l))),r=new ss(s);r.rotateX(-Math.PI/2);let o=new Fe(r,new wn({color:As(i.colors[n]??16777215,.7),transparent:!0,opacity:.045,depthWrite:!1}));o.position.y=.14,Pi.add(o,El(e,.45,i.colors[n]??16777215,!0,.4))});let t=El(i.boundary,4,i.edge??15779434,!0);Pi.userData.wide=t,Pi.add(jd(i.boundary,9,i.edge??15779434,!0),El(i.boundary,.7,i.edge??15779434,!0),t)}_i.add(Pi)}function t_(){let i=new an,t=new pi;t.moveTo(0,1.25),t.lineTo(.85,-.9),t.lineTo(0,-.42),t.lineTo(-.85,-.9),t.closePath();let e=new Fe(new Ka(t,{depth:.28,bevelEnabled:!1}),new wn({color:16777215,toneMapped:!1,transparent:!0}));e.rotation.x=-Math.PI/2,e.position.y=1.4;let n=new Fe(new Ys(2.05,2.3,64),new wn({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:tn}));n.rotation.x=-Math.PI/2,n.position.y=.35;let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,0.55)"),o.addColorStop(.5,"rgba(255,255,255,0.16)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new Fe(new Do(5,48),new wn({map:new Jn(s),transparent:!0,depthWrite:!1,toneMapped:!1,blending:vs}));return a.rotation.x=-Math.PI/2,a.position.y=.3,i.add(a,n,e),i.userData={arrow:e,halo:n,pool:a},i.visible=!1,i}function e_(i,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),s="#"+new ve(i).getHexString();if(t==="ping"){let o=n.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,s),o.addColorStop(.25,s),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,96,96)}else n.translate(48,48),n.rotate(Math.PI/4),n.fillStyle="rgba(10,9,8,0.85)",n.fillRect(-30,-30,60,60),n.strokeStyle=s,n.lineWidth=5,n.strokeRect(-30,-30,60,60),n.fillStyle=s,n.fillRect(-9,-9,18,18);let r=new Jn(e);return r.colorSpace=cn,r}function n_(){let i=new si(.1,.32,1,10,1,!0);return i.translate(0,.5,0),i}var i_;function Xd(i){let t=new Set;for(let e of i){t.add(e.id);let n=jn.pins.get(e.id);if(!n){let r=new Va(new Io({depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1,transparent:!0}));r.renderOrder=10;let o=new Fe(i_||=n_(),new wn({map:Kd||=Jd(),transparent:!0,blending:vs,depthWrite:!1,toneMapped:!1,side:tn,fog:!1}));n={group:new an,sprite:r,beam:o,art:null},n.group.add(o,r),_i.add(n.group),jn.pins.set(e.id,n)}n.group.position.set(e.x,0,-e.y);let s=to.has(e.art)?e.art:`plain:${e.kind}:${e.tint}`;n.art!==s&&(to.has(s)||to.set(s,{tex:e_(e.tint,e.kind),w:e.kind==="ping"?26:e.size,h:e.kind==="ping"?26:e.size,plain:!0}),n.art=s,n.sprite.material.map=to.get(s).tex,n.sprite.material.needsUpdate=!0),n.pin=e,n.sprite.material.opacity=e.faded?.45:1,n.beam.material.color.copy(As(e.tint,e.faded?.5:1.3)),n.beam.visible=e.kind!=="ping",n.sprite.center.set(.5,e.kind==="ping"?.5:0)}for(let[e,n]of jn.pins)t.has(e)||(_i.remove(n.group),n.sprite.material.dispose(),n.beam.material.dispose(),jn.pins.delete(e))}var s_,r_;function o_(i){let t=new Set;for(let e of i){t.add(e.id);let n=jn.rings.get(e.id);if(!n){let s=new Fe(s_||=new Do(1,64),new wn({transparent:!0,depthWrite:!1,toneMapped:!1,side:tn})),r=new Fe(r_||=new Ys(.955,1,96),new wn({transparent:!0,depthWrite:!1,toneMapped:!1,side:tn}));n=new an,n.add(s,r),n.rotation.x=-Math.PI/2,n.userData={disc:s,rim:r},_i.add(n),jn.rings.set(e.id,n)}n.position.set(e.x,.22,-e.y),n.scale.setScalar(e.r),n.userData.disc.material.color.copy(As(e.tint)),n.userData.disc.material.opacity=e.fill,n.userData.rim.material.color.copy(As(e.tint,1.5)),n.userData.rim.material.opacity=.9}for(let[e,n]of jn.rings)t.has(e)||(_i.remove(n),n.userData.disc.material.dispose(),n.userData.rim.material.dispose(),jn.rings.delete(e))}function a_(i){let t=new Set;for(let e of i){let n=e.id+JSON.stringify(e.pts)+e.tint;t.add(e.id);let s=jn.lines.get(e.id);if(s&&s.key===n)continue;s&&(_i.remove(s.group),zo(s.group));let r=new an;r.add(El(e.pts,Math.max(.35,e.w*.16),e.tint,!1,.9)),e.tall&&r.add(jd(e.pts,2.4,e.tint,!1,1.4)),_i.add(r),jn.lines.set(e.id,{key:n,group:r})}for(let[e,n]of jn.lines)t.has(e)||(_i.remove(n.group),zo(n.group),jn.lines.delete(e))}var uu=0,fu=0,du=0,qd=0,Qd=0;function tp(i){requestAnimationFrame(tp);let t=Math.min(.1,(i-uu)/1e3);if(i-qd<30||_u||!xn||!js){(_u||!xn||!js)&&(uu=i);return}uu=i;let e=js.me,n=js.zoom|0,s=n===2&&Un.field?1:0,r=$1[Math.min(n,1)],o=Ve.set?1-Math.exp(-t*5):1,a=Ve.set?1-Math.exp(-t*3.2):1,l=s?0:e.x,c=s?0:e.y,u=(((s?0:e.h)-Ve.h)%360+540)%360-180,f=Ve.x+Ve.y+Ve.h+Ve.dist+Ve.pitch;Ve.x+=(l-Ve.x)*o,Ve.y+=(c-Ve.y)*o,Ve.h+=u*o;let p=(Un.field?Un.field.radius*2.7:300)/(2*Math.tan(Xo(gu)/2)*Math.min(1,yi.aspect));if(Ve.dist+=((s?p:r.dist)-Ve.dist)*a,Ve.pitch+=((s?.5:r.pitch)-Ve.pitch)*a,Ve.ahead+=((s?0:r.ahead)-Ve.ahead)*a,Ve.set=!0,Math.abs(Ve.x+Ve.y+Ve.h+Ve.dist+Ve.pitch-f)>.002&&(tr=Math.max(tr,i+250)),i>tr&&!window.__keep)return;qd=i;let v=Xo(Ve.h),g=Math.sin(v),m=-Math.cos(v),b=Xo(Ve.pitch),M=Ve.x+g*Ve.ahead,x=-Ve.y+m*Ve.ahead;yi.position.set(M-g*Ve.dist*Math.sin(b),Ve.dist*Math.cos(b),x-m*Ve.dist*Math.sin(b)),yi.up.set(g,0,m),yi.lookAt(M,0,x),Pi&&Pi.userData.wide&&(Pi.userData.wide.visible=Ve.dist>420);let U=Ve.dist/150;if(vi.visible=!!e.show,e.show){vi.position.set(e.x,0,-e.y),vi.rotation.y=-Xo(e.h),vi.scale.setScalar(Math.max(1.5,U*1.5));let T=As(e.tint,1.9);vi.userData.arrow.material.color.copy(T),vi.userData.halo.material.color.copy(T),vi.userData.pool.material.color.copy(As(e.tint)),vi.userData.arrow.material.opacity=e.faded?.4:1,vi.userData.halo.material.opacity=e.faded?.3:.8}let R=2*Math.tan(Xo(gu)/2)/innerHeight;for(let T of jn.pins.values()){let I=to.get(T.art),S=T.pin.kind==="ping"?1.5:7*U;T.sprite.position.y=S,T.sprite.scale.set(I.w*R,I.h*R,1),T.beam.scale.set(U,S,U)}if(vn.info.reset(),Qd++,xn.town){let T=xn.town,I=yi.clone();I.position.x-=xn.root.position.x,I.position.z-=xn.root.position.z,I.updateMatrixWorld(),T.update(I)&&(vn.shadowMap.needsUpdate=!0),Ts.aim(yi,T.sunDir),Ts.render(Kn,yi)}else Di?Di.render():vn.render(Kn,yi);du++,t>.055&&fu++,du>=90&&(fu>55&&Qs!=="low"&&!window.__keep&&Mu(Qs==="high"?"mid":"low"),du=fu=0)}window.LayrWorld={async goTo(i){return!Un||!i||!isFinite(i.lat)||!isFinite(i.lng)?null:(Un={...Un,origin:{lat:+i.lat,lng:+i.lng},scene:null},await hu([0,0]),i)},async goToAddress(i){Zd=!0;let t=await zd(i);return t?this.goTo(t):null},start(i){Un=i,yu=!1,Z1(),vi||(vi=t_(),_i.add(vi)),Mu(qo[i.tier]?i.tier:"mid"),Q1(),hu(i.centre||[0,0])},update(i){if(!Un)return;let t=JSON.stringify(i);t!==Vd&&(Vd=t,js=i,_u=!!i.hidden,Xd(i.pins||[]),o_(i.rings||[]),a_(i.lines||[]),tr=performance.now()+400,!Un.scene&&xn&&!vu&&Math.hypot(i.me.x-xu[0],i.me.y-xu[1])>Y1&&hu([i.me.x,i.me.y]))},stats(){let i=vn.info;return{triangles:i.render.triangles,calls:i.render.calls,textures:i.memory.textures,geometries:i.memory.geometries,tier:Qs,frames:Qd}},art(i,t,e,n){new tl().load(t,s=>{s.colorSpace=cn,to.set(i,{tex:s,w:e,h:n});for(let r of jn.pins.values())r.pin.art===i&&(r.art=null);js&&Xd(js.pins||[]),tr=performance.now()+400})}};Al({t:"loaded"});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
